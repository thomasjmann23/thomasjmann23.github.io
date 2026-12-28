"""Browser checks for every page of the site.

    python tools/check.py [base_url] [outdir]

With no URL it serves the repo locally. For each page and width (1440, 390):
console errors, layout shift, horizontal overflow, alt text, named controls, label in name, aria-labelledby/describedby targets,
one h1, no skipped heading levels, rendered content (incl. the newest research article), page weight. Also: light + reduced-motion pass,
command menu opens with Ctrl+K and navigates, theme toggle works,
résumé PDF is current (tools/resume_pdf.stamp) and its download link works,
sitemap.xml, feed.xml, research/figures.json and the share pages p/ r/ and social cards assets/og/ are current (tools/make_sitemap.py, make_figures.py, make_share.py, make_og.py),
detail pages set their own meta + JSON-LD and their Copy link points at a share page that carries the item's og:title and forwards back.
Screenshots go to tools/shots/. Exits 1 if anything fails.
Needs `pip install playwright`; set PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers if Chromium lives there.
"""
import hashlib
import html
import http.server
import json
import os
import re
import socketserver
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
WIDTHS = {"desktop": (1440, 900), "phone": (390, 844)}
MAX_BYTES = 1_000_000


def pages():
    data = json.loads((ROOT / "content/resume.json").read_text())
    first = data["projects"][0]["id"]
    studies = json.loads((ROOT / "research/index.json").read_text()).get("items", [])
    article = {"article": (f"research.html?id={studies[0]['id']}", ".prose h2")} if studies else {}
    return {
        "home": ("index.html", ".cards .card"),
        "work": ("work.html", ".job"),
        "projects": ("projects.html", ".cards .card"),
        "project": (f"project.html?id={first}", ".pipeline li"),
        "research": ("research.html", ".r-index .r-card"),
        **article,
        "notfound": ("404.html", ".lost-links a"),
    }


def serve():
    os.chdir(ROOT)
    handler = http.server.SimpleHTTPRequestHandler
    handler.log_message = lambda *a: None
    srv = socketserver.ThreadingTCPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return f"http://127.0.0.1:{srv.server_address[1]}/"


SCROLL = """async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 400) {
    scrollTo({top: y, behavior: 'instant'}); await new Promise(r => setTimeout(r, 50));
  }
  scrollTo({top: 0, behavior: 'instant'});
}"""

AUDIT = """(sel) => ({
  rendered: document.querySelectorAll(sel).length,
  stillLoading: document.documentElement.classList.contains('loading'),
  imgsNoAlt: [...document.images].filter(i => !i.hasAttribute('alt')).length,
  unnamed: [...document.querySelectorAll('button, a')].filter(b => !(b.getAttribute('aria-label') || b.textContent.trim())).map(b => b.outerHTML.slice(0, 80)),
  h1: document.querySelectorAll('h1').length,
  headingSkips: (() => { let last = 0; const out = [];
    for (const el of document.querySelectorAll('h1, h2, h3, h4, h5, h6')) {
      if (el.closest('[hidden], [aria-hidden="true"], dialog:not([open])')) continue;
      const lv = +el.tagName[1]; if (last && lv > last + 1) out.push(`h${last}→h${lv} "${el.textContent.trim().slice(0, 30)}"`); last = lv; }
    return out; })(),
  dupIds: (() => { const ids = [...document.querySelectorAll('[id]')].map(e => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i); })(),
  // every aria-labelledby / aria-describedby must point at ids that exist (card links are named this way)
  badRefs: [...document.querySelectorAll('[aria-labelledby], [aria-describedby]')].flatMap(el =>
    ['aria-labelledby', 'aria-describedby'].flatMap(k => (el.getAttribute(k) || '').split(/\\s+/).filter(Boolean)
      .filter(id => !document.getElementById(id)).map(id => `${k}="${id}"`))),
  // WCAG 2.5.3: an aria-label must contain the words a sighted user sees on the control
  labelInName: [...document.querySelectorAll('button[aria-label], a[aria-label]')].filter(el => {
    const c = el.cloneNode(true); c.querySelectorAll('[aria-hidden="true"]').forEach(x => x.remove()); // decorative hints like ⌘K
    const seen = c.textContent.replace(/\\s+/g, ' ').trim().toLowerCase();
    return seen && !el.getAttribute('aria-label').toLowerCase().includes(seen); }).map(el => el.outerHTML.slice(0, 80)),
  overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
})"""


