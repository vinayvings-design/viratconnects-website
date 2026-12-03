{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // menu
  const mb = $('#menuBtn'), nav = $('#mainNav');
  if (mb) {
    mb.addEventListener('click', () => { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
    nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); } });
  }

  // scroll progress, header shadow, back-to-top
  const prog = $('#prog'), hdr = $('header'), tb = $('#top-btn');
  const onScroll = () => {
    const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    if (prog) prog.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
    hdr && hdr.classList.toggle('scrolled', h.scrollTop > 8);
    tb && tb.classList.toggle('show', h.scrollTop > 600);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  tb && tb.addEventListener('click', () => scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }));

  // reveal + counters
  const fmt = n => n.toLocaleString('en-IN');
  const countUp = el => {
    const end = +el.dataset.count, suf = el.dataset.suf || '';
    if (calm) { el.textContent = fmt(end) + suf; return; }
    const t0 = performance.now(), dur = 1600;
    const tick = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - (1 - p) ** 3; el.textContent = fmt(Math.round(end * e)) + suf; if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    $$('[data-count]', e.target).forEach(countUp);
    if (e.target.dataset.count) countUp(e.target);
    io.unobserve(e.target);
  }), { threshold: .15 });
  $$('.rv,[data-count]').forEach(el => io.observe(el));

  // button ripple
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest('.btn'); if (!b || calm) return;
    const r = b.getBoundingClientRect(), s = document.createElement('span'), d = Math.max(r.width, r.height);
    s.className = 'rip'; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.appendChild(s); setTimeout(() => s.remove(), 650);
  });

  // hero tilt
  const art = $('[data-tilt]');
  if (art && !calm && matchMedia('(pointer:fine)').matches) {
    const svg = $('svg', art);
    art.addEventListener('pointermove', e => {
      const r = art.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      svg.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
    });
    art.addEventListener('pointerleave', () => svg.style.transform = '');
  }

  // typed word in hero
  const sw = $('.swap');
  if (sw) {
    const words = JSON.parse(sw.dataset.words); let wi = 0, ci = words[0].length, del = true;
    if (!calm) setInterval(() => {
      const w = words[wi];
      if (del) { ci--; if (ci <= 0) { del = false; wi = (wi + 1) % words.length; } }
      else { ci++; if (ci >= words[wi].length) { del = true; ci = words[wi].length + 12; } }
      sw.textContent = words[wi].slice(0, Math.max(0, Math.min(ci, words[wi].length)));
    }, 90);
  }

  // ZoDeals phone demo (sample deals, generic stores)
  const dl = $('#dealList');
  if (dl) {
    const icon = {
      tech: '<svg viewBox="0 0 24 24" fill="none" stroke="#152E54" stroke-width="2" stroke-linecap="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/></svg>',
      fash: '<svg viewBox="0 0 24 24" fill="none" stroke="#97282B" stroke-width="2" stroke-linejoin="round"><path d="M8 3l4 3 4-3 5 4-3 4-2-1v11H8V10l-2 1-3-4z"/></svg>',
      food: '<svg viewBox="0 0 24 24" fill="none" stroke="#b7791f" stroke-width="2" stroke-linecap="round"><path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/></svg>',
      travel: '<svg viewBox="0 0 24 24" fill="none" stroke="#152E54" stroke-width="2" stroke-linejoin="round"><path d="M2 16l20-8-6 12-3-5z"/><path d="M13 15l9-7"/></svg>',
      beauty: '<svg viewBox="0 0 24 24" fill="none" stroke="#97282B" stroke-width="2" stroke-linejoin="round"><rect x="8" y="10" width="8" height="11" rx="2"/><path d="M10 10V6l4-3v7"/></svg>',
      home: '<svg viewBox="0 0 24 24" fill="none" stroke="#b7791f" stroke-width="2" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9H3z"/><path d="M10 20v-6h4v6"/></svg>'
    };
    const deals = {
      All: [['tech', 'Wireless gaming earbuds', 'Electronics store', 799, 3499], ['fash', 'Slim fit striped casual shirt', 'Fashion store', 379, 1999], ['food', 'Free delivery on first 3 orders', 'Food delivery app', 0, 0], ['travel', 'Flat ₹600 off domestic flights', 'Travel portal', 0, 0]],
      Tech: [['tech', 'Wireless gaming earbuds', 'Electronics store', 799, 3499], ['tech', 'Padded laptop sleeve, 15.6"', 'Electronics store', 246, 999], ['tech', '20W fast charger with cable', 'Mobile accessories', 449, 1299]],
      Fashion: [['fash', 'Slim fit striped casual shirt', 'Fashion store', 379, 1999], ['fash', 'Leaf print straight kurti', 'Ethnic wear store', 305, 599], ['fash', 'Everyday canvas sneakers', 'Footwear store', 699, 1799]],
      Food: [['food', 'Free delivery on first 3 orders', 'Food delivery app', 0, 0], ['food', 'Buy 1 get 1 on family meals', 'Local restaurant, Khanamet', 0, 0], ['home', '20% off monthly groceries', 'Neighbourhood supermarket', 0, 0]],
      Beauty: [['beauty', 'Vitamin C face serum, 30 ml', 'Beauty store', 349, 699], ['beauty', 'Salon haircut + spa combo', 'Salon near you', 499, 1200]]
    };
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const rup = n => '₹' + n.toLocaleString('en-IN');
    const heart = '<svg viewBox="0 0 24 24" fill="none" stroke="#98a2b3" stroke-width="2"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
    const render = k => {
      dl.innerHTML = deals[k].map(([ic, t, s, p, m], i) => `<div class="deal" style="animation-delay:${i * 70}ms"><span class="ic">${icon[ic]}</span><span><b>${esc(t)}</b><small>${esc(s)}</small></span><span class="pr">${p ? `<b>${rup(p)}</b><br><s>${rup(m)}</s><br><span class="off">${Math.round((1 - p / m) * 100)}% off</span>` : '<span class="off">Offer</span>'}</span><button class="heart" aria-pressed="false" aria-label="Save deal">${heart}</button></div>`).join('');
    };
    render('All');
    $$('#dealChips button').forEach(b => b.addEventListener('click', () => {
      $$('#dealChips button').forEach(x => x.setAttribute('aria-pressed', x === b)); render(b.textContent);
    }));
    let saved = 0; const sv = $('#savedPill');
    dl.addEventListener('click', e => {
      const h = e.target.closest('.heart'); if (!h) return;
      const on = h.getAttribute('aria-pressed') !== 'true'; h.setAttribute('aria-pressed', on);
      saved += on ? 1 : -1; sv.textContent = `${saved} saved`; sv.classList.toggle('show', saved > 0);
    });
    const tm = $('#flashTimer');
    const t = () => { const d = new Date(), left = 86400 - (d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds()); const p = n => String(n).padStart(2, '0'); tm.textContent = `${p(left / 3600 | 0)}:${p((left % 3600) / 60 | 0)}:${p(left % 60)}`; };
    t(); setInterval(t, 1000);
  }

  // tabs
  $$('[role=tablist]').forEach(tl => {
    const tabs = $$('[role=tab]', tl);
    const pick = t => { tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; }); };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => { pick(t); history.replaceState(null, '', '#' + t.id.replace('tab-', '')); });
      t.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); n.click(); } });
    });
    const fromHash = tabs.find(t => '#' + t.id.replace('tab-', '') === location.hash);
    if (fromHash) pick(fromHash);
  });

  // timeline fill
  const tl = $('.tl');
  if (tl) {
    const fill = $('.fill', tl), items = $$('.tli', tl);
    const upd = () => {
      const r = tl.getBoundingClientRect(), mid = innerHeight * .6;
      const h = Math.max(0, Math.min(r.height, mid - r.top)); fill.style.height = h + 'px';
      items.forEach(it => it.classList.toggle('on', it.getBoundingClientRect().top < mid));
    };
    addEventListener('scroll', upd, { passive: true }); upd();
  }

  // flip cards for touch
  $$('.val').forEach(v => { v.addEventListener('click', () => v.classList.toggle('flip')); v.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); v.classList.toggle('flip'); } }); });

  // open-now (IST)
  const on = $('#openNow');
  if (on) {
    const ist = new Date(Date.now() + (new Date().getTimezoneOffset() + 330) * 60000);
    const h = ist.getHours() + ist.getMinutes() / 60, open = ist.getDay() !== 0 && h >= 10 && h < 19;
    on.classList.toggle('shut', !open);
    on.lastChild.textContent = open ? ' Open now' : ' Closed now, we reply next working day';
  }

  // contact form
  const f = $('#cform');
  if (f) {
    const picked = new Set();
    $$('#svcPick button').forEach(b => b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on);
      on ? picked.add(b.textContent) : picked.delete(b.textContent);
    }));
    const pre = new URLSearchParams(location.search).get('s') || (location.hash || '').slice(1);
    $$('#svcPick button').forEach(b => { if (pre && b.dataset.k === pre) b.click(); });
    const msg = $('#f-msg'), cnt = $('#msgCount');
    msg.addEventListener('input', () => cnt.textContent = `${msg.value.length} / 1000`);
    const chk = (el, ok, m) => { el.classList.toggle('bad', !ok); $('#' + el.id + '-e').textContent = ok ? '' : m; return ok; };
    f.name.addEventListener('blur', () => chk(f.name, f.name.value.trim().length > 1, 'Please tell us your name.'));
    f.email.addEventListener('blur', () => chk(f.email, /^\S+@\S+\.\S+$/.test(f.email.value.trim()), 'That email looks incomplete.'));
    f.phone.addEventListener('blur', () => chk(f.phone, !f.phone.value.trim() || /^[+\d][\d\s-]{8,}$/.test(f.phone.value.trim()), 'Enter a 10-digit mobile number.'));
    f.addEventListener('submit', e => {
      e.preventDefault();
      const a = chk(f.name, f.name.value.trim().length > 1, 'Please tell us your name.');
      const b = chk(f.email, /^\S+@\S+\.\S+$/.test(f.email.value.trim()), 'That email looks incomplete.');
      if (!a || !b) return;
      const svc = [...picked].join(', ') || 'Not specified';
      const body = `Name: ${f.name.value}\nPhone: ${f.phone.value}\nEmail: ${f.email.value}\nCompany: ${f.company.value}\nServices: ${svc}\nBudget: ${f.budget.value}\n\n${msg.value}`;
      const href = 'mailto:info@viratconnects.com?subject=' + encodeURIComponent('Website enquiry: ' + svc) + '&body=' + encodeURIComponent(body);
      const ok = $('#okBox'); ok.textContent = ''; ok.classList.add('show');
      const t = document.createElement('p'); t.style.margin = '0 0 8px'; t.textContent = `Thanks, ${f.name.value.trim()}. Your enquiry is ready in your email app. If it didn't open, email info@viratconnects.com or call +91 96429 45108.`;
      const l = document.createElement('a'); l.href = href; l.className = 'btn red'; l.textContent = 'Open in email';
      ok.append(t, l);
      try { location.href = href; } catch (err) {}
    });
  }

  const y = $('#yr'); if (y) y.textContent = new Date().getFullYear();
}
