(() => {
  const S = window.SITE || {}, APPS = window.APPS || [];
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  document.title = `${S.name} — apps you can download`;
  $('siteName').textContent = $('footName').textContent = S.name;
  $('headline').textContent = S.headline; $('intro').textContent = S.intro;
  $('year').textContent = '© ' + new Date().getFullYear();

  // Original app icons (inline SVG, built with DOM so no HTML injection)
  const NS = 'http://www.w3.org/2000/svg';
  const ICONS = {
    pulse: ['#0F1B2A', '<path d="M12 50h18l10-26 16 50 10-24h18" fill="none" stroke="#F5C518" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'],
    j:     ['#2347F5', '<circle cx="48" cy="48" r="30" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3"/><path d="M52 24v32q0 12-12 12-8 0-11-6" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="74" cy="30" r="5" fill="#F5C518"/>'],
    ai:    ['#F5C518', '<g fill="none" stroke="#0F1B2A" stroke-width="7" stroke-linecap="round"><path d="M22 48v0M34 36v24M48 24v48M62 36v24M74 48v0"/></g>'],
    stride: ['#0F1B2A', '<g fill="none" stroke="#F5C518" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 68 40 48 53 61 78 34"/><path d="M58 34h20v20"/></g><path d="M20 80h35" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="5" stroke-linecap="round"/>'],
  };
  function icon(name) {
    const [bg, art] = ICONS[name] || ICONS.pulse;
    const wrap = el('div', 'ico'); wrap.style.background = bg;
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 96 96'); svg.setAttribute('width', '70%'); svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = art;               // trusted constant strings above
    wrap.append(svg); return wrap;
  }

  const list = $('appList');
  APPS.forEach(a => {
    const row = el('article', 'app'); row.id = a.id;
    row.append(icon(a.icon));
    const head = el('div'); head.append(el('h3', '', a.name), el('p', 'tag', a.tagline)); row.append(head);
    const ul = el('ul'); (a.points || []).forEach(p => ul.append(el('li', '', p))); row.append(ul);

    const get = el('div', 'get');
    const ok = a.status === 'available' && a.file;
    const btn = el('a', 'btn', ok ? `Download for ${a.platform}` : 'Coming soon');
    if (ok) { btn.href = a.file; btn.setAttribute('download', ''); btn.rel = 'noopener'; }
    else { btn.setAttribute('aria-disabled', 'true'); btn.setAttribute('role', 'link'); }
    get.append(btn);
    const meta = [a.platform, a.version && 'v' + a.version, a.size].filter(Boolean).join(' · ');
    if (meta) get.append(el('div', 'meta', meta));
    row.append(get); list.append(row);
  });
  for (let i = 0; i < (window.OPEN_SLOTS ?? 0); i++) {
    const s = el('div', 'slot'); const d = el('div'); d.append(el('b', '', 'Next app in the workshop'), el('span', '', 'New downloads will appear here.')); s.append(d); list.append(s);
  }

  // About
  (S.about || []).forEach(([t, p]) => { const d = el('div'); d.append(el('h3', '', t), el('p', '', p)); $('aboutList').append(d); });

  // Contact (only what is filled in)
  const c = S.contact || {}, box = $('contactBtns'), links = [];
  if (c.email) links.push(['Email us', 'mailto:' + c.email]);
  if (c.whatsapp) links.push(['WhatsApp', 'https://wa.me/' + String(c.whatsapp).replace(/\D/g, '')]);
  if (c.github) links.push(['GitHub', c.github]);
  links.forEach(([t, h], i) => { const a = el('a', 'btn ' + (i ? 'ghost' : 'primary'), t); a.href = h; box.append(a); });
  if (links.length) { $('contact').hidden = false; $('navContact').hidden = false; }

  // Helpful note for visitors on the wrong device
  const ua = navigator.userAgent, n = $('platformNote');
  if (/iPhone|iPad|iPod/i.test(ua)) { n.textContent = 'These apps are for Android phones. iPhone and iPad can’t install them.'; n.hidden = false; }
  else if (!/Android/i.test(ua)) { n.textContent = 'Open this page on your Android phone to install the apps, or download here and send the file to your phone.'; n.hidden = false; }
})();
