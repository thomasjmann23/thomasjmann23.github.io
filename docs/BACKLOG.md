# Backlog

Pick from the top unless yesterday's log suggests something better. Rotate categories. Remove items when done. When this runs low, research (award-winning portfolios, new CSS/browser features) and add ideas.

## Up next
1. **Content (blocked: the daily run can only read this repo, not the project repos):** each project detail page could show "What I'd do next" or "What it taught me", only from what the repo shows.
2. **Project showcases:** a similar replay for another project (e.g. the SBA FOIA analyzer), only if its repo supports the steps shown.
3. **SEO/social:** when the next study lands, check its auto-drawn card (`assets/og/r-<id>.png`) still reads well; if a title is very long, consider a shorter `shortTitle` field for the card. Also check the study page itself at 1440×900: since 12-31 study titles are 36–80px, so title, summary and the start of the text should share the first screen.
4. **SEO/social:** when a study lands, confirm it appears in the research page's ItemList and gets its breadcrumb (both automatic from index.json; just check the JSON-LD dump), and in `feed.xml` (run `tools/make_feed.py`; check.py catches a stale feed).
5. **Performance:** weekly Lighthouse run on home and a study (last 01-01, live: home 99/100/100/100, projects and research all 100; due 01-08). Run it behind a gzip server (Pages gzips; `http.server` does not). When a new study lands, scan its text for characters outside the core font ranges (see `tools/subset_fonts.py`).

6. **Research (idea):** the research page could let readers filter studies by topic (tags already on each row), reusing the projects filter's FLIP reorder; only worth it once there are more studies than fit in two screens.

## Questions for Thomas
- The site now offers a one-page PDF résumé built from the site's data. Happy with it as your public CV, or would you rather it link to a version you maintain?
- Any numbers you can share publicly for the email triage system or credit memo pipeline (time saved, accuracy, adoption)?
- Spanish: resume says B1, GitHub profile says B2. Which, and should it be on the site?
- Feature the Legal Interpreter NLP project (Streamlit app on your old profile)?
- Headshot or personal photo? Only if you provide one.
- When the lockdown ends: which repos go public again, and should project pages link them?
- Personal brand direction: any name, wordmark, colours or tone you want the site to follow?

## Parked
- Custom domain (costs money).
- GitHub Pro to serve Pages from a private repo (costs money; and Pages sites are public anyway).
