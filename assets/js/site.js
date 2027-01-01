/* Thomas Mann — site script. Renders every page from content/resume.json
   (and research/index.json), plus theme, command menu
   and the 8-K demo. No build step, no framework. */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const page = document.body.dataset.page;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const params = new URLSearchParams(location.search);

  // Tiny element builder: h('a', {href, class, text}, ...children)
  function h(tag, attrs = {}, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'style') el.style.cssText = v;
      else el.setAttribute(k, v);
    }
    for (const k of kids.flat()) if (k != null && k !== false) el.append(k);
    return el;
  }
  // Arrows are drawn, not typed: → ← ↗ aren't in the Archivo/Plex subsets and fell back to a system face
  const ARROWS = { '→': 'M2 8h11M9 4l4 4-4 4', '←': 'M14 8H3M7 4 3 8l4 4', '↗': 'M4 12 12 4M6 4h6v6' };
  // The same goes for the award star and the chess knight (★ ♞ fell back to a system or emoji face): drawn in the arrows' pen.
  const MARKS = { star: 'M8 1.8l1.8 3.9 4.2.4-3.2 2.8.9 4.2L8 10.9l-3.7 2.2.9-4.2L2 6.1l4.2-.4z',
    knight: 'M3.5 14.5h9M5 14.5c0-2.6 1.4-3.7 3-4.8L5.6 10.6 4.1 9l3.3-4.1L7.6 2.2c2.9.6 4.9 3 4.9 6.6v5.7' };
  const mark = k => { const s = h('span', { class: 'mark mark-' + k, 'aria-hidden': 'true' }); s.innerHTML = `<svg viewBox="0 0 16 16" focusable="false"><path d="${MARKS[k]}"/></svg>`; return s; };
  const arrow = (c = '→') => { const s = h('span', { class: 'arrow', 'aria-hidden': 'true' }); s.innerHTML = `<svg viewBox="0 0 16 16" focusable="false"><path d="${ARROWS[c]}"/></svg>`; return s; };
  const loadScript = src => new Promise((ok, fail) => { const s = h('script', { src, defer: '' }); s.onload = ok; s.onerror = fail; document.head.append(s); });
  const projectUrl = id => `project.html?id=${encodeURIComponent(id)}`;

  /* ---------------- Card ⇄ detail morph ----------------
     Only the card you clicked (or are returning to) carries view-transition
     names, so the file "pulls out of the drawer" into the detail header and
     every other card leaves with the page. Names are cleared afterwards. */
  const MORPH = ['p-card', 'p-tag', 'p-title'];
  const urlOf = u => { try { return new URL(u, location.href); } catch (e) { return null; } };
  const detailId = u => { const x = urlOf(u); return x && /\/project\.html$/.test(x.pathname) ? x.searchParams.get('id') : null; };
  const isList = u => { const x = urlOf(u); return !!x && /\/(index\.html|projects\.html)?$/.test(x.pathname); };
  function morphEls(id) {
    if (page === 'project') {
      const hero = $('.detail-hero');
      return hero && id === params.get('id') ? [hero, $('.tag', hero), $('h1', hero)] : null;
    }
    const card = id && $$('.card[data-id]').find(c => c.dataset.id === id);
    return card ? [card, $('.k', card), $('h3', card)] : null;
  }
  function morph(vt, otherUrl) {
    if (!vt || !otherUrl) return;
    const id = page === 'project' ? (isList(otherUrl) ? params.get('id') : null) : detailId(otherUrl);
    const els = morphEls(id);
    if (!els) return;
    els.forEach((el, i) => { if (el) el.style.viewTransitionName = MORPH[i]; });
    vt.finished.finally(() => els.forEach(el => { if (el) el.style.viewTransitionName = ''; }));
  }
  addEventListener('pageswap', e => morph(e.viewTransition, e.activation && e.activation.entry && e.activation.entry.url));
  // study → study from Keep reading (or Back to one listed there): that title becomes the next page's heading
  addEventListener('pageswap', e => {
    const vt = e.viewTransition, x = vt && e.activation && e.activation.entry && urlOf(e.activation.entry.url);
    const id = x && /\/research\.html$/.test(x.pathname) && x.searchParams.get('id');
    const link = id && $$('.more-studies a[data-study]').find(a => a.dataset.study === id);
    const h1 = $('h1.study');
    if (!link || !h1) return;
    const t = $('.t', link), own = h1.style.viewTransitionName;
    h1.style.viewTransitionName = 'none';
    t.style.viewTransitionName = 'r-' + id;
    try { sessionStorage.setItem('study-morph', id); } catch (_) { /* no storage: the word reveal also runs */ }
    // put both back afterwards, so a page restored from the back/forward cache starts clean
    vt.finished.finally(() => { h1.style.viewTransitionName = own; t.style.viewTransitionName = ''; });
  });
  /* Direction: the pages sit left to right in nav order (Home, Work, Projects,
     Research), each detail page just right of its list. Going left or up a level,
     or back through history, adds the 'back' type so the page slides the other way. */
  const COLS = ['index', 'work', 'projects', 'research'];
  function place(u) {
    const x = urlOf(u);
    if (!x) return null;
    const name = (x.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '');
    if (name === 'project') return [2, 1];
    const col = COLS.indexOf(name);
    if (col < 0) return null;
    return [col, name === 'research' && x.searchParams.get('id') ? 1 : 0];
  }
  function isBack(act) {
    if (!act || !act.from || !act.entry) return false;
    if (act.navigationType === 'traverse') return act.entry.index < act.from.index;
    const a = place(act.from.url), b = place(act.entry.url);
    if (!a || !b) return false;
    return b[0] < a[0] || (b[0] === a[0] && b[1] < a[1]);
  }
  addEventListener('pagereveal', e => {
    const act = window.navigation && navigation.activation;
    if (e.viewTransition && isBack(act)) { try { e.viewTransition.types.add('back'); } catch (err) { /* older engines: forward slide */ } }
    morph(e.viewTransition, act && act.from && act.from.url);
  });

  /* ---------------- Theme ---------------- */
  // Follows the system theme; an explicit choice is remembered in localStorage.
  const sysDark = matchMedia('(prefers-color-scheme: dark)');
  const mode = () => root.dataset.theme || (sysDark.matches ? 'dark' : 'light');
  sysDark.addEventListener('change', () => applyTheme());
  function applyTheme() {
    root.dataset.mode = mode();
    const btn = $('.theme-toggle');
    if (btn) btn.setAttribute('aria-label', mode() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    // research figures drawn into the page follow the site's theme, not just the system's
    for (const f of $$('.fig')) f.classList.toggle('dark', mode() === 'dark');
  }
  function toggleTheme() {
    const next = mode() === 'dark' ? 'light' : 'dark';
    const swap = () => { root.dataset.theme = next; try { localStorage.setItem('theme', next); } catch (e) {} applyTheme(); };
    // Same-document view transition: circular reveal from the toggle
    if (document.startViewTransition && !reduceMotion) {
      const r = $('.theme-toggle').getBoundingClientRect();
      root.style.setProperty('--tx', `${r.left + r.width / 2}px`);
      root.style.setProperty('--ty', `${r.top + r.height / 2}px`);
      root.classList.add('theme-vt');
      document.startViewTransition(swap).finished.finally(() => root.classList.remove('theme-vt'));
    } else swap();
  }
  applyTheme();
  $('.theme-toggle')?.addEventListener('click', toggleTheme);

  /* ---------------- Data ---------------- */
  const getJSON = url => fetch(url).then(r => { if (!r.ok) throw new Error(url + ' ' + r.status); return r.json(); });
  // research/index.json is always loaded: the command menu lists research items on every page
  // An article needs marked + DOMPurify: start fetching them now, alongside the JSON, not after it.
  // Self-hosted (assets/js/vendor/, byte-identical to the npm releases): a third-party origin would cost the
  // article a DNS + TLS handshake before its first byte, and tell another host who is reading what
  const MD_LIBS = ['assets/js/vendor/marked-12.0.2.min.js', 'assets/js/vendor/purify-3.1.6.min.js'];
  let mdLibs = null;
  const loadMdLibs = () => (mdLibs ||= Promise.all(MD_LIBS.map(loadScript)));
  // research/figures.json (tools/make_figures.py) holds each article image's size, so figures reserve their space
  let figDims = null;
  const loadFigDims = () => (figDims ||= getJSON('research/figures.json').catch(() => ({})));
  if (page === 'research' && params.get('id')) { loadMdLibs().catch(() => {}); loadFigDims(); }
  Promise.all([getJSON('content/resume.json'), getJSON('research/index.json').catch(() => ({ items: [] }))])
    .then(([d, research]) => {
      d.research = (research && research.items) || [];
      fillCommon(d);
      ({ index: renderHome, work: renderWork, projects: renderProjects, project: renderProject, research: renderResearch, notfound: renderNotFound }[page] || (() => {}))(d);
      splitTitles();
      setupPalette(d);
      if (page === 'index') personSchema(d);
    })
    .catch(err => console.warn('Render failed:', err))
    .finally(() => {
      // Reveal once the webfont is ready too (max 1.2s), so the type doesn't jump
      const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
      Promise.race([fonts, new Promise(r => setTimeout(r, 1200))]).then(() => { root.classList.remove('loading'); revealTitles(); labJump?.(location.hash.slice(1), { scroll: true }); });
    });

  /* ---------------- Page-title reveal ----------------
     Each word of a page title is set like type on a press: it rises out of
     a clipped line and opens from condensed to its full width on Archivo's
     width axis, word by word. Each word box is locked to its measured rest
     width first, so the widening happens inside it and nothing reflows (no
     layout shift); the lock is dropped when the last word lands. Screen
     readers get the title once from an .sr-only copy. Reduced motion: the
     title is simply there. The home name has its own stretch, so it's skipped. */
  function splitTitles() {
    if (reduceMotion) return;
    $$('.page-title').forEach(t => {
      if (t.closest('.hero') || t.dataset.split) return;
      t.dataset.split = '1';
      t.classList.remove('enter');
      let i = 0;
      const words = node => [...node.childNodes].flatMap(n => {
        if (n.nodeType === 3) return n.textContent.split(/(\s+)/).filter(Boolean).map(w =>
          /^\s+$/.test(w) ? ' ' : h('span', { class: 'w' }, h('span', { class: 'wi', style: `--i:${i++}`, text: w })));
        if (n.nodeType === 1) { const c = n.cloneNode(false); c.append(...words(n)); return [c]; }
        return [];
      });
      const text = t.textContent.replace(/\s+/g, ' ').trim();
      t.replaceChildren(h('span', { class: 'sr-only', text }), h('span', { class: 'tw', 'aria-hidden': 'true' }, ...words(t)));
    });
  }
  // Research article titles morph out of their card when opened from the
  // research list (view-transition-name r-<id>); that morph is their entrance,
  // so the word reveal only runs when the article is reached any other way.
  const fromUrl = () => (window.navigation && navigation.activation && navigation.activation.from && navigation.activation.from.url) || document.referrer;
  const isResearchList = u => { const x = urlOf(u); return !!x && x.origin === location.origin && /\/research\.html$/.test(x.pathname) && !x.searchParams.get('id'); };
  // ...or out of its Keep reading entry on another study (flag set on pageswap)
  const morphedIn = () => { try { const v = sessionStorage.getItem('study-morph'); sessionStorage.removeItem('study-morph'); return !!v && v === params.get('id'); } catch (_) { return false; } };
  function revealTitles() {
    let came;
    const go = () => $$('.page-title[data-split]').forEach(t => {
      came ??= morphedIn(); // read when shown: a prerendered page runs this before the old page's pageswap
      const ws = $$('.w', t);
      if (!ws.length || (t.dataset.morph && (came || isResearchList(fromUrl())))) return;
      const r = ws.map(w => w.getBoundingClientRect().width);
      ws.forEach((w, k) => { w.style.width = r[k] + 'px'; });
      t.classList.add('title-go');
      const last = $$('.wi', t).pop();
      const done = () => { ws.forEach(w => { w.style.width = ''; }); t.classList.remove('title-go'); };
      last.addEventListener('animationend', done, { once: true });
      setTimeout(done, 2500); // fallback
    });
    // A prerendered page waits until it's actually shown, so the reveal is seen
    if (document.prerendering) document.addEventListener('prerenderingchange', go, { once: true });
    else go();
  }

  const RESUME = 'assets/thomas-mann-resume.pdf';
  const hasResume = /^https?:$/.test(location.protocol) && /(^|\.)github\.io$|^localhost$|^127\.0\.0\.1$/.test(location.hostname);

  function fillCommon(d) {
    $$('[data-field]').forEach(el => { const v = d[el.dataset.field]; if (v) el.textContent = v; });
    $$('[data-href="mailto"]').forEach(a => { a.href = 'mailto:' + d.contact.email; });
    $$('[data-field-email]').forEach(e => { e.textContent = d.contact.email; });
    $$('[data-list="focus"]').forEach(ul => ul.replaceChildren(...d.focus.map(f => h('li', { text: f }))));
    $$('[data-href="linkedin"]').forEach(a => { a.href = d.contact.linkedin; });
    $$('.year').forEach(e => { e.textContent = new Date().getFullYear(); });
    $$('.copy-email').forEach(b => b.addEventListener('click', () => copyEmail(d.contact.email)));
    // The résumé PDF ships only with the real site; the private preview has no file to download
    if (hasResume) $$('[data-resume]').forEach(el => { el.hidden = false; });
  }

  // Structured data for search engines, built from resume.json so facts live in one place
  const SITE = 'https://thomasjmann23.github.io/', PERSON_ID = SITE + '#person';
  const addLd = ld => document.head.append(h('script', { type: 'application/ld+json', text: JSON.stringify({ '@context': 'https://schema.org', ...ld }) }));
  const author = d => ({ '@type': 'Person', '@id': PERSON_ID, name: d.name, url: SITE });
  // [name, path] pairs as schema.org list items: breadcrumbs on detail pages, the item list on index pages
  const listItems = pairs => pairs.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path }));
  const crumbs = (...pairs) => addLd({ '@type': 'BreadcrumbList', itemListElement: listItems([['Home', ''], ...pairs]) });
  const collection = (d, name, path, pairs) => addLd({ '@type': 'CollectionPage', name, url: SITE + path, author: author(d),
    breadcrumb: { '@type': 'BreadcrumbList', itemListElement: listItems([['Home', ''], [name, path]]) },
    mainEntity: { '@type': 'ItemList', numberOfItems: pairs.length, itemListElement: listItems(pairs) } });
  // Detail pages share one HTML file, so their title, description, canonical and OG tags are set per item
  // (search engines render JS; link-preview bots that don't still get the page's generic tags)
  function setMeta({ title, description, path, type, noindex }) {
    const url = path && SITE + path, set = (sel, v) => { const el = $(sel); if (el && v) el.setAttribute(el.tagName === 'LINK' ? 'href' : 'content', v); };
    document.title = title;
    set('meta[name="description"]', description); set('meta[property="og:description"]', description);
    set('meta[property="og:title"]', title); set('meta[property="og:url"]', url); set('meta[property="og:type"]', type);
    set('link[rel="canonical"]', url);
    printUrl();
    if (noindex) document.head.append(h('meta', { name: 'robots', content: 'noindex' }));
  }
  // the printed page's running foot names where it came from (style.css @page; a string custom property)
  function printUrl() {
    const c = $('link[rel="canonical"]');
    if (c) root.style.setProperty('--print-url', JSON.stringify(c.href.replace(/^https?:\/\//, '').replace(/\/$/, '')));
  }
  printUrl();
  function personSchema(d) {
    const job = d.experience[0];
    const ld = {
      '@context': 'https://schema.org', '@type': 'Person', '@id': PERSON_ID,
      name: d.name, alternateName: d.shortName, url: 'https://thomasjmann23.github.io/',
      jobTitle: job.role, worksFor: { '@type': 'Organization', name: job.org },
      homeLocation: { '@type': 'Place', name: d.location },
      alumniOf: d.education.map(e => ({ '@type': 'CollegeOrUniversity', name: e.school })),
      knowsAbout: [...d.focus, ...d.skills['Generative AI'], 'Credit underwriting'],
      email: 'mailto:' + d.contact.email, sameAs: [d.contact.linkedin]
    };
    document.head.append(h('script', { type: 'application/ld+json', text: JSON.stringify(ld) }));
    addLd({ '@type': 'WebSite', '@id': SITE + '#website', name: d.name, url: SITE, inLanguage: 'en', author: author(d), publisher: author(d) });
  }

  // Detail pages share a static stub (p/<id>.html, r/<id>.html, tools/make_share.py) whose og:* tags are in
  // plain HTML, so LinkedIn or Slack show the item's own title and summary; the stub forwards to the real page
  function shareLink(kind, id) {
    const url = `${SITE}${kind}/${encodeURIComponent(id)}.html`;
    const label = h('span', { text: 'Copy link' }), status = h('span', { class: 'sr-only', role: 'status' });
    const btn = h('button', { class: 'share', type: 'button', title: url }, label);
    let t;
    btn.addEventListener('click', async () => {
      let ok = true;
      try { await navigator.clipboard.writeText(url); } catch (e) { ok = false; }
      label.textContent = ok ? 'Link copied' : url; btn.classList.toggle('long', !ok);
      status.textContent = ok ? 'Link copied' : 'Copy this link: ' + url;
      clearTimeout(t); t = setTimeout(() => { label.textContent = 'Copy link'; btn.classList.remove('long'); status.textContent = ''; }, ok ? 2400 : 8000);
    });
    return h('div', { class: 'hero-top enter' }, btn, status);
  }
  const heroTop = (back, share) => h('div', { class: 'hero-row' }, back, share);

  async function copyEmail(email) {
    const out = $('.copy-status');
    try { await navigator.clipboard.writeText(email); if (out) out.textContent = 'Copied ' + email; }
    catch (e) { if (out) out.textContent = email; }
  }

  /* ---------------- Shared renderers ---------------- */
  function projectCard(p, i) {
    // The title is the link and its ::after stretches over the whole card, so the card is still one
    // click target but the link's name is exactly its visible text (WCAG 2.5.3 Label in Name);
    // the tagline and summary describe it, so screen readers hear "DeepDiligence, link" plus a summary
    const card = h('article', { class: 'card reveal' },
      h('span', { class: 'k', id: `pk-${p.id}`, text: p.tagline }),
      h('h3', {}, h('a', { class: 'card-link', href: projectUrl(p.id), 'aria-describedby': `pk-${p.id} pd-${p.id}`, text: p.name })),
      h('ol', { class: 'flow', 'aria-label': 'How it works' }, p.flow.map((s, j) => h('li', { text: s, style: `--i:${j}` }))),
      h('p', { id: `pd-${p.id}`, text: p.description }),
      h('ul', { class: 'chips', 'aria-label': 'Skills' }, p.skills.map(s => h('li', { class: 'chip', text: s }))),
      h('span', { class: 'go' }, h('span', { text: 'How it works' }), arrow()));
    card.dataset.skills = p.skills.join('|');
    card.dataset.id = p.id;
    return card;
  }

  /* ---------------- Home ---------------- */
  function renderHome(d) {
    $('[data-render="stats"]').replaceChildren(...d.stats.map(s =>
      h('div', { class: 'stat' }, h('div', { class: 'n', 'data-count': s.count ? s.value : null, text: s.value }), h('div', { class: 'l', text: s.label }))));
    countUp();
    pressName();
    $('[data-render="featured"]').replaceChildren(...d.projects.filter(p => p.featured).map(projectCard));
    lab();
  }

  // Hero name: letters near the pointer press in, condensing on the width axis and
  // getting a touch heavier, like a nib under pressure. Fine pointers only, never
  // under reduced motion. Each letter keeps a fixed box (its measured rest width),
  // so nothing around it moves: no layout shift, no feedback loop with the pointer.
  function pressName() {
    const el = $('.hero .name');
    if (!el || reduceMotion || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const letters = [];
    let shown = null;
    // Split only after the entrance has played, so the per-letter boxes never move during it
    const split = () => {
      const text = el.textContent.trim();
      if (!text) return false;
      shown = h('span', { class: 'press', 'aria-hidden': 'true' }, ...text.split(' ').flatMap((w, i) => [
        i ? ' ' : null,
        h('span', { class: 'word' }, ...[...w].map(c => { const s = h('span', { class: 'ch', text: c }); letters.push({ el: s, v: 0, x: 0, y: 0 }); return s; }))
      ]));
      el.replaceChildren(h('span', { class: 'sr-only', text }), shown);
      return true;
    };
    const REST_W = 125, MIN_W = 90, REST_WT = 750, MAX_WT = 860;
    let px = -1e4, py = -1e4, raf = 0, locked = false, fs = 100;
    const lock = () => {
      shown.classList.remove('locked');
      letters.forEach(l => { l.el.style.width = ''; l.el.style.fontStretch = ''; l.el.style.fontWeight = ''; l.v = 0; });
      const r = letters.map(l => l.el.getBoundingClientRect());
      fs = parseFloat(getComputedStyle(el).fontSize) || 100;
      letters.forEach((l, i) => { l.el.style.width = r[i].width + 'px'; l.x = r[i].left + r[i].width / 2 + scrollX; l.y = r[i].top + r[i].height / 2 + scrollY; });
      shown.classList.add('locked');
      locked = true;
    };
    const frame = () => {
      raf = 0;
      let moving = false;
      const R = fs * .62;
      for (const l of letters) {
        const dx = (l.x - scrollX - px) / R, dy = (l.y - scrollY - py) / (R * 1.6);
        const t = Math.exp(-(dx * dx + dy * dy));
        l.v += (t - l.v) * .16;
        if (Math.abs(t - l.v) > .002) moving = true; else l.v = t;
        l.el.style.fontStretch = (REST_W - (REST_W - MIN_W) * l.v).toFixed(1) + '%';
        l.el.style.fontWeight = Math.round(REST_WT + (MAX_WT - REST_WT) * l.v);
      }
      if (moving) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (locked && !raf) raf = requestAnimationFrame(frame); };
    const hero = el.closest('.hero') || el;
    hero.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return; px = e.clientX; py = e.clientY; kick(); }, { passive: true });
    hero.addEventListener('pointerleave', () => { px = py = -1e4; kick(); });
    // Lock widths once the entrance stretch has played (and the font is in), re-lock on resize
    let started = false;
    const start = () => { if (started) return; started = true; if (split()) lock(); };
    el.addEventListener('animationend', start, { once: true });
    setTimeout(start, 3200); // fallback if animationend never fires
    let rt = 0;
    addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (shown) { cancelAnimationFrame(raf); raf = 0; lock(); } }, 150); });
  }

  // Animate numbers like "1,000+" once visible
  function countUp() {
    const els = $$('[data-count]');
    const run = el => {
      const raw = el.dataset.count, m = raw.match(/^([^\d]*)([\d,]+)(.*)$/);
      if (!m || reduceMotion) return;
      const target = +m[2].replace(/,/g, ''), t0 = performance.now(), dur = 1400;
      const fmt = v => m[1] + Math.round(v).toLocaleString('en-US') + m[3];
      (function step(t) {
        const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
        el.textContent = fmt(target * e);
        if (k < 1) requestAnimationFrame(step); else el.textContent = raw;
      })(t0);
    };
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: .6 });
    els.forEach(el => io.observe(el));
  }

  /* ---------------- Work ---------------- */
  // Underwriter → builder: each step's roles sit on one ruled line; CSS draws the pen down it on scroll
  const careerStory = j => h('ol', { class: 'story', 'aria-label': `Roles held at ${j.org}, earliest first` },
    j.story.map((st, i) => h('li', { class: 'step' },
      h('span', { class: 'n', text: `${String(i + 1).padStart(2, '0')} · ${st.step}` }),
      h('ul', { class: 'rungs' }, st.roles.map(r => h('li', { text: r }))),
      h('p', { text: st.text }))));
  // A skill on the career page links to the projects that show it (same filter as the project pages'
  // Stack chips), so every claimed skill leads to its evidence. Skills no project uses stay plain text.
  const skillCounts = d => {
    const c = {};
    [...d.projects, ...d.privateWork].forEach(p => p.skills.forEach(s => { c[s] = (c[s] || 0) + 1; }));
    return c;
  };
  const skillHref = s => `projects.html?skill=${encodeURIComponent(s)}`;
  function renderWork(d) {
    const counts = skillCounts(d);
    addLd({ '@type': 'ProfilePage', name: document.title, url: SITE + 'work.html', mainEntity: author(d),
      breadcrumb: { '@type': 'BreadcrumbList', itemListElement: listItems([['Home', ''], ['Work', 'work.html']]) } });
    $('[data-render="experience"]').replaceChildren(...d.experience.map((j, i) =>
      h('li', { class: 'job ' + (i ? 'reveal' : 'enter'), style: '--d:3' },
        h('div', {}, h('span', { class: 'when', text: `${j.start} – ${j.end}` }), h('span', { class: 'place', text: j.place })),
        h('div', {},
          h('h3', { text: j.org }),
          h('p', { class: 'role', text: j.role }),
          j.story ? careerStory(j) : null,
          h('ul', { class: 'hl' }, j.highlights.map(x => h('li', { text: x }))),
          j.award ? h('span', { class: 'award' }, mark('star'), j.award) : null,
          h('ul', { class: 'chips', 'aria-label': 'Skills' }, j.skills.map(s => counts[s]
            ? h('li', {}, h('a', { class: 'chip', href: skillHref(s), text: s }))
            : h('li', { class: 'chip', text: s })))))));
    $('[data-render="education"]').replaceChildren(...d.education.map(e =>
      h('div', { class: 'edu reveal' },
        h('span', { class: 'when', text: `${e.start} – ${e.end} · ${e.place}` }),
        h('h3', { text: e.school }), h('p', { text: e.degree }), h('p', { text: e.detail }))));
    $('[data-render="skills"]').replaceChildren(...Object.entries(d.skills).map(([g, list]) =>
      h('div', {}, h('h3', { text: g }), h('ul', { class: 'chips' }, list.map(s => h('li', {}, counts[s]
        ? h('a', { href: skillHref(s) }, s, ' ', h('span', { class: 'n' }, String(counts[s]),
            h('span', { class: 'sr-only', text: counts[s] === 1 ? ' project' : ' projects' })))
        : s))))));
    // "Who, role: what happened" reads as a name line and a detail line; chess gets its knight.
    $('[data-render="extras"]').replaceChildren(...d.extras.map(x => {
      const [head, ...rest] = x.split(': ');
      return h('li', {}, /chess/i.test(x) ? mark('knight') : null,
        h('span', {}, h('strong', { text: head + (rest.length ? ':' : '') }), rest.length ? ' ' : null,
          rest.length ? h('span', { class: 'extra-detail', text: rest.join(': ') }) : null));
    }));
  }

  /* ---------------- Projects ---------------- */
  function renderProjects(d) {
    collection(d, 'Projects', 'projects.html', d.projects.map(p => [p.name, `project.html?id=${encodeURIComponent(p.id)}`]));
    const cards = d.projects.map(projectCard);
    $('[data-render="projects"]').replaceChildren(...cards);
    const priv = d.privateWork.map(p => {
      const c = h('div', { class: 'reveal' }, h('h3', { text: p.name }), h('p', { text: p.description }),
        h('ul', { class: 'chips', 'aria-label': 'Skills' }, p.skills.map(s => h('li', { class: 'chip', text: s }))));
      c.dataset.skills = p.skills.join('|');
      return c;
    });
    $('[data-render="private"]').replaceChildren(...priv);

    const all = [...cards, ...priv], counts = skillCounts(d);
    const skills = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b));
    const btns = ['All', ...skills].map(s => h('button', { class: 'pill', type: 'button', 'aria-pressed': String(s === 'All'), text: s }));
    const bar = $('[data-render="filters"]'), status = $('.filter-status');
    bar.replaceChildren(...btns);
    // Each item carries a hidden note, read first, so a screen reader hears that a dimmed item doesn't match.
    all.forEach(c => c.prepend(h('span', { class: 'sr-only match-note' })));
    const groups = [cards, priv].map(list => ({ box: list[0].parentElement, list }));
    // Matches move to the front of their list (so tab order follows), the rest slide in behind.
    // FLIP on the independent `translate` property, so it doesn't fight the scroll-reveal transform.
    const reorder = hitOf => {
      const before = new Map(all.map(c => [c, c.getBoundingClientRect()]));
      groups.forEach(({ box, list }) => box.append(...list.filter(hitOf), ...list.filter(c => !hitOf(c))));
      if (reduceMotion) return;
      all.forEach(c => {
        const a = before.get(c), b = c.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
        if (dx || dy) c.animate([{ translate: `${dx}px ${dy}px` }, { translate: '0 0' }], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' });
      });
    };
    const apply = s => {
      btns.forEach(b => b.setAttribute('aria-pressed', String(b.textContent === s)));
      const hits = new Set(all.filter(c => s === 'All' || c.dataset.skills.split('|').includes(s)));
      all.forEach(c => {
        const hit = hits.has(c);
        c.classList.toggle('dim', !hit);
        c.querySelector('.match-note').textContent = hit ? '' : `Doesn't use ${s}: `;
        c.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x.textContent === s));
      });
      reorder(c => hits.has(c));
      const n = hits.size, jobs = d.experience.filter(j => j.skills.includes(s)).map(j => j.org);
      // Always say something, so screen readers hear the result of every press (including "All").
      status.textContent = s === 'All' ? `All skills · ${n} projects` : `${s} · ${n} of ${all.length} projects, shown first` + (jobs.length ? ` · used at ${jobs.join(', ')}` : '');
    };
    bar.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      apply(b.textContent);
      // Keep the address in step (replace, not push), so reload, Back from a project and shared links keep the filter.
      try {
        const u = new URL(location.href);
        if (b.textContent === 'All') u.searchParams.delete('skill'); else u.searchParams.set('skill', b.textContent);
        history.replaceState(history.state, '', u);
      } catch (_) { /* sandboxed preview: filter still works */ }
    });
    if (params.get('skill') && counts[params.get('skill')]) apply(params.get('skill'));
  }

  /* ---------------- Not found (404.html) ----------------
     GitHub Pages serves 404.html for any missing path. The page shows the
     address that was asked for, offers the closest project or study when the
     address names one (an old /projects/<id> link, a typo'd id), and its
     search button opens the command menu already filtered by those words. */
  function renderNotFound(d) {
    let path = location.pathname + location.search;
    try { path = decodeURIComponent(path); } catch (e) {}
    $('.lost-path').textContent = path.length > 64 ? path.slice(0, 63) + '…' : path;
    const words = path.toLowerCase().replace(/\.html?\b/g, ' ').split(/[^a-z0-9]+/)
      .filter(w => w.length > 2 && !/^(www|index|project|projects|research|work|page|id)$/.test(w));
    const items = [...d.projects.map(p => [p.id, p.name, projectUrl(p.id)]),
      ...d.research.map(r => [r.id, r.title, `research.html?id=${encodeURIComponent(r.id)}`])];
    // best match: the item whose id shares the most words with the address
    const score = id => words.filter(w => id.split('-').some(k => k === w || (w.length > 3 && k.startsWith(w)))).length;
    const best = words.length ? items.map(it => [score(it[0]), it]).sort((a, b) => b[0] - a[0])[0] : null;
    if (best && best[0] > 0) {
      const g = $('.lost-guess');
      g.replaceChildren('Did you mean ', h('a', { href: best[1][2], text: best[1][1] }), '?');
      g.hidden = false;
    }
    // prefill the search only with words the site actually contains, so it never opens on "no matches"
    const hay = items.map(it => it[0] + ' ' + it[1]).join(' ').toLowerCase();
    const q = words.filter(w => hay.includes(w)).slice(0, 3).join(' ');
    if (q) { const b = $('.lost-find'); b.dataset.q = q; b.textContent = `Search for “${q}”`; }
  }
  // 404.html sets <base href="/"> so it works at any depth; a "#" link there would then load the home page,
  // so in-page links (the skip link) move focus here instead
  if ($('base')) document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'), t = a && document.getElementById(a.getAttribute('href').slice(1));
    if (!t) return;
    e.preventDefault();
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
    t.focus(); t.scrollIntoView({ block: 'start' });
  });

  /* ---------------- Project detail ---------------- */
  function renderProject(d) {
    const list = d.projects, i = list.findIndex(p => p.id === params.get('id'));
    const host = $('[data-render="project"]');
    if (i < 0) {
      setMeta({ title: 'Project not found · Thomas Mann', noindex: true });
      host.replaceChildren(h('div', { class: 'detail-hero' }, h('a', { class: 'back', href: 'projects.html' }, arrow('←'), 'All projects'),
        h('h1', { class: 'page-title', text: 'Project not found.' })));
      return;
    }
    const p = list[i], prev = list[(i - 1 + list.length) % list.length], next = list[(i + 1) % list.length];
    const path = `project.html?id=${encodeURIComponent(p.id)}`;
    setMeta({ title: `${p.name} · Thomas Mann`, description: `${p.tagline}. ${p.description}`, path });
    addLd({ '@type': 'CreativeWork', name: p.name, description: p.description, url: SITE + path, keywords: p.skills.join(', '), creator: author(d), image: `${SITE}assets/og/p-${encodeURIComponent(p.id)}.png` });
    crumbs(['Projects', 'projects.html'], [p.name, path]);
    host.replaceChildren(
      h('header', { class: 'detail-hero' },
        heroTop(h('a', { class: 'back enter', href: 'projects.html' }, arrow('←'), 'All projects'), shareLink('p', p.id)),
        h('h1', { text: p.name }),
        h('p', { class: 'tag alt enter', style: '--d:1', text: p.tagline })),
      h('div', { class: 'detail-grid' },
        h('section', { class: 'enter', style: '--d:2', 'aria-labelledby': 'how' },
          h('h2', { id: 'how', text: 'How it works' }),
          h('ol', { class: 'pipeline' }, p.steps.map(s => h('li', {}, h('div', {}, h('h3', { text: s.title }), h('p', { text: s.text })))))),
        h('div', { class: 'side' },
          h('section', { class: 'enter', style: '--d:3', 'aria-labelledby': 'why' }, h('h2', { id: 'why', text: 'The problem' }), h('p', { text: p.problem })),
          h('section', { class: 'enter', style: '--d:4', 'aria-labelledby': 'what' }, h('h2', { id: 'what', text: 'Summary' }), h('p', { text: p.description })),
          h('section', { class: 'enter', style: '--d:5', 'aria-labelledby': 'stack' }, h('h2', { id: 'stack', text: 'Stack' }),
            h('ul', { class: 'chips' }, p.skills.map(s => h('li', {}, h('a', { class: 'chip', href: skillHref(s), text: s })))),
            p.demo ? h('p', { style: 'margin-top:16px' }, h('a', { href: p.demo, rel: 'noopener' }, 'Open the live app ', arrow('↗'))) : null,
            p.repoPublic && p.repo ? h('p', { style: 'margin-top:8px' }, h('a', { href: p.repo, rel: 'noopener' }, 'Source on GitHub ', arrow('↗'))) : null))),
      p.replay ? replay(p.replay) : null,
      h('nav', { class: 'pager', 'aria-label': 'More projects' },
        h('a', { href: projectUrl(prev.id) }, h('span', {}, arrow('←'), ' Previous'), prev.name),
        h('a', { href: projectUrl(next.id) }, h('span', {}, 'Next ', arrow()), next.name)));
  }

  /* Q&A replay (synthetic): a question is embedded, every chunk gets a
     similarity score, the list re-sorts itself (FLIP), the top k are kept
     and the answer is written with citations back to them. The finished
     state is what renders at rest; motion only runs when someone asks. */
  function replay(r) {
    const STAGES = ['Embed question', 'Score chunks', `Keep top ${r.topK}`, 'Answer'];
    const qText = h('p', { class: 'rq' }), ans = h('p', { class: 'ra' }), list = h('ol', { class: 'chunks', 'aria-label': 'Chunks in the index' });
    const stages = h('ol', { class: 'stages', 'aria-label': 'Pipeline stage' }, STAGES.map((t, i) => h('li', {}, h('span', { text: String(i + 1).padStart(2, '0') }), ' ' + t)));
    const status = h('p', { class: 'sr-only', role: 'status' });
    const playBtn = h('button', { class: 'pill play', type: 'button' }, 'Replay ', arrow());
    const picks = r.questions.map((q, i) => h('button', { type: 'button', 'aria-pressed': String(i === 0), text: q.label }));
    let cur = 0, timers = [], items = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const stage = n => $$('li', stages).forEach((li, i) => { li.classList.toggle('on', i === n); li.classList.toggle('past', i < n); });
    const light = (rank, on) => {
      items.forEach(it => it.li.classList.toggle('lit', on && it.rank === rank));
      $$('.cite', ans).forEach(c => c.classList.toggle('lit', on && +c.dataset.rank === rank));
    };
    const order = arr => {
      const from = new Map(items.map(it => [it.li, it.li.getBoundingClientRect().top]));
      list.append(...arr.map(it => it.li));
      if (reduceMotion || !Element.prototype.animate) return;
      arr.forEach((it, i) => {
        const dy = from.get(it.li) - it.li.getBoundingClientRect().top;
        if (dy) it.li.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 760, delay: i * 30, easing: 'cubic-bezier(.65, 0, .25, 1)', fill: 'backwards' });
      });
    };
    const build = q => {
      qText.textContent = q.q;
      const ranked = q.chunks.map((c, i) => ({ c, i })).sort((a, b) => b.c.score - a.c.score);
      items = q.chunks.map((c, i) => {
        const rank = ranked.findIndex(x => x.i === i) + 1;
        const li = h('li', { class: rank <= r.topK ? 'hit' : 'miss', style: `--i:${i}` },
          h('span', { class: 'rk', 'aria-hidden': 'true', text: rank <= r.topK ? `[${rank}]` : '' }),
          h('span', { class: 'src', text: c.src }),
          h('span', { class: 'sc' }, h('span', { class: 'bar', style: `--s:${c.score}` }), h('span', { class: 'v', text: c.score.toFixed(2) })),
          h('span', { class: 'tx', text: c.text }),
          h('span', { class: 'sr-only', text: rank <= r.topK ? `Retrieved as source ${rank}, similarity ${c.score.toFixed(2)}.` : `Not retrieved, similarity ${c.score.toFixed(2)}.` }));
        li.addEventListener('mouseenter', () => rank <= r.topK && light(rank, true));
        li.addEventListener('mouseleave', () => light(0, false));
        return { li, rank, c };
      });
      list.replaceChildren(...[...items].sort((a, b) => a.rank - b.rank).map(it => it.li));
      // Answer: words are spans so they can be written in place without reflow; [n] become citation buttons.
      let w = 0;
      ans.replaceChildren(...q.answer.split(/(\[\d+\])/).flatMap(part => {
        const m = part.match(/^\[(\d+)\]$/);
        if (m) {
          const n = +m[1], src = q.chunks[ranked[n - 1].i].src;
          const b = h('button', { class: 'cite', type: 'button', 'data-rank': n, style: `--w:${w++}`, 'aria-label': `Source ${n}: ${src}` }, String(n));
          ['mouseenter', 'focus'].forEach(e => b.addEventListener(e, () => light(n, true)));
          ['mouseleave', 'blur'].forEach(e => b.addEventListener(e, () => light(0, false)));
          b.addEventListener('click', () => { const t = items.find(it => it.rank === n); t.li.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' }); light(n, true); });
          return [b];
        }
        return part.split(/(\s+)/).map(t => /^\s+$|^$/.test(t) ? t : h('span', { class: 'w', style: `--w:${w++}`, text: t }));
      }));
    };
    const finish = () => { box.dataset.step = 'done'; stage(-1); playBtn.disabled = false; };
    const play = () => {
      timers.forEach(clearTimeout); timers = [];
      const q = r.questions[cur];
      build(q);
      if (reduceMotion) { finish(); status.textContent = 'Answer ready, with three cited sources.'; return; }
      playBtn.disabled = true; box.classList.remove('writing');
      list.append(...items.map(it => it.li)); // back to document order
      box.dataset.step = '0'; stage(0); status.textContent = 'Replaying: ' + q.q;
      later(() => { box.dataset.step = '1'; stage(1); }, 700);
      later(() => { box.dataset.step = '2'; stage(2); order([...items].sort((a, b) => a.rank - b.rank)); }, 2000);
      later(() => { box.dataset.step = '3'; box.classList.add('writing'); stage(3); }, 3100);
      later(() => { finish(); status.textContent = 'Answer ready, with three cited sources.'; }, 3100 + ans.querySelectorAll('.w, .cite').length * 28 + 500);
    };
    picks.forEach((b, i) => b.addEventListener('click', () => {
      cur = i; picks.forEach(x => x.setAttribute('aria-pressed', String(x === b))); play();
    }));
    playBtn.addEventListener('click', play);
    const box = h('section', { class: 'replay enter', style: '--d:6', 'aria-labelledby': 'replay-h', 'data-step': 'done' },
      h('div', { class: 'replay-head' },
        h('div', {}, h('h2', { id: 'replay-h', text: 'Replay a question' }), h('p', { class: 'demo-note', text: r.note })),
        h('div', { class: 'replay-ctl' }, h('div', { class: 'seg', role: 'group', 'aria-label': 'Question' }, picks), playBtn)),
      stages,
      h('div', { class: 'replay-grid' },
        h('div', { class: 'qa' }, h('h3', { text: 'Question' }), qText, h('h3', { text: 'Answer' }), ans),
        h('div', {}, h('h3', { text: 'Retrieved from the index' }), list)),
      status);
    build(r.questions[0]);
    return box;
  }

  /* ---------------- Research ---------------- */
  function renderResearch(d) {
    const host = $('[data-render="research"]'), items = d.research, id = params.get('id');
    const item = id && items.find(x => x.id === id);
    if (item) return renderArticle(host, item, d);
    if (id) setMeta({ title: 'Research · Thomas Mann', noindex: true });
    else collection(d, 'Research', 'research.html', items.map(x => [x.title, `research.html?id=${encodeURIComponent(x.id)}`]));
    host.replaceChildren(
      h('header', { class: 'wrap page-head' },
        h('p', { class: 'label enter', text: 'Research' }),
        h('h1', { class: 'page-title enter', style: '--d:1' }, 'Notes from ', h('span', { class: 'alt', text: 'the frontier.' })),
        h('p', { class: 'enter', style: '--d:2', text: 'Longer investigations into AI in banking and credit, AI governance, and how people adopt (and misuse) AI tools.' }),
        // the Atom feed (tools/make_feed.py) for readers who follow new studies
        items.length ? h('p', { class: 'feed-line enter', style: '--d:3' },
          h('a', { href: 'feed.xml', type: 'application/atom+xml' }, 'Atom feed'),
          h('span', { text: 'New studies, in your reader' })) : null),
      h('section', { class: 'wrap', 'aria-labelledby': 'studies-h' },
        h('h2', { class: 'sr-only', id: 'studies-h', text: 'Studies' }),
        items.length
          // a ledger, newest first: the latest study leads, older ones are ruled rows with a file number
          ? h('ol', { class: 'r-index' }, items.map((x, i) => h('li', { class: i ? 'reveal' : 'lead reveal' },
              // the title is the (stretched) link, described by file number, date, status and the full summary
              // (the summary is clamped to 3 lines on phones; the description keeps all of it)
              h('article', { class: 'card r-card' },
                h('span', { class: 'meta', id: `rm-${x.id}` },
                  h('span', { class: 'no', text: `No. ${String(items.length - i).padStart(2, '0')}` }),
                  x.date ? h('span', { text: x.date }) : null,
                  x.status ? h('span', { class: 'st', text: x.status }) : null),
                h('div', { class: 'body' },
                  h('h3', { style: `view-transition-name: r-${x.id}` },
                    h('a', { class: 'card-link', href: `research.html?id=${encodeURIComponent(x.id)}`, 'aria-describedby': `rm-${x.id} rs-${x.id}`, text: x.title })),
                  h('p', { id: `rs-${x.id}`, text: x.summary })),
                h('div', { class: 'side' },
                  x.tags ? h('ul', { class: 'chips' }, x.tags.map(t => h('li', { class: 'chip', text: t }))) : null,
                  h('span', { class: 'go' }, h('span', { text: 'Read' }), arrow()))))))
          : h('div', { class: 'empty enter', style: '--d:3' }, h('h2', { text: 'First studies in progress' }),
              h('p', { text: 'Research projects will appear here as they are completed.' }))));
  }

  async function renderArticle(host, item, d) {
    const path = `research.html?id=${encodeURIComponent(item.id)}`;
    setMeta({ title: `${item.title} · Thomas Mann`, description: item.summary, path, type: 'article' });
    addLd({ '@type': 'Article', headline: item.title, description: item.summary, url: SITE + path, mainEntityOfPage: SITE + path,
      datePublished: item.date, keywords: (item.tags || []).join(', '), author: author(d), image: `${SITE}assets/og/r-${encodeURIComponent(item.id)}.png` });
    crumbs(['Research', 'research.html'], [item.title, path]);
    host.replaceChildren(h('article', { class: 'wrap' },
      h('header', { class: 'detail-hero' },
        heroTop(h('a', { class: 'back enter', href: 'research.html' }, arrow('←'), 'All research'), shareLink('r', item.id)),
        h('p', { class: 'note enter', text: [item.date, item.status].filter(Boolean).join(' · ') }),
        h('h1', { class: 'page-title study', 'data-morph': 'r', text: item.title, style: `view-transition-name: r-${item.id}` }),
        item.summary ? h('p', { class: 'tag dek alt enter', style: '--d:1', text: item.summary }) : null),
      // aria-busy reserves a screen of height (CSS) so the footer stays below the fold until the body lands.
      // The contents and the prose are created together when it does, so neither moves the other.
      h('div', { class: 'article-body enter', style: '--d:2', 'aria-busy': 'true' }, h('p', { class: 'prose-wait', text: 'Loading…' }))));
    const body = $('.article-body', host);
    const prose = h('div', { class: 'prose' });
    try {
      const [md, , dims] = await Promise.all([fetch(item.file).then(r => { if (!r.ok) throw new Error(item.file + ' ' + r.status); return r.text(); }), loadMdLibs(), loadFigDims()]);
      prose.innerHTML = window.DOMPurify.sanitize(window.marked.parse(md));
      // Same task as the insert, so the first layout already has each figure's box: nothing below it moves when it
      // loads, and it can wait until the reader is near it
      for (const img of prose.querySelectorAll('img')) {
        const wh = dims[img.getAttribute('src')];
        if (!wh || img.hasAttribute('width')) continue;
        img.width = wh[0]; img.height = wh[1];
        img.loading = 'lazy'; img.decoding = 'async';
      }
      scrollTables(prose);
      const toc = articleToc(prose);
      body.replaceChildren(...(toc ? [toc.nav, prose] : [prose]));
      // the bar sits right after the nav, in reading and tab order, and outside the article's entrance
      // animation (its transform would make a fixed bar scroll with the text)
      if (toc) { $('.toc-bar')?.remove(); $('.site-nav').after(toc.bar); toc.start(); }
      const more = keepReading(item, d.research);
      if (more) body.after(more);
      liveFigures(prose);
      // the browser looked for #section before the article existed: go there now
      const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target && prose.contains(target)) target.scrollIntoView({ behavior: 'instant' });
    } catch (e) { prose.textContent = 'Could not load this article.'; body.replaceChildren(prose); console.warn(e); }
    body.removeAttribute('aria-busy');
  }

  /* Keep reading: at the end of a study, the two studies that share the most tags with it (ties: newest first),
     each with its file number, date and the topics they share. Titles carry no view-transition name at rest;
     the one being opened gets the study's name on pageswap (see studyMorph), so it grows into the next
     study's heading without the current heading crossing over to the next page's list. */
  function keepReading(item, items) {
    const mine = new Set(item.tags || []);
    const picks = items.map((x, i) => ({ x, no: items.length - i, shared: (x.tags || []).filter(t => mine.has(t)) }))
      .filter(r => r.x.id !== item.id)
      .sort((a, b) => b.shared.length - a.shared.length || b.no - a.no).slice(0, 2);
    if (!picks.length) return null;
    return h('nav', { class: 'more-studies', 'aria-labelledby': 'more-h' },
      h('h2', { id: 'more-h', class: 'label', text: 'Keep reading' }),
      h('ol', {}, picks.map(({ x, no, shared }) => h('li', {},
        h('a', { href: `research.html?id=${encodeURIComponent(x.id)}`, 'data-study': x.id },
          h('span', { class: 'meta', text: [`No. ${String(no).padStart(2, '0')}`, x.date].filter(Boolean).join(' · ') }),
          h('span', { class: 't', text: x.title }),
          shared.length ? h('span', { class: 'shared', text: 'Also on ' + shared.slice(0, 3).join(', ') }) : null,
          h('span', { class: 'go' }, h('span', { text: 'Read' }), arrow()))))));
  }

  /* Research figures are drawn into the page rather than shown as <img>: they follow the theme toggle (an <img> SVG
     only sees the system theme), and the first time one scrolls into view its marks are drawn, left to right like
     a ledger being posted: bars grow from their baseline, lines are stroked, points set. Labels and figures in
     text never move, so every value is readable throughout. Each SVG lives in a shadow root so its own <style>
     and generic ids ("t", "d") can't touch the page or each other. Fetched only when near the viewport; if
     anything fails the <img> stays. Reduced motion: drawn complete, no animation. */
  const FIG_CSS = `:host{display:inline-block;vertical-align:baseline;max-width:100%}svg{display:block;width:100%;height:100%}
  .m{transform-box:fill-box}.bar-v{transform-origin:50% 100%}.bar-h{transform-origin:0 50%}.dot{transform-origin:50% 50%}
  :host(.wait) .bar-v{transform:scaleY(0)}:host(.wait) .bar-h{transform:scaleX(0)}:host(.wait) .dot{transform:scale(0)}
  :host(.wait) .ln,:host(.go) .ln{stroke-dasharray:1 1}:host(.wait) .ln{stroke-dashoffset:1}
  :host(.go) .m{transition:transform .75s cubic-bezier(.2,.75,.2,1) var(--t),stroke-dashoffset .9s cubic-bezier(.4,0,.2,1) var(--t)}
  :host(.go) .dot{transition-duration:.4s}@media print{:host(.wait) .m{transform:none;stroke-dashoffset:0}}`;
  const FILL = /\b(acc2?|watch|high|ink|mut|ocr2?)\b/, STROKE = /\b(accs|watchs|highs|inks|muts)\b/;
  function figCss(css) {
    // the figure's dark palette is keyed to the system; key it to the host's .dark class instead
    const at = css.search(/@media\s*\(\s*prefers-color-scheme\s*:\s*dark\s*\)\s*\{/);
    if (at < 0) return css;
    const open = css.indexOf('{', at) + 1;
    let depth = 1, i = open;
    for (; i < css.length && depth; i++) depth += css[i] === '{' ? 1 : css[i] === '}' ? -1 : 0;
    const inner = css.slice(open, i - 1).replace(/([^{}]+)\{/g, (m, sel) => sel.split(',').map(x => ':host(.dark) ' + x.trim()).join(',') + '{');
    // screen only: on paper the figure is always its light palette
    return css.slice(0, at) + '@media screen{' + inner + '}' + css.slice(i);
  }
  function figMarks(svg) {
    const vb = svg.viewBox.baseVal, W = (vb && vb.width) || 1, H = (vb && vb.height) || 1;
    const marks = [];
    for (const el of svg.querySelectorAll('rect,circle,line,path,polyline')) {
      const c = el.getAttribute('class') || '';
      if (/\b(bg|box\w*|rule2?)\b/.test(c) && !(el.tagName === 'circle')) continue;
      if (el.closest('defs,marker,clipPath,mask,pattern')) continue;
      let b; try { b = el.getBBox(); } catch (e) { continue; }
      if (el.tagName === 'rect') {
        if (!FILL.test(c) || (b.width > W * .9 && b.height > H * .5)) continue;
        el.classList.add('m', b.height > b.width ? 'bar-v' : 'bar-h');
      } else if (el.tagName === 'circle') {
        if (b.width > W * .2) continue;
        el.classList.add('m', 'dot');
      } else if (el.tagName === 'path' && FILL.test(c) && b.width < W * .05 && b.height < H * .1) {
        el.classList.add('m', 'dot'); // half-filled markers, arrowheads: set like points
      } else {
        if (!STROKE.test(c) || el.hasAttribute('stroke-dasharray') || getComputedStyle(el).strokeDasharray !== 'none') continue;
        el.setAttribute('pathLength', '1');
        el.classList.add('m', 'ln');
      }
      marks.push([el, b.x / W]);
    }
    for (const [el, x] of marks) el.style.setProperty('--t', (Math.max(0, Math.min(1, x)) * .55).toFixed(3) + 's');
    return marks.length;
  }
  async function liveFigure(img, drawIo) {
    const src = img.getAttribute('src');
    const txt = await fetch(src).then(r => { if (!r.ok) throw new Error(src + ' ' + r.status); return r.text(); });
    const doc = new DOMParser().parseFromString(txt, 'image/svg+xml');
    const svg = doc.documentElement;
    if (svg.localName !== 'svg' || doc.querySelector('parsererror')) throw new Error(src + ': not an SVG');
    // same-origin files from the research agent, but treat them as images: nothing that could run
    for (const el of svg.querySelectorAll('script,foreignObject,iframe,a')) el.remove();
    for (const el of [svg, ...svg.querySelectorAll('*')])
      for (const a of [...el.attributes]) if (/^on/i.test(a.name) || /^\s*javascript:/i.test(a.value)) el.removeAttribute(a.name);
    for (const st of svg.querySelectorAll('style')) st.textContent = figCss(st.textContent);
    svg.removeAttribute('width'); svg.removeAttribute('height');
    // the host carries the name (the article's alt text); the SVG's own title/desc stay inside, hidden
    svg.setAttribute('aria-hidden', 'true'); svg.removeAttribute('role'); svg.removeAttribute('aria-labelledby');
    const host = h('span', { class: 'fig', role: 'img', 'aria-label': img.alt,
      style: `width:${img.getAttribute('width')}px;aspect-ratio:${img.getAttribute('width')}/${img.getAttribute('height')}` });
    host.classList.toggle('dark', mode() === 'dark');
    const shadow = host.attachShadow({ mode: 'open' });
    shadow.append(h('style', { text: FIG_CSS }), document.importNode(svg, true));
    // swap only if the box is identical, so nothing on the page moves
    const before = img.getBoundingClientRect();
    img.replaceWith(host);
    const after = host.getBoundingClientRect();
    if (Math.abs(after.height - before.height) > .5 || Math.abs(after.width - before.width) > .5) { host.replaceWith(img); return; }
    // draw it in only if the reader can't see it yet
    if (!reduceMotion && drawIo && after.top > innerHeight && figMarks(shadow.querySelector('svg'))) {
      host.classList.add('wait');
      drawIo.observe(host);
    }
  }
  function liveFigures(prose) {
    const imgs = $$('img', prose).filter(i => /^research\/[^?#]+\.svg$/.test(i.getAttribute('src') || '') && i.getAttribute('width') && i.getAttribute('height'));
    if (!imgs.length || !('attachShadow' in Element.prototype) || !('IntersectionObserver' in window)) return;
    const drawIo = new IntersectionObserver(es => {
      for (const e of es) if (e.isIntersecting) {
        drawIo.unobserve(e.target);
        e.target.classList.add('go');
        requestAnimationFrame(() => requestAnimationFrame(() => e.target.classList.remove('wait')));
        setTimeout(() => e.target.classList.remove('go'), 1800);
      }
    }, { threshold: .4 });
    const near = new IntersectionObserver(es => {
      for (const e of es) if (e.isIntersecting) { near.unobserve(e.target); liveFigure(e.target, drawIo).catch(err => console.warn(err)); }
    }, { rootMargin: '800px 0px' });
    imgs.forEach(i => near.observe(i));
  }

  /* Contents for a long study: one numbered entry per section (h2), like the index of a credit file.
     On wide screens it is a sticky rail beside the text and a cobalt marker slides to the section being read
     (aria-current="location"); on narrow screens it is a plain list above the text. A mono line under the label
     gives the length (sections, minutes) and, once reading, the section number and minutes left. */
  /* Wide tables scroll sideways inside their own box (on phones most do). A box that scrolls must be reachable by
     keyboard, so while it overflows it is a named region with a tab stop (arrow keys then scroll it); when it fits,
     it is a plain box and adds no tab stop. The table itself keeps its table semantics. */
  function scrollTables(prose) {
    const boxes = [...prose.querySelectorAll('table')].map((table, i) => {
      const box = h('div', { class: 'table-scroll' });
      table.before(box); box.append(table);
      let head = box.previousElementSibling;
      while (head && !/^H[2-4]$/.test(head.tagName)) head = head.previousElementSibling;
      box.dataset.name = `Table ${i + 1}${head ? ': ' + head.textContent.trim() : ''}, scrolls sideways`;
      return box;
    });
    if (!boxes.length) return;
    const fit = box => {
      const wide = box.scrollWidth > box.clientWidth + 1;
      if (wide === box.hasAttribute('tabindex')) return;
      if (wide) { box.tabIndex = 0; box.setAttribute('role', 'region'); box.setAttribute('aria-label', box.dataset.name); }
      else { box.removeAttribute('tabindex'); box.removeAttribute('role'); box.removeAttribute('aria-label'); }
    };
    boxes.forEach(fit);
    if ('ResizeObserver' in window) { const ro = new ResizeObserver(es => es.forEach(e => fit(e.target))); boxes.forEach(b => ro.observe(b)); }
  }

  function articleToc(prose) {
    const hs = $$('h2', prose);
    if (hs.length < 3) return null;
    const slug = t => t.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-');
    const used = new Set();
    const items = hs.map((hd, i) => {
      if (!hd.id) {
        const base = slug(hd.textContent) || 'section';
        let id = base, n = 2;
        while (used.has(id) || document.getElementById(id)) id = `${base}-${n++}`;
        hd.id = id;
      }
      used.add(hd.id);
      return h('li', {}, h('a', { href: '#' + hd.id },
        h('span', { class: 'n', 'aria-hidden': 'true', text: String(i + 1).padStart(2, '0') }), h('span', { text: hd.textContent })));
    });
    const mark = h('li', { class: 'toc-mark', 'aria-hidden': 'true' });
    const list = h('ol', {}, items, mark);
    // Reading time, counted from the text itself (230 words a minute): words[k] is section k's share,
    // pre the words before the first section
    const words = hs.map(() => 0);
    let pre = 0, sec = -1;
    for (const el of prose.children) {
      const k = hs.indexOf(el);
      if (k >= 0) sec = k;
      const n = (el.textContent.match(/\S+/g) || []).length;
      if (sec < 0) pre += n; else words[sec] += n;
    }
    // a reference list isn't read through
    hs.forEach((hd, k) => { if (/^(sources|references)$/i.test(hd.textContent.trim())) words[k] = 0; });
    const mins = n => Math.max(1, Math.round(n / 230));
    const total = pre + words.reduce((a, b) => a + b, 0);
    const pad = n => String(n).padStart(2, '0');
    const meta = h('p', { class: 'toc-meta', text: `${hs.length} sections · ${mins(total)} min read` });
    // Phones and tablets: the list sits above the text, so once it has scrolled away a thin bar under the nav (placed after the nav by the caller)
    // keeps the same line in view (section, title, minutes left) and is a link back to the list. It is fixed,
    // so showing it or changing its text never moves the page; a cobalt rule under it fills section by section.
    const barN = h('span', { class: 'n' }), barT = h('span', { class: 't' }), barM = h('span', { class: 'm' }), barP = h('span', { class: 'p', 'aria-hidden': 'true' });
    const bar = h('a', { class: 'toc-bar', href: '#toc-h' }, barN, barT, barM, h('span', { class: 'sr-only', text: ', back to contents' }), barP);
    const nav = h('nav', { class: 'toc', 'aria-labelledby': 'toc-h' }, h('h2', { id: 'toc-h', class: 'label', text: 'Contents' }), meta, list);
    let cur = -2, raf = 0, shown = null;
    const showBar = on => { if (on === shown) return; shown = on; bar.classList.toggle('on', on); if (on) bar.removeAttribute('tabindex'); else bar.tabIndex = -1; };
    const placeBar = () => {
      // only while the list is off screen and the reader is still in the text
      const top = parseFloat(getComputedStyle(bar).top) || 0;
      showBar(cur >= 0 && list.getBoundingClientRect().bottom < top && prose.getBoundingClientRect().bottom > top + bar.offsetHeight + 40);
    };
    const update = () => {
      raf = 0;
      // a section is current once its heading passes a third of the way up the screen
      const line = innerHeight / 3;
      let i = -1;
      for (let k = 0; k < hs.length && hs[k].getBoundingClientRect().top <= line; k++) i = k;
      if (i === cur) return placeBar();
      cur = i;
      items.forEach((li, k) => { const a = li.firstChild; if (k === i) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
      // while reading: where you are and what is left, from the start of the current section
      const left = i < 0 ? total : words.slice(i).reduce((a, b) => a + b, 0);
      const leftTxt = left ? mins(left) + ' min left' : 'end of text';
      meta.textContent = i < 0 ? `${hs.length} sections · ${mins(total)} min read` : `${pad(i + 1)} of ${pad(hs.length)} · ${leftTxt}`;
      if (i >= 0) {
        barN.textContent = `${pad(i + 1)}/${pad(hs.length)}`;
        barT.textContent = hs[i].textContent;
        barM.textContent = leftTxt;
        barP.style.transform = `scaleX(${total ? (total - left) / total : 1})`;
      }
      placeBar();
      if (i < 0) { mark.classList.remove('on'); return; }
      mark.style.transform = `translateY(${items[i].offsetTop}px)`;
      mark.style.height = items[i].offsetHeight + 'px';
      mark.classList.add('on');
    };
    const queue = () => { raf ||= requestAnimationFrame(update); };
    const start = () => {
      update();
      addEventListener('scroll', queue, { passive: true });
      addEventListener('resize', () => { cur = -2; queue(); }, { passive: true });
    };
    return { nav, bar, start };
  }

  /* ---------------- Command palette (⌘K) ---------------- */
  // The lab's demos have deep links (index.html#lab-policy …). On the home page the
  // command switches the tab in place; elsewhere it navigates there.
  const LAB = [['lab-inbox', 'Inbox triage', 'email llm triage'], ['lab-8k', '8-K alerts', 'sec filings feed'], ['lab-policy', 'AI use check', 'governance policy decision tree']];
  function setupPalette(d) {
    const dlg = $('.palette'); if (!dlg) return;
    const input = $('input', dlg), list = $('ul', dlg), empty = $('.palette-empty', dlg), status = $('.palette-status', dlg);
    let announce = 0, opener = null;
    const go = url => () => { location.href = url; };
    const cmds = [
      { t: 'Home', s: 'page', run: go('index.html') },
      { t: 'Work & experience', s: 'page', run: go('work.html') },
      { t: 'Projects', s: 'page', run: go('projects.html') },
      { t: 'Research', s: 'page', run: go('research.html') },
      ...d.projects.map(p => ({ t: p.name, s: 'project', k: p.tagline + ' ' + p.skills.join(' '), run: go(projectUrl(p.id)) })),
      ...d.research.map(r => ({ t: r.title, s: 'research', run: go(`research.html?id=${encodeURIComponent(r.id)}`) })),
      ...LAB.map(([id, name, k]) => ({ t: 'The lab: ' + name, s: 'demo', k: k + ' lab demo', owns: !!labJump,
        run: labJump ? () => labJump(id, { scroll: true, focus: true, url: true }) : go('index.html#' + id) })),
      { t: 'Email Thomas', s: 'action', run: () => { location.href = 'mailto:' + d.contact.email; } },
      { t: 'Copy email address', s: 'action', run: () => copyEmail(d.contact.email) },
      { t: 'Open LinkedIn', s: 'action', run: () => window.open(d.contact.linkedin, '_blank', 'noopener') },
      ...(hasResume ? [{ t: 'Download résumé (PDF)', s: 'action', k: 'cv resume pdf', run: () => { const a = h('a', { href: RESUME, download: '' }); document.body.append(a); a.click(); a.remove(); } }] : []),
      { t: 'Toggle light / dark theme', s: 'action', run: toggleTheme }
    ];
    let shown = cmds, sel = 0;
    const draw = () => {
      list.replaceChildren(...shown.map((c, i) => {
        const li = h('li', { role: 'option', id: 'cmd-' + i, 'aria-selected': String(i === sel) }, h('span', { text: c.t }), h('small', { text: c.s }));
        li.addEventListener('click', () => runCmd(c));
        li.addEventListener('pointermove', () => { if (sel !== i) { sel = i; mark(); } });
        return li;
      }));
      const none = !shown.length;
      list.hidden = none; empty.hidden = !none;
      input.setAttribute('aria-expanded', String(!none));
      if (none) empty.textContent = `No matches for “${input.value.trim()}”. Try a skill, like RAG or Python.`;
      // Announce the result count once typing pauses, not on every keystroke.
      clearTimeout(announce);
      announce = setTimeout(() => { status.textContent = none ? 'No matches' : `${shown.length} result${shown.length === 1 ? '' : 's'}`; }, 450);
      mark(true);
    };
    // The ink bar behind the selected row: slides to it, or jumps there when the list was just redrawn.
    const pen = snap => {
      const li = list.children[sel];
      if (!li || !dlg.open) { list.classList.remove('pen'); return; }
      if (snap) list.classList.add('snap');
      list.style.setProperty('--y', li.offsetTop + 'px');
      list.style.setProperty('--h', li.offsetHeight + 'px');
      list.classList.add('pen');
      if (snap) { void list.offsetWidth; list.classList.remove('snap'); }
    };
    const mark = (snap = false) => {
      $$('li', list).forEach((li, i) => li.setAttribute('aria-selected', String(i === sel)));
      if (shown.length) input.setAttribute('aria-activedescendant', 'cmd-' + sel); else input.removeAttribute('aria-activedescendant');
      list.children[sel]?.scrollIntoView({ block: 'nearest' });
      pen(snap);
    };
    const filter = () => {
      const q = input.value.trim().toLowerCase();
      // every word must appear somewhere, in any order ("filing sec" still finds the SEC filing analyzer)
      const qs = q.split(/\s+/).filter(Boolean);
      shown = !qs.length ? cmds : cmds.filter(c => { const t = (c.t + ' ' + c.s + ' ' + (c.k || '')).toLowerCase(); return qs.every(w => t.includes(w)); });
      sel = 0; draw();
    };
    // A command that moves focus itself (the lab tabs) keeps it: don't hand it back to the opener.
    const runCmd = c => { if (c.owns) opener = null; dlg.classList.add('ran'); dlg.close(); c.run(); };
    const open = (q = '') => { if (dlg.open) return; opener = document.activeElement; input.value = q; status.textContent = ''; dlg.classList.remove('ran'); filter(); dlg.showModal(); pen(true); input.focus(); };
    addEventListener('resize', () => { if (dlg.open) pen(true); });
    // Hand focus back to whatever opened the menu (unless a command navigated away).
    dlg.addEventListener('close', () => { clearTimeout(announce); if (opener && opener.isConnected && document.activeElement !== opener) opener.focus({ preventScroll: true }); opener = null; });
    input.addEventListener('input', filter);
    input.addEventListener('keydown', e => {
      const n = shown.length;
      const to = { ArrowDown: (sel + 1) % n, ArrowUp: (sel - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
      // Home/End move the caret while there is text to edit; they pick the first/last command otherwise.
      const caretKey = (e.key === 'Home' || e.key === 'End') && input.value && !e.ctrlKey;
      if (to != null && n && !caretKey) { sel = to; mark(); e.preventDefault(); }
      else if (e.key === 'Enter' && shown[sel]) { e.preventDefault(); runCmd(shown[sel]); }
    });
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    $$('.palette-open').forEach(b => b.addEventListener('click', () => open(b.dataset.q)));
    document.addEventListener('keydown', e => {
      const typing = /input|textarea|select/i.test(document.activeElement?.tagName || '');
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) { e.preventDefault(); dlg.open ? dlg.close() : open(); }
    });
  }

  /* ---------------- The lab: three demos behind tabs (synthetic data) ----------------
     One Pause button and one visibility check drive whichever tab is open;
     the hidden demo never runs. Each demo also holds still while the pointer
     or focus is inside it, so nothing moves under the reader.
     Each tab has a deep link (#lab-inbox, #lab-8k, #lab-policy): a link or
     the command menu opens that tab; picking a tab updates the address. */
  let labJump = null;
  function lab() {
    const box = $('.demo'); if (!box) return;
    const pauseBtn = $('.demo-pause');
    const tabs = $$('[role="tab"]', box);
    const demos = { 'lab-8k': eightK(), 'lab-inbox': inbox(), 'lab-policy': policy() };
    let paused = false, visible = true, active = 'lab-inbox'; // inbox first until the 8-K feed uses real data
    const sync = () => Object.entries(demos).forEach(([id, d]) => d.allow(!paused && visible && !document.hidden && id === active));
    const setPaused = v => { paused = v; box.classList.toggle('paused', v); pauseBtn.textContent = v ? 'Play' : 'Pause'; sync(); }; // the label says what it will do, so no aria-pressed
    const select = (tab, focus, url) => {
      tabs.forEach(t => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
        $('#' + t.getAttribute('aria-controls')).hidden = !on;
      });
      active = tab.getAttribute('aria-controls');
      pauseBtn.hidden = !demos[active].moves; // the decision tree never moves on its own
      if (focus) tab.focus();
      if (url && location.hash !== '#' + active) history.replaceState(history.state, '', '#' + active);
      sync();
    };
    // Open a tab by its panel id; scroll the lab into view only as far as needed.
    labJump = (id, { scroll, focus, url } = {}) => {
      const tab = tabs.find(t => t.getAttribute('aria-controls') === id);
      if (!tab) return;
      select(tab, false, url);
      if (scroll) box.scrollIntoView({ block: 'nearest', behavior: reduceMotion || !focus ? 'instant' : 'smooth' });
      if (focus) tab.focus({ preventScroll: true });
    };
    const fromHash = () => labJump(location.hash.slice(1));
    window.addEventListener('hashchange', () => labJump(location.hash.slice(1), { scroll: true }));
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t, false, true));
      t.addEventListener('keydown', e => {
        const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (n == null) return;
        e.preventDefault(); select(tabs[(n + tabs.length) % tabs.length], true, true);
      });
    });
    pauseBtn.addEventListener('click', () => setPaused(!paused));
    if ('IntersectionObserver' in window) new IntersectionObserver(([en]) => { visible = en.isIntersecting; sync(); }).observe(box);
    document.addEventListener('visibilitychange', sync);
    setPaused(reduceMotion);
    fromHash(); // before the page is revealed, so the right tab is the first one seen
  }

  // Shared timer logic: runs only when the lab allows it and nobody is reading.
  function ticker(el, fn, ms) {
    let allowed = false, hovering = false, timer = 0;
    const run = () => { clearInterval(timer); timer = allowed && !hovering ? setInterval(fn, ms) : 0; };
    ['mouseenter', 'focusin'].forEach(ev => el.addEventListener(ev, () => { hovering = true; run(); }));
    ['mouseleave', 'focusout'].forEach(ev => el.addEventListener(ev, () => { hovering = false; run(); }));
    return { allow: v => { allowed = v; run(); }, moves: true };
  }
  const clockText = m => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const pickNot = (n, last) => { let i; do { i = Math.floor(Math.random() * n); } while (i === last && n > 1); return i; };

  /* 8-K alert triage */
  function eightK() {
    const feed = $('.feed');
    const COS = [['HRBR', 'Harborview Bancorp'], ['KSTL', 'Kestrel Logistics'], ['PNLK', 'Pinelake Foods'], ['ORVM', 'Orvium Materials'], ['BLFN', 'Bluefin Health'], ['CDRX', 'Cedar Ridge Energy'], ['MRDN', 'Meridian Hospitality'], ['TLLS', 'Tallis Software'], ['QNTR', 'Quarry & Stone Co.']];
    const ITEMS = [
      { code: '4.02', p: 'high', hd: 'Prior financial statements should no longer be relied upon', why: 'Restatement risk: revisit covenant calculations built on those numbers.' },
      { code: '2.04', p: 'high', hd: 'Triggering event accelerates a direct financial obligation', why: 'Possible default or acceleration: check exposure and cross-default terms.' },
      { code: '1.03', p: 'high', hd: 'Company files for Chapter 11 protection', why: 'Bankruptcy filing: immediate credit review.' },
      { code: '5.02', p: 'watch', hd: 'Chief Financial Officer departs; interim CFO named', why: 'Finance leadership change: watch the next reporting cycle.' },
      { code: '2.03', p: 'watch', hd: 'Enters new $150M term loan facility', why: "New debt changes leverage: update the borrower's debt schedule." },
      { code: '1.01', p: 'watch', hd: 'Signs material supply agreement with new customer', why: 'Revenue concentration may shift: note for the next review.' },
      { code: '2.02', p: 'info', hd: 'Announces quarterly results', why: 'Routine earnings release: summarise, no action needed.' },
      { code: '7.01', p: 'info', hd: 'Investor presentation furnished (Reg FD)', why: 'Routine disclosure: index for search, no action needed.' },
      { code: '8.01', p: 'info', hd: 'Board declares regular quarterly dividend', why: 'Routine: no change in credit picture.' }
    ];
    let filter = 'all', clock = 9 * 60 + 2, last = -1, lastCo = -1;
    const status = $('.filter-status'), MAXPIN = 2; // two pins still leave the live stream in view on a phone
    const pinned = () => $$('.alert.pinned', feed);
    const firstLoose = () => $('.alert:not(.pinned)', feed);
    const has = x => x.contains(document.activeElement);
    // Move a row to a new place in the list. Moving a node drops focus, so put it
    // back, and glide the row from where it was (FLIP) so the reader can follow it.
    const move = (li, before) => {
      const from = li.getBoundingClientRect(), focus = has(li) ? document.activeElement : null;
      li.style.animation = 'none'; // don't replay the arrival fade on a row that's only moving
      feed.insertBefore(li, before);
      if (focus) focus.focus({ preventScroll: true });
      feed.scrollTop = 0; // focusing a lower row can scroll the clipped feed; the pins live at the top
      if (!reduceMotion && li.animate && !li.hidden) {
        const to = li.getBoundingClientRect();
        li.animate([{ transform: `translateY(${from.top - to.top}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.16, 1, .3, 1)' });
      }
    };
    // The feed is one tab stop (roving tabindex), like the inbox lanes: Tab lands
    // on the last-visited control, or the top visible alert; Up/Down move between
    // visible alerts in the same column, Left/Right between an alert and its Pin.
    let stop = null, chosen = false; // until the reader visits an alert, the stop follows the top one
    const cells = () => $$('.alert:not([hidden])', feed).map(li => [$('.open-why', li), $('.pin', li)]);
    const rove = () => {
      const grid = cells(), all = grid.flat();
      if (!chosen || !all.includes(stop)) stop = grid[0]?.[0] || null;
      $$('.alert button', feed).forEach(b => { b.tabIndex = b === stop ? 0 : -1; });
    };
    feed.addEventListener('focusin', e => { const b = e.target.closest('.alert button'); if (b) { stop = b; chosen = true; rove(); } });
    feed.addEventListener('keydown', e => {
      const b = e.target.closest('.alert button'); if (!b || e.altKey || e.ctrlKey || e.metaKey) return;
      const grid = cells(), r = grid.findIndex(row => row.includes(b)), c = grid[r].indexOf(b);
      const go = { ArrowDown: () => grid[r + 1]?.[c], ArrowUp: () => grid[r - 1]?.[c], Home: () => grid[0][c],
        End: () => grid[grid.length - 1][c], ArrowRight: () => grid[r][1], ArrowLeft: () => grid[r][0] }[e.key];
      if (!go) return;
      e.preventDefault();
      const t = go();
      if (t && t !== b) t.focus();
    });
    const setPin = (li, on) => {
      // Pinned rows sit above the rule in the order they were pinned; an unpinned
      // row goes back to the top of the live stream. Either way: just before the
      // first unpinned row, found before this row changes state.
      const before = firstLoose();
      li.classList.toggle('pinned', on);
      $('.pin', li).setAttribute('aria-pressed', String(on));
      move(li, before);
    };
    const make = () => {
      const it = ITEMS[last = pickNot(ITEMS.length, last)];
      const co = COS[lastCo = pickNot(COS.length, lastCo)];
      clock += 1 + Math.floor(Math.random() * 6);
      const btn = h('button', { type: 'button', class: 'open-why', 'aria-expanded': 'false', tabindex: '-1' },
        h('span', { class: 'tk', text: co[0] }), h('span', { class: 'hd', text: it.hd }), h('span', { class: 'pri ' + it.p, text: it.p }),
        h('span', { class: 'meta', text: `${clockText(clock)} ET · Item ${it.code} · ${co[1]}` }), h('span', { class: 'why', text: 'Why: ' + it.why }));
      const pin = h('button', { type: 'button', class: 'pin', 'aria-pressed': 'false', tabindex: '-1', 'aria-label': `Pin ${co[0]} alert, Item ${it.code}` },
        h('span', { class: 'ic', 'aria-hidden': 'true' }), h('span', { text: 'Pin' }));
      $('.ic', pin).innerHTML = '<svg viewBox="0 0 16 16" focusable="false"><path d="M5.5 2h5M7 2v4L4.5 9h7L9 6V2M8 9v5"/></svg>';
      const li = h('li', { class: 'alert' }, btn, pin);
      li.dataset.p = it.p; li.hidden = filter !== 'all' && filter !== it.p;
      btn.addEventListener('click', () => btn.setAttribute('aria-expanded', String(li.classList.toggle('open'))));
      pin.addEventListener('click', () => {
        const on = !li.classList.contains('pinned'), was = pinned();
        let msg = `${co[0]} ${on ? 'pinned' : 'unpinned'}.`;
        if (on && was.length >= MAXPIN) { setPin(was[0], false); msg += ` ${$('.tk', was[0]).textContent} unpinned to make room.`; }
        setPin(li, on);
        const n = pinned().length;
        status.textContent = `${msg} ${n ? n + ' pinned above the feed.' : 'Nothing pinned.'}`;
      });
      return li;
    };
    // New alerts arrive below anything pinned; the oldest unpinned row the reader
    // isn't on drops off the end.
    const push = () => {
      feed.insertBefore(make(), firstLoose());
      while (feed.children.length > 14) { const x = [...feed.children].reverse().find(r => !r.classList.contains('pinned') && !has(r)); if (!x) break; x.remove(); }
      rove();
    };
    for (let k = 0; k < 6; k++) push();
    $('.demo-filters').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      filter = b.dataset.p;
      $$('.demo-filters button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      $$('.alert', feed).forEach(li => { li.hidden = filter !== 'all' && li.dataset.p !== filter; });
      rove();
      const shown = $$('.alert', feed).filter(li => !li.hidden).length;
      status.textContent = filter === 'all' ? `Showing all ${shown} alerts` : `${shown} ${filter} alert${shown === 1 ? '' : 's'} shown`;
    });
    return ticker(feed, push, 2600);
  }

  /* Inbox triage: a message is read in the slot at the top, gets a lane and a
     reason, then drops into its lane (FLIP, so nothing else on the page moves). */
  function inbox() {
    const panel = $('#lab-inbox'), slot = $('.reading', panel), why = $('.inbox-why', panel);
    const LANES = { act: 'Act today', hand: 'Hand off', fyi: 'FYI' };
    const MAIL = [
      { l: 'act', from: 'Borrower · Pinelake Foods', s: 'Closing moved up: can we sign Thursday?', why: 'A borrower needs a date decision: reply today.' },
      { l: 'act', from: 'Loan officer', s: 'Policy exception request on a pending deal', why: 'The deal is stalled until someone with authority approves it.' },
      { l: 'act', from: 'Title company', s: 'Lien search shows an unexpected UCC filing', why: 'Possible blocker to closing: review before anything else.' },
      { l: 'act', from: 'Borrower · Kestrel Logistics', s: 'Question about a late payment notice', why: 'Payment problem on an active loan: respond the same day.' },
      { l: 'hand', from: 'Credit admin', s: 'Updated tax returns received for annual review', why: 'Routine document: route to the analyst on the file.' },
      { l: 'hand', from: 'Appraiser', s: 'Draft appraisal ready for review', why: 'Needs a reviewer, not the inbox owner.' },
      { l: 'hand', from: 'Borrower · Cedar Ridge Energy', s: 'Renewed insurance certificate attached', why: 'Collateral paperwork: send to loan servicing.' },
      { l: 'hand', from: 'Operations', s: 'Request to change a payment draft date', why: 'Servicing change: belongs with operations.' },
      { l: 'fyi', from: 'Industry newsletter', s: 'Weekly rate outlook', why: 'Newsletter: read in the daily digest.' },
      { l: 'fyi', from: 'Compliance', s: 'Reminder: annual training due end of month', why: 'Deadline is weeks away: no action today.' },
      { l: 'fyi', from: 'Calendar', s: 'Pipeline meeting moved to 2:30', why: 'Calendar update: no reply needed.' },
      { l: 'fyi', from: 'Marketing', s: 'New branch opening announcement', why: 'Announcement: nothing to do.' }
    ];
    const lane = k => $('.lane.' + k, panel);
    let last = -1, clock = 8 * 60 + 14, pending = 0;
    const counts = { act: 0, hand: 0, fyi: 0 };
    const count = (k, d) => { $('.n', lane(k)).textContent = counts[k] += d; };
    const has = x => x.contains(document.activeElement);
    // The three lanes are one tab stop (roving tabindex): Tab lands on the
    // selected or last-visited message, arrow keys move between messages and
    // lanes, and the next Tab reaches the move buttons.
    const lanesEl = $('.lanes', panel);
    let stop = null, chosen = false; // until the reader visits a row, the stop follows the newest
    const rows = () => $$('.lane button', panel);
    const rove = () => {
      const all = rows();
      if (!chosen || !all.includes(stop)) stop = all.find(b => b.getAttribute('aria-pressed') === 'true') || all[0] || null;
      all.forEach(b => { b.tabIndex = b === stop ? 0 : -1; });
    };
    lanesEl.addEventListener('focusin', e => { const b = e.target.closest('.lane button'); if (b) { stop = b; chosen = true; rove(); } });
    lanesEl.addEventListener('keydown', e => {
      const b = e.target.closest('.lane button'); if (!b || e.altKey || e.ctrlKey || e.metaKey) return;
      const cols = $$('.lane ol', panel).map(ol => $$('button', ol));
      const c = cols.findIndex(col => col.includes(b)), r = cols[c].indexOf(b);
      let t = null;
      if (e.key === 'ArrowDown') t = cols[c][r + 1];
      else if (e.key === 'ArrowUp') t = cols[c][r - 1];
      else if (e.key === 'Home') t = cols[c][0];
      else if (e.key === 'End') t = cols[c][cols[c].length - 1];
      else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const d = e.key === 'ArrowRight' ? 1 : -1;
        for (let i = c + d; i >= 0 && i < cols.length && !t; i += d) if (cols[i].length) t = cols[i][Math.min(r, cols[i].length - 1)];
      } else return;
      e.preventDefault();
      if (t) t.focus();
    });
    // "Disagree with the model": the selected message can be moved to another
    // lane. The model's lane and reason stay on the row, so the override is visible.
    const moveBox = h('div', { class: 'inbox-move', role: 'group', 'aria-label': 'Move this message', hidden: '' });
    why.after(moveBox);
    const showWhy = li => {
      const m = li._m, k = li.dataset.l, was = li.dataset.was;
      $$('.lane button', panel).forEach(b => b.setAttribute('aria-pressed', String(b === $('button', li))));
      why.replaceChildren(...(was
        ? [h('b', { text: `You: ${LANES[k]}. ` }), `The model said ${LANES[was]}: ${m.why}`]
        : [h('b', { text: LANES[k] + ': ' }), m.why]));
      moveBox.replaceChildren(h('span', { class: 'label', text: was ? 'Move to' : 'Disagree? Move to' }),
        ...Object.keys(LANES).filter(x => x !== k).map(x => {
          const b = h('button', { type: 'button', class: 'pill to-' + x, text: LANES[x] });
          b.addEventListener('click', () => relane(li, x));
          return b;
        }));
      moveBox.hidden = false;
    };
    // Glide a row from where it was (FLIP), so the reader can follow it.
    const glide = (li, from) => {
      if (!from || reduceMotion || !li.animate) return;
      const to = li.getBoundingClientRect();
      li.animate([{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)`, opacity: .4 }, { transform: 'none', opacity: 1 }],
        { duration: 520, easing: 'cubic-bezier(.16, 1, .3, 1)' });
    };
    // Each lane shows its newest four; never drop the row the reader is on.
    const trim = ol => { while (ol.children.length > 4) { const x = [...ol.children].reverse().find(r => !has(r)); if (!x) break; x.remove(); } };
    const relane = (li, k) => {
      const from = li.getBoundingClientRect(), model = li.dataset.was || li.dataset.l, ol = $('ol', lane(k));
      count(li.dataset.l, -1); count(k, 1);
      li.dataset.l = k;
      if (k === model) { delete li.dataset.was; li.classList.remove('mine'); }
      else { li.dataset.was = model; li.classList.add('mine'); }
      ol.prepend(li);
      $('button', li).focus({ preventScroll: true });
      trim(ol);
      glide(li, from);
      showWhy(li);
      rove();
    };
    const file = (m, from) => {
      const btn = h('button', { type: 'button', 'aria-pressed': 'false', tabindex: '-1' }, h('span', { class: 'f', text: m.from }), h('span', { class: 's', text: m.s }));
      const li = h('li', {}, btn), ol = $('ol', lane(m.l));
      btn.addEventListener('click', () => showWhy(li));
      li._m = m; li.dataset.s = m.s; li.dataset.l = m.l;
      // A newer copy of a message replaces the older one in any lane. If someone
      // is on that older copy, the new one takes over their focus and selection.
      let refocus = false, sel = false;
      $$('.lane li', panel).forEach(x => {
        if (x.dataset.s !== m.s) return;
        if (has(x)) refocus = true;
        if ($('button', x) === stop) stop = btn;
        if ($('button', x).getAttribute('aria-pressed') === 'true') sel = true;
        x.remove();
      });
      ol.prepend(li);
      trim(ol);
      if (refocus) btn.focus({ preventScroll: true });
      if (sel) showWhy(li);
      count(m.l, 1);
      glide(li, from);
      rove();
    };
    const next = () => {
      const m = MAIL[last = pickNot(MAIL.length, last)];
      clock += 1 + Math.floor(Math.random() * 4);
      const card = h('div', { class: 'msg' },
        h('span', { class: 'meta', text: `${clockText(clock)} · ${m.from}` }),
        h('span', { class: 's', text: m.s }),
        h('span', { class: 'verdict' }, h('span', { class: 'to ' + m.l }, arrow(), ' ' + LANES[m.l]), h('span', { text: m.why })));
      slot.replaceChildren(card);
      clearTimeout(pending);
      pending = setTimeout(() => { card.classList.add('done'); file(m, card.getBoundingClientRect()); }, reduceMotion ? 0 : 1500);
    };
    // Seed so the panel reads fully at rest.
    [0, 4, 8, 1, 9, 5, 10].forEach(i => file(MAIL[i]));
    last = 10; next();
    return ticker(panel, next, 3400);
  }

  /* AI use check: a generic decision tree, answered one question at a time.
     Answers stack up as a ruled trail (like conditions on a credit file) and
     the outcome is stamped wide on the Archivo width axis. Example cases play
     the answers in for you. Nothing moves unless someone asks it to. */
  function policy() {
    const panel = $('#lab-policy'), trail = $('.trail', panel), step = $('.step', panel), cases = $('.cases', panel);
    const status = h('p', { class: 'sr-only', role: 'status' }), caseLine = h('p', { class: 'case-line' });
    $('.policy', panel).prepend(caseLine); panel.append(status);
    const Q = {
      approved: { q: 'Is the tool enterprise-approved?', hint: 'Licensed by the firm, under contract, and your inputs are not used to train it.', s: 'Enterprise-approved tool?', yes: 'stakes', no: 'public' },
      public: { q: 'Is everything you would type already public?', hint: 'No customer, borrower, deal or internal data. Not even a name.', s: 'Only public information?', yes: 'limited', no: 'stop' },
      stakes: { q: 'Will the output shape a credit decision or reach a customer?', hint: 'A memo, a risk rating, a decline reason, a letter or a reply.', s: 'Feeds a decision or reaches a customer?', yes: 'review', no: 'data' },
      review: { q: 'Will a named person check every output before it is used?', hint: 'Someone accountable who reads it in full, not a spot check.', s: 'A named reviewer reads every output?', yes: 'controls', no: 'escalate' },
      data: { q: 'Does it use customer or borrower data?', hint: 'Statements, tax returns, account details, a borrower’s emails.', s: 'Uses customer or borrower data?', yes: 'minimum', no: 'go' }
    };
    const OUT = {
      stop: { tone: 'high', tag: 'Stop', h: 'Don’t paste it', t: 'An unapproved tool may keep what you type and train on it. Use the approved tool, or cut the prompt down to public information.' },
      limited: { tone: 'watch', tag: 'Limited', h: 'Public info only', t: 'Fine for learning or a rough first draft, where your firm allows unapproved tools at all; many block them. Keep the output out of any decision.' },
      escalate: { tone: 'high', tag: 'Not yet', h: 'Add a human first', t: 'Output that shapes a credit decision or reaches a customer needs an accountable reviewer. Design that checkpoint, then take it to model risk or the governance group.' },
      controls: { tone: 'watch', tag: 'Allowed, with controls', h: 'Human in the loop', t: 'Validate it like any other model, log inputs and outputs, and make sure the reviewer can explain the decision without the AI.' },
      minimum: { tone: 'info', tag: 'Allowed', h: 'Minimum data', t: 'Inside the approved tool, with only the data the task needs, under the same handling rules as the source documents.' },
      go: { tone: 'info', tag: 'Go ahead', h: 'Low risk', t: 'Approved tool, no customer data, no decision riding on it. Normal judgement applies: check facts before you rely on them.' }
    };
    const CASES = [
      { label: 'Tax return, own chatbot', case: 'A borrower’s tax return pasted into a personal chatbot account', a: [false, false] },
      { label: 'Credit memo draft', case: 'First draft of a credit memo in the bank’s approved assistant', a: [true, true, true] },
      { label: 'Training quiz', case: 'A quiz on public SBA rules for team training, in the approved tool', a: [true, false, false] }
    ];
    let n = 0, run = 0;
    const yn = v => (v ? 'Yes' : 'No');
    const ask = (id, focus) => {
      const q = Q[id], qid = 'pq-' + n;
      const yes = h('button', { class: 'btn', type: 'button', text: 'Yes' }), no = h('button', { class: 'btn', type: 'button', text: 'No' });
      yes.addEventListener('click', () => { run++; answer(id, true, true); }); // a click takes over from any case playing
      no.addEventListener('click', () => { run++; answer(id, false, true); });
      step.replaceChildren(h('div', { class: 'ask', role: 'group', 'aria-labelledby': qid, 'aria-describedby': qid + '-h' },
        h('p', { class: 'qn', 'aria-hidden': 'true', text: 'Q' + (n + 1) }),
        h('p', { class: 'qt', id: qid, text: q.q }), h('p', { class: 'hint', id: qid + '-h', text: q.hint }),
        h('div', { class: 'answers' }, yes, no)));
      if (focus) yes.focus();
    };
    const verdict = (id, focus) => {
      const o = OUT[id], again = h('button', { class: 'pill', type: 'button', text: 'Start over' });
      again.addEventListener('click', () => reset(true));
      // Focus lands on the outcome heading, which carries the stamp and reason as its
      // description; the status line speaks only when a case plays (focus stays put).
      const head = h('h3', { class: 'out', tabindex: '-1', 'aria-describedby': 'pv-tag pv-why', text: o.h });
      step.replaceChildren(h('div', { class: 'verdict-card ' + o.tone },
        h('div', { class: 'v-top' }, h('p', { class: 'stamp', id: 'pv-tag', text: o.tag }), again), head, h('p', { class: 'why', id: 'pv-why', text: o.t })));
      status.textContent = focus ? '' : `Outcome: ${o.tag}. ${o.h}. ${o.t}`;
      if (focus) head.focus();
    };
    const answer = (id, v, focus) => {
      trail.append(h('li', {}, h('span', { class: 'qn', text: 'Q' + (++n) }), h('span', { class: 'qt', text: Q[id].s }), h('span', { class: 'ans ' + yn(v).toLowerCase(), text: yn(v) })));
      const next = v ? Q[id].yes : Q[id].no;
      (Q[next] ? ask : verdict)(next, focus);
    };
    const reset = (focus, label = 'Case · yours: answer the questions') => {
      run++; n = 0; trail.replaceChildren(); status.textContent = '';
      caseLine.textContent = label;
      $$('button', cases).forEach(b => b.setAttribute('aria-pressed', 'false'));
      ask('approved', focus);
    };
    const play = (c, btn) => {
      reset(false, 'Case · ' + c.case);
      btn.setAttribute('aria-pressed', 'true');
      const me = run;
      let id = 'approved';
      c.a.forEach((v, i) => setTimeout(() => {
        if (me !== run) return;
        const q = id; id = v ? Q[q].yes : Q[q].no; answer(q, v, false);
      }, reduceMotion ? 0 : 520 * (i + 1)));
    };
    CASES.forEach(c => {
      // Visible label first, so the accessible name contains what sighted users see (WCAG 2.5.3).
      const b = h('button', { class: 'pill', type: 'button', 'aria-pressed': 'false' }, c.label, h('span', { class: 'sr-only', text: ': ' + c.case }));
      b.addEventListener('click', () => play(c, b));
      cases.append(b);
    });
    reset(false);
    return { allow() {}, moves: false };
  }
})();
