# Iteration log

Newest first. One entry per run.

## 2027-01-02 — Asking for more contrast gets more contrast
- **Category:** accessibility
- **Problem:** the site handled Windows forced colours but ignored `prefers-contrast: more` (macOS "Increase contrast" and similar settings). Readers who ask their system for more contrast still got the quiet tones: muted and faint small print, 14%-alpha hairlines that barely read as rules, the paper grain over the text, and 70%-opacity labels.
- **What:** one `@media (prefers-contrast: more)` block at the end of `style.css`. It overrides the palette variables for light and dark (system and explicit theme): muted/faint text pulled toward ink (light #2e3238/#363a41, dark #cfd0d4/#c3c5ca, 9:1+), hairlines at 50%/75% (light) and 45%/70% (dark) so rules reach 3:1, a deeper cobalt pen and deeper status colours, no paper grain, full-opacity button meta and command-menu hints, 3px focus rings, link underlines in the text colour. Nothing changes for everyone else. No claims about Thomas added.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/70.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright with `contrast: more` on home, work, projects, a project, research and a study, 1440/390, light/dark: the media query matches and the new variables apply; axe-core 4.10.2 (WCAG 2.2 AA + best practice): 0 violations except the lab's known mid-fade flags on home (pass at rest, see 12-24). Screenshots reviewed (light work, dark home): still stone paper and ink, just firmer. Nothing new is interactive or animated. Lighthouse not run (CSS under a media query only; weekly run due 01-08).
- **Preview:** not republished (optional).
- **Suggested next:** motion & transitions or SEO/social; backlog items 1–2 stay blocked (project repos unreadable from these runs).

## 2027-01-01 — A study ends by pointing to the next one
- **Category:** content & story (with motion)
- **Problem:** a study was a dead end. After 20+ minutes of reading and the sources list, the page just stopped at the footer: the only way on was scrolling back up to "All research" or the nav, even though the nine studies share topics (seven are on AI in lending and small business). Project pages already end with Previous/Next; studies had nothing.
- **What:** `keepReading()` in `site.js` adds a "Keep reading" block under each study, built with the text when it loads (so nothing moves): the two studies that share the most tags with it (ties: newest first), as two ruled entries like the project pager, each with its file number and date (mono), the title (widens on hover/focus) and "Also on …" naming the shared topics, all from `research/index.json`. Opening one morphs its title into the next study's heading: on `pageswap` that title gets the study's `r-<id>` view-transition name and the current heading gives its name up (both restored afterwards, so a back/forward-cache page starts clean), and the word reveal is skipped for that arrival like it is from the list. One column on phones; hidden in print. No claims about Thomas added.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/69.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. axe-core 4.10.2 (WCAG 2.2 AA + best practice) on home, work, projects, a project, research, a study and a filtered projects page, 1440/390, light/dark: 0 violations. Playwright: the fair-lending study offers No. 06 and No. 05 (3 shared tags each); clicking one runs a view transition with exactly one named title (`r-<id>`), the new heading keeps its name, no word reveal, Back restores the original names; a direct load still plays the word reveal; no console errors. Screenshots at 1440 light, 1024, 390 dark and mid-morph reviewed. Links are plain anchors (Tab, Enter, global focus ring); reduced motion turns the morph and the widening off (global rule). Weekly Lighthouse (live, mobile): home 99/100/100/100, projects and research 100 in all four; next due 01-08.
- **Preview:** not republished (optional).
- **Suggested next:** accessibility or SEO/social; backlog items 1–2 stay blocked (project repos unreadable from these runs).

## 2026-12-31 — A study's title leaves room for the study
- **Category:** design polish
- **Problem:** study pages set their title with the same style as a project name (up to 112px, 122% wide). Project names are one or two words; study titles are 55–92 character sentences, so on a 1440×900 screen every study title ran 4–6 lines, the summary was cut off at the bottom and the text began 820–1020px down, below the fold. On phones the longest titles ran 6 lines.
- **What:** one class and one CSS rule. Study titles (`h1.study`) are set at 36–80px (5.6vw), 112% wide, line-height .94, at most 16em wide; project titles are unchanged. Print, the phone width rule and the card ⇄ page morph are unchanged (the rule uses `:where()`, so print's 34pt still wins). No claims about Thomas added.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/68.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright over all nine studies: at 1440 titles now 2–4 lines and the text starts 570–720px down (was 822–1024), so title, summary and the first lines of the study share the first screen; at 1024 2–4 lines (body 495–603px, was 609–804); at 390 3–5 lines (body 530–622px, was 563–667). Screenshots at 1440/1024/390 reviewed. Nothing new is interactive or animated; the word reveal and reduced-motion behaviour are unchanged. Colours unchanged (ink on paper). Lighthouse not run (one CSS rule; weekly run due 01-03).
- **Preview:** not republished (optional).
- **Suggested next:** performance (weekly Lighthouse due 01-03), or backlog #6 (motion: projects filter moves cards).

## 2026-12-30 — The command menu's selection slides like a ruler
- **Category:** motion & transitions
- **Problem:** the command menu (⌘K, /, the search button) was the one panel on the site with abrupt motion: the selected row's ink block jumped from row to row as you arrowed or hovered, the menu vanished instantly on Escape or a click outside, and its backdrop snapped on and off.
- **What:** CSS plus a few lines in `setupPalette()`. The selection is now one ink bar (`ul.pen::before`) that slides between rows (transform/height, .22s ease-out) like a ruler moved down a ledger; `site.js` sets `--y`/`--h` from the selected row, and the bar jumps without sliding when the list is redrawn (typing, opening, resize), so it never flies across a new result list. Rows' text colour cross-fades with it. The menu now leaves the way it arrives (a short lift and fade, faster on the way out) and the backdrop fades in and out (`@starting-style`, `overlay`/`display` allow-discrete). A command that runs closes it at once, so a page change or the theme wipe never captures a half-faded menu. Without JS positioning the rows still fill themselves as before; under reduced motion everything is instant (global rule). No claims about Thomas added.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/67.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright on home (1440 light, 390 dark, reduced motion) and work (390): bar sits exactly on the selected row at rest (offsetTop/height match, incl. a two-line row at the bottom of a scrolled list), is mid-slide 60 ms after arrowing (reduced motion: already there), snaps to the first row on typing; Escape fades the menu out (opacity .82 at 50 ms, then display none; reduced motion: instant) and focus returns; running "Toggle theme" closes it instantly; no console errors. Mid-slide and settled screenshots reviewed. Keyboard unchanged (arrows, Home/End, Enter). Contrast unchanged (same ink/paper pair as before). Lighthouse not run (CSS/JS of one dialog; weekly run due 01-03).
- **Preview:** not republished (optional).
- **Suggested next:** performance (weekly Lighthouse due 01-03), or design polish.

## 2026-12-29 — The star and the knight are drawn, not borrowed
- **Category:** design polish
- **Problem:** the career page still typed two symbols the site's fonts don't have: the "★" on the 2023 Rookie of the Year badge and the "♞" before the chess line. Neither glyph is in Archivo or Plex Mono (core or ext), so each fell back to whatever system face the reader has, which on some systems is an emoji-style symbol (the design rules ban emoji markers). The chess line itself, one of the things that makes the site feel like Thomas, sat as an unlabelled 15px muted footnote under the skills.
- **What:** `site.js` gets `MARKS` + `mark()` beside the drawn arrows: a star and a knight, 16px-grid line drawings in the same pen (currentColor stroke, round joins), `aria-hidden`. The award badge uses the star (screen readers now hear just "2023 Rookie of the Year"). The extras list becomes an "Outside work" entry ruled like the skill groups: mono label (h3, names the list), the cobalt knight in the margin, "St Andrews Chess Society, Team Lead:" in ink and the result in the muted tone (the line is split at its colon; the text is unchanged from resume.json). No claims about Thomas added.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/66.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright on work at 1440/390, light/dark: no console errors, text reads the same as resume.json; badge and Outside work screenshots reviewed at 3x. Nothing new is interactive or animated (the block uses the existing scroll reveal, already off under reduced motion). Contrast unchanged pairs: ink and muted on paper (AA both themes); the knight is decorative. Lighthouse not run (a few lines of markup/CSS; weekly run due 01-03).
- **Preview:** not republished (optional).
- **Suggested next:** motion & transitions or performance (weekly Lighthouse due 01-03).

## 2026-12-28 — Studies can be followed by feed
- **Category:** SEO/meta/social
- **Problem:** the research section gains a study every few days, but there was no way to follow it: no RSS/Atom feed, no `rel="alternate"` for feed readers or aggregators to discover, so a reader who liked one study had to remember to come back.
- **What:** `tools/make_feed.py` writes `feed.xml`, an Atom 1.0 feed of every study from `research/index.json` (title, summary, date, tags as categories, link to the canonical study page; feed date = newest study). Every page's head (incl. 404) gets `<link rel="alternate" type="application/atom+xml">`, and the speculation rules skip `/feed.xml` so hovering the link doesn't prerender XML. The research page head gets one quiet mono line: an "Atom feed" link (cobalt underline) and "New studies, in your reader". `check.py` fails if the feed is stale; DAILY_INSTRUCTIONS and RESEARCH_CONTRACT tell both agents to re-run it with the sitemap. No claims about Thomas added.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/65.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. feed.xml parses as XML and with feedparser (not bozo, 9 entries, categories read). Playwright on research at 1440/390, light/dark: the head link resolves to feed.xml (served 200), the feed link is reachable by Tab with the cobalt focus ring, no console errors. Contrast: link ink on paper (light 14.3:1, dark 14.6:1); note text 4.8:1 light, 5.8:1 dark (AA). Screenshots reviewed. Lighthouse not run (one line of markup per page; last 12-27 all 100).
- **Preview:** not republished (optional).
- **Suggested next:** design polish or motion & transitions.

## 2026-12-27 — Every claimed skill leads to its evidence
- **Category:** interactivity (content & story angle)
- **Problem:** on the career page the skills were plain text: each job's skill chips and the Education & skills list made claims ("FAISS", "LLM integration") with no way to see where they were used. Project pages already linked their Stack chips to the projects list filtered by that skill, so the evidence existed but the career page never pointed to it.
- **What:** `site.js` gets a shared `skillCounts()` (projects + private work, the same count the projects filter uses) and `skillHref()`. On the career page, a job's skill chip that at least one project uses is now a link to `projects.html?skill=…`; in Education & skills, each such skill links there with a small mono count beside it, like a footnote reference ("FAISS 2"; screen readers hear "FAISS 2 projects"). Skills no project shows (AI governance, Credit underwriting, Docker, …) stay plain text, so nothing links to an empty filter. Linked chips now sit flush with plain ones (`.chips > li:has(> a.chip)` is a flex box), which also tidies the project page's Stack row; linked chips get a currentColor border on hover. Gave the weekly Lighthouse run first (due 12-28): live home, work, projects, research and the featured study all 100/100/100/100, so no performance change was needed. No claims about Thomas added.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/64.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright on work at 1440/390, light/dark: 22 skill links, 17 plain skills, every link lands on the projects page with that filter applied (Enter on a focused link works; Python shows "11 of 11 projects"), no console errors; axe-core 4.10.2 (WCAG 2.2 AA + best practice): 0 violations in all four. Accessible names checked ("Python 11 projects"). Chip rows measured: all chips in a job and on a project page share top and height. Skills list screenshots (hover, phone dark) and job chips reviewed. Lighthouse live: see above.
- **Preview:** not republished (optional).
- **Suggested next:** SEO/social or design polish. Project repos can't be read from these runs (session is scoped to the site repo), so backlog #1–#2 stay blocked until that changes.

## 2026-12-26 — Pages slide the way you're going
- **Category:** motion & transitions
- **Problem:** every page change slid the same way (old page out to the left, new page in from the right), whether the reader went forward, clicked up from a project to the list, or pressed Back. Going back looked like going forward, so the transitions carried no sense of place.
- **What:** the site now has a spatial model: pages sit left to right in nav order (Home, Work, Projects, Research), each project or study page just right of its list. On `pagereveal`, `site.js` adds a `back` view-transition type when the reader moves left, goes up a level, or traverses back through history (Navigation API entry indexes); `style.css` mirrors the root slide for that type (old page leaves to the right, new page arrives from the left). Forward moves are unchanged, the card ⇄ detail morph is untouched, and unknown pages (404) keep the default. Reduced motion still turns all transitions off; browsers without types fall back to the forward slide. No claims about Thomas added.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/63.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright reading the active types and the running root animation on each navigation: home→projects and projects→project forward (`vt-in`); project→projects, projects→work and history Back get `back` (`vt-in-back`); history Forward is forward again; no console errors. Mid-transition screenshot (research→work) reviewed. Lighthouse not run (a few lines of JS/CSS; weekly run due 12-28).
- **Preview:** not republished (optional).
- **Suggested next:** performance, backlog #5 (weekly Lighthouse due 12-28), or content (backlog #1).

## 2026-12-25 — A wrong address lands on a page that helps
- **Category:** interactivity (with SEO hygiene)
- **Problem:** the site had no `404.html`, so any mistyped or outdated link (an old `/projects/...` path, a share link with a typo) fell through to GitHub's generic grey 404: no nav, no theme, no way back, and nothing that looked like Thomas's site.
- **What:** a new `404.html` (GitHub Pages serves it for every missing path, at any depth). It shares the site's nav, footer, theme and command menu, and sets `<base href="/">` so styles, fonts, resume.json and links resolve from the root wherever it's served; it is `noindex`, with no canonical. The page reads like a file search that came back empty: "Nothing on file.", a mono record (Requested: the path asked for; Result: NO RECORD), then the four sections as a ruled list whose titles widen on hover/focus. `renderNotFound()` in site.js offers "Did you mean …?" when the address shares words with a project or study id, and the search button opens the command menu already filtered by those words (only words the site contains, so it never opens on "no matches"). Command menu search now matches every word in any order instead of the exact phrase. Because of `<base>`, in-page `#` links (the skip link) are kept on the page by a small handler. `check.py` now also checks the 404 page. No claims about Thomas added.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/62.
- **Checks:** tools/check.py all pages (now incl. 404) at 1440/390: ALL CHECKS PASSED. Playwright with a server that falls back to 404.html like Pages: `/projects/sec-filing/old-link.html` renders in light and dark at 1440 and 390 with no console errors or overflow, suggests SEC Filing Analyzer, the search opens with "sec filing" (3 results), the skip link focuses main without leaving the page, and list links navigate; `/zzqq` shows no guess and a plain "Search the site"; `/r/ai-forged` suggests the matching study. Screenshots reviewed. Lighthouse on 404.html (local, no gzip): performance 95, accessibility 100, best practices 100, SEO 63 (expected: the page is noindex on purpose).
- **Preview:** not republished (optional; the preview has no 404 route).
- **Suggested next:** weekly Lighthouse on home and a study (due 12-28), or motion & transitions.

## 2026-12-24 — Washed rows keep their small print readable
- **Category:** accessibility (backlog #5)
- **Problem:** axe on home had flagged 1–3 colour-contrast nodes in the lab. Sampling axe 40 times over the demo's cycle (light and dark, 1440) showed the `.to`, `.verdict` and fyi `.f` flags were only caught mid-fade (opacity transitions); at rest all three pass. But a real failure showed up once a message was selected or hovered: in dark mode the faint sender line (#8d9097) on the cobalt wash is 4.46:1, just under AA. The same pairing (faint text on `--accent-wash`) also appears on pinned or hovered 8-K alerts and on the lit chunk in the project retrieval replay (light page background: 4.26:1).
- **What:** one CSS rule: while a row is washed (lane item hovered or selected, alert pinned or hovered, chunk lit) its faint small print uses the muted tone instead (5.4–6.4:1 in both themes). Nothing else changes; no claims about Thomas added.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/61.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. axe-core 4.10.2 colour-contrast on home with demo paused, a lane item selected and hovered, and an 8-K alert pinned and hovered, light and dark: 0 (dark selected/hovered lane was 2 nodes). Project replay with a chunk lit, light and dark: 0. Settled home at 3, 9 and 20 s, 1440/390, light/dark: 0. Dark lane crop and home screenshots reviewed. Lighthouse not run (one CSS rule; weekly run due 12-28).
- **Preview:** not republished (optional).
- **Suggested next:** motion & transitions or SEO/social; weekly Lighthouse due 12-28.

## 2026-12-23 — Study summaries read at a comfortable measure
- **Category:** design polish
- **Problem:** each study page showed its summary (a 300–360 character paragraph) with the same style as a project's short tagline: 38px condensed cobalt running the full 1200px width, about 110 characters a line, so the first thing a reader met under the title was a wall of display text that ended on a stray "be found." Elsewhere, intro paragraphs could end on a single word ("…for how it / works.").
- **What:** CSS plus one class. Study summaries get a `dek` class: 20–28px (was 24–38px), at most 30em wide (840px on desktop, about the prose column), lines balanced to even length, 6px more air under the title; print sets it at 12.5pt. Project taglines are unchanged. All paragraphs get `text-wrap: pretty`, so they avoid one-word last lines. Colours unchanged (cobalt on paper 5.8:1, dark 8.0:1, AA even at 20px). No claims about Thomas added.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/60.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright over all nine studies at 1440, 1024 and 390, light and dark: summaries 3–4 lines on desktop, 5–7 on phones, no horizontal overflow, no console errors. Screenshots reviewed (study light/dark/1024/phone, projects intro, work). Lighthouse not re-run (a few CSS rules; weekly run due 12-28).
- **Preview:** not republished (optional).
- **Suggested next:** accessibility, backlog #5 (re-run axe on the home lab after the demo settles), or motion.

## 2026-12-22 — Card links are named by the title they show
- **Category:** accessibility (backlog #5)
- **Problem:** Lighthouse flagged "label-content-name-mismatch" (WCAG 2.5.3 Label in Name). axe-core 4.10.2 confirmed it on every card at 1440 and 390: 3 on home, 7 on projects and 9 on research. Each card was one big link named only by its title (`aria-labelledby`) while it showed the tagline, steps, summary and chips too. So a voice-control user saying "click" plus the words they saw could miss the link.
- **What:** the cards now use the "stretched link" pattern. Each card is an `<article>`, the title inside its `h3` is the link, and the link's `::after` covers the whole card, so the full card is still one click target. The link's name is now exactly its visible text. The tagline and summary still describe it (`aria-describedby`), and on research the file number, date and status do too. The cobalt focus ring stays on the card (`:has(.card-link:focus-visible)`) and the title still widens on focus. Headings are no longer inside links, so heading navigation reads cleanly. View-transition morphs are unchanged. No visual change, no claims about Thomas added.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/59.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. axe label-content-name-mismatch: 0 on all pages at 1440/390 (was 19 nodes per width). Full axe (WCAG 2.2 AA + best practice) on home/projects/research in light and dark: projects and research 0. Home shows 1–3 color-contrast nodes inside the live lab demo, caught mid-fade, which this change doesn't touch (see backlog). Playwright: clicking a card's summary or a study's date opens the right page; Tab lands on the title link, the card shows the cobalt ring, and Enter opens the project; no console errors. Screenshots reviewed. Lighthouse not re-run (markup only; weekly run due 12-28).
- **Preview:** not republished (optional).
- **Suggested next:** accessibility follow-up or design polish. Check whether the home lab's contrast flags are only mid-animation states (axe after the demo settles); fix if any persist.

## 2026-12-21 — Studies that cite regulations stop fetching the extended font
- **Category:** performance (backlog #5, weekly Lighthouse run)
- **Problem:** the weekly Lighthouse run showed the featured study with the site's longest request chain: it downloaded the 39 KB `archivo-ext.woff2`. A scan of every page's rendered text showed why: it cites regulations (`§1002.9`, 29 times) and uses `¶` twice, and both characters were only in the extended subset. So the whole file loaded for two glyphs, and the `§`s swapped font late.
- **What:** `§` (U+00A7) and `¶` (U+00B6) move from EXT to CORE in `tools/subset_fonts.py` (Archivo and Plex Mono), fonts regenerated from the pinned Fontsource 5.3.0 packages, and the `unicode-range` lines in style.css changed to match. Each new core file is the old one plus exactly `§¶` (cmaps compared), and Archivo keeps both axes. No visual change, no claims about Thomas added. Tried and dropped: preloading the Plex Mono cores. Fonts settled 0.27 s sooner but the page reveal didn't move (it waits on resume.json by then).
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/58.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Featured study at 390px (150 ms latency, 1.6 Mbps, median of 7): last font 1281 ms (was 2810), font bytes 63.5 KB (was 99.6). Other pages +1.8 KB. No page fetches any `-ext` file now, and CDP shows the `§` paragraph renders entirely in Archivo. Lighthouse mobile, live before the change: home/work/projects/project 100 in all four categories, study 99/100/100/100. Behind a local gzip server the study is 96 before and after (the ext font was never on the LCP path).
- **Preview:** not republished (optional).
- **Suggested next:** accessibility. Lighthouse flags "label-content-name-mismatch" on the home and projects project cards (`aria-labelledby` names only the title while the card shows more text, WCAG 2.5.3 Label in Name). Check whether the accessible name starts with the visible title and fix it if not.

## 2026-12-20 — Wide study tables can be scrolled by keyboard
- **Category:** accessibility
- **Problem:** an axe-core audit (WCAG 2.2 AA + best practice, every page, 1440/390, light/dark) found one issue: on phones the comparison tables in eight of the nine studies are wider than the screen and scroll sideways, but a keyboard user could not reach them to scroll, so the right-hand columns were out of reach. The tables were also set to `display: block` to make them scroll, which can strip table semantics for screen readers.
- **What:** `scrollTables()` in `site.js` wraps each study table in a `.table-scroll` box that does the sideways scrolling, so the table stays a real table. While a box overflows it becomes a named region with one tab stop ("Table 1: Comparison, scrolls sideways", named from the nearest heading), and arrow keys scroll it; when it fits (every table on desktop) it is a plain box with no tab stop. A ResizeObserver keeps this right on rotate/resize. Focus ring is the site's cobalt outline. Print keeps tables at full width. No visual change at rest, no claims about Thomas added.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/57.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. axe-core 4.10.2 on all six page types, 1440/390, light/dark: 0 violations (was 1 serious). Playwright over all nine studies: at 1440 no table gets a tab stop; at 390, 10 overflowing tables get one, every box's tab stop matches whether it overflows; ArrowRight scrolls a focused table; layout shift 0; no console errors. Focus ring checked in light and dark phone screenshots. Lighthouse not re-run (a few lines of JS/CSS; weekly run due 12-22).
- **Preview:** not republished (optional).
- **Suggested next:** performance, backlog #5 (weekly Lighthouse due 12-22).

## 2026-12-19 — A pen runs along each project step
- **Category:** motion & transitions
- **Problem:** the career page draws its roles in with a scroll-driven cobalt pen, but the "How it works" steps on project pages, the part a technical reader studies, sat completely still, so the two halves of the site moved differently.
- **What:** CSS only. Each pipeline step on a project page has its own view timeline: as it scrolls in, a 2px cobalt stroke runs along its top rule and then settles back to the ink hairline, and the step title opens from condensed (80%) to its full width (112%), the same width-axis gesture as the career roles. The range is the step's entry, so a step fully on screen is finished and nothing waits half-drawn at rest; content is never hidden. Under reduced motion, in print and in browsers without scroll timelines, the stroke never shows and titles sit at full width. No claims about Thomas added.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/56.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright on all 7 project pages at 1440 and 390, scrolling top to bottom: layout shift 0 (the width change never rewraps a title), no console errors; computed styles show steps on screen at load finished (stroke gone, titles 112%) and steps below the fold animating as they enter. Screenshots reviewed light and dark. Lighthouse not re-run (a few CSS rules; weekly run due 12-22).
- **Preview:** not republished (optional).
- **Suggested next:** performance, backlog #5 (weekly Lighthouse due 12-22), or accessibility.

## 2026-12-18 — Career dates stay beside the role
- **Category:** design polish
- **Problem:** on the career page the First Bank of the Lake entry runs well over a screen on desktop (three-step story, seven highlights, chips), but its dates and place sat only at the top of the left column, so after the first scroll the column was empty and the reader lost which job and period they were reading.
- **What:** one CSS rule: on screens wider than 960px the date/place column of each job is `position: sticky` (top 92px, just under the nav), so it stays beside the role until the next job's ink rule pushes it away, like the header column of a credit file. Single-column layouts (≤960px) and print keep it static. No JS, no motion, no claims about Thomas added.
- **PR:** see the PR for daily/2026-12-18-sticky-dates.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED (work CLS 0.000). Playwright at 1440 light and 1024 dark: the column holds at 92px from mid-entry to the end of the First Bank entry and releases at the next rule; at 390 it stays static; no console errors. Screenshots reviewed. Lighthouse not re-run (one CSS rule; last run 12-15, weekly run due 12-22).
- **Preview:** not republished (optional).
- **Suggested next:** motion or accessibility; weekly Lighthouse due 12-22.

## 2026-12-17 — Search engines see how the site fits together
- **Category:** SEO/meta/social preview
- **Problem:** only home (Person), project pages (CreativeWork) and studies (Article) carried structured data. Nothing told a search engine that a study sits under Research, that the Projects and Research pages are lists of those items, or that the career page is Thomas's profile, so results could show bare URLs instead of a "Home › Research › …" trail.
- **What:** JSON-LD built in `site.js` from resume.json and research/index.json (no hand-written facts): a BreadcrumbList on every project and study page (Home › Projects/Research › item); a CollectionPage with an ItemList of the public projects on projects.html and of the studies on research.html (in page order, each with its URL); a ProfilePage on work.html whose main entity is the existing `#person`; a WebSite entry on home that names the same person as author and publisher. Not-found detail pages get none. No visual change, no claims about Thomas added.
- **PR:** see the PR for daily/2026-12-17-structured-data.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright dump of every page's JSON-LD: home Person + WebSite, work ProfilePage, projects CollectionPage (7 items), research CollectionPage (9 items), project and study pages CreativeWork/Article + 3-step breadcrumbs with absolute URLs, `?id=nope` pages none; all parse; no console errors. Lighthouse not re-run (a few lines of JS; last run 12-15).
- **Preview:** not republished (optional).
- **Suggested next:** design polish or motion (neither run since 12-13); weekly Lighthouse due 12-22.

## 2026-12-16 — The skill filter keeps its place in the address
- **Category:** interactivity (backlog #4 dropped: the work page's career story already draws a cobalt pen down the roles on scroll, shipped earlier, so a second hairline would repeat it)
- **Problem:** project pages link each skill chip to `projects.html?skill=…`, and the Projects page applies that on load, but pressing a skill pill never touched the address. Reload, Back from a project, or a copied link dropped the filter, and arriving from a chip then pressing "All" left the old `?skill=` in the address.
- **What:** each pill press now updates `?skill=` with `history.replaceState` ("All" removes it), so the address always matches what's shown. Replace, not push, so Back still leaves the page in one step. The canonical link stays the bare `projects.html`. Wrapped in try/catch so the sandboxed preview just keeps the filter in memory. No visual change, no claims about Thomas added.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/53.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright at 1440: RAG then Python gives `?skill=Python` with history length unchanged; reload restores Python and its status line; opening a project then Back returns to `?skill=Python` with Python pressed; "All" clears the parameter; Enter on a focused pill updates it; canonical unchanged; no console errors. Lighthouse not re-run (a few lines of JS; last run 12-15).
- **Preview:** not republished (optional).
- **Suggested next:** design polish or SEO/social; content #1 and showcases #2 still need access to the private project repos.

## 2026-12-15 — Studies load their Markdown tools from this site
- **Category:** performance (backlog #5, weekly Lighthouse run)
- **Problem:** every study waited on a second origin (DNS + TLS to cdnjs) for marked and DOMPurify before its text could render, broke if cdnjs was down, and told another host which study was being read. Everything else on the site was already same-origin.
- **What:** marked 12.0.2 and DOMPurify 3.1.6 now live in `assets/js/vendor/`, byte-identical to the npm releases and to what cdnjs served (DOMPurify's trailing source-map comment dropped), licences alongside. `site.js` loads them from there (still started alongside the JSON, still only on study pages); `build_preview.py` copies them; the architecture note in DAILY_INSTRUCTIONS.md now says third-party libraries are self-hosted. No visual change, no claims about Thomas added.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/51.
- **Checks:** tools/check.py all pages at 1440/390, locally and on the live site: ALL CHECKS PASSED. Sanitiser still strips `<script>` and `onerror`; figures render; no console errors; article screenshots reviewed. Lighthouse (mobile, weekly run): home 97/100/100/100 on the plain local server, 100/100/100/100 behind a gzip server; study page behind the same gzip server, two runs each: main 98 and 100, TTI 2.8s/2.7s; after 99 and 100, TTI 2.0s/1.8s; LCP (the title) unchanged within noise. Live time to article text (Playwright, 150ms latency, 1.6 Mbps, 9 loads): 1676ms → 1632ms median; no third-party requests left. Note: python's http.server doesn't gzip, so local timings of text assets overstate their cost; compare behind a gzip server.
- **Preview:** not republished (optional).
- **Suggested next:** motion #3 (hairline beside the role list on work.html, scroll-driven), or design polish.

## 2026-12-14 — Phones keep the current section in view
- **Category:** interactivity (backlog #3, second half)
- **Problem:** below 1100px the studies' contents list sits above the text, so the "05 of 11 · 22 min left" line added on 12-11 was only seen at the start; once reading, a phone reader had no idea where they were or how much was left, and no quick way back to the contents.
- **What:** a one-line bar under the sticky nav on screens narrower than 1100px: section number in cobalt mono ("05/11"), the section title (condensed, truncated with an ellipsis), and minutes left ("22 min left ↑"). It appears once a section is current and the contents list has scrolled away, and hides again at the end of the text. It is a link back to the contents ("…, back to contents" for screen readers). A 2px cobalt rule under it fills section by section with the share of reading time done. It is fixed and slides out from under the nav (no slide under reduced motion), so showing it or changing its text never moves the page. It sits right after the nav in the DOM (in tab order only while shown; outside the article's entrance animation, whose transform would otherwise make a fixed bar scroll with the text). With the bar, anchors and focused content land 108px down on narrow screens instead of 80px; the nav's own controls still opt out. Hidden in print and on wide screens (which keep the sticky rail). No claims about Thomas added.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/50.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright at 390 dark/light (motion and reduced motion), 800 and 1440 over two studies scrolling top to bottom: layout shift 0 (0.0001 under reduced motion), the bar steps through every section at 390/800 and never shows at 1440; bar sits at 61px under the nav; Tab from the last nav control reaches it with the focus ring and the page does not move; Enter lands the contents heading clear of the nav and the bar hides; theme toggle keeps scroll position; no console errors. Screenshots reviewed (390 dark, focus state, 800 light). Text colours are existing pairs (accent, ink, muted on --bg). Lighthouse not re-run (a few lines of JS/CSS; last run 12-10, weekly run due next).
- **Preview:** not republished (optional).
- **Suggested next:** Lighthouse weekly run plus a non-interactivity category: SEO/social #4 or performance; content #1 and showcases #2 still need access to the project repos.

## 2026-12-13 — Pages print like a filed report
- **Category:** design polish
- **Problem:** printing (or "Save as PDF") a study, project or the career page used the screen theme: in dark mode the text printed pale grey on white and the research figures kept their dark palette. The back link and "Copy link" printed, the hero name on home printed with its letters spread apart (the pointer effect's per-letter boxes are sized for the screen), entrance animations could freeze mid-way, and headings could be stranded at the foot of a page. A 30-minute study came to 27 A4 pages.
- **What:** a print stylesheet that treats each page as a document: ink on white whatever the screen theme (the dark tokens are overridden in print; research figures' dark palette now applies on screen only), no nav, lab, back link, share button or motion, A4 with 16mm margins, print-sized type for studies (10.5pt body), headings kept with their text, figures, tables and pipeline steps not split across pages, and a running foot in Plex Mono with the page's own address (from its canonical link, set by `printUrl()` in `site.js`) and "page / pages", using CSS page-margin boxes. The contents list prints as the study's index. The study now prints in 21 pages. No screen change, no claims about Thomas added.
- **PR:** see the PR for daily/2026-12-13-print-like-a-file.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright PDFs of home, work, a project and the newest study in light and dark system themes and with the toggle set to dark: computed text is ink (#16181c / #3d4148) on white in every case, figure text is ink in print and stays light-on-dark on screen; pages reviewed as images (running foot, page counts, hero name, stat figures, figure page). Lighthouse not re-run (print-only CSS and a few lines of JS; last run 12-10).
- **Preview:** not republished (optional).
- **Suggested next:** interactivity #3 (phone "current section" bar) or motion; content #1 and showcases #2 still need access to the project repos.

## 2026-12-12 — The 8-K feed is one tab stop
- **Category:** accessibility (backlog #5)
- **Problem:** every alert in the 8-K demo had two tab stops (the alert and its Pin button), so with 6–14 alerts a keyboard reader pressed Tab 12–28 times to get through or past the feed.
- **What:** the feed is now one tab stop (roving tabindex), the same pattern as the inbox lanes. Tab lands on the last control visited, or (before any visit) the top visible alert; Up/Down move between visible alerts in the same column, Left/Right between an alert and its Pin, Home/End jump to the first/last visible alert. Enter/Space open the reason or pin as before, and focus follows a pinned row to the top. The stop moves to the top visible alert if its row is filtered out or trimmed by the ticker. The feed is described by a visually hidden hint ("One tab stop: up and down arrows move between alerts, left and right between an alert and its Pin button."). No visual change, no claims about Thomas added.
- **PR:** see the PR for daily/2026-12-12-feed-one-tab-stop.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright at 1440 light / 390 dark: exactly one feed control has tabindex 0 before, during and after ticks and after filtering; Tab from the last filter lands on the top alert, the next Tab leaves the feed; arrows, Home/End and Enter on Pin behave as above; no console errors. Focus ring checked in the phone dark screenshot. Lighthouse not re-run (a few lines of JS; last run 12-10).
- **Preview:** not republished (optional).
- **Suggested next:** a non-interactivity category: content #1 or showcases #2 if repo access allows, otherwise design polish or SEO. Interactivity #3 (phone "current section" bar) after that.

## 2026-12-11 — The contents rail says where you are
- **Category:** interactivity (backlog #3, first half)
- **Problem:** the studies run 18–30 minutes, but nothing told a reader how long one was, or how far through they were.
- **What:** a mono line under "Contents" gives the length at rest ("11 sections · 30 min read") and, once a section is current, the position and what is left ("05 of 11 · 22 min left"; "end of text" in the sources). Minutes are counted from the article's own words at 230 a minute; a section titled Sources/References counts as zero, since nobody reads a reference list through. The line is a fixed single line (nowrap, tabular figures), so updates never re-wrap the list. It updates with the existing current-section logic, so it costs no extra scroll work. It is a plain paragraph, not a live region, so screen readers hear it once with the contents, not on every scroll. No claims about Thomas added.
- **PR:** see the PR for daily/2026-12-11-contents-progress.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright over all 9 studies at 1440 light and the first 3 at 390 dark, scrolling top to bottom: the line steps through every section, layout shift 0 on each, line never clipped, no console errors. Rail screenshots reviewed (1440 light, 390 dark). Text colour is the existing --muted on the page background. Lighthouse not re-run (a few lines of JS/CSS; last run 12-10).
- **Preview:** not republished (optional).
- **Suggested next:** the second half of #3, a compact sticky "current section" bar on phones (the list sits above the text there, so the new line is only seen at the start), or project showcases #1/#2.

## 2026-12-10 — The inbox lanes are one tab stop
- **Category:** accessibility (backlog #5)
- **Problem:** every filed message in the inbox demo was its own tab stop (7–8 of them), so a keyboard reader had to Tab through all three lanes to reach the "Disagree? Move to" buttons, or to leave the demo.
- **What:** the three lanes are now one tab stop (roving tabindex). Tab lands on the selected message, or the last one visited, or (before any visit) the newest at the top; Up/Down move within a lane, Left/Right move to the same row in the next lane that has messages, Home/End jump to a lane's first/last. Enter/Space selects as before, and the next Tab reaches the move buttons. The stop survives the ticker: if its row is replaced by a newer copy the copy takes over, and if its row is trimmed the stop falls back to the selected or top message. The lanes are a group named "Filed messages", described by a visually hidden hint ("One tab stop: arrow keys move between messages and lanes."). No visual change.
- **PR:** see the PR for daily/2026-12-10-inbox-one-tab-stop.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright at 1440 light / 390 dark: one Tab from the inbox tab reaches the lanes; exactly one row has tabindex 0 before, during and after ticks; arrows and Home/End behave as above; Enter selects, Tab reaches "Act today", Enter moves the row and focus follows; Shift+Tab leaves the lanes in one step; no console errors. Focus ring checked in the phone dark screenshot. Lighthouse (mobile, home): 95/100/100/100 (weekly run).
- **Preview:** not republished (optional).
- **Suggested next:** interactivity #3 (contents rail "§ 5 of 11" and a phone "current section" bar), or the same roving pattern for the 8-K feed if its Tab cost is as high.

## 2026-12-09 — Studies stop nudging the page on phones
- **Category:** performance (backlog #5)
- **Problem:** two studies (lumos, td-credit-assist) logged two layout shifts each on phones (~0.021 each, 0.043 total) while reading, and on desktop two studies logged tiny shifts inside the contents rail. Attribution traced all of them to the contents list: the current section's label went `font-weight: 600`, and a bolder label is wider, so some two-line titles re-wrapped to three (or back), the list grew or shrank by one line (~20px) and on phones everything below it (the whole article) moved.
- **What:** one CSS change: the current section no longer changes weight. It is still marked by ink colour (from muted), the cobalt section number and, on wide screens, the sliding cobalt marker. A hidden bold copy to reserve the width was tried first and rejected: it left blank lines under any title whose bold version wraps longer.
- **PR:** see the PR for daily/2026-12-09-phone-study-shifts.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Layout-shift attribution over all 9 studies at 390 and 1440 while scrolling: 0 on every one (main: 0.043 on lumos and td at 390; 0.0012–0.0018 on two studies at 1440). Contents rail reviewed at 1440 light and 390 dark. No new colours or controls; link names unchanged. Lighthouse not re-run (one CSS declaration; last run 12-06).
- **Preview:** not republished (optional).
- **Suggested next:** accessibility #5 (inbox lanes as one tab stop) or interactivity #3 (contents rail "§ 5 of 11" and phone "current section" bar). Lighthouse is due a weekly run.

## 2026-12-08 — Disagree with the model in the inbox demo
- **Category:** interactivity (backlog #3)
- **Problem:** the inbox triage demo only showed the model's call. The point of the real system (and of Thomas's governance work) is that a person stays in charge of the result, and the demo gave a reader no way to overrule it.
- **What:** selecting a filed message now shows, under its reason, a small "Disagree? Move to" group with the two other lanes. Picking one moves the row into that lane with the same FLIP glide used for filing, keeps keyboard focus on it, updates both lane counts, and marks the row with a cobalt pen mark and a "You ·" prefix. The reason line (a polite live region, so it is announced) then reads "You: Hand off. The model said Act today: <reason>", so the model's call stays on the record. Moving it back to the model's lane clears the override. A newer copy of the same message now replaces older copies in any lane (not just its own), and inherits focus and selection if the reader was on it. Lanes never drop the row the reader is on. Reduced motion: no glide. Footnote and the at-rest prompt mention moving. No claims about Thomas added.
- **PR:** see the PR for daily/2026-12-08-disagree-with-model.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright at 1440 light / 390 dark: Enter on a message selects it, Tab reaches the move buttons with the focus ring, Enter/Space moves the row (focus and pressed state follow, counts update), moving back clears the mark, ticker runs on afterwards with no console errors. Screenshots reviewed. New colour pair: accent on accent wash, 5.1:1 light / 6.2:1 dark. Lighthouse not re-run (behaviour and a few CSS rules; last run 12-06).
- **Preview:** not republished (optional).
- **Suggested next:** performance #6 (phone layout shifts on two studies) or interactivity #4 (contents-rail progress). Possible follow-up: lane rows could be one tab stop with arrow keys, so the move buttons are fewer Tabs away.

## 2026-12-07 — The nav no longer throws you back up the page
- **Category:** accessibility / design polish (backlog #6)
- **Problem:** backlog #6 said toggling the theme on a long study scrolled the page up a few hundred px. It was wider than that and not the view transition: it happened under reduced motion too, on every page, at both widths, whenever anything in the sticky nav got focus (a click on the theme toggle or command-menu button, Tab onto a nav link, focus returning to the menu button). Each time the page jumped back exactly 460px. Cause: `html { scroll-padding-top: 80px }` (which keeps anchors and focused content clear of the sticky nav) also applied to the nav's own controls, which sit inside that 80px band, so the browser "scrolled them into view".
- **What:** one CSS rule, `.site-nav :is(a, button) { scroll-margin-top: -80px; }`, cancels the padding for the nav's controls only. Anchors and section links still land 80px under the nav (contents link measured at 79.7px). `check.py` gains a regression check: on a study at 1440 and 390, scroll halfway, click the theme toggle and focus a nav link; fail if the page moves more than 2px (it failed on main: 15341 → 14881 and 24147 → 23715).
- **PR:** see the PR for daily/2026-12-07-theme-keeps-place.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED (incl. the new check). Playwright over home, work, projects, research and a study at 1440/390: focusing the toggle or a nav link moved the page 0px (main: 194–460px); theme toggle with and without reduced motion keeps scrollY; Ctrl+K then Esc keeps scrollY. Screenshots unchanged. No new controls or colours. Lighthouse not re-run (one CSS declaration; last run 12-06).
- **Preview:** not republished (optional).
- **Suggested next:** interactivity (backlog #3 "disagree with the model" in the inbox demo, or #4 contents-rail progress) or performance #6 (the small phone layout shifts on two studies).

## 2026-12-06 — Research figures draw in and follow the theme
- **Category:** motion & transitions (backlog #3)
- **Problem:** the 37 study figures were static `<img>` SVGs. An `<img>` SVG only sees the system theme, so with the site's toggle set against the system (e.g. dark site, light OS) every chart stayed in the other palette; and the charts, the one place the studies have data, had no motion at all.
- **What:** `liveFigures()` in `site.js` fetches each `research/…svg` once it is within 800px of the viewport and puts it in a shadow root inside a `role="img"` span named by the article's alt text (the SVG itself is `aria-hidden`), so its own `<style>` and generic ids ("t", "d") can't touch the page or each other. Its dark-palette media query is re-keyed to a `.dark` class that `applyTheme()` sets, so charts switch with the toggle (and inside its circular wipe). Scripts, links, `foreignObject` and `on*` attributes are stripped. The swap only happens if the new box matches the old one to the half pixel; otherwise, or if anything fails, the `<img>` stays. If the figure is still below the screen, its data marks are drawn the first time 40% of it is in view, left to right like a ledger being posted: bars grow from their baseline, lines and series are stroked, points and markers set (≤0.55s stagger by x, ~1.3s total). Axes, rules, boxes and all text never move, so every value is readable throughout. Reduced motion, or a figure already on screen (deep link): drawn complete, no animation. Print shows it complete. RESEARCH_CONTRACT.md lists which house classes move.
- **PR:** see the PR for daily/2026-12-06-figures-draw-in.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright over all 9 studies at 1440 (motion and reduced motion) and 390: every figure inlined (37/37), no console errors, no layout shift from the swap (the two ~0.02 phone shifts on lumos/td are identical on main; logged in backlog). Frame captures reviewed (SBA bar chart light, claims matrix dark), phone dark screenshot, theme toggle switches chart palette. Lighthouse (mobile, article): 95/100/100/100.
- **Preview:** not republished (optional).
- **Suggested next:** the theme-toggle scroll jump on long studies (backlog #6, design/a11y) or interactivity #3/#4; content #1 and showcases #2 still need repo access beyond this site's repo.

## 2026-12-05 — Studies get a contents rail
- **Category:** interactivity (new idea; design/motion backlog #3 weighed and deferred: inlining the research agent's SVGs risks style and id clashes)
- **Problem:** studies run to 7,000+ words and 8–11 sections, with no way to see the structure, jump to a section, or tell where you are.
- **What:** After an article renders, `articleToc()` in `site.js` gives each section heading (h2) an id (slug, de-duplicated; ids already in the markdown are kept) and builds a "Contents" nav: numbered entries in mono ("01 Executive summary"), like a credit file index. At ≥1100px it is a sticky rail in the right column beside the 70ch text, with the same ink rule on top as the prose; a single cobalt marker slides along the rail's hairline to the section being read (heading past a third of the screen), and that link gets `aria-current="location"`, ink colour and a cobalt number. Below 1100px it is a plain list above the text (no marker). Links are ordinary `#id` anchors: keyboard and screen readers work as normal; scroll is smooth only without reduced motion, and the existing `scroll-padding-top` keeps headings clear of the sticky nav. Deep links (`research.html?id=…#section`, also via the `r/<id>.html#section` share stubs) now land on the section once the article has loaded. The contents and the prose are inserted in the same task into a busy container (`.article-body`, which took over the `aria-busy` min-height), so nothing shifts. Studies with fewer than three sections get no contents.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/41.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright on the newest study at 1440 and 390, light and dark: Enter on a contents link lands the heading at 80px under the nav and marks it current; deep link lands and marks; reduced motion gives `scroll-behavior: auto`; no console errors. Screenshots reviewed (rail, marker, focus ring, phone list). Colours are existing tokens (`--muted`, `--faint`, `--ink`, `--accent`). Lighthouse (mobile, article): 92/100/100/100.
- **Preview:** not republished (optional).
- **Suggested next:** design polish or motion (backlog #3 if done without touching the research files, e.g. fetching the SVG and drawing it in a shadow root); content #1 and showcases #2 still need repo access beyond this site's repo.

## 2026-12-04 — Each shared project and study gets its own preview card
- **Category:** SEO/meta/social (backlog #3)
- **Problem:** since 12-02 a shared `p/<id>.html` or `r/<id>.html` link showed the item's own title and summary, but every one used the same generic `og.png` image, so in a LinkedIn or Slack feed every project and study looked identical.
- **What:** `tools/make_og.py` now draws 17 cards in one browser session: the site card (`assets/og.png`, same design) plus one per project (`assets/og/p-<id>.png`) and per study (`assets/og/r-<id>.png`). Same paper, ledger rules, cobalt rule and fonts as the site card. Project cards: name, tagline, and the project's pipeline steps in mono ("Fetch → Chunk → Embed → Retrieve & answer"). Study cards: "Research No. 09", date and status, title, first three tags. The title is fitted on Archivo's width axis: short names stay wide and heavy, long study titles condense (down to 75%) before they shrink, never breaking a word or pushing the footer off the card. Cards are quantised to 256 colours: 438 KB for all 17 (the old single og.png was 68 KB, now 21 KB). The share stubs point og:image (and a per-item og:image:alt) at their card; project and article JSON-LD `image` does too. `tools/og.stamp` hashes every card's input; `check.py` fails if a card is missing, orphaned or stale, and checks each detail page's share stub serves its own card. RESEARCH_CONTRACT.md and DAILY_INSTRUCTIONS.md tell both agents to run `make_og.py` with `make_share.py`.
- **PR:** see the PR for daily/2026-12-04-share-cards.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED (incl. the new card checks); `make_og.py --check` verified to fail on a missing card and on a stale stamp. All 17 cards reviewed in a contact sheet. Page screenshots unchanged (no visible page change). Lighthouse not re-run (no page markup or loading change; last run 12-03).
- **Preview:** not republished (optional).
- **Suggested next:** design polish or motion (backlog #3, research figures drawing in); content #1 and showcases #2 still need repo access beyond this site's repo.

## 2026-12-03 — Pin an 8-K alert above the live feed
- **Category:** interactivity (backlog #3)
- **Problem:** the 8-K demo kept pushing new alerts in at the top, so an alert you wanted to keep an eye on slid down and dropped off the end of the feed after a few ticks.
- **What:** Each alert has a small mono "Pin" toggle (pushpin icon, `aria-pressed`, named "Pin HRBR alert, Item 4.02") beside the row. A pinned alert moves to the top of the feed with a short FLIP glide, gets the cobalt wash, and an ink rule under the last pin marks where the live stream starts; new alerts arrive below the pins, and trimming the feed never drops a pinned row or the row you're on. Up to two pins (three filled the whole feed on a phone); pinning a third unpins the oldest. Unpinning puts the row back at the top of the stream. Moving a row keeps keyboard focus on its button and resets the clipped feed to the top so the pin is in view. Every pin/unpin is announced through the existing status region ("TLLS pinned. PNLK unpinned to make room. 2 pinned above the feed."). Filters still apply to pinned rows. Reduced motion: no glide, rows just move. Demo footnote mentions pinning.
- **PR:** see the PR for daily/2026-12-03-pin-alerts.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Playwright on `#lab-8k` at 1440 light / 390 dark: pin by Enter keeps focus and pressed state, order and cap correct across ticks, unpin returns the row below the pins, status text as above, no console errors; screenshots reviewed in both themes. Colours are existing tokens (`--faint`, `--accent`, `--accent-wash`, `--ink`). Lighthouse (mobile, home): 96/100/100/100.
- **Preview:** not republished (optional).
- **Suggested next:** SEO/social (backlog #3, per-item share images) or design/motion; content #1 and showcases #2 still need repo access beyond this site's repo.

## 2026-12-02 — Shared project and study links show their own preview
- **Category:** SEO/meta/social (backlog #3)
- **Problem:** project and article pages set their title, description and og:* tags with JavaScript. LinkedIn, Slack, iMessage and X don't run JS, so a shared `project.html?id=…` or `research.html?id=…` link always showed the generic home card.
- **What:** New `tools/make_share.py` writes a tiny static page per item, `p/<id>.html` (7 projects) and `r/<id>.html` (9 studies), generated from resume.json and research/index.json like the sitemap. Each carries the item's own title, description, og:type, og:url and twitter card in plain HTML, keeps the real page as canonical (so search engines index that, not the stub), and forwards visitors at once (`location.replace`, hash kept; `noscript` meta refresh and a plain link as fallbacks). Project and article heroes get a quiet mono "Copy link" button opposite "← All projects/research" that copies the share URL; it says "Link copied" (also announced), or shows the URL to copy by hand if the clipboard is blocked. `check.py` fails if share pages are stale or orphaned, and checks that each detail page's button points at a page whose og:title matches the item and forwards back. RESEARCH_CONTRACT.md and DAILY_INSTRUCTIONS.md tell both agents to re-run it with the sitemap.
- **PR:** see the PR for daily/2026-12-02-share-pages.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED (incl. the new share-page checks). Playwright at 1440 light / 390 dark: button reached by Tab with the cobalt focus ring, Enter copies the right URL, status announced, no console errors; clipboard-blocked fallback wraps without horizontal overflow; `r/<id>.html#x` lands on `research.html?id=<id>#x`. Screenshots reviewed. Colours are existing tokens (`--muted`, `--accent`; same as the back link). Lighthouse (mobile, project page): 98/100/100/100.
- **Preview:** not republished (optional).
- **Suggested next:** interactivity (backlog #3, pin an 8-K alert) or per-item share images (#4); content #1 and showcases #2 still need repo access beyond this site's repo.

## 2026-12-01 — The lab works with a keyboard and a screen reader
- **Category:** accessibility (backlog #5)
- **Audit (keyboard + accessibility tree, 1440/390):** tabs, arrow keys and focus moves after each policy step were already sound. Problems found: (1) Inbox triage: the reason shown when you pick a message wasn't announced; and a message still being filed after the ticker paused could remove the row you were on, dropping focus to the page (reproduced on main: 2 of 12 tries). (2) Pause changed its label to "Play" *and* toggled `aria-pressed`, so it read "Play, pressed". (3) The AI use check's case buttons had an `aria-label` that replaced their visible text ("Tax return, own chatbot" was announced only as the long case description), failing WCAG 2.5.3 label-in-name. (4) The outcome was announced twice when answering by keyboard (focused heading + status). (5) Question hints weren't announced. (6) 8-K filters gave no feedback, even when a filter left the list empty.
- **What:** `.inbox-why` is a polite live region; filing a message keeps focus: a refiled copy of the message you're on takes over focus and pressed state, and the trim at 4 rows skips the row you're on. Pause drops `aria-pressed` (its label says what it will do). Case buttons are named by their visible label plus a visually hidden description. The outcome heading is described by its stamp and reason; the status line now speaks only when a case plays (focus stays on the case button). Each question group is described by its hint. The 8-K filters announce "3 high alerts shown". The command-menu button gets `aria-keyshortcuts` (Ctrl/⌘+K, /) on every page. `check.py` now fails if a button or link's `aria-label` doesn't contain its visible text (ignoring `aria-hidden` hints like ⌘K). No visual change.
- **PR:** see the PR for daily/2026-12-01-lab-a11y.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED (incl. the new label-in-name check). Lab script at 1440/390: focus lost 0 of 12 (main: 2 of 12), live region, filter status, case names, outcome focus/description and case status all as above; no console errors. Screenshots unchanged. Colours unchanged. Lighthouse not re-run (attribute/JS behaviour only; last run 11-30).
- **Preview:** not republished (optional).
- **Suggested next:** design polish or SEO/social (backlog #3, static share stubs); content #1 and showcases #2 still need repo access beyond this site's repo.

## 2026-12-01 — Research: explaining ML credit decisions after the fair-lending rollback
- **Category:** research (research task, not the daily site loop)
- **What:** New study `explaining-ml-credit-decisions-fair-lending-rollback` (~7,300 words, 64 sources, 4 hand-written SVG figures: timeline, changed/unchanged matrix, LDA search results, state matrix). Added to the top of `research/index.json`; sitemap and figures.json regenerated. Topic chosen from the 2026-11-28 proposals; queue updated.
- **Checks:** tools/check.py and research.html?id=… screenshots at 1440/390 (see PR).
- **Open items:** unconfirmed points are listed in the queue's Done entry and the paper's limitations section.

## 2026-11-30 — Reverted: home figures count up again
- **Category:** motion & transitions (revert)
- **What:** Thomas preferred the original count-up on the home stats row, so the scroll-driven width-axis animation from #33 is reverted. `site.js` and `style.css` are back to how they were before #33 (`countUp()` restored, the ledger rule/figure keyframes removed). Don't replace the count-up again unless Thomas asks.
- **PR:** see the PR for daily/2026-11-30-revert-ledger-figures.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Files are byte-identical to before #33.

## 2026-11-30 — Home figures are posted to the ledger, not counted up
- **Category:** motion & transitions
- **Problem:** the home stats row ("1,000+ / 4 / 2023 / Board 1") ran a JS odometer count-up on the first two figures. Count-up tickers are a generic-portfolio tell, and while one ran the page showed numbers that aren't true (a full-page screenshot caught "996+ emails a day").
- **What:** Removed `countUp()` and its IntersectionObserver from `site.js` (the `count` flags in resume.json are now unused and harmless). In its place is a pure-CSS, scroll-driven moment on the row's own `view()` timeline: the ink rule above the row is drawn across left to right, and each figure is set on Archivo's width axis from condensed/light/muted to its wide, heavy setting (62% → 112%), one column after another, like entries posted to a ledger. Every figure shows its real value at every point; box heights never change (measured 46px desktop, 30px phone throughout). It finishes as the row becomes fully visible. Without `animation-timeline` support or under reduced motion the row is static with its normal border.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/33.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Extra Playwright pass at 1440×900, 1024×768 and 390×844 stepping the row from the bottom edge to fully in view: stretch progresses column by column and reaches 112% on all four figures once the row is fully visible; reduced motion stays at 112% with no rule animation; no console errors. Mid-scroll screenshots at 1440 and 390 reviewed. No new controls; colours are existing tokens. Lighthouse (mobile, home): 98/100/100/100.
- **Preview:** not republished (optional).
- **Suggested next:** interactivity or accessibility (backlog #5, the lab keyboard/screen-reader pass); content #1 and showcases #2 still need repo access beyond this site's repo.

## 2026-11-29 — Card links say their title, not the whole card
- **Category:** accessibility (backlog #4)
- **Problem:** every project card (home, Projects) and research row is one big link, so its accessible name was every word inside it: screen readers announced e.g. "No. 08 2026-11-28 · Complete Cash-flow underwriting … (full summary) … AI in lending … Read, link", and project cards read tagline, title, flow steps, description, skills and "How it works" as one name. Link lists (rotor / elements list) were unusable. The 3-line clamp on phones (backlog #4) only hides text visually; it was still in the name.
- **What:** Card links are now named by their title alone (`aria-labelledby`) and described by the rest (`aria-describedby`): projects by tagline + description, research rows by file number, date, status + the full summary (so the clamped phone summary is still announced in full). Measured in Chrome's accessibility tree: names went from 300+ characters to the title ("DeepDiligence"); descriptions carry the summary. Headings, lists and chips inside the cards are unchanged, so heading navigation still works. No visual change. `check.py` now also fails if any `aria-labelledby` / `aria-describedby` points to an id that doesn't exist.
- **PR:** see the PR for daily/2026-11-29-card-link-names.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED (incl. the new aria-reference check; no duplicate ids). Accessibility-tree dump on home, Projects and Research at 390 before/after. Screenshots unchanged. Keyboard unchanged (same links, same focus ring). Colours unchanged. Lighthouse not re-run (attribute-only change).
- **Preview:** not republished (optional).
- **Suggested next:** motion & transitions (backlog #5, or a new idea; last ran 11-25); content #1 and showcases #2 still need repo access beyond this site's repo.

## 2026-11-28 — Research index as a ledger
- **Category:** design polish
- **Problem:** with eight studies, the Research page was eight identical three-column cards (a template tell under the design rules) and 4,170px tall on phones; the newest study looked no different from the oldest.
- **What:** The list is now an ordered ledger, newest first. The latest study leads: ink rule above, cobalt file number, title at up to 56px, full summary. Older studies are ruled rows like a credit file index: mono column with "No. 07", date and status; title and summary in the middle; tags and "Read →" on the right. Each title keeps its `r-<id>` name, so the morph into the article header is unchanged, and keeps the width-axis hover (112% on rows, 108% on the lead). Under 960px the tags drop under the text; on phones the meta sits on one line, older rows show a 3-line summary and no tags (full text stays in the DOM and on the article), so the page is 2,813px instead of 4,170px. Class is `.r-index` (`.ledger` was already taken by the home page). `check.py` now counts the rendered rows on the Research page instead of only checking the heading.
- **PR:** see the PR for daily/2026-11-28-research-ledger.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED (research CLS 0.000, 8 rows rendered at both widths). Screenshots at 1440 light/dark, 1024 and 390 light/dark reviewed: nothing clipped or overlapping, no horizontal overflow, no console errors. Keyboard: Tab reaches each row with the 2px cobalt ring; Enter opens the article. Colours are existing tokens (contrast unchanged). Lighthouse (mobile) on research.html: 99/100/100/100; home 97/100/100/100.
- **Preview:** not republished (optional).
- **Suggested next:** motion & transitions or accessibility (neither has run since 11-25/11-20); content #1 and showcases #2 still need repo access beyond this site's repo.

## 2026-11-28 — Research: cash-flow underwriting for small business
- **Category:** research (scheduled research task)
- **What:** New study `cash-flow-underwriting-small-business` (~5,700 words, 33 sources, 4 SVG figures, 1 table): FinRegLab's 2025 small-business study and NBER w33367 (AUC gains of 0.011–0.017, larger for young and low-score owners); Experian, Plaid, FICO and Nova Credit products and their self-reported claims; Section 1033's consumer-only scope, injunction and 2026 reconsideration; JPMorgan's aggregator fees; SBA's March 2026 SBSS sunset and two-month statement rule; 2025–2026 fair-lending changes (Circular 2022-03 withdrawn, Reg B, Section 1071). Queue was empty, so the run took a 2026-11-25 proposal and listed three new ones in the queue.
- **Checks:** tools/check.py ALL CHECKS PASSED; article, table and figures inspected at 1440 and 390.

## 2026-11-27 — Research figures reserve their space while loading
- **Category:** performance (backlog #3)
- **Problem confirmed:** with the SVG figures held back (slow connection) and the reader already scrolled to the first figure, five of seven articles shifted on phones when the figure arrived (CLS 0.078–0.114, above the 0.1 limit on two) and one on desktop (0.046): the Markdown images had no width/height, so they were 0px tall until loaded.
- **What:** New `tools/make_figures.py` writes `research/figures.json` (path → [width, height] for every image an article uses; SVG viewBox, PNG/WebP/JPEG headers; 29 figures today, 2 KB). `site.js` fetches it in parallel with the article's Markdown and libraries (no extra wait) and, in the same task that inserts the body, gives each figure its `width`/`height` plus `loading="lazy"` and `decoding="async"`, so the first layout already has every figure's box and figures further down only load as the reader nears them. Images missing from the manifest render as before. `check.py` fails if `figures.json` is stale; RESEARCH_CONTRACT.md tells the research agent to run the script alongside `make_sitemap.py`. No Markdown edited; rendered sizes unchanged.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/29.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED (article CLS 0.000). Slow-figure test, all seven articles: CLS 0 at 390 and 1440 (was up to 0.114); only 1–2 of 4–5 figures fetched on first view. Scrolled every article at both widths: every figure loads, aspect ratio exact, no console errors. Dark-mode phone screenshot of a figure reviewed. No new controls; colours unchanged. Lighthouse (mobile) on an article, alternating with main: 97/96 vs main 96/97 (noise), Accessibility/Best Practices/SEO 100.
- **Preview:** not republished (optional).
- **Suggested next:** design polish or motion (haven't run since 11-24/11-25); content #1 and showcases #2 still need repo access beyond this site's repo.

## 2026-11-26 — Per-page meta, article/project structured data, sitemap
- **Category:** SEO/meta (backlog #4)
- **Audit:** Person JSON-LD (home) is built from resume.json and matches it; static pages have their own titles, descriptions, canonical and OG tags. Gaps: every project page and research article shared the generic description ("Project detail." for projects), canonical and og:url of `project.html` / `research.html`, so search engines saw 7 projects and 7 studies as duplicates of two URLs; no item-level structured data; no sitemap.xml or robots.txt.
- **What:** `site.js` now sets each project's and article's title, meta description, canonical, og:title/description/url (and og:type `article` for studies) from resume.json / research/index.json, and adds JSON-LD: `CreativeWork` per project and `Article` per study (headline, summary, date, tags, author linked to the home page's Person via `@id`). Unknown ids get `noindex` and fall back to the list page's canonical. New `tools/make_sitemap.py` writes `sitemap.xml` (4 pages, every project, every study with its date as lastmod); `robots.txt` points to it; `check.py` fails if the sitemap is stale and checks that the project and newest article pages carry their own canonical and valid JSON-LD. RESEARCH_CONTRACT.md tells the research agent to re-run the sitemap script. Static project.html description improved. Link-preview bots that don't run JS still get each page's generic OG tags (fixing that would need a static page per item).
- **PR:** see the PR for daily/2026-11-26-seo-meta.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED (incl. the new meta/sitemap checks). Playwright pass on home, a project, an article and unknown ids for both: values correct, no console errors. Screenshots unchanged (no visual change). Lighthouse (mobile): home 97/100/100/100, project page 98/100/100/100.
- **Preview:** not republished (optional).
- **Suggested next:** performance (backlog #3, SVG figure dimensions) or design polish; content #1 and showcases #2 need repo access beyond this site's repo.

## 2026-11-25 — "Let's talk." opens on the width axis as it scrolls in
- **Category:** motion & transitions (backlog #4)
- **What:** The home page's closing heading now has its own scroll-driven moment: as "Let's talk." rises from the bottom edge it opens from condensed and light (62%, weight 500) to its full wide, heavy setting (125% desktop / 90% phone, weight 750), finishing 240px of scroll later. It uses the heading's own `view()` timeline, so on desktop (where the heading is bottom-aligned in its block) the motion happens while it is actually on screen; at the end of the page the heading sits about 300px (desktop) / 560px (phone) above the bottom edge, so it always completes. The heading's box doesn't change height, so nothing moves around it. Pure CSS; without `animation-timeline` support or under reduced motion it is static at full width, and it is readable at every point of the animation.
- **PR:** https://github.com/thomasjmann23/thomasjmann23.github.io/pull/27.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED (home CLS 0.001 / 0.001). Extra Playwright pass at 1440×900, 1440×1400, 1024×768 and 390×844: stretch measured at 40/120/200/280 px into the scroll and at the page end (completes at every size; heading height constant); reduced motion stays at full width. Mid-scroll and end screenshots reviewed. Full-page screenshots show the heading condensed (they're captured from the top of the page). No new controls; colours unchanged (contrast unchanged). Lighthouse not re-run (CSS-only motion).
- **Preview:** not republished (optional).
- **Suggested next:** performance (backlog #3, SVG figure dimensions) or SEO/meta (backlog #4), which haven't run for a while; content #1 needs repo access beyond this site's repo.

## 2026-11-25 — Research: AI-forged documents in small-business lending
- **Category:** research (scheduled research task)
- **What:** New study `ai-forged-documents-small-business-lending` (~5,400 words, 33 sources, 4 SVG figures, 1 table): FinCEN's deepfake alert and FBI warning; vendor-reported fraud rates (Inscribe, Resistant AI, Ocrolus) and why they are not comparable; the shift to template and serial fraud; the only controlled test of human reviewers (Ren et al., 2026); detection methods and DocTamper; the CBA case; SOP 50 10 8.1 tax-transcript rules, SBA OIG 26-12 and GAO-27-107701; implications for lenders. Queue was empty, so the run chose the topic and listed two further proposals in the queue.
- **Checks:** tools/check.py ALL CHECKS PASSED (article at 1440/390); figures and table inspected at both widths.

## 2026-11-24 — Contact block: one button row, heading on the baseline
- **Category:** design polish (backlog #3, then a polish fix)
- **Grain seam (backlog #3):** checked in real scrolling with Playwright at 390 and 1440 on the longest article (top, middle, bottom): the fixed grain covers every viewport evenly. The seam only appears in `full_page` screenshots, which paint fixed layers once over the first viewport. Not visible to visitors; closed with no change.
- **What:** The home "Let's talk." block was unbalanced on desktop: the right column (0.8fr) was too narrow for the four buttons, so "Résumé" wrapped onto a second row, and the empty copy-status line reserved space under it, so the heading (bottom-aligned) floated well below the buttons. Now the two columns are equal, all four buttons sit on one row at 1100 px and up, and the copy confirmation is positioned just under the buttons without reserving space, so the bottom of "Let's talk." lines up with the button row. Also fixed a specificity bug: `.contact p` was overriding the confirmation's 13 px mono size with 17 px. Phone layout unchanged apart from the status line.
- **PR:** see the PR for daily/2026-11-24-contact-layout.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED (home CLS 0.001/0.002). Contact block screenshotted at 1440 light, 1100 dark and 390 light after clicking Copy email: buttons on one row (desktop), confirmation 13 px mono under the buttons, nothing overlapping. No new controls (keyboard unchanged); colours unchanged (contrast unchanged). Lighthouse not re-run (CSS-only layout change).
- **Preview:** not republished (optional).
- **Suggested next:** content & story or project showcases (backlog #1/#2 need repo access beyond this site's repo, so may need Thomas), otherwise performance #4 or a new motion idea: "Let's talk." opening on the width axis as it scrolls in.

## 2026-11-23 — Research articles: no footer jump, body sooner
- **Category:** performance (backlog #3)
- **What:** While a research article's Markdown loads, the body (`.prose[aria-busy="true"]`) now reserves a full screen of height (`100svh`), so the footer stays below the fold and nothing visible moves when the text lands; `aria-busy` is removed once it renders (or fails). The "Loading…" placeholder is a quiet mono line. marked and DOMPurify (cdnjs) now start downloading as soon as `site.js` runs on an article URL, in parallel with resume.json and research/index.json, instead of only after both had arrived. A missing article file (non-2xx) now shows "Could not load this article." instead of rendering the 404 page as Markdown.
- **PR:** see the PR for daily/2026-11-23-article-cls.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED (article CLS 0.000 at both widths). Extra Playwright pass on all six articles at 390/1440, with and without 300 ms added latency on the Markdown and CDN scripts, and a step-scroll with delayed SVG figures: CLS 0 everywhere (was 0.014–0.042 on four articles on phones, all from the footer). With 300 ms latency on the JSON and CDN requests, time to article body on a phone: median 2029 ms → 1599 ms. Loading and failure states screenshotted (footer 1551 px down on an 844 px screen). Lighthouse (mobile) on an article: Performance 97 (was 96), Accessibility 100, Best Practices 100, SEO 100.
- **Preview:** not republished (optional).
- **Suggested next:** design polish, backlog #3 (grain seam in tall screenshots), or content #1.

## 2026-11-22 — Deep links and command-menu entries for the lab
- **Category:** interactivity (backlog #3)
- **What:** Each lab tab now has a deep link: `index.html#lab-inbox`, `#lab-8k`, `#lab-policy`. Opening one selects that tab before the page is revealed (no flash of the default tab) and scrolls the lab into view only as far as needed (`block: 'nearest'`, so on desktop nothing moves). Picking a tab by click or arrow keys updates the address with `replaceState`, so a shared link opens the same demo; with no hash, Inbox triage stays the default. The command menu gets three entries ("The lab: Inbox triage / 8-K alerts / AI use check", tagged "demo", searchable by e.g. "governance", "sec", "triage"): on the home page they switch the tab in place, scroll smoothly (instant under reduced motion) and move focus to the tab, which the menu no longer pulls back to its opener; on other pages they navigate to the deep link. Unknown hashes are ignored.
- **PR:** see the PR for daily/2026-11-22-lab-deep-links.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED (home CLS 0.001 / 0.003). Extra Playwright pass at 1440/390, with and without reduced motion: `index.html#lab-policy` opens on AI use check with the lab in view; ⌘K "8-K alerts" from Work lands on `index.html#lab-8k` with that tab open; ⌘K "ai use check" on home switches the tab, focus lands on the tab (Pause hidden as before), ArrowLeft moves to 8-K and updates the hash; no console errors. Phone screenshot of the deep link reviewed. Lighthouse not re-run (no loading or asset changes).
- **Preview:** not republished (optional).
- **Suggested next:** performance, backlog #3 (reserve space for the research article body so the footer doesn't shift on phones), or content #1.

## 2026-11-22 — Research: AI and small-business borrower information
- **Category:** research (scheduled research task)
- **What:** New study `small-business-borrower-information-ai` (~6,100 words, 37 sources, 4 SVG figures, 2 tables): what general chatbots, marketplaces (Lendio, Nav), accounting-platform AI (QuickBooks Capital in ChatGPT and Claude), lenders' own assistants and SBA Lender Match let small-business owners learn about loan options, pricing and eligibility; the Fed's evidence on cost surprises (2025 SBCS) and opaque online-lender disclosures (2019); the 2026 Regulation B changes (effects test removed, discouragement limited to statements) and revised Section 1071 (no pricing data, 2028); state commercial financing disclosure laws (APR only in California); and model accuracy and bias studies. Added to the top of research/index.json; queue item checked off (queue now empty).
- **Checks:** see the PR for research/small-business-borrower-information-ai.

## 2026-11-21 — Research article titles set word by word
- **Category:** motion & transitions (backlog #3)
- **What:** Research article titles now get the same entrance as the page titles: each word rises out of a clipped line and opens from condensed (62%) to full width on Archivo's width axis, with width locks so nothing reflows and an `.sr-only` copy for screen readers. The article h1 keeps its `r-<id>` name, so when you open a study from the Research list the card title still morphs into the header and the word reveal is skipped (the morph is the entrance; checked with `navigation.activation.from`, falling back to `document.referrer`, and evaluated at reveal time so prerendered pages decide on activation). Reached any other way (direct link, command menu, another page) the words set in. Reduced motion: no split. `tools/check.py` now also checks the newest research article at 1440/390.
- **PR:** see the PR for daily/2026-11-21-article-title-reveal.
- **Checks:** tools/check.py all pages (now incl. an article) at 1440/390: ALL CHECKS PASSED. Extra Playwright pass on all five articles, light/dark, 1440/390: no console errors, no horizontal overflow, width locks released at rest, one h1, sr-only text matches the title. List → article click: morph runs, no reveal; work → article: reveal runs. Screenshots mid-reveal and at rest reviewed (descenders intact). The article's phone CLS of 0.042 is pre-existing (footer moves when the markdown arrives; same on main). Lighthouse not re-run (no loading or asset changes).
- **Preview:** not republished (optional).
- **Suggested next:** interactivity, backlog #3 (command menu entry for the AI use check), or performance/design polish: reserve space for the article body so the footer doesn't shift on phones.

## 2026-11-20 — Skill filter: matches first, set-aside instead of faded
- **Category:** accessibility (backlog #4)
- **What:** On Projects, picking a skill used to fade non-matching projects to 22% opacity: screen readers read them as normal, and the faded text (still live links) failed contrast (axe: 54 colour-contrast failures per theme/width with a filter on). Now: (1) matching projects move to the front of each list (featured and "At the bank"), so tab order and reading order follow; they slide into place with a FLIP on the independent `translate` property (doesn't fight the scroll-reveal transform), instant under reduced motion. (2) Non-matches are "set aside" rather than faded: text drops to the faint ink, the title condenses on Archivo's width axis (74%, weight 500; opens back to 100% on hover/focus) and their chips go dashed, all within AA. (3) Each item starts with a visually hidden note, so a filtered-out link reads "Doesn't use LLM integration: SBA FOIA Analyzer…". (4) The matching skill chip is inked cobalt in each match (Highlight in forced colours). (5) The status line now says "LLM integration · 5 of 11 projects, shown first · used at …". "All" restores the original order.
- **PR:** see the PR for daily/2026-11-20-filter-a11y.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. axe-core 4.10 on Projects with a filter on, light/dark, 1440/390: 0 violations (was 54 contrast failures each). axe on all five research articles (light/dark, 1440): 0 violations. `?skill=OCR` deep link: CLS 0, no console errors. Keyboard: pills operable with Enter/Space, focus stays on the pill. Reduced motion: no slide. Screenshots of the filtered state reviewed (light 1440, dark 390). Lighthouse not re-run (no loading or asset changes).
- **Preview:** not republished (optional).
- **Suggested next:** motion & transitions, backlog #2 (research article titles get the word reveal), or interactivity #4 (command menu entry for the AI use check).

## 2026-11-19 — IBM Plex Mono split into core + extended
- **Category:** performance (backlog #4)
- **What:** `tools/subset_fonts.py` now splits IBM Plex Mono 400 and 500 the same way as Archivo: `plex-mono-{400,500}-core.woff2` (ASCII + the site's few extras, plus ↑↓ for the command menu's "move" hint, about 7.8 KB each) and `plex-mono-{400,500}-ext.woff2` (rest of Latin-1, about 7.2 KB each, fetched only via `unicode-range`). Every page now loads about 15.6 KB of mono font instead of 29.6 KB. A Playwright scan of every page, project page, research article and lab tab found no mono character outside core, so today no page fetches ext. Archivo output is byte-identical to before (script re-run from the same Fontsource source). `style.css`, `fetch_fonts.sh`, `build_preview.py`, `make_resume_pdf.py` and `make_og.py` point at the new files.
- **PR:** see the PR for daily/2026-11-19-plex-subset.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Screenshots of work, projects, a project page, the research list and an article are pixel-identical to main (light/dark, 1440/390, reduced motion); the command menu (with its ↑↓ hint) loads only core; injecting "Café € Zürich" in mono pulls in ext. Résumé PDF and OG image regenerated with the new files render identically (committed PDF left as is). Lighthouse home (mobile): Performance 98, Accessibility 100, Best Practices 100, SEO 100.
- **Preview:** not republished (optional).
- **Suggested next:** motion & transitions, backlog #2 (research article titles get the word reveal), or accessibility #4.

## 2026-11-19 — Research: AI in SBA lending
- **Category:** research (scheduled research task)
- **What:** New study `ai-in-sba-lending` (~6,000 words, 51 sources, 4 SVG figures, 1 table): where lenders, vendors and the SBA use AI across the 7(a) and 504 process (intake, eligibility, underwriting, closing, servicing); what SOP 50 10 8 / 8.1, the SBSS sunset notices, the LSP rules (13 CFR 103), the guaranty rules (13 CFR 120.524) and SOP 50 57 4 require; wider rules (SR 26-2, third-party guidance, Reg B, Section 1071, FTC Safeguards); and risks (PPP fraud evidence from SBA OIG, access evidence, rule churn, vendor concentration). Added to the top of research/index.json; queue item checked off.
- **Checks:** see the PR for research/ai-in-sba-lending.

## 2026-11-18 — The lab: AI use check (governance decision tree)
- **Category:** interactivity (backlog #1)
- **What:** The home lab gets a third tab, "AI use check": a generic decision tree for using an AI tool on bank work (enterprise-approved? only public information? feeds a decision or reaches a customer? a named reviewer reads every output? uses customer data?). Each answer drops into a ruled trail with a mono Q-number and a YES/NO stamp, like conditions on a credit file; the next question rises in, and the outcome (Stop / Limited / Not yet / Allowed, with controls / Allowed / Go ahead, in the status colours) is stamped with its heading opening from condensed (62%) to wide on Archivo's width axis. Three example cases (tax return in a personal chatbot, credit memo draft in the approved assistant, training quiz) play their answers in; a click on an answer takes over from a playing case. Labelled as generic, not any bank's actual policy; no new claims about Thomas. Keyboard: answers are buttons in a group labelled by the question, focus moves to the next question's Yes and then to the outcome heading; the outcome is also announced through a status region. The Pause button hides on this tab (nothing moves on its own). Fixed min-height so walking the tree doesn't resize the panel (a few px of growth only at ~1024px on the longest outcome). Reduced motion: no rise or stamp, cases fill in instantly.
- **PR:** see the PR for daily/2026-11-18-ai-use-check.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED (home CLS 0.001 / 0.004). Extra Playwright pass: every case and the longest manual path at 1440, 1024, 800, 390 and 360, light and dark, no clipping or console errors; keyboard walk (arrow keys to the tab, Tab, Enter/Space through three answers, focus on the outcome); axe-core 4.10 on the lab, light/dark, 1440/390, start and finished states: 0 violations (contrast included); interrupting a playing case with a click keeps the user's path. Lighthouse not re-run (no loading or asset changes).
- **Preview:** not republished (optional).
- **Suggested next:** design polish or content & story, backlog #1 ("What it taught me" on project pages, only from what the repos show).

## 2026-11-17 — Downloadable résumé (PDF)
- **Category:** content & story (backlog #1)
- **What:** New `tools/make_resume_pdf.py` renders a one-page A4 résumé, `assets/thomas-mann-resume.pdf` (195 KB, selectable text, live links), straight from `content/resume.json` in the site's own type: Archivo wide and heavy for the name and roles, Plex Mono for dates and labels, one cobalt rule and cobalt dashes for bullets. Contents: name, title, Greenville SC, email, LinkedIn, site; summary and focus; experience with highlights, earlier bank roles and the 2023 award; education; featured projects (linked to their pages on the site, no repo links); skills; chess. No phone, address or anything not already on the site. Used Chromium's PDF output instead of reportlab so the PDF matches the site's fonts. A "Download résumé · PDF · 1 page" button sits under the Work page intro, a "Résumé PDF" button joins the home contact row, and the command menu gets "Download résumé (PDF)" (also found by "resume" or "cv"). They only appear on github.io/localhost, so the Artifact preview (which can't download) never shows a dead button. Speculation rules now skip `/assets/*` so hovering the link doesn't prerender the PDF. `check.py` fails if the PDF is stale (`tools/resume_pdf.stamp` = sha256 of resume.json) or the work-page link isn't visible and served.
- **PR:** see the PR for daily/2026-11-17-resume-pdf.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED (new résumé checks included). PDF rendered to PNG and reviewed: one page, nothing clipped. Screenshots of the work page and home contact row at 1440/390, light and dark, plus keyboard focus on the button; command menu "resume" + Enter downloads `thomas-mann-resume.pdf`. Lighthouse not re-run (no change to what pages load).
- **Preview:** not republished (optional; the button is hidden there by design).
- **Suggested next:** interactivity, backlog #1 (AI governance decision-tree explainer).

## 2026-11-16 — Accessibility pass: headings, filter announcements, high-contrast states
- **Category:** accessibility (backlog #1)
- **What:** Audited every page with axe-core 4.10 (light/dark, 1440/390, plus the command menu open and with no matches) and a Tab/Shift+Tab focus walk measuring each focus ring's contrast and whether the sticky nav hides it. The command menu was already clean (combobox + listbox, `aria-activedescendant`, debounced result count, focus returned to the opener) and every focus stop has a cobalt ring ≥ 3:1 in both themes, unobscured by the nav. Fixed what the audit found: (1) heading levels jumped h1 → h3 on Work, Projects and Research; each list section now has a visually hidden h2 ("Experience", "Selected projects", "Studies") that labels the section, and the "At the bank" items moved from h4 to h3 (same look). (2) Choosing "All" in the Projects skill filter now announces "All skills · N projects" instead of silence. (3) Windows High Contrast / forced colours dropped the backgrounds that mark the chosen command, filter pill, demo segment and inbox lane, so the selection was invisible; those now use the system Highlight colours, the active lab tab gets an underline and the menu input a Highlight ring. `tools/check.py` now fails on skipped heading levels.
- **PR:** see the PR for daily/2026-11-16-a11y-cmdmenu.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. axe-core: 0 violations on all 20 page/theme/width combinations and the open/empty command menu (was 3 heading-order violations per theme/width). Forced-colours screenshots of the menu and filters reviewed. Normal screenshots pixel-identical to main except the running home demo. Lighthouse not re-run (no loading or asset changes).
- **Preview:** not republished (optional).
- **Suggested next:** content & story, backlog #1 (downloadable résumé PDF from resume.json).

## 2026-11-16 — Research: TD Credit Assist and AI copilots for credit analysts
- **Category:** research (scheduled research task)
- **What:** New study `td-credit-assist-ai-copilots` (~5,800 words, 57 sources, 4 SVG figures, 2 tables): what TD Bank U.S. disclosed about TD Credit Assist (Oct 2026), TD's wider AI programme, peer copilots (DBS, Moody's, S&P, nCino, Abrigo) and governance (SR 26-2, OSFI E-23, OSFI gen-AI bulletin, Reg B). Added to the top of research/index.json; queue item checked off.
- **Checks:** tools/check.py all pages at 1440/390: pass. research.html?id=td-credit-assist-ai-copilots reviewed at 1440 and 390: article, tables and figures render, no overflow, no console errors.

## 2026-11-15 — Archivo split into core + extended
- **Category:** performance (backlog #1)
- **What:** The 90 KB Archivo variable font is now two files made by `tools/subset_fonts.py` (fonttools, both axes kept): `archivo-core.woff2` (47.5 KB: ASCII plus the handful of extra characters the site uses, found by scanning every page, script, resume.json and research article) is preloaded; `archivo-ext.woff2` (38.8 KB: the rest of Latin-1, € ™ ‹ › etc.) is declared with `unicode-range`, so a browser fetches it only if a page actually contains one of those characters. Today no page does. Unused OpenType features (frac/numr/dnom/locl) dropped. `fetch_fonts.sh`, `make_og.py` and `build_preview.py` updated; architecture note in DAILY_INSTRUCTIONS.md updated.
- **PR:** see the PR for daily/2026-11-15-font-subset.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Screenshots of work, projects, a project page and a research article are pixel-identical to main (reduced motion, 1440). Network check: every page loads only core; injecting "Café Zürich €" pulls in ext. Lighthouse home (mobile): Performance 98–99, Accessibility 100, Best Practices 100, SEO 100; simulated LCP 2.4 s → 2.1 s, total weight 232 → 191 KiB.
- **Preview:** not republished (optional).
- **Suggested next:** accessibility, backlog #1 (command menu screen-reader pass and focus-ring audit).

## 2026-11-14 — Page titles set word by word
- **Category:** motion & transitions (backlog #1)
- **What:** Page titles on Work, Projects and Research now arrive word by word: each word rises out of a clipped line and opens from condensed (62%) to its full width on Archivo's width axis, 75ms apart, after the page has rendered. Each word box is locked to its measured rest width before the animation, so the widening happens inside it and nothing reflows (CLS 0); the lock is dropped when the last word lands. Screen readers get the title once from an `.sr-only` copy (visual words are `aria-hidden`). Prerendered pages wait for `prerenderingchange` so the reveal is actually seen; the cross-document `page-title` snapshot now only fades, so it doesn't double the rise. Reduced motion: no split, the title is just there. Home is skipped (the name has its own stretch). `splitTitles()` / `revealTitles()` in site.js.
- **PR:** see the PR for daily/2026-11-14-title-reveal.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED (CLS 0.000 on work/projects/research). Extra Playwright pass: frames at 150ms, 600ms and rest on each page, light and dark, desktop and phone; no console errors, no horizontal overflow, width locks released at rest. Lighthouse not re-run (no loading or asset changes).
- **Preview:** not republished (optional).
- **Suggested next:** performance, backlog #1 (subset Archivo), or accessibility #2 (command menu screen-reader pass).

## 2026-11-13 — DeepDiligence: replay a question
- **Category:** project showcases (backlog #1)
- **What:** The DeepDiligence detail page gets a "Replay a question" section. Two synthetic questions (over time / across companies, fictional Kestrel Logistics and Pinelake Foods filings): press Replay and the pipeline runs in four marked stages: every chunk gets a similarity bar and score, the list re-sorts itself by score (FLIP, transform only), the top 3 are kept with [1]–[3] ranks, and the answer is inked in word by word (cobalt drying to ink) with citation buttons. Hovering or focusing a citation lights its chunk and vice versa; clicking scrolls to it. The finished state is what renders at rest (nothing waits on scroll); reduced motion jumps straight to the finished answer. Data lives in `content/resume.json` (`projects[deepdiligence].replay`), labelled as synthetic and not output from the live app.
- **PR:** see the PR for daily/2026-11-13-diligence-replay.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED. Extra Playwright pass on the replay at 1440 light/dark and 390: no console errors, no horizontal overflow, CLS 0 during the replay, citation focus lights its chunk, reduced motion shows the finished state immediately. Screenshots reviewed at each stage. Lighthouse not re-run (no loading or asset changes).
- **Preview:** not republished (optional).
- **Suggested next:** motion & transitions, backlog #1 (per-word page-title reveal), or performance #2 (subset Archivo).

## 2026-11-13 — Research: AI-first banks in small-business lending
- **Category:** research (research task, not the daily site loop)
- **What:** New study `ai-first-banks-small-business-lending`: Live Oak and Huntington with Casca, plus Celtic, Colony, ConnectOne and Grasshopper; regulation (SR 26-2, Reg B, 1071, SBSS sunset). 4 SVG figures. Queue item checked off.
- **Checks:** tools/check.py; research.html?id=ai-first-banks-small-business-lending viewed at 1440 and 390.

## 2026-11-12 — Hero name presses under the pointer
- **Category:** design polish (backlog #2)
- **What:** On the home hero, letters of the name near the mouse press in like a nib under pressure: they condense on Archivo's width axis (125% → 90%) and get slightly heavier (750 → 860), easing back when the pointer leaves. Fine pointers with hover only; nothing under reduced motion or on touch. The name is split into letters only after the entrance stretch finishes, and each letter is then locked to its measured rest width, so nothing around it moves (no layout shift, no feedback loop). Screen readers get the name once via a `.sr-only` copy; the letter spans are `aria-hidden`. `pressName()` in site.js, name still comes from resume.json.
- **PR:** see the PR for daily/2026-11-12-pressed-name.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED (home CLS 0.001 / 0.002, same as before the change). Extra Playwright pass: pointer sweep across the name in light and dark, no console errors, no added layout shift, letters return to 125% at rest. Screenshots reviewed. Lighthouse not re-run (no loading or asset changes).
- **Preview:** not republished (optional).
- **Suggested next:** project showcases, backlog #1 (DeepDiligence Q&A replay), or motion #3 (per-word title reveal).

## 2026-11-11 — Underwriter → builder scroll story
- **Category:** content & story (backlog #1)
- **What:** The bank entry on work.html now tells the career arc as three ruled steps (01 Underwrite, 02 Automate, 03 Build) carrying the four role titles. A cobalt pen line draws down the rule as you scroll (`view-timeline` + `animation-timeline`), and each title opens from condensed (72%) to full width on the Archivo width axis as it crosses the middle of the screen; ledger ticks fill in as each role is reached. Replaces the small mono role ladder. Data lives in `content/resume.json` (`experience[0].story`, replacing `progression`); the "Earlier: underwrote…" highlight moved into step 01/02, nothing new claimed. Reduced motion and browsers without scroll timelines show the finished state. Titles don't wrap at 390px (measured), so no layout shift while the width animates.
- **PR:** see the PR for daily/2026-11-11-career-story.
- **Checks:** tools/check.py all pages at 1440/390: ALL CHECKS PASSED (work CLS 0.000). Story screenshots reviewed at 0/50/100% scroll, light and dark, desktop and phone. Lighthouse not re-run (no loading or asset changes).
- **Preview:** not republished (optional).
- **Suggested next:** design polish, backlog #3 (hero name width responds to the pointer), or project showcases #2 (DeepDiligence Q&A replay).

## 2026-11-10 — Research: Lumos and alternative small-business credit scoring
- **What:** Published `research.html?id=lumos-small-business-credit-scoring` (about 4,300 words, 4 SVG figures, 53 sources). Covers Lumos (Lumos Technologies / Lumos Data), bureau scores, cash-flow scoring, the SBA's March 2026 discontinuation of FICO SBSS for 7(a) Small Loans, independent evidence and governance. Queue item checked off.
- **Checks:** tools/check.py all pages: pass. Article opened at 1440 and 390: figures, table and sources render, no horizontal overflow.
- **Notes:** Lumos publishes no accuracy metrics and its website could not be fetched; the "faster portfolio data" premise from the queue is not supported by any public source and is flagged in the paper.

## 2026-11-10 — Research: OCR spreading tools vs LLMs
- **What:** Published the first research paper, `research.html?id=ocr-spreading-vs-llm-extraction` (about 5,000 words, 5 hand-drawn SVG figures, 46 sources). Compares dedicated auto-spreading tools (Moody's, nCino, Abrigo, FlashSpread, Baker Hill) with general LLM extraction on accuracy, failure modes, auditability, cost and validation. Queue item checked off.
- **Checks:** tools/check.py all pages: pass. Article opened at 1440 and 390: figures, table and sources render, no horizontal overflow (long source URLs carry `<wbr>` break hints).
- **Notes:** "FlashSpreads" was not found under that name; treated as FlashSpread (BeSmartee). Vendor accuracy figures are self-reported and labelled as such.

## 2026-11-10 — Inbox triage first in the lab
- **What:** Thomas asked to prioritize Inbox triage over 8-K alerts until 8-K uses real data. Inbox is now the first, default tab; 8-K is second. Rule added to DAILY_INSTRUCTIONS.md.
- **Checks:** tools/check.py all pages: pass. Verified Inbox is selected and running on load, 8-K panel hidden.

## 2026-11-10 — Drawn arrows (second run, test fire)
- **Category:** design polish
- **What:** → ← ↗ aren't in the Archivo or Plex Mono subsets (checked the cmaps), so every arrow on the site fell back to a system font. They are now drawn: a 16px stroke SVG (`arrow()` in site.js, two static ones in index.html) for buttons, card links, back links, pager and inbox verdicts; a CSS mask (`--arrow-r`) for the pipeline steps on cards and the role ladder on work.html. Strokes follow `currentColor`, so hover colours and nudges still work; forced-colors fallback added. Fixed `.pager a span` so it no longer catches the arrow span.
- **Checks:** tools/check.py all pages at 1440/390: pass. Screenshots of buttons, cards, pager, back link, inbox verdict and work ladder reviewed in light and dark.
- **Preview:** not republished (optional).
- **Suggested next:** content & story, backlog #1: the underwriter → builder scroll story on work.html.

## 2026-11-10 — Social preview + structured data
- **Category:** SEO/meta/social preview
- **What:** Link previews now show a card in the site's own style (stone paper, ledger rules, Archivo at full width, one cobalt rule, Plex Mono labels): `assets/og.png`, 1200×630, rendered from resume.json by `tools/make_og.py` (re-run if name, headline or role change). All pages get og:image (+ size, alt), og:url, og:site_name and `twitter:card` summary_large_image. Home adds a schema.org `Person` JSON-LD block built in site.js from resume.json (name, role, employer, location, schools, focus, LinkedIn); no facts hard-coded.
- **PR:** see the PR for this branch (daily/2026-11-10-social-preview).
- **Checks:** tools/check.py all pages at 1440/390: pass. Lighthouse home (mobile): Performance 98, Accessibility 100, Best Practices 100, SEO 100.
- **Preview:** not republished (optional now that the site is live).
- **Suggested next:** design polish, backlog #9: draw the → arrows as inline SVG (they fall outside the Archivo subset), or content & story #1: the underwriter → builder scroll story on work.html.

## 2026-11-10 — Recover unpushed drafts
- **What:** Daily runs since Oct 28 couldn't push to the repo, so their work only reached the private preview. Restored it from the preview into the repo: card ⇄ detail view-transition morph (backlog #1), "The lab" tabs on the home demo with a new Inbox triage demo, and command-menu accessibility (empty state, live status, help text).
- **Checks:** tools/check.py all pages at 1440/390: pass.

## 2026-10-28 — Go live (setup, part 4)
- **What:** Thomas chose to make only this site repo public. Removed `noindex`, enabled GitHub Pages from `main`. History squashed to one commit before going public. Other repos stay private.

## 2026-10-28 — Redesign: organic, not AI-generated (setup, part 3)
- **Category:** design polish
- **Context:** Thomas said the look (serif accent, Geist, near-black + mint) "screams Claude" and asked for something organic, natural, but cutting edge.
- **What:** New identity, "a credit file, not a startup landing page": Archivo variable font with the width axis as the signature (name stretches open on load, headings widen on hover), IBM Plex Mono for figures; stone paper + ink + cobalt; paper grain; hairline rules instead of cards; flat nav. Removed particle canvas, cursor spotlight, glows, typing ticker, glass nav. Theme now follows the system. Fonts self-hosted and preloaded (Google Fonts removed). Design rules added to DAILY_INSTRUCTIONS.md.
- **Checks:** tools/check.py all pages: pass. Lighthouse home: Performance 98, Accessibility 100, Best Practices 100 (SEO ignored, noindex).
- **Preview:** republished (version 2).
- **Suggested next:** backlog #1, card → detail morph.

## 2026-10-28 — v2: multi-page site with page transitions (setup, part 2)
- **Category:** setup / motion & transitions
- **Context:** Thomas asked for lockdown (all repos private), official title AVP Credit Data Scientist, a much more high-tech site with the best page transitions, and permission to use Gmail/Drive for facts.
- **What:** Rebuilt as 5 pages (home, work, projects, project detail, research) rendered from resume.json. Cross-document View Transitions with shared elements (nav, brand, page title, project title morphs card → detail), speculation-rules prerendering, circular theme-switch reveal, ⌘K command menu, drifting "embedding field" canvas background, pointer-spotlight panels, scroll-driven reveals, typing ticker, count-up stats. Dark-first theme. Research section with a contract for the research agent (`docs/RESEARCH_CONTRACT.md`), Markdown rendered with marked + DOMPurify.
- **Content:** added facts from Thomas's "Resume - Current" (Drive): role progression at the bank, SBA 7(a) underwriting, Zions internship, Wildhorn dates, IE coursework, extra skills. Repo links removed (repos going private).
- **Checks:** tools/check.py all pages at 1440/390: pass (CLS ≤ 0.006). Lighthouse home: Performance 100, Accessibility 100, Best Practices 100 (SEO 63 only because of noindex). Cross-page transitions verified firing (type "page").
- **Preview:** published private Artifact https://claude.ai/artifact/NRC5hueE4maVQSaUn6o2Pa
- **Lockdown done (same day):** all 12 public repos made private and the private site repo created, via Thomas's signed-in desktop browser (repo settings can't be changed from the cloud workspace). Verified via the API.
- **Suggested next:** backlog #1, full card → detail morph.

## 2026-10-28 — Initial build
- First single-page version with the 8-K triage demo. Superseded by v2 the same day.
