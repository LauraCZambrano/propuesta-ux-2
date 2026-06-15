/* TarimaH — Propuesta UX 2
   Motor de chat conversacional + shell + toasts + modales. Vanilla, file://-friendly. */
(function () {
  'use strict';

  const qs = (s, c) => (c || document).querySelector(s);
  const qsa = (s, c) => Array.from((c || document).querySelectorAll(s));
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sleep = ms => new Promise(r => setTimeout(r, reduceMotion ? Math.min(ms, 120) : ms));

  /* ---------- Iconos (SVG inline) ---------- */
  const PATHS = {
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    help: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/><path d="M9.5 9a2.5 2.5 0 1 1 3 2.5c-.8.3-1.5 1-1.5 2"/><path d="M12 17h.01"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
    video: '<path d="m16 13 5.22 3.13A.5.5 0 0 0 22 15.7V8.3a.5.5 0 0 0-.78-.42L16 11"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    instagram: '<rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'
  };
  function icon(name, size) {
    const s = size || 20;
    return '<svg aria-hidden="true" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (PATHS[name] || '') + '</svg>';
  }
  function hydrateIcons(ctx) {
    qsa('[data-icon]', ctx).forEach(el => { el.innerHTML = icon(el.getAttribute('data-icon'), parseInt(el.getAttribute('data-icon-size') || '20', 10)); });
  }

  /* ---------- Estado simulado ---------- */
  const store = {
    get(k, f) { try { return localStorage.getItem('tarimah2.' + k) || f; } catch (e) { return f; } },
    set(k, v) { try { localStorage.setItem('tarimah2.' + k, v); } catch (e) {} }
  };
  function currentUser() {
    const base = window.MOCK ? MOCK.user : { name: 'Ana Robles', email: 'ana@parteaguas.mx' };
    const name = store.get('nombre', base.name);
    const initials = name.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase() || 'AR';
    return Object.assign({}, base, { name: name, initials: initials });
  }
  function greeting() {
    const h = new Date().getHours();
    return h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches';
  }

  /* ---------- Shell ---------- */
  const NAV = [
    { key: 'inicio', label: 'Inicio', href: 'inicio.html', icon: 'home' },
    { key: 'historias', label: 'Mis historias', href: 'historias.html', icon: 'book' },
    { key: 'perfil', label: 'Tu perfil', href: 'perfil.html', icon: 'user' }
  ];
  function buildShell() {
    const body = document.body;
    if (!body.hasAttribute('data-shell')) return;
    const active = body.getAttribute('data-active') || '';
    const user = currentUser();

    const items = NAV.map(i => '<a class="nav-item" href="' + i.href + '"' + (i.key === active ? ' aria-current="page"' : '') + '>' + icon(i.icon) + '<span>' + i.label + '</span></a>').join('');
    const sidebar =
      '<nav class="sidebar" aria-label="Menú">' +
      '<a class="side-logo" href="inicio.html" aria-label="TarimaH, inicio"><img class="logo-img" src="./assets/tarimah-logo.png" alt="TarimaH"></a>' +
      '<div class="side-nav">' + items + '</div>' +
      '<div class="side-foot"><a class="help-chip" href="ayuda.html">' + icon('help') + '<span>¿Te ayudo con algo?</span></a></div>' +
      '</nav>';

    const topbar =
      '<header class="topbar">' +
      '<a class="mobile-logo" href="inicio.html" aria-label="TarimaH"><img class="logo-img" src="./assets/tarimah-logo.png" alt="TarimaH"></a>' +
      '<span class="greet">' + greeting() + ', ' + user.name.split(' ')[0] + ' 👋<span class="greet-sub">¿Qué historia contamos hoy?</span></span>' +
      '<div class="topbar-right">' +
      '<details class="user-menu"><summary aria-label="Tu cuenta"><span class="avatar">' + user.initials + '</span>' + icon('chevron-down', 16) + '</summary>' +
      '<div class="menu"><div class="menu-head"><p class="mh-name">' + user.name + '</p><p class="mh-mail">' + user.email + '</p></div>' +
      '<a class="menu-item" href="perfil.html">' + icon('user', 17) + 'Tu perfil</a>' +
      '<a class="menu-item" href="ayuda.html">' + icon('help', 17) + 'Ayuda</a>' +
      '<a class="menu-item menu-item--danger" href="index.html">' + icon('log-out', 17) + 'Cerrar sesión</a>' +
      '</div></details></div></header>';

    const bottom = '<nav class="bottomnav" aria-label="Navegación">' +
      NAV.concat([{ key: 'ayuda', label: 'Ayuda', href: 'ayuda.html', icon: 'help' }]).map(i =>
        '<a href="' + i.href + '"' + (i.key === active ? ' aria-current="page"' : '') + '>' + icon(i.icon, 22) + '<span>' + (i.key === 'historias' ? 'Historias' : i.label) + '</span></a>').join('') +
      '</nav>';

    body.insertAdjacentHTML('afterbegin', sidebar);
    const main = qs('.shell-main');
    if (main) main.insertAdjacentHTML('afterbegin', topbar);
    body.insertAdjacentHTML('beforeend', bottom);
    document.addEventListener('click', e => {
      const m = qs('.user-menu[open]');
      if (m && !m.contains(e.target)) m.removeAttribute('open');
    });
  }

  /* ---------- Toasts ---------- */
  function toast(title, desc, type) {
    let stack = qs('.toast-stack');
    if (!stack) { stack = document.createElement('div'); stack.className = 'toast-stack'; stack.setAttribute('role', 'status'); stack.setAttribute('aria-live', 'polite'); document.body.appendChild(stack); }
    const el = document.createElement('div');
    el.className = 'toast' + (type ? ' toast--' + type : '');
    el.innerHTML = '<div><strong>' + title + '</strong>' + (desc ? '<span class="toast-desc">' + desc + '</span>' : '') + '</div>';
    stack.appendChild(el);
    setTimeout(() => { el.style.transition = 'opacity .3s'; el.style.opacity = '0'; setTimeout(() => el.remove(), 320); }, 4200);
  }

  /* ---------- Modales ---------- */
  let lastFocus = null;
  function openModal(id) { const b = document.getElementById(id); if (!b) return; lastFocus = document.activeElement; b.classList.add('is-open'); const t = qs('[data-autofocus]', b) || qs('button,a', b); if (t) t.focus(); }
  function closeModal(b) { b.classList.remove('is-open'); if (lastFocus) { lastFocus.focus(); lastFocus = null; } }
  function wireModals() {
    document.addEventListener('click', e => {
      const o = e.target.closest('[data-open-modal]'); if (o) { e.preventDefault(); openModal(o.getAttribute('data-open-modal')); return; }
      const c = e.target.closest('[data-close-modal]'); if (c) { closeModal(c.closest('.modal-backdrop')); return; }
      if (e.target.classList && e.target.classList.contains('modal-backdrop')) closeModal(e.target);
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { const o = qs('.modal-backdrop.is-open'); if (o) closeModal(o); } });
  }

  /* ============================================================
     MOTOR DE CHAT CONVERSACIONAL
     ============================================================ */
  function startConversation(opts) {
    const mount = opts.mount;
    const script = opts.script;
    const state = opts.state || {};
    const onSave = opts.onSave || function () {};

    const thread = document.createElement('div');
    thread.className = 'chat';
    thread.setAttribute('aria-live', 'polite');
    mount.appendChild(thread);

    // Compositor (entrada de texto libre)
    let composer = null, textarea = null, sendBtn = null;
    if (opts.composer !== false) {
      composer = document.createElement('div');
      composer.className = 'composer';
      composer.innerHTML =
        '<div class="field-wrap"><textarea rows="1" placeholder="Escribe tu respuesta…" aria-label="Tu respuesta"></textarea></div>' +
        '<button class="send" type="button" aria-label="Enviar" disabled>' + icon('send', 19) + '</button>';
      mount.appendChild(composer);
      textarea = qs('textarea', composer);
      sendBtn = qs('.send', composer);
      textarea.addEventListener('input', () => {
        sendBtn.disabled = textarea.value.trim().length === 0;
        textarea.style.height = 'auto';
        textarea.style.height = Math.min(textarea.scrollHeight, 140) + 'px';
      });
      textarea.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (!sendBtn.disabled) sendBtn.click(); } });
      sendBtn.addEventListener('click', () => { if (current && current.input && !locked) answer(textarea.value.trim(), textarea.value.trim()); });
    }

    let current = null, locked = false;

    function scroll() { const t = qs('[data-chat-scroll]') || mount.lastElementChild; (t || mount).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'end' }); window.scrollTo({ top: document.body.scrollHeight, behavior: reduceMotion ? 'auto' : 'smooth' }); }

    function addBot(html) {
      const row = document.createElement('div');
      row.className = 'msg msg--bot';
      row.innerHTML = '<span class="tari tari--sm" aria-hidden="true">T</span><div class="bubble">' + html + '</div>';
      thread.appendChild(row); scroll();
    }
    function addUser(text) {
      const row = document.createElement('div');
      row.className = 'msg msg--user';
      row.innerHTML = '<div class="bubble"></div>';
      qs('.bubble', row).textContent = text;
      thread.appendChild(row); scroll();
    }
    function addTyping() {
      const row = document.createElement('div');
      row.className = 'msg msg--bot';
      row.innerHTML = '<span class="tari tari--sm" aria-hidden="true">T</span><div class="bubble"><span class="typing" aria-label="Tari está escribiendo"><span></span><span></span><span></span></span></div>';
      thread.appendChild(row); scroll();
      return row;
    }

    function setComposer(on, placeholder) {
      if (!composer) return;
      composer.style.display = on ? '' : 'none';
      if (on) { textarea.value = ''; textarea.disabled = false; sendBtn.disabled = true; textarea.placeholder = placeholder || 'Escribe tu respuesta…'; }
    }

    const api = {
      state: state,
      answer: (value, label, chip) => answer(value, label, chip),
      icon: icon,
      toast: toast
    };

    async function goTo(id) {
      current = script[id];
      if (!current) return;
      locked = true;
      setComposer(false);

      let msgs = typeof current.bot === 'function' ? current.bot(state) : current.bot;
      msgs = msgs || [];
      for (let i = 0; i < msgs.length; i++) {
        const typing = addTyping();
        const txt = msgs[i];
        await sleep(420 + Math.min(txt.replace(/<[^>]+>/g, '').length * 11, 720));
        typing.remove();
        addBot(txt);
        if (i < msgs.length - 1) await sleep(220);
      }

      // Afordancias interactivas
      if (current.render) {
        let el = null;
        if (current.render === 'color') el = buildColorPicker(api);
        else if (current.render === 'voice') el = buildVoicePicker(api);
        else if (typeof current.render === 'function') el = current.render(state, api);
        if (el) { thread.appendChild(el); scroll(); }
      }

      const chips = typeof current.chips === 'function' ? current.chips(state) : current.chips;
      if (chips && chips.length) {
        const row = document.createElement('div');
        row.className = 'chips' + (opts.composer === false ? ' chips--center' : '');
        chips.forEach(ch => {
          const c = typeof ch === 'string' ? { label: ch } : ch;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'chip-reply' + (c.idea ? ' chip-reply--idea' : '') + (c.desc ? ' chip-reply--rich' : '');
          btn.innerHTML = c.desc ? '<span>' + c.label + '</span><span class="chip-desc">' + c.desc + '</span>' : c.label;
          btn.addEventListener('click', () => { if (locked) return; answer(c.value !== undefined ? c.value : c.label, c.label, c); });
          row.appendChild(btn);
        });
        thread.appendChild(row); scroll();
      }

      // Listo para recibir respuesta
      locked = false;
      if (current.input) { setComposer(true, current.placeholder); setTimeout(() => textarea && textarea.focus(), 80); }
      else { setComposer(false); }
    }

    function resolveNext(value, chip) {
      if (chip && chip.next !== undefined) return chip.next;
      if (typeof current.next === 'function') return current.next(value, state);
      return current.next;
    }

    function answer(value, label, chip) {
      if (locked) return;
      locked = true;
      // Navegación directa (CTA final)
      if (chip && chip.href) { if (label && chip.echo !== false) addUser(label); window.location.href = chip.href; return; }
      // Eco del usuario
      const echo = current.echo !== false && (!chip || chip.echo !== false);
      if (echo && label) addUser(label);
      // Deshabilitar TODAS las respuestas previas (evita doble envío y tocar sugerencias viejas)
      qsa('.chip-reply, .color-dot, .voice-opt', thread).forEach(b => { b.disabled = true; b.style.pointerEvents = 'none'; b.style.opacity = '.5'; });
      // Guardar
      if (current.save) { state[current.save] = value; onSave(current.save, value, state); }
      setComposer(false);
      // Avanzar
      const next = resolveNext(value, chip);
      if (next === null || next === undefined) { if (opts.onEnd) opts.onEnd(state); return; }
      goTo(next);
    }

    goTo(opts.start || 'start');
    return { state: state, goTo: goTo };
  }

  /* Selector de color (dentro del chat) */
  function buildColorPicker(api) {
    const wrap = document.createElement('div');
    wrap.className = 'color-pick';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Elige un color');
    (window.MOCK ? MOCK.colors : []).forEach(c => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'color-dot'; b.style.background = c.hex;
      b.setAttribute('aria-label', c.name); b.title = c.name;
      b.addEventListener('click', () => api.answer(c.hex, c.name + ' ' + c.hex, { echo: true }));
      wrap.appendChild(b);
    });
    return wrap;
  }
  /* Selector de voz (dentro del chat) */
  function buildVoicePicker(api) {
    const wrap = document.createElement('div');
    wrap.className = 'voice-pick';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Elige una voz');
    (window.MOCK ? MOCK.voices : []).forEach(v => {
      const card = document.createElement('div');
      card.className = 'voice-opt';
      card.innerHTML =
        '<div class="vo-top"><span class="vo-name">' + v.name + '</span>' +
        '<button class="vo-play" type="button" aria-label="Escuchar a ' + v.name + '">' + icon('play', 14) + '</button></div>' +
        '<span class="vo-desc">' + v.desc + '</span>';
      card.addEventListener('click', e => {
        if (e.target.closest('.vo-play')) { toast('Reproduciendo muestra', 'Voz de ' + v.name + ' — ' + v.desc.toLowerCase() + '.'); return; }
        api.answer(v.name + ' — ' + v.desc.toLowerCase(), 'Me quedo con ' + v.name, { echo: true });
      });
      card.tabIndex = 0;
      card.addEventListener('keydown', e => { if (e.key === 'Enter') card.click(); });
      wrap.appendChild(card);
    });
    return wrap;
  }

  /* ---------- Landing helpers ---------- */
  function initLanding() {
    const nav = qs('.lnav');
    if (nav) { const f = () => nav.classList.toggle('scrolled', window.scrollY > 12); window.addEventListener('scroll', f, { passive: true }); f(); }
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildShell();
    hydrateIcons();
    wireModals();
    initLanding();
  });

  window.TARIMAH = {
    icon, hydrateIcons, toast, openModal, closeModal, store, currentUser, greeting,
    startConversation, sleep, qs, qsa
  };
})();