def check_page(browser, url, name, sel, width, outdir):
    problems, errors, total = [], [], {"bytes": 0}
    w, h = WIDTHS[width]
    page = browser.new_page(viewport={"width": w, "height": h})
    page.on("console", lambda m: m.type == "error" and errors.append(m.text))
    page.on("pageerror", lambda e: errors.append(str(e)))

    def on_response(r):
        try:
            total["bytes"] += len(r.body())
        except Exception:
            pass

    page.on("response", on_response)
    page.add_init_script("""window.__cls = 0; new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({type: 'layout-shift', buffered: true});""")
    page.goto(url, wait_until="networkidle")
    page.wait_for_timeout(900)
    page.evaluate(SCROLL)
    page.wait_for_timeout(600)
    a = page.evaluate(AUDIT, sel)
    cls = page.evaluate("window.__cls")
    page.screenshot(path=str(outdir / f"{name}-{width}.png"))
    if width == "phone" or name == "home":
        page.screenshot(path=str(outdir / f"{name}-{width}-full.png"), full_page=True)
    tag = f"{name}@{w}"
    if errors: problems.append(f"{tag}: console errors {errors}")
    if cls > 0.1: problems.append(f"{tag}: layout shift {cls:.3f}")
    if a["overflow"] > 0: problems.append(f"{tag}: horizontal overflow {a['overflow']}px")
    if a["imgsNoAlt"]: problems.append(f"{tag}: images without alt")
    if a["unnamed"]: problems.append(f"{tag}: unnamed controls {a['unnamed']}")
    if a["h1"] != 1: problems.append(f"{tag}: {a['h1']} h1 elements")
    if a["headingSkips"]: problems.append(f"{tag}: heading levels skip {a['headingSkips'][:3]}")
    if a["badRefs"]: problems.append(f"{tag}: aria references to missing ids {a['badRefs'][:3]}")
    if a["labelInName"]: problems.append(f"{tag}: aria-label hides the visible text {a['labelInName'][:3]}")
    if a["dupIds"]: problems.append(f"{tag}: duplicate ids {a['dupIds']}")
    if not a["rendered"] or a["stillLoading"]: problems.append(f"{tag}: content did not render ({sel})")
    if total["bytes"] > MAX_BYTES: problems.append(f"{tag}: page weight {total['bytes']/1e6:.2f} MB")
    print(f"[{tag}] CLS={cls:.3f} weight={total['bytes']/1024:.0f}KB rendered={a['rendered']}")
    page.close()
    return problems


