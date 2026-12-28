// Mobile menu, cookie choice, enquiry form and the 3D X.
{
  const $ = (s, r = document) => r.querySelector(s);
  const preview = 'preview' in document.documentElement.dataset;

  // Mobile menu
  const menu = $('[data-menu]');
  const burger = $('[data-open-menu]');
  burger?.addEventListener('click', () => menu.showModal());
  $('[data-close-menu]')?.addEventListener('click', () => menu.close());
  menu?.addEventListener('click', (e) => { if (e.target.closest('a')) menu.close(); });
  matchMedia('(min-width:761px)').addEventListener('change', (e) => { if (e.matches && menu.open) menu.close(); });

  // Cookies. Nothing is tracked until a visitor accepts.
  const banner = $('[data-cookie]');
  const store = { get() { try { return localStorage.getItem('sx-consent'); } catch { return null; } }, set(v) { try { localStorage.setItem('sx-consent', v); } catch {} } };
  const analytics = () => { /* Add the analytics snippet here. It only runs after Accept. */ };
  if (store.get() === 'accepted') analytics();
  if (!store.get()) banner.hidden = false;
  banner.addEventListener('click', (e) => {
    const b = e.target.closest('[data-consent]');
    if (!b) return;
    const before = store.get();
    store.set(b.dataset.consent);
    banner.hidden = true;
    if (b.dataset.consent === 'accepted' && before !== 'accepted') analytics();
    if (b.dataset.consent === 'declined' && before === 'accepted') location.reload();
  });
  $('[data-cookie-settings]').addEventListener('click', () => { banner.hidden = false; $('button', banner).focus(); });

  // Enquiry form
  const form = $('[data-enquiry]');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (preview) { location.href = 'thank-you.html'; return; } // The preview sends nothing.
    const button = $('button[type=submit]', form);
    const error = $('.form-error', form);
    error.hidden = true;
    button.disabled = true;
    try {
      const r = await fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      if (!r.ok) throw new Error(r.status);
      location.href = '/thank-you';
    } catch {
      error.hidden = false;
      button.disabled = false;
    }
  });

  // Fade up: text and images slide up as they scroll into view, one after another.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const parts = '.case-tag,.case .stack>*,.case .shot,.card,.quote,.handle .shot,.handle h2,.handle .row,.handle .btn,.all-copy>*,.trust li,.x,.agent>*,.enquiry .stack>*,.form,.svc h2,.svc .shot,.sub,.lines li,.glow .pad>h2,.steps li,.next>*,.policy-body section>*,.ask';
    const show = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        const el = e.target;
        show.unobserve(el);
        const delay = Math.min(i, 5) * 0.1;
        el.style.setProperty('--d', `${delay}s`);
        el.classList.add('in');
        setTimeout(() => { el.classList.remove('up', 'in'); el.style.removeProperty('--d'); }, (delay + 1.2) * 1000);
      });
    }, { rootMargin: '0px 0px -7% 0px' });
    // Anything already on screen, or passed, is left alone so nothing flickers.
    [...document.querySelectorAll(parts)]
      .filter((el) => !el.closest('.enquiry:has(h1)') && el.getBoundingClientRect().top > innerHeight)
      .forEach((el) => { el.classList.add('up'); show.observe(el); });
  }

  // Privacy policy: mark the section being read in the contents list
  const toc = [...document.querySelectorAll('.toc a')];
  if (toc.length) {
    const parts = toc.map((a) => $(a.hash));
    let queued = false;
    const mark = () => {
      queued = false;
      const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const at = end ? parts.length - 1 : Math.max(0, parts.findLastIndex((s) => s.getBoundingClientRect().top < 100));
      toc.forEach((a, i) => (i === at ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    };
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
    mark();
  }

  // 3D X: 49 rendered angles, blended. Sways on its own and follows the pointer.
  const box = $('[data-x]');
  if (box) {
    const canvas = $('canvas', box), still = $('img', box), g = canvas.getContext('2d');
    const section = box.closest('[data-x-section]');
    const labels = [...box.querySelectorAll('li')];
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const touch = matchMedia('(hover: none)');
    const LAST = 48;
    let sheets, size, ready = false, seen = false, raf = 0, aim = null, at = 16, clock = Math.asin(16 / 24 - 1), then = 0;

    // Labels (homepage only): the nearest one to the pointer grows and glows.
    let lit = null, timer = 0;
    const light = (li) => { if (li === lit) return; lit?.classList.remove('lit'); li?.classList.add('lit'); lit = li; };
    const nearest = (x, y) => {
      const b = box.getBoundingClientRect();
      const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      if (Math.hypot(x - cx, y - cy) < b.width * 0.07) return null; // dead centre
      let best = null, d = b.width * 0.34;
      for (const li of labels) {
        const r = li.getBoundingClientRect();
        const n = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
        if (n < d) { d = n; best = li; }
      }
      return best;
    };
    box.addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') light(nearest(e.clientX, e.clientY)); });
    box.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') light(null); });
    // Phones have no hover, so the glow moves round the four labels while the X is on screen.
    const cycle = () => { clearInterval(timer); if (!labels.length) return; if (seen && touch.matches && !calm.matches) { let i = labels.indexOf(lit); timer = setInterval(() => light(labels[++i % 4]), 1800); } else if (touch.matches) light(null); };

    section.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; const r = section.getBoundingClientRect(); aim = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); });
    section.addEventListener('pointerleave', () => { aim = null; });

    const load = () => {
      if (sheets || calm.matches) return;
      const small = box.clientWidth < 420;
      size = small ? 500 : 1000;
      canvas.width = canvas.height = size;
      sheets = Array.from({ length: 13 }, (_, i) => { const m = new Image(); m.src = `${box.dataset.frames}${small ? 's' : 'l'}${String(i).padStart(2, '0')}.webp`; return m; });
      Promise.all(sheets.map((m) => m.decode())).then(() => { ready = true; play(); }, () => {});
    };
    const put = (n) => g.drawImage(sheets[n >> 2], (n % 2) * size, ((n >> 1) % 2) * size, size, size, 0, 0, size, size);
    const tick = (now) => {
      raf = 0;
      if (!seen || calm.matches) return;
      const dt = Math.min(now - then, 60); then = now;
      if (aim === null) clock += dt / 2600;
      const to = aim === null ? 24 + Math.sin(clock) * 24 : aim * LAST;
      at += (to - at) * (1 - Math.exp(-dt / 260));
      const a = Math.min(LAST, Math.max(0, at)), n = Math.floor(a), f = a - n;
      g.globalAlpha = 1; g.clearRect(0, 0, size, size); put(n);
      if (f > 0.02 && n < LAST) { g.globalAlpha = f; put(n + 1); }
      still.style.visibility = 'hidden';
      raf = requestAnimationFrame(tick);
    };
    const play = () => { if (!raf && ready && seen && !calm.matches) { then = performance.now(); raf = requestAnimationFrame(tick); } };
    new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; if (seen) { load(); play(); } cycle(); }, { rootMargin: '150px' }).observe(box);
    calm.addEventListener('change', () => { if (calm.matches) { still.style.visibility = ''; g.clearRect(0, 0, canvas.width, canvas.height); } else { load(); play(); } cycle(); });
  }
}
