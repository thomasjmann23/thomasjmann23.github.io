"""Render the social preview images from content/resume.json and research/index.json.

    python3 tools/make_og.py          # write every card and tools/og.stamp
    python3 tools/make_og.py --check  # exit 1 if any card is missing or stale

Writes:
  assets/og.png            the site card (home, work, projects, research index)
  assets/og/p-<id>.png     one card per project, used by its share page p/<id>.html
  assets/og/r-<id>.png     one card per research study, used by r/<id>.html

All 1200x630, in the site's own self-hosted fonts and palette, so a shared link looks like the
site: stone paper, ink, one cobalt rule, Archivo's width axis. Item titles are fitted on that
axis: a short project name is set wide and heavy, a long study title condenses before it shrinks.
tools/og.stamp records a hash of everything the cards are drawn from (and this script), and
check.py fails if it is stale. Re-run whenever the name, headline, current role, a project or a
study is added, removed or retitled (alongside make_share.py and make_sitemap.py).
Set PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers if Chromium lives there.
"""
import hashlib
import html
import io
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets/og.png"
DIR = ROOT / "assets/og"
STAMP = ROOT / "tools/og.stamp"
SITE_LABEL = "thomasjmann23.github.io"


def load():
    d = json.loads((ROOT / "content/resume.json").read_text())
    studies = json.loads((ROOT / "research/index.json").read_text()).get("items", [])
    return d, studies


def head():
    fonts = (ROOT / "assets/fonts").as_uri()
    return f"""<!doctype html><meta charset="utf-8"><style>
@font-face {{ font-family: A; src: url({fonts}/archivo-core.woff2); font-weight: 100 900; font-stretch: 62% 125%; }}
@font-face {{ font-family: A; src: url({fonts}/archivo-ext.woff2); font-weight: 100 900; font-stretch: 62% 125%; unicode-range: U+80-10FFFF; }}
@font-face {{ font-family: M; src: url({fonts}/plex-mono-500-core.woff2); }}
@font-face {{ font-family: M; src: url({fonts}/plex-mono-500-ext.woff2); unicode-range: U+80-10FFFF; }}
* {{ margin: 0; box-sizing: border-box; }}
html, body {{ width: 1200px; height: 630px; }}
body {{ background: #e7e7e2; color: #16181c; font-family: A; padding: 56px 72px 52px;
  display: grid; grid-template-rows: auto 1fr auto; position: relative; overflow: hidden;
  /* ledger: faint horizontal rules, like a credit file worksheet */
  background-image: repeating-linear-gradient(to bottom, transparent 0 41px, rgba(22,24,28,.06) 41px 42px); }}
.row {{ display: flex; justify-content: space-between; gap: 32px; font-family: M; font-size: 19px; letter-spacing: .08em;
  text-transform: uppercase; color: #50555d; padding-bottom: 16px; border-bottom: 1px solid rgba(22,24,28,.3); white-space: nowrap; }}
.row span:first-child {{ overflow: hidden; text-overflow: ellipsis; }}
.mid {{ align-self: end; padding-bottom: 40px; min-width: 0; }}
h1 {{ font-size: 150px; line-height: .86; font-weight: 820; font-stretch: 125%; letter-spacing: -.02em; }}
.rule {{ width: 300px; height: 6px; background: #2346d8; margin: 30px 0 26px; border-radius: 3px; }}
p {{ font-size: 44px; font-weight: 330; font-stretch: 72%; line-height: 1.1; max-width: 900px; }}
.foot {{ border-top: 1px solid rgba(22,24,28,.3); border-bottom: 0; padding: 16px 0 0; }}
.foot b {{ color: #2346d8; font-weight: inherit; }}
/* item cards: the title is fitted by FIT below */
.item h1 {{ line-height: .9; letter-spacing: -.005em; word-spacing: .06em; }}
.item .rule {{ width: 180px; margin: 28px 0 22px; }}
.item p {{ font-size: 40px; }}
.no {{ color: #2346d8; }}
</style>"""


# Fit the title on Archivo's width axis: condense first (125% -> 75%), then shrink, until it fits
# in at most `lines` lines and its box; a word is never broken or left overflowing the card.
FIT = """([lines, maxSize]) => {
  const t = document.querySelector("h1");
  // the grid's middle row grows past 1fr when the title is too tall, pushing the footer off the card
  const room = () => document.querySelector('.foot').getBoundingClientRect().bottom <= innerHeight - 52 + 1;
  const fits = () => { const lh = parseFloat(getComputedStyle(t).lineHeight);
    return t.scrollWidth <= t.clientWidth && t.getBoundingClientRect().height <= lh * lines + 1 && room(); };
  let size = maxSize, stretch = 125;
  t.style.fontSize = size + 'px'; t.style.fontStretch = stretch + '%';
  while (!fits() && size > 40) {
    if (stretch > 75) stretch -= 5; else size -= 4;
    t.style.fontSize = size + 'px'; t.style.fontStretch = stretch + '%';
  }
  return { size, stretch };
}"""


