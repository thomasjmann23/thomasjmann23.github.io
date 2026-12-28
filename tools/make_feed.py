"""Write feed.xml, an Atom feed of the research studies, from research/index.json.

    python3 tools/make_feed.py          # write feed.xml
    python3 tools/make_feed.py --check  # exit 1 if feed.xml is out of date

Re-run whenever a study is added, removed or re-dated (check.py fails if it's stale).
Entries link to the canonical study page; the feed's own date is the newest study's.
"""
import json
import sys
from pathlib import Path
from urllib.parse import quote
from xml.sax.saxutils import escape, quoteattr

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://thomasjmann23.github.io/"


def stamp(date):
    return f"{date}T00:00:00Z"


def build():
    resume = json.loads((ROOT / "content/resume.json").read_text())
    name, short = resume["name"], resume.get("shortName", resume["name"])
    studies = json.loads((ROOT / "research/index.json").read_text()).get("items", [])
    studies = sorted((s for s in studies if s.get("date")), key=lambda s: s["date"], reverse=True)
    updated = stamp(studies[0]["date"]) if studies else "2026-01-01T00:00:00Z"
    entries = []
    for s in studies:
        url = SITE + "research.html?id=" + quote(s["id"])
        cats = "".join(f"\n    <category term={quoteattr(t)}/>" for t in s.get("tags", []))
        entries.append(
            "  <entry>\n"
            f"    <id>{escape(url)}</id>\n"
            f"    <title>{escape(s['title'])}</title>\n"
            f"    <link rel=\"alternate\" type=\"text/html\" href={quoteattr(url)}/>\n"
            f"    <published>{stamp(s['date'])}</published>\n"
            f"    <updated>{stamp(s['date'])}</updated>\n"
            f"    <summary>{escape(s.get('summary', ''))}</summary>{cats}\n"
            "  </entry>")
    return ('<?xml version="1.0" encoding="utf-8"?>\n'
            '<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">\n'
            f"  <id>{SITE}research.html</id>\n"
            f"  <title>{escape(short)} · Research</title>\n"
            "  <subtitle>Longer investigations into AI in banking and credit, AI governance, "
            "and how people adopt (and misuse) AI tools.</subtitle>\n"
            f"  <link rel=\"alternate\" type=\"text/html\" href=\"{SITE}research.html\"/>\n"
            f"  <link rel=\"self\" type=\"application/atom+xml\" href=\"{SITE}feed.xml\"/>\n"
            f"  <icon>{SITE}assets/favicon.svg</icon>\n"
            f"  <updated>{updated}</updated>\n"
            f"  <author><name>{escape(name)}</name><uri>{SITE}</uri></author>\n"
            + "\n".join(entries) + "\n</feed>\n")


def is_current():
    f = ROOT / "feed.xml"
    return f.exists() and f.read_text() == build()


if __name__ == "__main__":
    if "--check" in sys.argv:
        sys.exit(0 if is_current() else 1)
    (ROOT / "feed.xml").write_text(build())
    print("wrote feed.xml")
