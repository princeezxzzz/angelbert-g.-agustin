// @ts-nocheck — plain script, drawn by the platform from src/site/site.json: change the page there, never here.
// The sign-up form is DELIVERED: the page posts it to its own host (_site/signup), where the Remix platform
// keeps every entry (email + the booking's answers) for the page's owner, who reads and exports them under
// "Sign-ups" in the app's menu. Nothing else is needed for the owner to receive them.
import '@fontsource/sora/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';

(window as unknown as { __SITE__: unknown }).__SITE__ = {"signup":"_site/signup","invalid":"That email address does not look right.","failed":"That did not go through. Try again in a moment.","missing":"Fill in every field."};
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saving = !!(navigator.connection && navigator.connection.saveData);

  // (1) a sequence is drawn when it is seen — once.
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-seen'); seen.unobserve(e.target); }
  }, { threshold: 0.3 });
  document.querySelectorAll('.st-steps-rail').forEach((el) => seen.observe(el));

  // (2) the hero's film, over its still.
  if (!calm && !saving && document.documentElement.dataset.motion !== 'still') {
    document.querySelectorAll('video[data-film]').forEach((v) => {
      const start = () => {
        v.src = v.dataset.src;
        v.loop = true;
        v.addEventListener('playing', () => v.classList.add('is-on'), { once: true });
        v.play().catch(() => v.remove());
      };
      if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
    });
  }

  // (3) the sign-up reaches the page's owner (the platform sets where: window.__SITE__.signup).
  const cfg = window.__SITE__ || {};
  document.querySelectorAll('form[data-signup]').forEach((form) => {
    const note = form.querySelector('[data-note]');
    const done = form.querySelector('[data-done]');
    const input = form.querySelector('input[type=email]');
    const said = note ? note.textContent : '';
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const email = (input.value || '').trim();
      const fail = (text) => { if (note) { note.textContent = text; note.classList.add('is-error'); } input.setAttribute('aria-invalid', 'true'); input.focus(); };
      const named = form.querySelector('input[name=name]');
      if (named && !named.value.trim()) { named.setAttribute('aria-invalid', 'true'); if (note) { note.textContent = cfg.missing || 'Fill in every field.'; note.classList.add('is-error'); } named.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail(cfg.invalid || 'That email address does not look right.');
      const button = form.querySelector('button');
      button.disabled = true;
      try {
        if (cfg.signup) {
          const trap = form.querySelector('input[name=website]');
          const res = await fetch(cfg.signup, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, page: location.pathname, website: trap ? trap.value : '', name: named ? named.value.trim() : undefined, choice: (form.querySelector('select[name=choice]') || {}).value, message: (form.querySelector('textarea[name=message]') || {}).value }) });
          if (!res.ok) throw new Error(String(res.status));
        }
        form.querySelectorAll('label, .st-field, .st-ask, [data-note]').forEach((el) => { el.hidden = true; });
        if (done) { done.hidden = false; done.setAttribute('tabindex', '-1'); done.focus(); }
      } catch {
        button.disabled = false;
        fail(cfg.failed || 'That did not go through. Try again in a moment.');
      }
    });
    form.querySelectorAll('.st-ask input').forEach((el) => el.addEventListener('input', () => el.removeAttribute('aria-invalid')));
    input.addEventListener('input', () => { if (note) { note.textContent = said; note.classList.remove('is-error'); } input.removeAttribute('aria-invalid'); });
  });
})();
(() => {
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || root.dataset.motion === 'still') return;
  root.classList.add('st-live');
  const lively = root.dataset.motion === 'lively';
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const H = () => window.innerHeight;

  // ── numbers that count up when they are seen
  const counted = new WeakSet();
  const countUp = (el) => {
    if (counted.has(el)) return;
    counted.add(el);
    const text = el.textContent;
    const m = /(\d[\d.,\u00a0\u202f ]*\d|\d)/.exec(text);
    if (!m) return;
    const raw = m[1];
    const sep = (/[.,\u00a0\u202f ](?=\d{3}(?:\D|$))/.exec(raw) || [])[0] || '';
    const decMatch = /[.,](\d{1,2})$/.exec(raw);
    const dec = decMatch && decMatch[0][0] !== sep ? decMatch[1].length : 0;
    const decSep = decMatch && dec ? decMatch[0][0] : '.';
    const target = parseFloat(raw.split(sep).join('').replace(',', '.'));
    if (!isFinite(target) || target === 0) return;
    const fmt = (v) => {
      const fixed = v.toFixed(dec);
      const [i, f] = fixed.split('.');
      const grouped = sep ? i.replace(/\B(?=(\d{3})+(?!\d))/g, sep) : i;
      return grouped + (f ? decSep + f : '');
    };
    const t0 = performance.now();
    const dur = 900;
    const step = (t) => {
      const k = clamp((t - t0) / dur, 0, 1);
      const e = 1 - Math.pow(1 - k, 3);
      el.textContent = text.replace(raw, fmt(target * e));
      if (k < 1) requestAnimationFrame(step); else el.textContent = text;
    };
    requestAnimationFrame(step);
  };

  // ── what is on screen: scenes run only while seen
  const live = new Set();
  const seenOnce = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-seen');
      e.target.querySelectorAll('[data-count]').forEach((n) => { if (n.closest('[data-beat]')) return; countUp(n); });
    }
  }, { threshold: 0.25 });
  const onScreen = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? live.add(e.target) : live.delete(e.target);
    kick();
  }, { rootMargin: '20% 0px 20% 0px' });
  document.querySelectorAll('.st-sec, .st-marquee, [data-scene], [data-fx]').forEach((el) => { seenOnce.observe(el); onScreen.observe(el); });
  document.querySelectorAll('.st-tl-list li').forEach((el) => seenOnce.observe(el));

  // ── a gallery's height is its travel: the page scrolls down while the row moves sideways
  const sizeGalleries = () => {
    document.querySelectorAll('.st-gallery').forEach((g) => {
      const track = g.querySelector('.st-track');
      const travel = Math.max(0, track.scrollWidth - g.clientWidth + parseFloat(getComputedStyle(g).paddingLeft || '0') * 2);
      g.dataset.travel = String(travel);
      g.style.setProperty('--h', (travel + H()) + 'px');
    });
  };

  // ── a timeline's line, drawn through each of its points
  const drawTimelines = () => {
    document.querySelectorAll('.st-tl').forEach((tl) => {
      const box = tl.getBoundingClientRect();
      const pts = [...tl.querySelectorAll('.st-tl-list li')].map((li) => {
        const r = li.getBoundingClientRect();
        const narrow = window.innerWidth <= 820;
        const x = narrow ? 14 : box.width / 2;
        return [x, r.top - box.top + 18];
      });
      if (pts.length < 2) return;
      const narrow = window.innerWidth <= 820;
      let d = 'M' + pts[0][0] + ' ' + (pts[0][1] - 30);
      pts.forEach(([x, y], i) => {
        const prev = i ? pts[i - 1] : [x, y - 30];
        const sway = narrow ? 0 : (i % 2 ? -1 : 1) * Math.min(120, box.width * 0.09);
        const my = (prev[1] + y) / 2;
        d += ' C ' + (prev[0] + sway) + ' ' + my + ', ' + (x - sway) + ' ' + my + ', ' + x + ' ' + y;
      });
      const last = pts[pts.length - 1];
      d += ' L ' + last[0] + ' ' + (last[1] + 80);
      const svg = tl.querySelector('.st-tl-svg');
      svg.setAttribute('viewBox', '0 0 ' + box.width + ' ' + box.height);
      svg.querySelectorAll('path').forEach((p) => p.setAttribute('d', d));
      const line = svg.querySelector('.st-tl-line');
      const len = line.getTotalLength();
      line.style.strokeDasharray = len + ' ' + len;
      tl.dataset.len = String(len);
    });
  };

  // ── the hero's word that takes turns, scrambled from one to the next
  const glyphs = '!<>-_/[]{}=+*^?#';
  document.querySelectorAll('[data-cycle]').forEach((el) => {
    let words;
    try { words = JSON.parse(el.dataset.cycle); } catch { return; }
    if (!Array.isArray(words) || words.length < 2) return;
    let i = 0;
    const swap = () => {
      const from = el.textContent;
      const to = words[(i = (i + 1) % words.length)];
      const n = Math.max(from.length, to.length);
      let f = 0;
      const tick = () => {
        f++;
        let out = '';
        for (let k = 0; k < n; k++) {
          const done = f > 6 + k * 2;
          out += done ? (to[k] || '') : (k < to.length ? glyphs[(Math.random() * glyphs.length) | 0] : '');
        }
        el.textContent = out;
        if (out !== to) requestAnimationFrame(tick);
      };
      tick();
    };
    setInterval(swap, 2600);
  });

  // ── pointer: hero depth, magnetic buttons, the showcase picture, the drawn cursor
  let mx = 0, my = 0, px = -100, py = -100, cx = -100, cy = -100, fx = 0, fy = 0;
  const cursor = document.querySelector('.st-cursor');
  const floats = [...document.querySelectorAll('.st-showcase')].map((s) => ({ s, f: s.querySelector('.st-show-float'), img: s.querySelector('.st-show-float img'), on: false }));
  if (fine) {
    addEventListener('pointermove', (ev) => {
      px = ev.clientX; py = ev.clientY;
      mx = (px / window.innerWidth) * 2 - 1;
      my = (py / H()) * 2 - 1;
      if (cursor) cursor.classList.toggle('is-hover', !!(ev.target && ev.target.closest && ev.target.closest('a, button, summary, input, select, textarea, .st-show-list li')));
      kick();
    }, { passive: true });
    if (lively) {
      document.querySelectorAll('.st-btn').forEach((b) => {
        b.addEventListener('pointermove', (ev) => {
          const r = b.getBoundingClientRect();
          b.style.setProperty('--bx', ((ev.clientX - r.left - r.width / 2) * 0.28).toFixed(1) + 'px');
          b.style.setProperty('--by', ((ev.clientY - r.top - r.height / 2) * 0.38).toFixed(1) + 'px');
        });
        b.addEventListener('pointerleave', () => { b.style.setProperty('--bx', '0px'); b.style.setProperty('--by', '0px'); });
      });
    }
    floats.forEach((o) => {
      o.s.querySelectorAll('.st-show-list li[data-img]').forEach((li) => {
        li.addEventListener('pointerenter', () => { o.img.src = li.dataset.img; o.on = true; o.f.classList.add('is-on'); });
        li.addEventListener('pointerleave', () => { o.on = false; o.f.classList.remove('is-on'); });
      });
    });
    document.querySelectorAll('[data-hover-video]').forEach((fig) => {
      let v = null;
      fig.addEventListener('pointerenter', () => {
        if (!v) { v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.src = fig.dataset.hoverVideo; fig.appendChild(v); }
        v.play().catch(() => {});
      });
      fig.addEventListener('pointerleave', () => { if (v) v.pause(); });
    });
  }

  // ── what the page's design language asks for (languages/<id>.ts `behaviours`)
  const behave = (root.dataset.behave || '').split(' ');
  if (fine && behave.includes('trail')) {
    // Pictures of the hero follow the cursor and fade (Ugly Cash): only while over the hero.
    const hero = document.querySelector('[data-trail]');
    const srcs = hero ? [...hero.querySelectorAll('img')].map((i) => i.currentSrc || i.src).filter(Boolean) : [];
    let k = 0, lx = 0, ly = 0;
    if (hero && srcs.length) hero.addEventListener('pointermove', (ev) => {
      if (Math.hypot(ev.clientX - lx, ev.clientY - ly) < 90) return;
      lx = ev.clientX; ly = ev.clientY;
      const f = document.createElement('figure');
      f.className = 'st-trail';
      f.style.transform = 'translate3d(' + (ev.clientX - 60) + 'px,' + (ev.clientY - 75) + 'px,0) rotate(' + ((Math.random() - 0.5) * 18).toFixed(1) + 'deg)';
      const im = document.createElement('img');
      im.src = srcs[k++ % srcs.length]; im.alt = '';
      f.appendChild(im);
      document.body.appendChild(f);
      setTimeout(() => f.remove(), 1200);
    });
  }
  if (behave.includes('drag')) {
    // Stickers can be picked up and put down anywhere (Maggie); a tap leaves them where they are.
    document.querySelectorAll('.st-sticker').forEach((st) => {
      let sx = 0, sy = 0, ox = 0, oy = 0, on = false;
      st.addEventListener('pointerdown', (ev) => { on = true; st.setPointerCapture(ev.pointerId); sx = ev.clientX; sy = ev.clientY; ox = parseFloat(st.style.getPropertyValue('--dx')) || 0; oy = parseFloat(st.style.getPropertyValue('--dy')) || 0; st.classList.add('is-drag'); });
      st.addEventListener('pointermove', (ev) => { if (!on) return; st.style.setProperty('--dx', (ox + ev.clientX - sx) + 'px'); st.style.setProperty('--dy', (oy + ev.clientY - sy) + 'px'); });
      const up = () => { on = false; st.classList.remove('is-drag'); };
      st.addEventListener('pointerup', up);
      st.addEventListener('pointercancel', up);
    });
  }
  if (fine && behave.includes('tilt')) {
    // Cards lean towards the cursor (Comet).
    document.querySelectorAll('.st-item, .st-card, .st-quote, .st-fact-row div').forEach((c) => {
      c.addEventListener('pointermove', (ev) => {
        const r = c.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
        c.style.transform = 'perspective(900px) rotateX(' + (-y * 5).toFixed(2) + 'deg) rotateY(' + (x * 6).toFixed(2) + 'deg) translateY(-4px)';
      });
      c.addEventListener('pointerleave', () => { c.style.transform = ''; });
    });
  }

  // ── one frame loop, only while needed
  let raf = 0, lastY = scrollY, vel = 0, t = 0;
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const progress = (el) => {
    const r = el.getBoundingClientRect();
    const span = r.height - H();
    return span > 0 ? clamp(-r.top / span, 0, 1) : clamp((H() - r.top) / (H() + r.height), 0, 1);
  };
  function frame(now) {
    raf = 0;
    t = now || 0;
    const y = scrollY;
    vel = vel * 0.86 + (y - lastY) * 0.14;
    lastY = y;
    let busy = Math.abs(vel) > 0.1;
    for (const el of live) {
      if (el.matches('[data-scene]')) {
        const p = progress(el);
        el.style.setProperty('--p', p.toFixed(4));
        if (el.classList.contains('st-scene')) {
          const beats = el.querySelectorAll('[data-beat]');
          const k = Math.min(beats.length - 1, Math.floor(p * beats.length * 0.999));
          beats.forEach((b, i) => {
            const on = i === k;
            if (on && !b.classList.contains('is-on')) b.querySelectorAll('[data-count]').forEach((n) => { counted.delete(n); countUp(n); });
            b.classList.toggle('is-on', on);
          });
        }
        if (el.classList.contains('st-gallery')) el.style.setProperty('--x', (-p * parseFloat(el.dataset.travel || '0')).toFixed(1) + 'px');
        if (el.classList.contains('st-timeline')) {
          const tl = el.querySelector('.st-tl');
          const line = el.querySelector('.st-tl-line');
          const len = parseFloat(tl.dataset.len || '0');
          if (len) {
            const r = tl.getBoundingClientRect();
            const q = clamp((H() * 0.62 - r.top) / r.height, 0, 1);
            line.style.strokeDashoffset = String(len * (1 - q));
            const pt = line.getPointAtLength(len * q);
            const sx = r.width / (tl.querySelector('.st-tl-svg').viewBox.baseVal.width || r.width);
            const mark = el.querySelector('.st-tl-mark');
            mark.style.transform = 'translate3d(' + (pt.x * sx).toFixed(1) + 'px,' + (pt.y * sx).toFixed(1) + 'px,0)';
            el.querySelectorAll('.st-tl-list li').forEach((li) => { if (li.getBoundingClientRect().top < H() * 0.8) li.classList.add('is-seen'); });
          }
        }
      }
      if (el.matches('[data-fx]')) {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--e', clamp((H() - r.top) / (H() * 0.7), 0, 1).toFixed(4));
      }
      if (el.classList.contains('st-marquee-curve')) {
        const path = el.querySelector('.st-mq-path');
        const off = ((t * 0.02 + y * 0.35) % 600);
        path.setAttribute('startOffset', (-off).toFixed(1));
        busy = true;
      }
      if (el.classList.contains('st-marquee-band')) {
        el.style.setProperty('--skew', clamp(vel * -0.08, -6, 6).toFixed(2) + 'deg');
      }
    }
    if (fine) {
      document.querySelectorAll('[data-pointer]').forEach((h) => { h.style.setProperty('--mx', mx.toFixed(3)); h.style.setProperty('--my', my.toFixed(3)); });
      cx += (px - cx) * 0.22; cy += (py - cy) * 0.22;
      if (cursor) { cursor.style.setProperty('--cx', cx.toFixed(1) + 'px'); cursor.style.setProperty('--cy', cy.toFixed(1) + 'px'); }
      fx += (px - fx) * 0.12; fy += (py - fy) * 0.12;
      for (const o of floats) {
        if (!o.on) continue;
        o.f.style.setProperty('--fx', (fx + 24).toFixed(1) + 'px');
        o.f.style.setProperty('--fy', (fy - 120).toFixed(1) + 'px');
        o.f.style.setProperty('--fr', clamp((px - fx) * 0.08, -10, 10).toFixed(2) + 'deg');
        busy = true;
      }
      if (Math.abs(px - cx) + Math.abs(py - cy) > 0.5) busy = true;
    }
    if (busy) raf = requestAnimationFrame(frame);
  }

  const layout = () => { sizeGalleries(); drawTimelines(); kick(); };
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', layout);
  addEventListener('load', layout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
})();
(() => {
  const ribbon = document.querySelector('[data-ribbon]');
  const live = document.documentElement.classList.contains('st-live');
  const len = ribbon ? ribbon.getTotalLength() : 0;
  if (ribbon && live) { ribbon.style.strokeDasharray = len; ribbon.style.strokeDashoffset = len; }
  const reel = document.querySelector('[data-reel]');
  const night = document.querySelector('[data-night]');
  if (!live) return;
  const frame = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    // The ribbon is drawn a little ahead of the reader.
    if (ribbon) ribbon.style.strokeDashoffset = String(len * (1 - Math.min(1, (scrollY + innerHeight * 0.7) / (max + innerHeight * 0.7))));
    if (reel) {
      const r = reel.parentElement.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 1.4)));
      reel.style.setProperty('--g', (1 - p).toFixed(3));
    }
    if (night) {
      const r = night.parentElement.getBoundingClientRect();
      const span = r.height - innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      night.style.setProperty('--say', Math.max(0, 1 - p / 0.18).toFixed(3));
      night.style.setProperty('--orb', (Math.min(1, Math.max(0, (p - 0.12) / 0.1)) * (p < 0.55 ? 1 : Math.max(0, 1 - (p - 0.55) / 0.1))).toFixed(3));
      night.style.setProperty('--fly', Math.min(1, Math.max(0, (p - 0.15) / 0.4)).toFixed(3));
      night.style.setProperty('--tun', Math.min(1.2, Math.max(0, (p - 0.5) / 0.45)).toFixed(3));
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
})();