def home_card(d):
    e = html.escape
    role = d["experience"][0]["role"]
    return head() + f"""
<div class="row"><span>{e(d["name"])}</span><span>{e(d["location"])}</span></div>
<div class="mid"><h1>{e(d["shortName"])}</h1><div class="rule"></div><p>{e(d["headline"])}.</p></div>
<div class="row foot"><span>{e(role)}</span><span><b>{SITE_LABEL}</b></span></div>
"""


def project_card(d, p):
    e = html.escape
    flow = " → ".join(p.get("flow") or [])
    return head() + f"""
<div class="row"><span>{e(d["shortName"])} · Project</span><span>{e(d["location"])}</span></div>
<div class="mid item"><h1>{e(p["name"])}</h1><div class="rule"></div><p>{e(p["tagline"])}</p></div>
<div class="row foot"><span>{e(flow)}</span><span><b>{SITE_LABEL}</b></span></div>
"""


def study_card(d, s, no):
    e = html.escape
    tags = " · ".join((s.get("tags") or [])[:3])
    meta = " · ".join(x for x in [s.get("date", ""), s.get("status", "")] if x)
    return head() + f"""
<div class="row"><span>{e(d["shortName"])} · Research <span class="no">No. {no:02d}</span></span><span>{e(meta)}</span></div>
<div class="mid item"><h1>{e(s["title"])}</h1><div class="rule"></div></div>
<div class="row foot"><span>{e(tags)}</span><span><b>{SITE_LABEL}</b></span></div>
"""


def cards():
    """(path, html, fit) for every card; fit is (max lines, max size) or None."""
    d, studies = load()
    out = [(OUT, home_card(d), None)]
    out += [(DIR / f"p-{p['id']}.png", project_card(d, p), (2, 150)) for p in d["projects"]]
    n = len(studies)
    out += [(DIR / f"r-{s['id']}.png", study_card(d, s, n - i), (3, 120)) for i, s in enumerate(studies)]
    return out


def stamp():
    h = hashlib.sha256(Path(__file__).read_bytes())
    for path, doc, fit in cards():
        h.update(str(path.relative_to(ROOT)).encode() + doc.encode() + repr(fit).encode())
    return h.hexdigest()


def problems():
    bad = [str(p.relative_to(ROOT)) for p, _, _ in cards() if not p.exists()]
    want = {p.name for p, _, _ in cards() if p.parent == DIR}
    bad += [f"orphan {p.relative_to(ROOT)}" for p in sorted(DIR.glob("*.png")) if p.name not in want]
    if not STAMP.exists() or STAMP.read_text().strip() != stamp():
        bad.append("tools/og.stamp")
    return bad


def is_current():
    return not problems()


def shrink(png):
    """Flat palette + antialiasing: 256 colours look identical and roughly halve the file."""
    try:
        from PIL import Image
    except ImportError:
        return png
    im = Image.open(io.BytesIO(png)).convert("RGB").quantize(256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    buf = io.BytesIO()
    im.save(buf, "PNG", optimize=True)
    return buf.getvalue() if buf.tell() < len(png) else png


def main():
    from playwright.sync_api import sync_playwright
    todo = cards()
    DIR.mkdir(exist_ok=True)
    want = {p.name for p, _, _ in todo if p.parent == DIR}
    for old in DIR.glob("*.png"):
        if old.name not in want:
            old.unlink()
    src = ROOT / "tools/.og.html"
    total = 0
    try:
        with sync_playwright() as pw:
            b = pw.chromium.launch()
            pg = b.new_page(viewport={"width": 1200, "height": 630})
            for path, doc, fit in todo:
                src.write_text(doc)
                pg.goto(src.as_uri())
                pg.evaluate("document.fonts.ready")
                if fit:
                    pg.evaluate(FIT, list(fit))
                png = shrink(pg.screenshot())
                path.write_bytes(png)
                total += len(png)
            b.close()
    finally:
        src.unlink(missing_ok=True)
    STAMP.write_text(stamp() + "\n")
    print(f"wrote {len(todo)} cards ({total // 1024} KB) and {STAMP.relative_to(ROOT)}")


if __name__ == "__main__":
    if "--check" in sys.argv:
        bad = problems()
        if bad:
            print("stale social cards:", ", ".join(bad))
        sys.exit(1 if bad else 0)
    main()
