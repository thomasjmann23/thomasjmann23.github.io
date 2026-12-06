# Backlog

Pick from the top unless yesterday's log suggests something better. Rotate categories. Remove items when done. When this runs low, research (award-winning portfolios, new CSS/browser features) and add ideas.

## Up next
1. **Content:** each project detail page could show "What I'd do next" or "What it taught me", only from what the repo shows.
2. **Project showcases:** a similar replay for another project (e.g. the SBA FOIA analyzer), only if its repo supports the steps shown.
3. **Interactivity:** the inbox demo could let a reader drag (or pick with the keyboard) a message into a different lane and see the reason it was given, as a "disagree with the model" moment.
4. **Interactivity:** the contents rail on studies could show a small "§ 5 of 11" and reading time in its label; and on phones a compact sticky "current section" bar instead of the list above the text.
5. **SEO/social:** when the next study lands, check its auto-drawn card (`assets/og/r-<id>.png`) still reads well; if a title is very long, consider a shorter `shortTitle` field for the card.
6. **Bug (design/a11y):** on a long study, toggling the theme scrolls the page up by a few hundred px (measured 4745 → 4285 at 1440px on ai-in-sba-lending; same on main before 12-06). Probably scroll anchoring during the circular-wipe view transition; keep the reader's place.
7. **Performance:** two studies on phones (lumos, td-credit-assist) log two small layout shifts on `.prose` (~0.02 each, under the 0.1 limit; same before 12-06). Find the source (likely a wide table or late font).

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
