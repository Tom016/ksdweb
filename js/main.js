/* =================================================================
   APP — every module is isolated so one failure never breaks others.
   The page is fully usable without JS/CDNs: animations only ADD
   motion on top of visible content.
   ================================================================= */
(() => {
  'use strict';

  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hasGSAP = () => !!(window.gsap && window.ScrollTrigger);
  const safe = (name, fn) => { try { fn(); } catch (err) { console.warn('[site] ' + name + ' failed:', err); } };
  let lenis = null;

  /* ---------------------------------------------------------------
     1. SMOOTH SCROLL (Lenis) — skipped for reduced motion
     --------------------------------------------------------------- */
  function initLenis() {
    if (reducedMotion.matches || typeof window.Lenis !== 'function') return;
    lenis = new window.Lenis({
      duration: 1.1,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    if (hasGSAP()) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(time => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  function scrollToEl(el) {
    const offset = -(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 64) + 1;
    if (lenis) { lenis.scrollTo(el, { offset }); return; }
    const y = el.getBoundingClientRect().top + window.pageYOffset + offset;
    window.scrollTo({ top: y, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  }

  /* ---------------------------------------------------------------
     2. NAVBAR + MOBILE DRAWER
     --------------------------------------------------------------- */
  const nav = $('#nav');
  const toggle = $('#navToggle');
  const drawer = $('#mobileMenu');

  function openMenu() {
    nav.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
    drawer.removeAttribute('inert');
    if (lenis) lenis.stop();
  }
  function closeMenu() {
    if (!nav.classList.contains('is-open')) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    drawer.setAttribute('inert', '');
    if (lenis) lenis.start();
  }
  function initNav() {
    toggle.addEventListener('click', () => nav.classList.contains('is-open') ? closeMenu() : openMenu());
    $('#scrim').addEventListener('click', closeMenu);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', e => { if (e.matches) closeMenu(); });
    const lights = $$('.section--light');
    const onScroll = () => {
      nav.classList.toggle('is-scrolled', window.pageYOffset > 8);
      const probe = nav.offsetHeight / 2;
      nav.classList.toggle('nav--light', lights.some(sec => { const r = sec.getBoundingClientRect(); return r.top <= probe && r.bottom >= probe; }));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------------------------------------------------------------
     3. ANCHOR LINKS + FORM PREFILL from CTAs
     --------------------------------------------------------------- */
  function applyPrefill(link) {
    const stage = link.dataset.prefillStage;
    const services = link.dataset.prefillServices;
    if (!stage && !services) return;
    if (stage) { const r = $(`input[name="stage"][value="${stage}"]`); if (r) r.checked = true; }
    if (services) {
      const list = services.split(',');
      $$('input[name="services"]').forEach(cb => { if (list.includes(cb.value)) cb.checked = true; });
    }
  }
  function initAnchors() {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.getElementById(id.slice(1));
      if (!target) return;
      e.preventDefault();
      closeMenu();
      applyPrefill(a);
      scrollToEl(target);
    });
  }

  /* ---------------------------------------------------------------
     4. SCROLL CHOREOGRAPHY (GSAP matchMedia)
        desktop → pinned hero scrub + 3D reveals
        mobile  → light fade-and-slide, no pinning
        reduced motion → nothing (content is already visible)
     --------------------------------------------------------------- */
  function initAnimations() {
    if (!hasGSAP()) return;
    gsap.registerPlugin(ScrollTrigger);

    const hero    = $('.hero');
    const copy    = $('[data-hero-copy]');
    const items   = $$('[data-hero-item]');
    const stage   = $('[data-hero-stage]');
    const devices = $('[data-devices]');
    const dims    = $$('[data-dim]');
    const glow    = $('.hero__glow');
    const badges  = $$('.float-badge');

    const mm = gsap.matchMedia();

    mm.add({
      desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      mobile:  '(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)'
    }, (ctx) => {
      const { desktop, mobile } = ctx.conditions;

      /* --- Generic section reveals --- */
      $$('[data-reveal]').forEach(el => {
        gsap.from(el, {
          opacity: 0,
          y: desktop ? 56 : 28,
          duration: desktop ? 1.1 : .8,
          delay: parseFloat(el.dataset.delay) || 0,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true }
        });
      });

      /* --- Hero intro (both) --- */
      gsap.from(items, { opacity: 0, y: desktop ? 30 : 20, duration: 1, stagger: .09, ease: 'power3.out', delay: .1 });

      if (desktop) {
        /* --- HERO SCROLL SCRUB: headline scales, devices straighten + illuminate --- */
        hero.classList.add('hero--pinned');
        gsap.set(devices, { rotateX: 30, scale: .9, transformOrigin: '50% 0%' });
        gsap.set(dims, { opacity: .72 });
        gsap.set(badges, { opacity: 0, y: 20 });

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: '+=120%',
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true
          }
        });
        tl.to(copy,    { scale: .86, opacity: 0, y: -60, duration: .8 }, 0)
          .to(devices, { rotateX: 0, scale: 1, y: () => -(stage.offsetTop - (nav.offsetHeight + 28)), duration: 1 }, 0)
          .to(dims,    { opacity: 0, duration: .7 }, .25)
          .to(glow,    { opacity: 1, scale: 1.15, duration: 1 }, 0)
          .to(badges,  { opacity: 1, y: 0, stagger: .1, duration: .3 }, .7);

        /* --- Starter Pack card: 3D perspective lift --- */
        gsap.fromTo('[data-spot]',
          { rotateX: 16, scale: .92, opacity: .6, transformPerspective: 1600 },
          { rotateX: 0, scale: 1, opacity: 1, ease: 'none',
            scrollTrigger: { trigger: '[data-spot]', start: 'top 95%', end: 'top 30%', scrub: 1 } });

        /* --- Add-on tiles: opposing 3D rotateY reveal --- */
        $$('[data-tile]').forEach(tile => {
          const dir = tile.dataset.tile === 'left' ? -1 : 1;
          gsap.fromTo(tile,
            { rotateY: 14 * dir, x: 40 * dir, opacity: .2, transformPerspective: 1400 },
            { rotateY: 0, x: 0, opacity: 1, ease: 'none',
              scrollTrigger: { trigger: tile, start: 'top 92%', end: 'top 40%', scrub: 1 } });
        });

        return () => hero.classList.remove('hero--pinned');
      }

      if (mobile) {
        /* Lightweight hero device entrance — no pin, no 3D scrub */
        gsap.from(devices, { opacity: 0, y: 40, duration: 1.1, ease: 'power3.out', delay: .35 });
        $$('[data-spot], [data-tile]').forEach(el => {
          gsap.from(el, { opacity: 0, y: 32, duration: .9, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
        });
      }
    });

    /* Shared, transform/opacity-only scrubs (any viewport with motion allowed) */
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('[data-timeline-fill]', { scaleY: 0 }, { scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '.timeline', start: 'top 80%', end: 'bottom 60%', scrub: 1 } });
      gsap.fromTo('[data-steps-line]', { scaleX: 0 }, { scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: '.steps', start: 'top 80%', end: 'top 35%', scrub: 1 } });
      gsap.from('[data-bars] i', { scaleY: 0, duration: 1, stagger: .06, ease: 'power3.out',
        scrollTrigger: { trigger: '[data-bars]', start: 'top 92%', once: true } });

      /* Before/After hint: nudge the handle so visitors know it's draggable */
      const ba = $('#ba');
      const state = { p: 50 };
      ScrollTrigger.create({
        trigger: ba, start: 'top 70%', once: true,
        onEnter: () => {
          if (ba.dataset.touched) return;
          gsap.timeline()
            .to(state, { p: 32, duration: .8, ease: 'power2.inOut', onUpdate: () => !ba.dataset.touched && setBA(state.p) })
            .to(state, { p: 66, duration: .9, ease: 'power2.inOut', onUpdate: () => !ba.dataset.touched && setBA(state.p) })
            .to(state, { p: 50, duration: .7, ease: 'power2.inOut', onUpdate: () => !ba.dataset.touched && setBA(state.p) });
        }
      });
    });

    // Recalculate trigger positions once web fonts settle the layout
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
    window.addEventListener('load', () => ScrollTrigger.refresh());
  }

  /* ---------------------------------------------------------------
     5. TABS (Web Development card) — click + arrow-key support
     --------------------------------------------------------------- */
  function initTabs() {
    $$('[data-tabs]').forEach(list => {
      const tabs = $$('[role="tab"]', list);
      const select = (i, focus) => {
        tabs.forEach((t, j) => {
          const on = i === j;
          t.setAttribute('aria-selected', on);
          t.tabIndex = on ? 0 : -1;
          const panel = document.getElementById(t.getAttribute('aria-controls'));
          if (!panel) return;
          panel.hidden = !on;
          if (on) { panel.classList.remove('is-entering'); void panel.offsetWidth; panel.classList.add('is-entering'); }
        });
        if (focus) tabs[i].focus();
      };
      tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => select(i));
        tab.addEventListener('keydown', e => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); select((i + 1) % tabs.length, true); }
          if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   { e.preventDefault(); select((i - 1 + tabs.length) % tabs.length, true); }
        });
      });
    });
  }

  /* ---------------------------------------------------------------
     6. BENTO SPOTLIGHT — glow follows the pointer
     --------------------------------------------------------------- */
  function initSpotlight() {
    $$('[data-spotlight]').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* ---------------------------------------------------------------
     7. NFC STAND — switch what a tap opens
     --------------------------------------------------------------- */
  function initNFC() {
    const stage = $('#nfc');
    const icon = $('#nfcIcon use');
    const title = $('#nfcTitle');
    const sub = $('#nfcSub');
    const content = {
      menu:   { i: '#i-menu',     t: 'Oak & Ember — Menu',   s: 'Opened instantly. No app, no camera.' },
      book:   { i: '#i-calendar', t: 'Book your next visit', s: 'Tue 14 · 10:30 is available' },
      review: { i: '#i-star',     t: 'Rate Oak & Ember',     s: '★★★★★ on Google — 1 tap' },
      stamp:  { i: '#i-cup',      t: 'Stamp collected',      s: '8 of 10 · free drink is close' }
    };
    $$('[data-nfc]').forEach(btn => {
      btn.addEventListener('click', () => {
        const c = content[btn.dataset.nfc];
        $$('[data-nfc]').forEach(b => b.setAttribute('aria-pressed', b === btn));
        icon.setAttribute('href', c.i);
        title.textContent = c.t;
        sub.textContent = c.s;
        // restart the tap animation so the new screen "arrives" on tap
        stage.classList.add('is-restart'); void stage.offsetWidth; stage.classList.remove('is-restart');
      });
    });
  }

  /* ---------------------------------------------------------------
     8. WALLET PASS — tilt, stamps, QR, lock-screen toast
     --------------------------------------------------------------- */
  function buildQR(svg) {
    // Decorative QR-style code (deterministic pattern, crisp at any size)
    const N = 25; let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const finder = (x, y) => `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`;
    const inFinder = (x, y) => (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
    let d = finder(0, 0) + finder(N - 7, 0) + finder(0, N - 7);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!inFinder(x, y) && rnd() > .52) d += `M${x} ${y}h1v1h-1z`;
    svg.innerHTML = `<path fill="#111" fill-rule="evenodd" d="${d}"/>`;
  }
  function initWallet() {
    const pass = $('#pass');
    const stampsEl = $('#stamps');
    const total = 10;
    let count = 7;
    buildQR($('#qr'));

    stampsEl.innerHTML = Array.from({ length: total }, () =>
      `<span class="stamp"><svg viewBox="0 0 24 24"><use href="#i-cup"/></svg></span>`).join('');
    const stamps = $$('.stamp', stampsEl);

    const render = (popIndex) => {
      stamps.forEach((s, i) => s.classList.toggle('on', i < count));
      if (popIndex != null && stamps[popIndex]) { stamps[popIndex].classList.remove('pop'); void stamps[popIndex].offsetWidth; stamps[popIndex].classList.add('pop'); }
      $('#stampText').textContent = `${count} of ${total} stamps`;
      $('#stampReward').textContent = count >= total ? 'Free drink unlocked!' : `${total - count} to go`;
      $('#passPoints').textContent = count * 10;
    };
    render();

    $('#addStamp').addEventListener('click', () => {
      if (count >= total) { count = 0; render(); return; }
      count++; render(count - 1);
      if (count === total) showToast('Reward unlocked', 'Your free drink is waiting — show your pass at the counter.');
    });

    // Pointer tilt (mouse + touch). Disabled for reduced motion.
    if (!reducedMotion.matches) {
      const move = e => {
        const r = pass.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        pass.classList.add('is-tracking');
        pass.style.setProperty('--ry', ((x - .5) * 18).toFixed(2) + 'deg');
        pass.style.setProperty('--rx', ((.5 - y) * 14).toFixed(2) + 'deg');
        pass.style.setProperty('--sx', (x * 100).toFixed(1) + '%');
        pass.style.setProperty('--sy', (y * 100).toFixed(1) + '%');
      };
      const reset = () => { pass.classList.remove('is-tracking'); pass.style.setProperty('--rx', '0deg'); pass.style.setProperty('--ry', '0deg'); };
      pass.addEventListener('pointermove', move);
      pass.addEventListener('pointerdown', move);
      ['pointerleave', 'pointerup', 'pointercancel'].forEach(ev => pass.addEventListener(ev, reset));
    }

    const toast = $('#lockToast');
    let toastTimer;
    function showToast(t, s) {
      $('strong', toast).textContent = t || 'Oak & Ember';
      $('span', toast).textContent = s || 'Double stamps this Friday — show your pass at the counter.';
      toast.classList.add('is-shown');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('is-shown'), 3600);
    }
    const added = (wallet) => {
      pass.animate?.([{ transform: 'scale(1)' }, { transform: 'scale(.95)' }, { transform: 'scale(1)' }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' });
      showToast('Added to ' + wallet, 'Oak & Ember: double stamps this Friday — see you soon.');
    };
    $('#addWallet').addEventListener('click', () => added('Apple Wallet'));
    $('#addGWallet').addEventListener('click', () => added('Google Wallet'));
  }

  /* ---------------------------------------------------------------
     9. BEFORE & AFTER SLIDER — mouse drag, touch, keyboard
     --------------------------------------------------------------- */
  const ba = $('#ba');
  const knob = $('#baKnob');
  let baPos = 50;
  function setBA(p) {
    baPos = Math.max(0, Math.min(100, p));
    ba.style.setProperty('--p', baPos + '%');
    knob.setAttribute('aria-valuenow', Math.round(baPos));
    knob.setAttribute('aria-valuetext', `${Math.round(baPos)}% before, ${100 - Math.round(baPos)}% after`);
  }
  function initBeforeAfter() {
    const fromX = clientX => { const r = ba.getBoundingClientRect(); setBA(((clientX - r.left) / r.width) * 100); };
    const touched = () => { ba.dataset.touched = '1'; };
    let dragging = false, pointerType = 'mouse', moved = false, startX = 0;

    if (window.PointerEvent) {
      ba.addEventListener('pointerdown', e => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        dragging = true; moved = false; pointerType = e.pointerType; startX = e.clientX; touched();
        ba.classList.add('is-dragging');
        // Mouse/pen jumps straight to the cursor; touch waits for a horizontal move
        // so vertical page scrolling (touch-action: pan-y) still feels natural.
        if (pointerType !== 'touch') { fromX(e.clientX); try { ba.setPointerCapture(e.pointerId); } catch (_) {} }
      });
      ba.addEventListener('pointermove', e => {
        if (!dragging) return;
        if (pointerType === 'touch' && !moved && Math.abs(e.clientX - startX) > 4) { moved = true; try { ba.setPointerCapture(e.pointerId); } catch (_) {} }
        if (pointerType !== 'touch' || moved) fromX(e.clientX);
      });
      const end = e => {
        if (dragging && pointerType === 'touch' && !moved && e.type === 'pointerup') fromX(e.clientX); // tap to jump
        dragging = false; ba.classList.remove('is-dragging');
      };
      ['pointerup', 'pointercancel'].forEach(ev => ba.addEventListener(ev, end));
    } else {
      // Legacy fallback: classic mouse + touch events
      ba.addEventListener('mousedown', e => { dragging = true; touched(); fromX(e.clientX); });
      window.addEventListener('mousemove', e => dragging && fromX(e.clientX));
      window.addEventListener('mouseup', () => { dragging = false; });
      ba.addEventListener('touchstart', e => { dragging = true; touched(); fromX(e.touches[0].clientX); }, { passive: true });
      ba.addEventListener('touchmove', e => dragging && fromX(e.touches[0].clientX), { passive: true });
      ba.addEventListener('touchend', () => { dragging = false; });
    }

    knob.addEventListener('keydown', e => {
      const step = e.shiftKey ? 10 : 4;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); touched(); setBA(baPos - step); }
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); touched(); setBA(baPos + step); }
      if (e.key === 'Home') { e.preventDefault(); touched(); setBA(0); }
      if (e.key === 'End')  { e.preventDefault(); touched(); setBA(100); }
    });

    /* Scenario switcher tabs */
    const captions = {
      shop:    ['Tiny text, a 4MB PDF menu, a phone number you can\'t tap, and nothing that works on a phone.',
                'One-tap call, live menu, online booking, Google reviews and an Apple Wallet rewards card — built mobile-first.'],
      launch:  ['A brand-new store with an "under construction" page, email-only bookings, cash only and no Google Maps listing.',
                'A launch-ready Shopify store with online booking, secure checkout, local pickup and a verified Google profile.'],
      loyalty: ['A paper appointment book, double bookings, phone-only scheduling and punch cards that get lost.',
                'A custom booking & loyalty dashboard: zero double bookings, digital stamps in Apple Wallet and push offers.']
    };
    const tabs = $$('[data-ba-tabs] [role="tab"]');
    const select = (i, focus) => {
      const tab = tabs[i];
      tabs.forEach((t, j) => { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; });
      if (focus) tab.focus();
      const scene = tab.dataset.scene;
      if (ba.dataset.scene === scene) return;
      ba.classList.add('is-switching');
      setTimeout(() => {
        ba.dataset.scene = scene;
        setBA(50);
        $('[data-cap="before"]').textContent = captions[scene][0];
        $('[data-cap="after"]').textContent = captions[scene][1];
        ba.classList.remove('is-switching');
      }, reducedMotion.matches ? 0 : 220);
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(i));
      tab.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); select((i + 1) % tabs.length, true); }
        if (e.key === 'ArrowLeft')  { e.preventDefault(); select((i - 1 + tabs.length) % tabs.length, true); }
      });
    });
    setBA(50);
  }

  /* ---------------------------------------------------------------
     10. INQUIRY FORM — validation + instant confirmation
         To receive submissions, set FORM_ENDPOINT to your form
         backend (e.g. Formspree, Basin, Netlify Forms, your API).
     --------------------------------------------------------------- */
  const FORM_ENDPOINT = ''; // e.g. 'https://formspree.io/f/xxxxxxx'

  function initForm() {
    const form = $('#inquiry');
    const card = $('#formCard');
    const btn = $('#submitBtn');
    const labels = {
      existing: 'Upgrading an Existing Site', new: 'Opening a New Store', custom: 'Custom Software or SEO',
      website: 'Website / Shopify', software: 'Custom Software', seo: 'SEO', maintenance: 'Maintenance & Support',
      nfc: 'NFC Counter Stand', wallet: 'Apple Wallet Loyalty Card'
    };
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phoneOk = v => v.replace(/\D/g, '').length >= 7 && /^[+\d\s().-]+$/.test(v);
    const setErr = (name, on) => {
      const f = form.querySelector(`[data-field="${name}"]`);
      f.classList.toggle('has-error', on);
      const input = f.querySelector('.field__input');
      if (input) input.setAttribute('aria-invalid', on);
    };

    // Clear errors while typing / choosing
    form.addEventListener('input', e => {
      const f = e.target.closest('[data-field]');
      if (f) f.classList.remove('has-error');
    });

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const data = new FormData(form);
      const business = (data.get('business') || '').toString().trim();
      const stage = data.get('stage');
      const services = data.getAll('services');
      const contact = (data.get('contact') || '').toString().trim();

      const errs = {
        business: business.length < 2,
        stage: !stage,
        contact: !(emailRe.test(contact) || phoneOk(contact))
      };
      Object.entries(errs).forEach(([k, v]) => setErr(k, v));
      const firstBad = Object.keys(errs).find(k => errs[k]);
      if (firstBad) {
        const el = form.querySelector(`[data-field="${firstBad}"] input`);
        if (el) el.focus({ preventScroll: true });
        scrollToEl(form.querySelector(`[data-field="${firstBad}"]`));
        return;
      }

      btn.classList.add('is-loading');
      $('.btn__label', btn).textContent = 'Sending…';
      const payload = { business, stage: labels[stage], services: services.map(s => labels[s]), contact, submittedAt: new Date().toISOString() };

      try {
        if (FORM_ENDPOINT) {
          const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
          if (!res.ok) throw new Error('Request failed');
        } else {
          await new Promise(r => setTimeout(r, 800)); // demo mode
        }
        const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        $('#successTitle').textContent = `Thanks, ${business}!`;
        $('#successSummary').innerHTML =
          `<div><b>Stage:</b> ${esc(payload.stage)}</div>` +
          `<div><b>Interested in:</b> ${payload.services.length ? esc(payload.services.join(', ')) : 'Not sure yet — we\'ll recommend'}</div>` +
          `<div><b>We'll reply to:</b> ${esc(contact)}</div>`;
        card.classList.add('is-sent');
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      } catch (err) {
        alertInline('Something went wrong sending your request. Please try again or contact us directly.');
      } finally {
        btn.classList.remove('is-loading');
        $('.btn__label', btn).textContent = 'Get My Free Preview';
      }
    });

    function alertInline(msg) {
      let el = $('.form-foot', form);
      el.textContent = msg; el.style.color = '#d70015';
    }

    $('#resetForm').addEventListener('click', () => {
      form.reset();
      card.classList.remove('is-sent');
      $('.form-foot', form).textContent = 'No spam, no obligation. We\'ll reply with next steps.';
      $('.form-foot', form).style.color = '';
      $('#business').focus();
    });
  }

  /* ---------------------------------------------------------------
     BOOT
     --------------------------------------------------------------- */
  // Always open at the top: no scroll restoration on reload, no jump to a #hash
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (location.hash && history.replaceState) history.replaceState(null, '', location.pathname + location.search);
  window.scrollTo(0, 0);
  const toTop = () => { if (lenis) lenis.scrollTo(0, { immediate: true, force: true }); window.scrollTo(0, 0); };
  window.addEventListener('pageshow', toTop);
  window.addEventListener('load', () => { toTop(); requestAnimationFrame(toTop); });
  safe('lenis', initLenis);
  safe('nav', initNav);
  safe('anchors', initAnchors);
  safe('tabs', initTabs);
  safe('spotlight', initSpotlight);
  safe('nfc', initNFC);
  safe('wallet', initWallet);
  safe('beforeAfter', initBeforeAfter);
  safe('form', initForm);
  safe('animations', initAnimations);
  $('#year').textContent = new Date().getFullYear();
})();
