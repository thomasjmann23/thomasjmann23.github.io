"""Write one static share page per project (p/<id>.html) and per study (r/<id>.html).

    python3 tools/make_share.py          # write p/ and r/, remove pages for ids that no longer exist
    python3 tools/make_share.py --check  # exit 1 if any share page is missing, stale or orphaned

Why: project.html and research.html render each item from JSON, so their title, description and
og:* tags are set by JavaScript. Link-preview bots (LinkedIn, Slack, iMessage, X) don't run JS, so a
shared project or article link showed the site's generic card. These stubs carry the item's own
tags in plain HTML and send people straight on to the real page; the real page stays canonical,
so search engines index it, not the stub. The "Copy link" button on detail pages copies the stub URL.

Each stub's og:image is the item's own card, assets/og/<p|r>-<id>.png, drawn by tools/make_og.py.
Re-run both whenever a project or research study is added, removed or retitled (check.py fails if stale).
"""
import html
import json
import sys
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://thomasjmann23.github.io/"
DIRS = {"p": "project.html", "r": "research.html"}


def page(kind, item_id, title, description, og_type, card_alt):
    e = lambda s: html.escape(s, quote=True)
    target = f"{DIRS[kind]}?id={quote(item_id)}"
    share = f"{SITE}{kind}/{quote(item_id)}.html"
    full = f"{title} · Thomas Mann"
    image = f"{SITE}assets/og/{kind}-{quote(item_id)}.png"  # tools/make_og.py draws one card per item
    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>{e(full)}</title>
  <meta name="description" content="{e(description)}">
  <link rel="canonical" href="{e(SITE + target)}">
  <meta property="og:type" content="{og_type}">
  <meta property="og:title" content="{e(full)}">
  <meta property="og:description" content="{e(description)}">
  <meta property="og:site_name" content="Thomas Mann">
  <meta property="og:url" content="{e(share)}">
  <meta property="og:image" content="{e(image)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="{e(card_alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
  <script>location.replace('../{target}' + location.hash);</script>
  <noscript><meta http-equiv="refresh" content="0; url=../{e(target)}"></noscript>
  <style>body {{ margin: 0; padding: 48px 24px; background: #e7e7e2; color: #16181c; font: 16px/1.5 system-ui, sans-serif; }}
    a {{ color: #2346d8; }} @media (prefers-color-scheme: dark) {{ body {{ background: #131416; color: #e6e5e0; }} a {{ color: #93a6ff; }} }}</style>
</head>
<body>
  <p><a href="../{e(target)}">{e(title)}</a></p>
</body>
</html>
"""


def build():
    data = json.loads((ROOT / "content/resume.json").read_text())
    studies = json.loads((ROOT / "research/index.json").read_text()).get("items", [])
    out = {}
    for p in data["projects"]:
        out[f"p/{p['id']}.html"] = page("p", p["id"], p["name"], f"{p['tagline']}. {p['description']}", "website",
                                      f"{p['name']}: {p['tagline']}. A project by Thomas Mann.")
    for s in studies:
        out[f"r/{s['id']}.html"] = page("r", s["id"], s["title"], s.get("summary", ""), "article",
                                      f"{s['title']}. Research by Thomas Mann.")
    return out


def existing():
    return {str(f.relative_to(ROOT)) for d in DIRS for f in (ROOT / d).glob("*.html")}


def problems():
    want = build()
    bad = [k for k, v in want.items() if not (ROOT / k).exists() or (ROOT / k).read_text() != v]
    bad += sorted(existing() - set(want))
    return bad


def is_current():
    return not problems()


if __name__ == "__main__":
    if "--check" in sys.argv:
        bad = problems()
        if bad:
            print("stale share pages:", ", ".join(bad))
        sys.exit(1 if bad else 0)
    want = build()
    for old in existing() - set(want):
        (ROOT / old).unlink()
    for path, text in want.items():
        f = ROOT / path
        f.parent.mkdir(exist_ok=True)
        f.write_text(text)
    print(f"wrote {len(want)} share pages")