def main():
    base = sys.argv[1] if len(sys.argv) > 1 else serve()
    if not base.endswith("/"):
        base += "/"
    outdir = Path(sys.argv[2] if len(sys.argv) > 2 else ROOT / "tools" / "shots")
    outdir.mkdir(parents=True, exist_ok=True)
    problems = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for name, (path, sel) in pages().items():
            for width in WIDTHS:
                problems += check_page(browser, base + path, name, sel, width, outdir)

        # Light theme + reduced motion
        ctx = browser.new_context(reduced_motion="reduce", viewport={"width": 1440, "height": 900})
        ctx.add_init_script("try { localStorage.setItem('theme', 'light') } catch (e) {}")
        pg = ctx.new_page()
        pg.goto(base + "index.html", wait_until="networkidle")
        pg.wait_for_timeout(600)
        if not pg.evaluate("document.querySelector('.demo')?.classList.contains('paused')"):
            problems.append("reduced-motion: demo did not start paused")
        pg.screenshot(path=str(outdir / "home-light.png"))
        ctx.close()

        # Interactions: command menu, navigation, theme toggle
        pg = browser.new_page(viewport={"width": 1440, "height": 900})
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(base + "index.html", wait_until="networkidle")
        pg.wait_for_timeout(500)
        pg.keyboard.press("Control+k")
        pg.wait_for_timeout(300)
        if not pg.evaluate("document.querySelector('.palette').open"):
            problems.append("command menu did not open with Ctrl+K")
        pg.keyboard.type("deep")
        pg.keyboard.press("Enter")
        pg.wait_for_load_state("networkidle")
        pg.wait_for_timeout(900)
        if "project.html" not in pg.url or not pg.evaluate("document.querySelectorAll('.pipeline li').length"):
            problems.append(f"command menu navigation failed ({pg.url})")
        before = pg.evaluate("document.documentElement.dataset.mode")
        pg.click(".theme-toggle")
        pg.wait_for_timeout(900)
        if pg.evaluate("document.documentElement.dataset.mode") == before:
            problems.append("theme toggle did not switch")
        pg.screenshot(path=str(outdir / "project-after-theme.png"))
        # Using the sticky nav (toggle, links) must keep the reader's place on a long page
        if "article" in pages():
            for width, height in WIDTHS.values():
                pg.set_viewport_size({"width": width, "height": height})
                pg.goto(base + pages()["article"][0], wait_until="networkidle")
                pg.wait_for_timeout(600)
                for how in ("click toggle", "focus nav link"):
                    pg.evaluate("window.scrollTo({ top: document.documentElement.scrollHeight / 2, behavior: 'instant' })")
                    pg.wait_for_timeout(300)
                    y0 = pg.evaluate("scrollY")
                    if how == "click toggle":
                        pg.click(".theme-toggle")
                    else:
                        pg.focus(".site-nav a")
                    pg.wait_for_timeout(900)
                    y1 = pg.evaluate("scrollY")
                    if abs(y1 - y0) > 2:
                        problems.append(f"article@{width}: {how} moved the page {y0} -> {y1}")
            pg.set_viewport_size({"width": 1440, "height": 900})
        if errs:
            problems.append(f"interaction errors: {errs}")

        # Detail pages: own description/canonical and parseable structured data
        for name in ("project", "article"):
            if name not in pages():
                continue
            pg.goto(base + pages()[name][0], wait_until="networkidle")
            pg.wait_for_timeout(300)
            m = pg.evaluate("""() => ({
                desc: document.querySelector('meta[name=description]').content,
                canon: document.querySelector('link[rel=canonical]').href,
                ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => { try { return JSON.parse(s.textContent)['@type'] } catch (e) { return 'INVALID' } })
            })""")
            want = {"project": "CreativeWork", "article": "Article"}[name]
            if "?id=" not in m["canon"] or m["desc"].startswith("A project by") or want not in m["ld"] or "INVALID" in m["ld"]:
                problems.append(f"{name}: per-item meta/JSON-LD missing ({m})")
            # Share stub: the Copy link button points at it, it carries the item's own og:title without JS,
            # and a visitor lands back on this page
            title, here = pg.title(), pg.url
            share = pg.evaluate("document.querySelector('.hero-row .share')?.title || ''")
            stub = share.replace("https://thomasjmann23.github.io/", base, 1)
            r = pg.request.get(stub) if share else None
            og = re.search(r'property="og:title" content="([^"]*)"', r.text()) if r and r.status == 200 else None
            img = re.search(r'property="og:image" content="([^"]*)"', r.text()) if og else None
            ri = pg.request.get(img.group(1).replace("https://thomasjmann23.github.io/", base, 1)) if img else None
            if not og or html.unescape(og.group(1)) != title:
                problems.append(f"{name}: share page missing or without the item's og:title ({share})")
            elif not ri or ri.status != 200 or not ri.body().startswith(b"\x89PNG") or "/assets/og/" not in img.group(1):
                problems.append(f"{name}: share page's og:image is not the item's own card ({img and img.group(1)})")
            else:
                pg.goto(stub, wait_until="networkidle")
                if pg.url != here:
                    problems.append(f"{name}: share page did not forward to the item ({pg.url})")

        # Résumé PDF: shown on the real site and served
        pg.goto(base + "work.html", wait_until="networkidle")
        link = pg.locator("[data-resume] a[download]")
        if not link.is_visible():
            problems.append("résumé download link not visible on work.html")
        else:
            r = pg.request.get(base + link.get_attribute("href"))
            if r.status != 200 or not r.body().startswith(b"%PDF"):
                problems.append(f"résumé PDF not served ({r.status})")
        browser.close()

    stamp = ROOT / "tools/resume_pdf.stamp"
    want = hashlib.sha256((ROOT / "content/resume.json").read_bytes()).hexdigest()
    if not stamp.exists() or stamp.read_text().strip() != want:
        problems.append("résumé PDF is stale: run python3 tools/make_resume_pdf.py")
    sys.path.insert(0, str(ROOT / "tools"))
    import make_sitemap
    if not make_sitemap.is_current():
        problems.append("sitemap.xml is stale: run python3 tools/make_sitemap.py")
    import make_feed
    if not make_feed.is_current():
        problems.append("feed.xml is stale: run python3 tools/make_feed.py")
    import make_figures
    if not make_figures.is_current():
        problems.append("research/figures.json is stale: run python3 tools/make_figures.py")
    import make_share
    if not make_share.is_current():
        problems.append("share pages (p/, r/) are stale: run python3 tools/make_share.py")
    import make_og
    bad = make_og.problems()
    if bad:
        problems.append("social cards are missing or stale (" + ", ".join(bad) + "): run python3 tools/make_og.py")
    print("\n".join(problems) if problems else "ALL CHECKS PASSED")
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
