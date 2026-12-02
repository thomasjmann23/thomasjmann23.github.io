# Research section: how to publish a study

Another agent (or Thomas) publishes research to this site. The site picks it up automatically: no HTML changes needed.

## Files
```
research/
  index.json                 list of studies (the site reads this)
  <id>/index.md              the article, in Markdown
  <id>/<images or data>      optional assets referenced from the article (relative paths)
```

## index.json
```json
{
  "items": [
    {
      "id": "llm-credit-memo-accuracy",
      "title": "How accurate are LLM-drafted credit memos?",
      "date": "2026-11-15",
      "status": "Complete",
      "kind": "lending",
      "summary": "One or two sentences shown on the card and under the title.",
      "tags": ["Credit", "LLMs", "Evaluation"],
      "file": "research/llm-credit-memo-accuracy/index.md"
    }
  ]
}
```
- `id`: lowercase letters, digits and hyphens; unique; stable (it's in the URL `research.html?id=<id>`).
- Newest first. `status` is free text, e.g. "Complete", "In progress", "Working paper".
- `kind` is `"lending"` (the automatic lending and SBA studies) or `"thought"` (Thomas's own papers, written on demand). Always set it. An entry without it counts as lending, and `tools/check.py` fails on any other value.
- `tags` are shown on the card and become the Topic filter on `research.html`. Reuse an existing tag spelling (look at the current index) before inventing a new one; use Title Case for short names ("Fair lending") and keep to 3 to 6 tags per paper.
- `file` is a path relative to the site root.

## The Research page
`research.html` shows every paper as a ledger and filters it two ways: **Kind** (All papers, Lending & SBA, Thought papers) and **Topic** (every tag in use, most used first). The filters also read `?type=lending|thought` and `?tag=<tag>` so a filtered view can be linked. Each card and article carries a kind label (accent colour for thought papers). No HTML change is needed when a paper is added: it appears in the right lane from its `kind` and `tags`.

## Thought papers
A thought paper is an argued essay in Thomas's name, so the rules differ from the automatic studies:
- Written only on request, from a brief in `docs/RESEARCH_QUEUE.md` or one given in the request. Never picked by the automatic task.
- The thesis and structure come from the brief. Do not change the argument; research supports it and the paper presents the opposing view fairly.
- First person is fine when the brief calls for it. Do not invent experiences, employers, results or opinions of Thomas that are not in the brief or the site's sources.
- Open the PR but do **not** merge it. Thomas reviews, then asks for the merge. Set `status` to "Draft" until then and "Complete" on merge.
- The same sourcing rules apply (primary sources first, every claim stated by a source, short quotes only), and the paper discloses any involvement of an AI system in the work it discusses.

## Article Markdown
- Standard Markdown (rendered with `marked`, sanitised with DOMPurify, so no scripts or iframes).
- Start with the body; the page already shows title, date and summary. Use `##` and `###` for sections.
- Tables, code blocks, blockquotes and images work. Image paths are relative to the site root (e.g. `research/<id>/chart.svg`). Prefer SVG or compressed PNG/WebP; keep each study's assets under ~500 KB.

## Rules
- Same content rules as the rest of the site (`docs/DAILY_INSTRUCTIONS.md`): true, no confidential employer or client data, no personal info beyond what's allowed.
- After adding or removing a study, or changing its images, run `python3 tools/make_sitemap.py` and `python3 tools/make_figures.py`, so `sitemap.xml` lists it and `research/figures.json` holds each image's size (figures then reserve their space while loading). `check.py` fails if either is stale.
- Publish through a PR to `main`. Run `python3 tools/check.py` and open `research.html?id=<id>` in the screenshots before merging.
- After merging, republish the private preview (`python3 tools/build_preview.py`, which includes research Markdown files).
