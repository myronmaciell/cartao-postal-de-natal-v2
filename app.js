/* =====================================================================
   Árvore da Comunhão — Igreja Batista Salém
   Interactive web app: Name Draw → Heartfelt Letter → Ornament Tree
   ===================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'salem_arvore_comunhao_v1';
  const SESSION_KEY = 'salem_arvore_admin_session_v1';

  /* ---------- Curated Palette & Options ---------- */
  const ORNAMENT_COLORS = [
    { id: 'crimson', label: 'Vermelho Salém', base: '#B83227', light: '#EC6A5C', dark: '#6E1812', accent: '#F4C857' },
    { id: 'gold',    label: 'Dourado Chama',  base: '#D99E1E', light: '#FFE48C', dark: '#8A5D0A', accent: '#FFFDF8' },
    { id: 'pine',    label: 'Verde Pinho',    base: '#215B44', light: '#54A382', dark: '#0E2E21', accent: '#F4C857' },
    { id: 'pearl',   label: 'Creme Pérola',   base: '#EAE0CC', light: '#FFFFFF', dark: '#A89B82', accent: '#B83227' },
    { id: 'wine',    label: 'Vinho Real',     base: '#7D1E2E', light: '#C74F63', dark: '#410B15', accent: '#F4C857' },
    { id: 'navy',    label: 'Azul Noite',     base: '#203E5C', light: '#5882AB', dark: '#0F2031', accent: '#F4C857' }
  ];

  const ORNAMENT_PATTERNS = [
    { id: 'classic',   label: 'Brilho Clássico' },
    { id: 'star',      label: 'Estrela de Ouro' },
    { id: 'stripes',   label: 'Listras Festivas' },
    { id: 'snowflake', label: 'Floco de Neve' }
  ];

  const BIBLE_VERSES = [
    {
      ref: 'Números 6:24-26',
      text: '“O Senhor te abençoe e te guarde; o Senhor faça resplandecer o seu rosto sobre ti e tenha misericórdia de ti.”'
    },
    {
      ref: 'Filipenses 1:3',
      text: '“Dou graças ao meu Deus todas as vezes que me lembro de você.”'
    },
    {
      ref: '1 Coríntios 16:14',
      text: '“Todas as vossas coisas sejam feitas com amor.”'
    },
    {
      ref: 'Romanos 15:13',
      text: '“Que o Deus de esperança vos encha de todo o gozo e paz em crença.”'
    },
    {
      ref: 'Salmos 121:7-8',
      text: '“O Senhor te guardará de todo o mal; guardará a tua alma.”'
    }
  ];

  const LEGACY_SAMPLE_PARTICIPANTS = [
    'Ana Beatriz Souza',
    'Carlos Eduardo Lima',
    'Pr. Daniel Ribeiro',
    'Débora Nascimento',
    'Emanuel Carvalho',
    'Fernanda Oliveira',
    'Gabriel Martins',
    'Helena Costa',
    'Isaque Mendes',
    'Júlia Ferreira',
    'Lucas Almeida',
    'Mariana Rocha',
    'Mateus Barbosa',
    'Miriam Santos',
    'Pedro Henrique Alves',
    'Raquel Teixeira',
    'Samuel Pereira',
    'Tiago Monteiro'
  ];

  const DEFAULT_SETTINGS = {
    eventTitle: 'Árvore da Comunhão',
    eventSubtitle: 'Natal 2026 • Igreja Batista Salém',
    footerNote: 'Igreja Batista Salém • Que a paz de Cristo encha cada lar',
    allowAnonymous: true,
    allowRedraw: true,
    prioritizeUnreceived: true,
    projectorAdminOnly: false,
    soundEnabled: true,
    largeText: false
  };

  function createDemoLetters() {
    const now = Date.now();
    const hour = 3600 * 1000;
    return [
      {
        id: 'demo-1',
        to: 'Ana Beatriz Souza',
        from: 'Mariana Rocha',
        anonymous: false,
        tag: 'Gratidão',
        color: 'crimson',
        pattern: 'star',
        message: 'Ana, obrigada por sempre receber cada irmão com um sorriso sincero na porta da igreja. Seu carinho faz a Salém parecer ainda mais com um lar.\n\n“Dou graças ao meu Deus todas as vezes que me lembro de você.” — Filipenses 1:3',
        createdAt: now - 36 * hour,
        isDemo: true
      },
      {
        id: 'demo-2',
        to: 'Carlos Eduardo Lima',
        from: '',
        anonymous: true,
        tag: 'Encorajamento',
        color: 'gold',
        pattern: 'classic',
        message: 'Carlos, Deus tem visto sua dedicação silenciosa servindo na mídia todos os domingos. Que neste novo ano Ele renove suas forças e encha sua casa de alegria!',
        createdAt: now - 32 * hour,
        isDemo: true
      },
      {
        id: 'demo-3',
        to: 'Pr. Daniel Ribeiro',
        from: 'Família Almeida',
        anonymous: false,
        tag: 'Oração',
        color: 'navy',
        pattern: 'star',
        message: 'Pastor Daniel, estamos orando sempre pela sua vida e pela sua família. Suas pregações firmadas na Palavra têm nos fortalecido muito durante todo o ano.\n\n“O Senhor te abençoe e te guarde.” — Números 6:24',
        createdAt: now - 28 * hour,
        isDemo: true
      },
      {
        id: 'demo-4',
        to: 'Débora Nascimento',
        from: 'Raquel Teixeira',
        anonymous: false,
        tag: 'Alegria',
        color: 'pearl',
        pattern: 'snowflake',
        message: 'Débora, sua voz no louvor e sua paciência com as crianças no ministério infantil são um presente de Deus para nossa comunidade. Que Jesus te abençoe grandemente!',
        createdAt: now - 25 * hour,
        isDemo: true
      },
      {
        id: 'demo-5',
        to: 'Emanuel Carvalho',
        from: '',
        anonymous: true,
        tag: 'Paz',
        color: 'pine',
        pattern: 'stripes',
        message: 'Que neste Natal a paz de Cristo que excede todo entendimento guarde o seu coração e seus planos para 2027. Continue firme!',
        createdAt: now - 22 * hour,
        isDemo: true
      },
      {
        id: 'demo-6',
        to: 'Fernanda Oliveira',
        from: 'Júlia Ferreira',
        anonymous: false,
        tag: 'Gratidão',
        color: 'wine',
        pattern: 'star',
        message: 'Fê, obrigada por cada café, conversa e oração compartilhada na célula. Você é resposta de oração na minha vida!',
        createdAt: now - 19 * hour,
        isDemo: true
      },
      {
        id: 'demo-7',
        to: 'Gabriel Martins',
        from: 'Tiago Monteiro',
        anonymous: false,
        tag: 'Encorajamento',
        color: 'gold',
        pattern: 'stripes',
        message: 'Gabriel, é muito bom caminhar com você nos estudos bíblicos dos jovens. Que Deus continue acendendo em você um coração apaixonado pela Palavra!',
        createdAt: now - 17 * hour,
        isDemo: true
      },
      {
        id: 'demo-8',
        to: 'Helena Costa',
        from: 'Miriam Santos',
        anonymous: false,
        tag: 'Gratidão',
        color: 'crimson',
        pattern: 'snowflake',
        message: 'Dona Helena, seus conselhos cheios de sabedoria e mansidão iluminam a nossa igreja. Que o Senhor derrame saúde, descanso e muitas bênçãos sobre a senhora!',
        createdAt: now - 15 * hour,
        isDemo: true
      },
      {
        id: 'demo-9',
        to: 'Isaque Mendes',
        from: '',
        anonymous: true,
        tag: 'Oração',
        color: 'pine',
        pattern: 'classic',
        message: 'Isaque, lembrei de você em oração hoje. Que o Senhor abra todas as portas certas e te dê coragem em cada novo passo.\n\n“O Senhor te guardará de todo o mal.” — Salmos 121:7',
        createdAt: now - 12 * hour,
        isDemo: true
      },
      {
        id: 'demo-10',
        to: 'Júlia Ferreira',
        from: 'Lucas Almeida',
        anonymous: false,
        tag: 'Alegria',
        color: 'pearl',
        pattern: 'star',
        message: 'Júlia, sua alegria contagiante e disposição para ajudar em cada evento da igreja nos inspiram muito. Feliz Natal!',
        createdAt: now - 9 * hour,
        isDemo: true
      },
      {
        id: 'demo-11',
        to: 'Lucas Almeida',
        from: 'Samuel Pereira',
        anonymous: false,
        tag: 'Encorajamento',
        color: 'navy',
        pattern: 'stripes',
        message: 'Meu irmão, obrigado pela amizade verdadeira e por sempre lembrar da gente nos dias difíceis. Que Deus recompense cada gesto seu!',
        createdAt: now - 7 * hour,
        isDemo: true
      },
      {
        id: 'demo-12',
        to: 'Mariana Rocha',
        from: '',
        anonymous: true,
        tag: 'Paz',
        color: 'crimson',
        pattern: 'classic',
        message: 'Mariana, que o Senhor abençoe seus estudos e projetos. Seu coração generoso reflete o amor de Jesus por onde você passa.\n\n“Todas as vossas coisas sejam feitas com amor.” — 1 Coríntios 16:14',
        createdAt: now - 5 * hour,
        isDemo: true
      },
      {
        id: 'demo-13',
        to: 'Mateus Barbosa',
        from: 'Pedro Henrique Alves',
        anonymous: false,
        tag: 'Alegria',
        color: 'gold',
        pattern: 'snowflake',
        message: 'Mateus, seu humor leve e seu zelo pelas coisas de Deus trazem vida ao nosso grupo! Que 2027 seja um ano de grandes testemunhos.',
        createdAt: now - 3 * hour,
        isDemo: true
      },
      {
        id: 'demo-14',
        to: 'Miriam Santos',
        from: 'Débora Nascimento',
        anonymous: false,
        tag: 'Gratidão',
        color: 'wine',
        pattern: 'classic',
        message: 'Miriam, obrigada pelas suas orações fiéis e por cada palavra doce que você envia no grupo da igreja. Você é um tesouro para a Salém!',
        createdAt: now - 1.5 * hour,
        isDemo: true
      }
    ];
  }

  /* ---------- State ---------- */
  let state = loadState();
  let currentView = 'draw';
  let drawnName = '';
  let myNameCache = '';
  let selectedTag = 'Gratidão';
  let selectedColor = 'crimson';
  let selectedPattern = 'star';
  let treeColorFilter = 'all';
  let treeSearchTerm = '';
  let newlyHungId = null;
  let activeLetterList = [];
  let activeLetterIndex = -1;
  let isRolling = false;
  let projectorInterval = null;
  let projectorIndex = 0;
  let projectorPlaying = true;
  let audioCtx = null;

  /* ---------- Utilities ---------- */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function randomInt(max) {
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return buf[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function getColorSpec(id) {
    return ORNAMENT_COLORS.find((c) => c.id === id) || ORNAMENT_COLORS[0];
  }

  function formatDate(ts) {
    try {
      return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
      }).format(new Date(ts));
    } catch {
      return '';
    }
  }

  function shortFirstName(fullName) {
    const parts = (fullName || '').trim().split(/\s+/);
    return parts[0] || '';
  }

  function uid() {
    return 'l-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }

  /* ---------- Persistence & Secure Auth Helpers ---------- */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.letters) && Array.isArray(parsed.participants)) {
          return {
            settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
            participants: (
              parsed.participants.length === LEGACY_SAMPLE_PARTICIPANTS.length &&
              parsed.participants.every((name, index) => name === LEGACY_SAMPLE_PARTICIPANTS[index])
            ) ? [] : parsed.participants,
            letters: parsed.letters,
            admins: Array.isArray(parsed.admins) ? parsed.admins : [],
            auditLog: Array.isArray(parsed.auditLog) ? parsed.auditLog : []
          };
        }
      }
    } catch {
      // ignore corrupted local storage
    }
    return {
      settings: { ...DEFAULT_SETTINGS },
      participants: [],
      letters: createDemoLetters(),
      admins: [],
      auditLog: []
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast('Não foi possível salvar localmente (armazenamento cheio).');
    }
  }

  function generateSalt() {
    const bytes = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    }
    return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  // SHA-256 with Web Crypto API + pure fallback for restricted file:// contexts
  async function hashPassword(password, salt) {
    const payload = `${salt}:${password}:salem-v1`;
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      try {
        const enc = new TextEncoder().encode(payload);
        const buf = await window.crypto.subtle.digest('SHA-256', enc);
        return 'sha256:' + Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
      } catch {
        // fall through to deterministic JS digest
      }
    }
    // Lightweight fallback hash when SubtleCrypto is unavailable on file://
    let h1 = 0xdeadbeef ^ payload.length;
    let h2 = 0x41c6ce57 ^ payload.length;
    for (let i = 0; i < payload.length; i++) {
      const ch = payload.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 'fb:' + (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
  }

  /* ---------- Role-Based Access Control (RBAC) ---------- */
  function getActiveSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      const user = state.admins.find((a) => a.id === parsed.userId && a.active !== false);
      return user || null;
    } catch {
      return null;
    }
  }

  function setActiveSession(user) {
    try {
      if (!user) {
        sessionStorage.removeItem(SESSION_KEY);
      } else {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id, at: Date.now() }));
      }
    } catch {
      // ignore storage errors
    }
    syncAuthUI();
  }

  function can(permission) {
    const user = getActiveSession();
    if (!user) return false;
    if (user.role === 'owner') return true;
    // Standard invited admins can manage participants, letters, settings, data — NOT other admins
    const adminAllowed = new Set([
      'view_panel',
      'manage_participants',
      'manage_letters',
      'manage_settings',
      'manage_data',
      'use_projector'
    ]);
    return user.role === 'admin' && adminAllowed.has(permission);
  }

  function requirePermission(permission, friendlyAction) {
    if (can(permission)) return true;
    if (!getActiveSession()) {
      showToast(`Acesso restrito: entre como administrador para ${friendlyAction}.`);
      openAuthModal();
    } else {
      showToast(`Apenas o(a) Proprietário(a) tem permissão para ${friendlyAction}.`);
    }
    return false;
  }

  function logAudit(action) {
    const user = getActiveSession();
    const actor = user ? user.name : 'Sistema';
    state.auditLog.unshift({
      at: Date.now(),
      actor,
      action
    });
    if (state.auditLog.length > 40) state.auditLog = state.auditLog.slice(0, 40);
    saveState();
  }

  function syncAuthUI() {
    const user = getActiveSession();
    const isAdmin = Boolean(user);
    const pill = $('#admin-session-pill');
    const lockBtn = $('#btn-admin');
    const delBtn = $('#btn-delete-letter');

    if (pill) pill.hidden = !isAdmin;
    if (lockBtn) lockBtn.hidden = isAdmin;
    if (isAdmin && user) {
      $('#admin-session-role').textContent = user.role === 'owner' ? 'Proprietário' : 'Admin';
      $('#admin-current-identity').textContent = `${user.name} (${user.role === 'owner' ? 'Proprietário' : 'Admin'})`;
    }
    if (delBtn) delBtn.hidden = !can('manage_letters');
  }

  /* ---------- Gentle Web Audio Chimes ---------- */
  function playChime(type) {
    if (!state.settings.soundEnabled) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!audioCtx) audioCtx = new AudioContext();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const melodies = {
        tick:   [{ f: 659.25, t: 0, d: 0.08, g: 0.025 }],
        reveal: [
          { f: 523.25, t: 0.00, d: 0.42, g: 0.055 },
          { f: 659.25, t: 0.11, d: 0.44, g: 0.055 },
          { f: 783.99, t: 0.22, d: 0.50, g: 0.06 },
          { f: 1046.5, t: 0.34, d: 0.72, g: 0.06 }
        ],
        hang: [
          { f: 587.33, t: 0.00, d: 0.35, g: 0.05 },
          { f: 880.00, t: 0.10, d: 0.55, g: 0.06 },
          { f: 1174.66, t: 0.20, d: 0.85, g: 0.05 }
        ],
        open: [
          { f: 659.25, t: 0.00, d: 0.32, g: 0.04 },
          { f: 783.99, t: 0.08, d: 0.42, g: 0.04 }
        ]
      };

      const notes = melodies[type] || melodies.open;
      notes.forEach((n) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.f, now + n.t);
        gain.gain.setValueAtTime(0.0001, now + n.t);
        gain.gain.exponentialRampToValueAtTime(n.g, now + n.t + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + n.t + n.d);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + n.t);
        osc.stop(now + n.t + n.d + 0.04);
      });
    } catch {
      // audio optional
    }
  }

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 3200);
  }

  /* ---------- Branding & Global UI Sync ---------- */
  function syncBrandAndStats() {
    $('#header-event-title').textContent = state.settings.eventTitle;
    $('#draw-subtitle').textContent = state.settings.eventSubtitle;
    $('#tree-heading').textContent = state.settings.eventTitle;
    $('#tree-footer-note').textContent = state.settings.footerNote;
    document.title = `${state.settings.eventTitle} — Igreja Batista Salém`;

    const letterCount = state.letters.length;
    $('#nav-tree-count').textContent = letterCount;
    $('#stat-letters').textContent = letterCount;
    $('#stat-people').textContent = state.participants.length;
    $('#tree-count-label').textContent =
      letterCount === 1 ? '1 cartinha pendurada' : `${letterCount} cartinhas penduradas`;

    // Populate datalist for self-name input
    const dl = $('#participants-datalist');
    dl.innerHTML = state.participants
      .map((name) => `<option value="${escapeHtml(name)}"></option>`)
      .join('');

    // Sound icon & label
    $('#icon-sound-on').style.display = state.settings.soundEnabled ? '' : 'none';
    $('#icon-sound-off').style.display = state.settings.soundEnabled ? 'none' : '';
    const soundLabel = $('#sound-label');
    if (soundLabel) soundLabel.textContent = state.settings.soundEnabled ? 'Som' : 'Mudo';

    // Large text accessibility toggle (A+)
    const largeOn = Boolean(state.settings.largeText);
    document.body.classList.toggle('large-text', largeOn);
    const textBtn = $('#btn-text-size');
    if (textBtn) {
      textBtn.classList.toggle('active', largeOn);
      textBtn.setAttribute('aria-pressed', String(largeOn));
    }

    // Anonymous toggle availability
    const anonWrap = $('#anon-toggle-wrap');
    anonWrap.style.display = state.settings.allowAnonymous ? 'inline-flex' : 'none';
    if (!state.settings.allowAnonymous) {
      $('#input-anonymous').checked = false;
      $('#sender-input-wrap').classList.remove('disabled');
    }

    // Redraw button availability
    $('#btn-redraw').style.display = state.settings.allowRedraw ? 'inline-flex' : 'none';

    syncAuthUI();
  }

  /* ---------- Navigation ---------- */
  function switchView(viewName) {
    currentView = viewName;
    document.body.dataset.view = viewName;

    // Theme shift: twilight pine sanctuary only on tree view
    if (viewName === 'tree') {
      document.body.classList.remove('theme-cream');
      document.body.classList.add('theme-tree');
    } else {
      document.body.classList.remove('theme-tree');
      document.body.classList.add('theme-cream');
      if (document.body.classList.contains('projector-mode')) {
        exitProjectorMode();
      }
    }

    $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${viewName}`));
    $$('.nav-pill').forEach((btn) => btn.classList.toggle('active', btn.dataset.nav === viewName));

    if (viewName === 'tree') {
      renderTree();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- View 1: Sorteio (Draw Ritual) ---------- */
  function getEligiblePool(excludeSelf) {
    const cleanSelf = normalizeText(excludeSelf);
    const registered = state.participants
      .filter((name) => typeof name === 'string' && name.trim());

    // The draw source is exclusively the administrator's saved participant list.
    let pool = registered.filter((name) => {
      return !cleanSelf || normalizeText(name) !== cleanSelf;
    });

    if (state.settings.prioritizeUnreceived && pool.length > 0) {
      const receivedSet = new Set(state.letters.map((letter) => normalizeText(letter.to)));
      const unreceived = pool.filter((name) => !receivedSet.has(normalizeText(name)));
      if (unreceived.length > 0) pool = unreceived;
    }

    return pool;
  }

  function showDrawPhase(phase) {
    $('#draw-phase-idle').style.display = phase === 'idle' ? '' : 'none';
    $('#draw-phase-rolling').style.display = phase === 'rolling' ? '' : 'none';
    $('#draw-phase-reveal').style.display = phase === 'reveal' ? '' : 'none';
  }

  function spawnConfettiBurst() {
    const container = $('#reveal-confetti');
    container.innerHTML = '';
    const palette = ['#B83227', '#E2A926', '#F4C857', '#215B44', '#FFFDF8'];
    for (let i = 0; i < 28; i++) {
      const el = document.createElement('span');
      el.className = 'confetti-piece';
      const angle = (Math.PI * 2 * i) / 28 + (Math.random() - 0.5) * 0.3;
      const dist = 90 + Math.random() * 170;
      el.style.left = '50%';
      el.style.top = '42%';
      el.style.background = palette[i % palette.length];
      el.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      el.style.setProperty('--dy', `${Math.sin(angle) * dist - 20}px`);
      el.style.animationDelay = `${Math.random() * 0.14}s`;
      container.appendChild(el);
    }
  }

  function startDraw() {
    if (isRolling) return;
    const registeredCount = state.participants.filter((name) => typeof name === 'string' && name.trim()).length;
    if (registeredCount === 0) {
      showToast('A liderança ainda não cadastrou participantes para o sorteio.');
      return;
    }

    myNameCache = $('#input-my-name').value.trim();
    const pool = getEligiblePool(myNameCache);
    if (pool.length === 0) {
      showToast('Nenhum nome disponível para sortear.');
      return;
    }

    const winner = pool[randomInt(pool.length)];
    const displayNames = pool;

    isRolling = true;
    showDrawPhase('rolling');

    const rollingEl = $('#rolling-name');
    const totalSteps = 18;
    let step = 0;

    function tick() {
      step++;
      if (step < totalSteps) {
        const idx = randomInt(displayNames.length);
        rollingEl.textContent = displayNames[idx];
        playChime('tick');
        // Decelerate smoothly near the end for anticipation
        const progress = step / totalSteps;
        const delay = 55 + Math.pow(progress, 2.2) * 190;
        setTimeout(tick, delay);
      } else {
        drawnName = winner;
        isRolling = false;
        $('#reveal-name').textContent = winner;
        $('#btn-go-write-label').textContent = `Escrever cartinha para ${shortFirstName(winner)}`;
        showDrawPhase('reveal');
        spawnConfettiBurst();
        playChime('reveal');
      }
    }

    tick();
  }

  /* ---------- View 2: Escrever Cartinha & Ornament Studio ---------- */
  function openWriteView(recipient) {
    if (recipient) drawnName = recipient;
    if (!drawnName && state.participants.length > 0) {
      drawnName = state.participants[0];
    }

    $('#write-recipient-name').textContent = drawnName || 'Irmão(ã) em Cristo';
    $('#preview-recipient').textContent = shortFirstName(drawnName) || 'Alguém especial';
    if (myNameCache && !$('#input-sender').value) {
      $('#input-sender').value = myNameCache;
    }
    $('#msg-error').textContent = '';
    renderPreviewOrnament();
    switchView('write');
    setTimeout(() => $('#input-message').focus(), 220);
  }

  function buildOrnamentSvgContent(colorId, patternId, idPrefix, cx, cy, r) {
    const c = getColorSpec(colorId);
    const gradId = `${idPrefix}-grad`;
    const shineId = `${idPrefix}-shine`;
    const capId = `${idPrefix}-cap`;
    const clipId = `${idPrefix}-clip`;

    let patternSvg = '';
    if (patternId === 'star') {
      const s = r * 0.44;
      patternSvg = `
        <g clip-path="url(#${clipId})">
          <path d="M${cx} ${cy - s} L${cx + s * 0.24} ${cy - s * 0.24} L${cx + s} ${cy} L${cx + s * 0.24} ${cy + s * 0.24} L${cx} ${cy + s} L${cx - s * 0.24} ${cy + s * 0.24} L${cx - s} ${cy} L${cx - s * 0.24} ${cy - s * 0.24} Z"
                fill="${c.accent}" opacity="0.92"/>
          <circle cx="${cx - r * 0.48}" cy="${cy - r * 0.34}" r="${r * 0.06}" fill="${c.accent}" opacity="0.8"/>
          <circle cx="${cx + r * 0.50}" cy="${cy + r * 0.36}" r="${r * 0.055}" fill="${c.accent}" opacity="0.78"/>
        </g>`;
    } else if (patternId === 'stripes') {
      patternSvg = `
        <g clip-path="url(#${clipId})" opacity="0.86">
          <path d="M${cx - r * 1.1} ${cy - r * 0.22} Q${cx} ${cy + r * 0.05} ${cx + r * 1.1} ${cy - r * 0.22}" fill="none" stroke="${c.accent}" stroke-width="${Math.max(1.5, r * 0.1)}" stroke-linecap="round"/>
          <path d="M${cx - r * 1.1} ${cy + r * 0.18} Q${cx} ${cy + r * 0.44} ${cx + r * 1.1} ${cy + r * 0.18}" fill="none" stroke="${c.accent}" stroke-width="${Math.max(1.2, r * 0.065)}" stroke-linecap="round"/>
        </g>`;
    } else if (patternId === 'snowflake') {
      const s = r * 0.42;
      const d = s * 0.7;
      patternSvg = `
        <g clip-path="url(#${clipId})" stroke="${c.accent}" stroke-width="${Math.max(1.2, r * 0.07)}" stroke-linecap="round" opacity="0.9">
          <line x1="${cx}" y1="${cy - s}" x2="${cx}" y2="${cy + s}"/>
          <line x1="${cx - s}" y1="${cy}" x2="${cx + s}" y2="${cy}"/>
          <line x1="${cx - d}" y1="${cy - d}" x2="${cx + d}" y2="${cy + d}"/>
          <line x1="${cx + d}" y1="${cy - d}" x2="${cx - d}" y2="${cy + d}"/>
          <circle cx="${cx}" cy="${cy}" r="${r * 0.12}" fill="${c.accent}" stroke="none"/>
        </g>`;
    }

    const capW = r * 0.56;
    const capH = r * 0.3;

    return {
      defs: `
        <radialGradient id="${gradId}" cx="34%" cy="30%" r="72%">
          <stop offset="0%" stop-color="${c.light}"/>
          <stop offset="46%" stop-color="${c.base}"/>
          <stop offset="100%" stop-color="${c.dark}"/>
        </radialGradient>
        <radialGradient id="${shineId}" cx="32%" cy="24%" r="32%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${capId}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#A87416"/>
          <stop offset="42%" stop-color="#FFE48C"/>
          <stop offset="100%" stop-color="#8A5D0A"/>
        </linearGradient>
        <clipPath id="${clipId}">
          <circle cx="${cx}" cy="${cy}" r="${r}"/>
        </clipPath>
      `,
      body: `
        <line x1="${cx}" y1="${cy - r - capH - r * 0.52}" x2="${cx}" y2="${cy - r - capH * 0.7}" stroke="#E7C266" stroke-width="${Math.max(1.2, r * 0.06)}" stroke-linecap="round"/>
        <circle cx="${cx}" cy="${cy - r - capH * 0.85}" r="${r * 0.14}" fill="none" stroke="#E7C266" stroke-width="${Math.max(1.2, r * 0.06)}"/>
        <rect x="${cx - capW / 2}" y="${cy - r - capH * 0.72}" width="${capW}" height="${capH}" rx="${r * 0.08}" fill="url(#${capId})"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${gradId})" stroke="rgba(255,255,255,0.22)" stroke-width="0.8"/>
        ${patternSvg}
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${shineId})"/>
        <ellipse cx="${cx - r * 0.3}" cy="${cy - r * 0.35}" rx="${r * 0.18}" ry="${r * 0.11}" transform="rotate(-32 ${cx - r * 0.3} ${cy - r * 0.35})" fill="#FFFFFF" opacity="0.58"/>
      `
    };
  }

  function renderPreviewOrnament() {
    const svg = $('#preview-ornament-svg');
    const built = buildOrnamentSvgContent(selectedColor, selectedPattern, 'prev', 90, 146, 62);
    svg.innerHTML = `
      <defs>
        ${built.defs}
        <filter id="prev-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="rgba(0,0,0,0.48)"/>
        </filter>
      </defs>
      <!-- Pine branch snippet at top -->
      <path d="M18 14 Q90 30 162 14" stroke="#2D6A4F" stroke-width="7" stroke-linecap="round" fill="none"/>
      <path d="M30 16 L46 32 M64 20 L52 38 M90 22 L90 42 M116 20 L128 38 M150 16 L134 32" stroke="#1B4332" stroke-width="4" stroke-linecap="round"/>
      <circle cx="90" cy="24" r="3.5" fill="#F4C857"/>
      <g filter="url(#prev-glow)">
        ${built.body}
      </g>
    `;
  }

  function initStudioControls() {
    // Color swatches
    const swatchesEl = $('#color-swatches');
    swatchesEl.innerHTML = ORNAMENT_COLORS.map((c) => `
      <button type="button"
              class="color-swatch ${c.id === selectedColor ? 'active' : ''}"
              data-color="${c.id}"
              role="radio"
              aria-checked="${c.id === selectedColor}"
              aria-label="${c.label}"
              title="${c.label}"
              style="background: radial-gradient(circle at 32% 28%, ${c.light}, ${c.base} 60%, ${c.dark});">
      </button>
    `).join('');

    swatchesEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.color-swatch');
      if (!btn) return;
      selectedColor = btn.dataset.color;
      $$('.color-swatch').forEach((s) => {
        const active = s.dataset.color === selectedColor;
        s.classList.toggle('active', active);
        s.setAttribute('aria-checked', String(active));
      });
      renderPreviewOrnament();
    });

    // Pattern buttons
    const patEl = $('#pattern-grid');
    patEl.innerHTML = ORNAMENT_PATTERNS.map((p) => `
      <button type="button"
              class="pattern-btn ${p.id === selectedPattern ? 'active' : ''}"
              data-pattern="${p.id}"
              role="radio"
              aria-checked="${p.id === selectedPattern}">
        ${p.label}
      </button>
    `).join('');

    patEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.pattern-btn');
      if (!btn) return;
      selectedPattern = btn.dataset.pattern;
      $$('.pattern-btn').forEach((b) => {
        const active = b.dataset.pattern === selectedPattern;
        b.classList.toggle('active', active);
        b.setAttribute('aria-checked', String(active));
      });
      renderPreviewOrnament();
    });

    // Tag chips
    $('#tag-chips').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      selectedTag = chip.dataset.tag;
      $$('#tag-chips .chip').forEach((c) => c.classList.toggle('active', c.dataset.tag === selectedTag));
    });

    // Biblical verse chips
    const verseEl = $('#verse-chips');
    verseEl.innerHTML = BIBLE_VERSES.map((v, idx) => `
      <button type="button" class="verse-chip" data-verse-idx="${idx}">${v.ref}</button>
    `).join('');

    verseEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.verse-chip');
      if (!btn) return;
      const v = BIBLE_VERSES[Number(btn.dataset.verseIdx)];
      const textarea = $('#input-message');
      const addition = `${v.text} — ${v.ref}`;
      const current = textarea.value.trim();
      const nextVal = current ? `${current}\n\n${addition}` : addition;
      if (nextVal.length <= 700) {
        textarea.value = nextVal;
        $('#char-current').textContent = nextVal.length;
        textarea.focus();
      } else {
        showToast('A mensagem atingiu o limite de 700 caracteres.');
      }
    });

    // Tree color filter strip
    const filterEl = $('#tree-color-filters');
    filterEl.innerHTML = `
      <button type="button" class="filter-dot-btn active" data-filter-color="all">Todas</button>
      ${ORNAMENT_COLORS.map((c) => `
        <button type="button" class="filter-dot-btn" data-filter-color="${c.id}">
          <span class="filter-dot-swatch" style="background:${c.base}"></span>
          <span>${c.label.split(' ')[0]}</span>
        </button>
      `).join('')}
    `;

    filterEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-dot-btn');
      if (!btn) return;
      treeColorFilter = btn.dataset.filterColor;
      $$('.filter-dot-btn').forEach((b) => b.classList.toggle('active', b.dataset.filterColor === treeColorFilter));
      applyTreeFilters();
    });
  }

  /* ---------- Submit Letter ---------- */
  function handleLetterSubmit(e) {
    e.preventDefault();
    const message = $('#input-message').value.trim();
    if (message.length < 6) {
      $('#msg-error').textContent = 'Escreva pelo menos uma frase carinhosa para pendurar na árvore.';
      $('#input-message').focus();
      return;
    }

    const anonymous = state.settings.allowAnonymous && $('#input-anonymous').checked;
    const sender = anonymous ? '' : $('#input-sender').value.trim();

    const newLetter = {
      id: uid(),
      to: drawnName || 'Irmão(ã) em Cristo',
      from: sender,
      anonymous: anonymous || !sender,
      tag: selectedTag,
      color: selectedColor,
      pattern: selectedPattern,
      message,
      createdAt: Date.now(),
      isDemo: false
    };

    state.letters.push(newLetter);
    saveState();
    newlyHungId = newLetter.id;

    // Reset form
    $('#input-message').value = '';
    $('#char-current').textContent = '0';
    $('#msg-error').textContent = '';

    // Reset draw phase for next person
    showDrawPhase('idle');
    syncBrandAndStats();

    playChime('hang');
    switchView('tree');
    showToast(`Cartinha para ${shortFirstName(newLetter.to)} pendurada na árvore! ✨`);

    setTimeout(() => {
      newlyHungId = null;
    }, 4500);
  }

  /* ---------- View 3: Illustrated Interactive Christmas Tree SVG ---------- */
  function computeOrnamentPositions(count) {
    // Tree canopy spans y=168 (narrow crown) down to y=704 (wide base)
    // x center = 380
    const cx = 380;
    const positions = [];
    if (count === 0) return positions;

    // Tier configuration: gracefully increases capacity as letters grow
    const rows = count <= 18
      ? [
          { y: 235, halfW: 52,  cap: 2 },
          { y: 318, halfW: 102, cap: 3 },
          { y: 405, halfW: 148, cap: 4 },
          { y: 495, halfW: 188, cap: 5 },
          { y: 586, halfW: 224, cap: 5 },
          { y: 668, halfW: 256, cap: 6 }
        ]
      : count <= 42
        ? [
            { y: 224, halfW: 56,  cap: 3 },
            { y: 294, halfW: 96,  cap: 4 },
            { y: 368, halfW: 136, cap: 5 },
            { y: 444, halfW: 174, cap: 7 },
            { y: 522, halfW: 206, cap: 8 },
            { y: 598, halfW: 236, cap: 9 },
            { y: 668, halfW: 262, cap: 10 }
          ]
        : [
            { y: 218, halfW: 54,  cap: 3 },
            { y: 274, halfW: 86,  cap: 5 },
            { y: 332, halfW: 118, cap: 6 },
            { y: 392, halfW: 148, cap: 8 },
            { y: 454, halfW: 176, cap: 9 },
            { y: 516, halfW: 204, cap: 11 },
            { y: 578, halfW: 230, cap: 12 },
            { y: 636, halfW: 252, cap: 13 },
            { y: 682, halfW: 266, cap: 14 }
          ];

    const totalCap = rows.reduce((sum, r) => sum + r.cap, 0);
    const radius = count <= 18 ? 24 : count <= 30 ? 20 : count <= 50 ? 16.5 : 13.5;

    // Distribute letters proportionally across rows (more on wider lower tiers)
    const remaining = Math.min(count, totalCap);
    let placed = 0;

    // Compute balanced counts per row
    const counts = rows.map(() => 0);
    if (remaining >= totalCap) {
      rows.forEach((r, i) => { counts[i] = r.cap; });
    } else {
      // Fill visually nicely from bottom-weighted distribution
      const weights = rows.map((r) => r.cap);
      const wSum = weights.reduce((a, b) => a + b, 0);
      let assigned = 0;
      rows.forEach((r, i) => {
        const share = Math.min(r.cap, Math.round((r.cap / wSum) * remaining));
        counts[i] = share;
        assigned += share;
      });
      // Adjust rounding difference
      let cursor = rows.length - 1;
      while (assigned < remaining) {
        if (counts[cursor] < rows[cursor].cap) {
          counts[cursor]++;
          assigned++;
        }
        cursor = (cursor - 1 + rows.length) % rows.length;
      }
      cursor = 0;
      while (assigned > remaining) {
        if (counts[cursor] > 0) {
          counts[cursor]--;
          assigned--;
        }
        cursor = (cursor + 1) % rows.length;
      }
    }

    rows.forEach((row, rIdx) => {
      const n = counts[rIdx];
      if (n === 0) return;
      for (let i = 0; i < n; i++) {
        // Gentle staggered offset so ornaments look hand-hung & organic
        const t = n === 1 ? 0.5 : i / (n - 1);
        const edgePad = 0.08;
        const mapped = edgePad + t * (1 - edgePad * 2);
        const baseOffset = (mapped * 2 - 1) * row.halfW;
        const jitterX = Math.sin((placed + 1) * 3.17) * 7;
        const jitterY = Math.cos((placed + 1) * 2.41) * 8 + (rIdx % 2 === 0 ? 0 : 3);
        positions.push({
          x: cx + baseOffset + jitterX,
          y: row.y + jitterY,
          r: radius
        });
        placed++;
      }
    });

    // Fallback for extreme counts (> totalCap): spiral subtly inside triangle
    for (let i = positions.length; i < count; i++) {
      const progress = (i - positions.length + 1) / Math.max(1, count - positions.length + 2);
      const y = 240 + progress * 440;
      const maxX = 48 + progress * 215;
      const x = cx + Math.sin(i * 2.39996) * maxX;
      positions.push({ x, y, r: 11.5 });
    }

    return positions;
  }

  function renderTree() {
    const svg = $('#christmas-tree-svg');
    const letters = state.letters;

    $('#tree-empty-overlay').hidden = letters.length > 0;

    // Fairy light coordinates draped along scalloped branches
    const fairyCoords = [
      [352, 206], [408, 206],
      [322, 268], [362, 282], [404, 280], [442, 268],
      [288, 344], [334, 362], [380, 366], [428, 360], [472, 342],
      [252, 434], [302, 452], [356, 462], [408, 458], [462, 448], [508, 432],
      [212, 526], [268, 546], [326, 558], [384, 560], [444, 554], [498, 540], [546, 522],
      [176, 618], [234, 636], [296, 648], [360, 654], [424, 650], [488, 638], [544, 622], [588, 608],
      [152, 696], [218, 706], [286, 714], [354, 716], [422, 714], [490, 708], [552, 698], [608, 686]
    ];

    const fairyLightsSvg = fairyCoords.map(([x, y], i) => {
      const dur = (2.1 + (i % 5) * 0.45).toFixed(2);
      const delay = ((i * 0.27) % 3).toFixed(2);
      const color = i % 3 === 0 ? '#FFF6CC' : i % 3 === 1 ? '#F4C857' : '#FFE8A3';
      return `
        <g class="fairy-light" style="--twinkle-dur:${dur}s; --twinkle-delay:${delay}s;">
          <circle cx="${x}" cy="${y}" r="8" fill="${color}" opacity="0.22"/>
          <circle cx="${x}" cy="${y}" r="3.4" fill="${color}"/>
        </g>
      `;
    }).join('');

    // Build dynamic ornaments
    const positions = computeOrnamentPositions(letters.length);
    const defsChunks = [];
    const ornamentChunks = [];

    letters.forEach((letter, idx) => {
      const pos = positions[idx];
      if (!pos) return;
      const built = buildOrnamentSvgContent(letter.color, letter.pattern, `orn-${idx}`, pos.x, pos.y, pos.r);
      defsChunks.push(built.defs);

      const isNew = newlyHungId && letter.id === newlyHungId;
      const pulseRing = isNew
        ? `<circle class="ornament-pulse-ring" cx="${pos.x}" cy="${pos.y}" r="${pos.r + 6}" fill="none" stroke="#F4C857" stroke-width="3"/>`
        : '';

      ornamentChunks.push(`
        <g class="ornament-node ${isNew ? 'newly-hung' : ''}"
           data-letter-id="${escapeHtml(letter.id)}"
           data-color="${escapeHtml(letter.color)}"
           data-recipient="${escapeHtml(normalizeText(letter.to))}"
           data-sender="${escapeHtml(normalizeText(letter.from))}"
           tabindex="0"
           role="button"
           aria-label="Cartinha para ${escapeHtml(letter.to)}. Clique para abrir.">
          ${pulseRing}
          <g class="ornament-inner">
            ${built.body}
          </g>
        </g>
      `);
    });

    svg.innerHTML = `
      <defs>
        <linearGradient id="bough-dark" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#1E523C"/>
          <stop offset="100%" stop-color="#0E2E21"/>
        </linearGradient>
        <linearGradient id="bough-mid" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#2B6E52"/>
          <stop offset="100%" stop-color="#143D2C"/>
        </linearGradient>
        <linearGradient id="bough-top" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#358261"/>
          <stop offset="100%" stop-color="#1B4D38"/>
        </linearGradient>
        <linearGradient id="trunk-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#362116"/>
          <stop offset="45%" stop-color="#5B3824"/>
          <stop offset="100%" stop-color="#2B180F"/>
        </linearGradient>
        <radialGradient id="topper-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFE89E" stop-opacity="0.72"/>
          <stop offset="48%" stop-color="#E2A926" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#E2A926" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="gold-garland" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#B88318"/>
          <stop offset="50%" stop-color="#FFE699"/>
          <stop offset="100%" stop-color="#B88318"/>
        </linearGradient>
        <radialGradient id="floor-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#F4C857" stop-opacity="0.24"/>
          <stop offset="65%" stop-color="#0A1712" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="#0A1712" stop-opacity="0"/>
        </radialGradient>
        ${defsChunks.join('')}
      </defs>

      <!-- Warm floor shadow & reflection -->
      <ellipse cx="380" cy="805" rx="295" ry="38" fill="url(#floor-glow)"/>

      <!-- Wooden trunk -->
      <rect x="348" y="706" width="64" height="86" rx="8" fill="url(#trunk-grad)"/>
      <path d="M326 786 h108 a6 6 0 0 1 6 6 v6 h-120 v-6 a6 6 0 0 1 6 -6 Z" fill="#2A1910"/>

      <!-- Festive Layered Evergreen Boughs -->
      <!-- Tier 6 (Base wide) -->
      <path d="M380 510 L96 706 Q160 734 228 712 Q296 742 380 722 Q464 742 532 712 Q600 734 664 706 Z" fill="url(#bough-dark)"/>
      <path d="M380 520 L118 696 Q178 720 242 700 Q306 728 380 710 Q454 728 518 700 Q582 720 642 696 Z" fill="url(#bough-mid)"/>

      <!-- Tier 5 -->
      <path d="M380 426 L132 618 Q194 644 256 624 Q318 650 380 632 Q442 650 504 624 Q566 644 628 618 Z" fill="url(#bough-dark)"/>
      <path d="M380 434 L152 608 Q210 630 268 612 Q324 636 380 620 Q436 636 492 612 Q550 630 608 608 Z" fill="url(#bough-mid)"/>

      <!-- Tier 4 -->
      <path d="M380 342 L176 524 Q232 548 286 530 Q334 552 380 536 Q426 552 474 530 Q528 548 584 524 Z" fill="url(#bough-dark)"/>
      <path d="M380 350 L194 514 Q246 536 296 518 Q338 538 380 524 Q422 538 464 518 Q514 536 566 514 Z" fill="url(#bough-mid)"/>

      <!-- Tier 3 -->
      <path d="M380 264 L222 432 Q272 454 318 438 Q352 454 380 442 Q408 454 442 438 Q488 454 538 432 Z" fill="url(#bough-dark)"/>
      <path d="M380 272 L238 422 Q284 442 326 428 Q354 442 380 430 Q406 442 434 428 Q476 442 522 422 Z" fill="url(#bough-top)"/>

      <!-- Tier 2 -->
      <path d="M380 198 L266 344 Q308 362 344 350 Q366 360 380 352 Q394 360 416 350 Q452 362 494 344 Z" fill="url(#bough-dark)"/>
      <path d="M380 206 L282 334 Q320 350 352 340 Q368 348 380 342 Q392 348 408 340 Q440 350 478 334 Z" fill="url(#bough-top)"/>

      <!-- Tier 1 (Crown) -->
      <path d="M380 144 L308 260 Q344 276 380 264 Q416 276 452 260 Z" fill="url(#bough-top)"/>

      <!-- Golden draped garlands -->
      <path d="M318 258 Q382 288 442 256" fill="none" stroke="url(#gold-garland)" stroke-width="3.2" stroke-linecap="round" opacity="0.72"/>
      <path d="M268 340 Q378 386 488 338" fill="none" stroke="url(#gold-garland)" stroke-width="3.4" stroke-linecap="round" opacity="0.7"/>
      <path d="M222 428 Q380 486 538 424" fill="none" stroke="url(#gold-garland)" stroke-width="3.6" stroke-linecap="round" opacity="0.68"/>
      <path d="M180 520 Q380 584 580 516" fill="none" stroke="url(#gold-garland)" stroke-width="3.8" stroke-linecap="round" opacity="0.65"/>
      <path d="M140 612 Q382 686 620 608" fill="none" stroke="url(#gold-garland)" stroke-width="4" stroke-linecap="round" opacity="0.62"/>

      <!-- Twinkling fairy lights -->
      <g class="fairy-lights-layer">${fairyLightsSvg}</g>

      <!-- Wrapped gifts at base of the tree -->
      <g transform="translate(210, 740)">
        <rect x="0" y="12" width="76" height="58" rx="5" fill="#B83227"/>
        <rect x="31" y="12" width="14" height="58" fill="#F4C857"/>
        <rect x="0" y="34" width="76" height="12" fill="#F4C857"/>
        <rect x="-4" y="4" width="84" height="14" rx="4" fill="#99251B"/>
        <rect x="31" y="4" width="14" height="14" fill="#FFE48C"/>
        <path d="M38 4 C24 -12 10 -2 28 4 M38 4 C52 -12 66 -2 48 4" fill="none" stroke="#F4C857" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g transform="translate(468, 748)">
        <rect x="0" y="10" width="66" height="52" rx="5" fill="#F4EBDA"/>
        <rect x="27" y="10" width="12" height="52" fill="#B83227"/>
        <rect x="0" y="30" width="66" height="10" fill="#B83227"/>
        <rect x="-3" y="3" width="72" height="12" rx="3" fill="#E6D7BE"/>
        <rect x="27" y="3" width="12" height="12" fill="#D9483B"/>
        <path d="M33 3 C21 -10 10 -1 24 3 M33 3 C45 -10 56 -1 42 3" fill="none" stroke="#B83227" stroke-width="3.6" stroke-linecap="round"/>
      </g>
      <g transform="translate(292, 764)">
        <rect x="0" y="8" width="52" height="38" rx="4" fill="#D99E1E"/>
        <rect x="21" y="8" width="10" height="38" fill="#FFFDF8"/>
        <rect x="-2" y="2" width="56" height="10" rx="3" fill="#B88318"/>
      </g>

      <!-- Topper: Radiant Star + Salém Flame Emblem -->
      <g class="tree-topper" transform="translate(380, 108)">
        <circle class="star-aura" cx="0" cy="0" r="68" fill="url(#topper-aura)"/>
        <!-- 8-point subtle star rays -->
        <path d="M0 -48 L9 -14 L42 -12 L14 6 L24 40 L0 18 L-24 40 L-14 6 L-42 -12 L-9 -14 Z" fill="#F4C857" stroke="#FFE9A3" stroke-width="1.5"/>
        <!-- Inner Salém Flame inspired silhouette -->
        <path d="M0 -24 C7 -12 9 -2 3 10 C-3 2 -9 -7 0 -24 Z" fill="#B83227"/>
        <path d="M-2 -14 C2 -7 3 0 0 8 C-3 2 -5 -4 -2 -14 Z" fill="#FFF8DD"/>
      </g>

      <!-- Dynamic letter ornaments layer -->
      <g id="ornaments-layer">${ornamentChunks.join('')}</g>
    `;

    bindOrnamentEvents();
    applyTreeFilters();
  }

  function bindOrnamentEvents() {
    const tooltip = $('#ornament-tooltip');
    const wrap = $('#tree-svg-wrap');
    const nodes = $$('#ornaments-layer .ornament-node');

    nodes.forEach((node) => {
      const id = node.dataset.letterId;
      const letter = state.letters.find((l) => l.id === id);
      if (!letter) return;

      const showTip = () => {
        const rect = node.getBoundingClientRect();
        const wrapRect = wrap.getBoundingClientRect();
        tooltip.style.left = `${rect.left - wrapRect.left + rect.width / 2}px`;
        tooltip.style.top = `${rect.top - wrapRect.top}px`;
        $('#tooltip-color').style.background = getColorSpec(letter.color).base;
        $('#tooltip-name').textContent = `Para: ${letter.to}`;
        $('#tooltip-meta').textContent = `${letter.tag} • Clique para ler`;
        tooltip.hidden = false;
      };

      const hideTip = () => {
        tooltip.hidden = true;
      };

      node.addEventListener('mouseenter', showTip);
      node.addEventListener('focus', showTip);
      node.addEventListener('mouseleave', hideTip);
      node.addEventListener('blur', hideTip);
      node.addEventListener('click', () => {
        hideTip();
        openLetterModal(letter.id, state.letters);
      });
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          hideTip();
          openLetterModal(letter.id, state.letters);
        }
      });
    });
  }

  function applyTreeFilters() {
    const query = normalizeText(treeSearchTerm);
    const hasFilter = query.length > 0 || treeColorFilter !== 'all';
    let matchCount = 0;

    $$('#ornaments-layer .ornament-node').forEach((node) => {
      const colorOk = treeColorFilter === 'all' || node.dataset.color === treeColorFilter;
      const queryOk = !query || node.dataset.recipient.includes(query) || node.dataset.sender.includes(query);
      const matched = colorOk && queryOk;
      if (matched) matchCount++;

      node.classList.toggle('dimmed', hasFilter && !matched);
      node.classList.toggle('highlighted', hasFilter && matched);
    });

    const status = $('#tree-search-status');
    if (!hasFilter) {
      status.textContent = '';
    } else if (matchCount === 0) {
      status.textContent = 'Nenhuma bolinha encontrada com esse filtro.';
    } else if (matchCount === 1) {
      status.textContent = '1 bolinha encontrada — clique nela para abrir!';
    } else {
      status.textContent = `${matchCount} bolinhas destacadas`;
    }
  }

  /* ---------- Letter Reader Modal ---------- */
  function openLetterModal(id, listContext) {
    activeLetterList = Array.isArray(listContext) && listContext.length ? listContext : state.letters;
    activeLetterIndex = activeLetterList.findIndex((l) => l.id === id);
    if (activeLetterIndex < 0) return;

    renderActiveLetterModal();
    $('#modal-letter').hidden = false;
    document.body.style.overflow = 'hidden';
    playChime('open');
  }

  function renderActiveLetterModal() {
    const l = activeLetterList[activeLetterIndex];
    if (!l) return;
    const c = getColorSpec(l.color);

    $('#modal-ornament-badge').style.background =
      `radial-gradient(circle at 30% 28%, ${c.light}, ${c.base} 62%, ${c.dark})`;
    $('#modal-letter-tag').textContent = l.tag;
    $('#modal-letter-to').textContent = `Para: ${l.to}`;
    $('#modal-letter-body').textContent = l.message;
    $('#modal-letter-from').textContent =
      l.anonymous || !l.from ? 'Com carinho, em segredo (Amigo Secreto)' : `Com carinho, ${l.from}`;
    $('#modal-letter-date').textContent = formatDate(l.createdAt);
    $('#modal-letter-index').textContent = `${activeLetterIndex + 1} / ${activeLetterList.length}`;
  }

  function closeLetterModal() {
    $('#modal-letter').hidden = true;
    document.body.style.overflow = '';
  }

  function stepLetterModal(delta) {
    if (!activeLetterList.length) return;
    activeLetterIndex = (activeLetterIndex + delta + activeLetterList.length) % activeLetterList.length;
    renderActiveLetterModal();
    playChime('open');
  }

  function deleteActiveLetter() {
    if (!requirePermission('manage_letters', 'remover cartinhas')) return;
    const l = activeLetterList[activeLetterIndex];
    if (!l) return;
    if (!confirm(`Remover a cartinha para "${l.to}" da árvore?`)) return;

    state.letters = state.letters.filter((item) => item.id !== l.id);
    logAudit(`Removeu a cartinha para "${l.to}".`);
    syncBrandAndStats();
    closeLetterModal();
    if (currentView === 'tree') renderTree();
    showToast('Cartinha removida.');
  }

  /* ---------- Projector / Telão Mode ---------- */
  function enterProjectorMode() {
    if (state.settings.projectorAdminOnly && !requirePermission('use_projector', 'ativar o Modo Telão')) {
      return;
    }
    if (currentView !== 'tree') switchView('tree');
    document.body.classList.add('projector-mode');
    $('#projector-card').hidden = false;
    projectorPlaying = true;
    $('#proj-play-toggle').textContent = 'Pausar';
    updateProjectorCard();
    startProjectorTimer();
    try {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } catch {
      // ignore if blocked
    }
  }

  function exitProjectorMode() {
    document.body.classList.remove('projector-mode');
    $('#projector-card').hidden = true;
    clearInterval(projectorInterval);
    projectorInterval = null;
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch {
      // ignore
    }
  }

  function updateProjectorCard() {
    if (!state.letters.length) {
      $('#proj-tag').textContent = 'Igreja Batista Salém';
      $('#proj-to').textContent = 'Árvore pronta!';
      $('#proj-message').textContent = 'Aguardando as primeiras cartinhas da comunidade.';
      $('#proj-from').textContent = '';
      return;
    }
    projectorIndex = (projectorIndex + state.letters.length) % state.letters.length;
    const l = state.letters[projectorIndex];
    $('#proj-tag').textContent = l.tag;
    $('#proj-to').textContent = `Para: ${l.to}`;
    $('#proj-message').textContent = l.message;
    $('#proj-from').textContent =
      l.anonymous || !l.from ? 'Com carinho, em segredo' : `Com carinho, ${l.from}`;

    // Highlight matching ornament gently on tree
    $$('#ornaments-layer .ornament-node').forEach((n) => {
      const match = n.dataset.letterId === l.id;
      n.classList.toggle('highlighted', match);
      n.classList.toggle('dimmed', !match);
    });
  }

  function startProjectorTimer() {
    clearInterval(projectorInterval);
    if (!projectorPlaying) return;
    projectorInterval = setInterval(() => {
      projectorIndex++;
      updateProjectorCard();
    }, 6500);
  }

  /* ---------- Auth Modal (Owner Setup & Admin Login) ---------- */
  function openAuthModal() {
    const hasOwner = state.admins.some((a) => a.role === 'owner');
    $('#auth-setup-form').hidden = hasOwner;
    $('#auth-login-form').hidden = !hasOwner;
    $('#auth-title').textContent = hasOwner ? 'Área do Administrador' : 'Configurar Proprietário(a)';
    $('#auth-setup-error').textContent = '';
    $('#auth-login-error').textContent = '';
    $('#modal-auth').hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      const target = hasOwner ? $('#login-email') : $('#setup-name');
      if (target) target.focus();
    }, 80);
  }

  function closeAuthModal() {
    $('#modal-auth').hidden = true;
    document.body.style.overflow = '';
  }

  async function handleOwnerSetup(e) {
    e.preventDefault();
    if (state.admins.some((a) => a.role === 'owner')) {
      openAuthModal();
      return;
    }
    const name = $('#setup-name').value.trim();
    const email = normalizeText($('#setup-email').value);
    const pass = $('#setup-pass').value;
    const confirmPass = $('#setup-pass-confirm').value;
    const errEl = $('#auth-setup-error');

    if (name.length < 2) {
      errEl.textContent = 'Informe o seu nome completo.';
      return;
    }
    if (email.length < 3) {
      errEl.textContent = 'Informe um e-mail ou usuário válido.';
      return;
    }
    if (pass.length < 6) {
      errEl.textContent = 'A senha precisa ter pelo menos 6 caracteres.';
      return;
    }
    if (pass !== confirmPass) {
      errEl.textContent = 'As senhas digitadas não conferem.';
      return;
    }

    const salt = generateSalt();
    const passwordHash = await hashPassword(pass, salt);
    const owner = {
      id: uid(),
      name,
      email,
      role: 'owner',
      active: true,
      salt,
      passwordHash,
      createdAt: Date.now()
    };

    state.admins.push(owner);
    setActiveSession(owner);
    logAudit(`Cadastrou a conta de Proprietário(a): ${name}.`);

    $('#auth-setup-form').reset();
    closeAuthModal();
    showToast(`Bem-vindo(a), ${shortFirstName(name)}! Painel protegido criado.`);
    openAdmin('admins');
  }

  async function handleAdminLogin(e) {
    e.preventDefault();
    const email = normalizeText($('#login-email').value);
    const pass = $('#login-pass').value;
    const errEl = $('#auth-login-error');

    const candidate = state.admins.find((a) => normalizeText(a.email) === email);
    if (!candidate) {
      errEl.textContent = 'Usuário ou senha incorretos.';
      return;
    }
    if (candidate.active === false) {
      errEl.textContent = 'Este acesso de administrador foi bloqueado pelo proprietário.';
      return;
    }

    const checkHash = await hashPassword(pass, candidate.salt);
    if (checkHash !== candidate.passwordHash) {
      errEl.textContent = 'Usuário ou senha incorretos.';
      return;
    }

    setActiveSession(candidate);
    logAudit('Entrou no painel administrativo.');
    $('#auth-login-form').reset();
    closeAuthModal();
    showToast(`Acesso autorizado! Bem-vindo(a), ${shortFirstName(candidate.name)}.`);
    openAdmin('participants');
  }

  /* ---------- Admin / Settings Modal (Protected by RBAC) ---------- */
  function openAdmin(defaultTab = 'participants') {
    if (!can('view_panel')) {
      openAuthModal();
      return;
    }
    $('#admin-participants-text').value = state.participants.join('\n');
    $('#admin-event-title').value = state.settings.eventTitle;
    $('#admin-event-subtitle').value = state.settings.eventSubtitle;
    $('#admin-footer-note').value = state.settings.footerNote;
    $('#rule-allow-anon').checked = state.settings.allowAnonymous;
    $('#rule-allow-redraw').checked = state.settings.allowRedraw;
    $('#rule-prioritize-unreceived').checked = state.settings.prioritizeUnreceived;
    $('#rule-projector-admin-only').checked = Boolean(state.settings.projectorAdminOnly);
    updateAdminCoverage();
    renderAdminsTab();
    switchAdminTab(defaultTab);
    $('#modal-admin').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function renderAdminsTab() {
    const current = getActiveSession();
    const isOwner = Boolean(current && current.role === 'owner');
    const listEl = $('#admins-list');

    listEl.innerHTML = state.admins.map((a) => {
      const roleLabel = a.role === 'owner' ? 'Proprietário' : 'Admin';
      const statusBadge = a.active === false ? '<span class="role-badge blocked">Bloqueado</span>' : '';
      const selfTag = current && current.id === a.id ? ' (você)' : '';
      const canManageRow = isOwner && a.role !== 'owner';
      const actionsHtml = canManageRow
        ? `
          <div class="admin-row-actions">
            <button type="button" class="mini-action-btn" data-toggle-admin="${escapeHtml(a.id)}">
              ${a.active === false ? 'Ativar' : 'Bloquear'}
            </button>
            <button type="button" class="mini-action-btn danger" data-remove-admin="${escapeHtml(a.id)}">Remover</button>
          </div>
        `
        : '';

      return `
        <div class="admin-row ${a.active === false ? 'blocked' : ''}">
          <div class="admin-row-info">
            <span class="admin-row-name">
              ${escapeHtml(a.name)}${selfTag}
              <span class="role-badge ${a.role}">${roleLabel}</span>
              ${statusBadge}
            </span>
            <span class="admin-row-email">${escapeHtml(a.email)}</span>
          </div>
          ${actionsHtml}
        </div>
      `;
    }).join('');

    $('#add-admin-form').hidden = !isOwner;
    $('#non-owner-notice').hidden = isOwner;

    // Bind row action buttons
    $$('[data-toggle-admin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!requirePermission('manage_admins', 'bloquear ou ativar administradores')) return;
        const target = state.admins.find((a) => a.id === btn.dataset.toggleAdmin);
        if (!target || target.role === 'owner') return;
        target.active = target.active === false ? true : false;
        logAudit(`${target.active ? 'Reativou' : 'Bloqueou'} o admin "${target.name}".`);
        renderAdminsTab();
        showToast(target.active ? 'Administrador reativado.' : 'Administrador bloqueado.');
      });
    });

    $$('[data-remove-admin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!requirePermission('manage_admins', 'remover administradores')) return;
        const target = state.admins.find((a) => a.id === btn.dataset.removeAdmin);
        if (!target || target.role === 'owner') return;
        if (!confirm(`Remover "${target.name}" da lista de administradores?`)) return;
        state.admins = state.admins.filter((a) => a.id !== target.id);
        logAudit(`Removeu o admin "${target.name}".`);
        renderAdminsTab();
        showToast('Administrador removido.');
      });
    });

    // Audit log
    const auditEl = $('#audit-log-list');
    if (state.auditLog.length === 0) {
      auditEl.innerHTML = '<li>Nenhuma ação registrada ainda.</li>';
    } else {
      auditEl.innerHTML = state.auditLog.slice(0, 15).map((entry) => `
        <li><strong>${escapeHtml(entry.actor)}</strong> — ${escapeHtml(entry.action)} <span>(${formatDate(entry.at)})</span></li>
      `).join('');
    }
  }

  function closeAdmin() {
    $('#modal-admin').hidden = true;
    document.body.style.overflow = '';
  }

  function switchAdminTab(tabName) {
    $$('.admin-tab').forEach((t) => {
      const active = t.dataset.tab === tabName;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    $$('.admin-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tabName}`));
  }

  function updateAdminCoverage() {
    const uniqueNames = state.participants.filter((n) => n.trim());
    $('#admin-participants-count').textContent = uniqueNames.length;
    const receivedSet = new Set(state.letters.map((l) => normalizeText(l.to)));
    const covered = uniqueNames.filter((n) => receivedSet.has(normalizeText(n))).length;
    const pct = uniqueNames.length ? Math.round((covered / uniqueNames.length) * 100) : 0;
    $('#admin-coverage-text').textContent =
      `${covered} de ${uniqueNames.length} participantes já têm pelo menos uma cartinha na árvore (${pct}%).`;
    $('#admin-coverage-fill').style.width = `${pct}%`;
  }

  /* ---------- Ambient Floating Light Motes Canvas ---------- */
  function initAmbientCanvas() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = $('#ambient-canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 2.2,
      vy: 0.00018 + Math.random() * 0.00038,
      vx: (Math.random() - 0.5) * 0.00018,
      phase: Math.random() * Math.PI * 2
    }));

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    function frame(t) {
      ctx.clearRect(0, 0, w, h);
      const isTree = document.body.classList.contains('theme-tree');
      particles.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx + Math.sin(t * 0.0006 + p.phase) * 0.00008;
        if (p.y > 1.03) {
          p.y = -0.03;
          p.x = Math.random();
        }
        if (p.x < -0.02) p.x = 1.02;
        if (p.x > 1.02) p.x = -0.02;

        const twinkle = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 0.0018 + p.phase));
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fillStyle = isTree
          ? `rgba(255, 232, 163, ${0.42 * twinkle})`
          : `rgba(226, 169, 38, ${0.32 * twinkle})`;
        ctx.fill();
      });
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  /* ---------- Event Binding ---------- */
  function bindEvents() {
    // Topbar navigation
    $('#btn-home').addEventListener('click', () => {
      showDrawPhase('idle');
      switchView('draw');
    });
    $$('.nav-pill').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.nav));
    });

    // Large text (A+) toggle
    const textBtn = $('#btn-text-size');
    if (textBtn) {
      textBtn.addEventListener('click', () => {
        state.settings.largeText = !state.settings.largeText;
        saveState();
        syncBrandAndStats();
        showToast(state.settings.largeText ? 'Letras aumentadas para facilitar a leitura!' : 'Tamanho de letra normal restaurado.');
      });
    }

    // Sound toggle
    $('#btn-sound').addEventListener('click', () => {
      state.settings.soundEnabled = !state.settings.soundEnabled;
      saveState();
      syncBrandAndStats();
      showToast(state.settings.soundEnabled ? 'Sons suaves ativados.' : 'Sons desativados.');
    });

    // Projector button
    $('#btn-projector').addEventListener('click', enterProjectorMode);
    $('#btn-exit-projector').addEventListener('click', () => {
      exitProjectorMode();
      applyTreeFilters();
    });
    $('#proj-prev').addEventListener('click', () => {
      projectorIndex--;
      updateProjectorCard();
      startProjectorTimer();
    });
    $('#proj-next').addEventListener('click', () => {
      projectorIndex++;
      updateProjectorCard();
      startProjectorTimer();
    });
    $('#proj-play-toggle').addEventListener('click', () => {
      projectorPlaying = !projectorPlaying;
      $('#proj-play-toggle').textContent = projectorPlaying ? 'Pausar' : 'Continuar';
      if (projectorPlaying) startProjectorTimer();
      else clearInterval(projectorInterval);
    });

    // Admin lock & session controls
    $('#btn-admin').addEventListener('click', () => openAdmin('participants'));
    $('#btn-open-admin-panel').addEventListener('click', () => openAdmin('participants'));
    $('#btn-admin-logout').addEventListener('click', () => {
      logAudit('Saiu do painel administrativo.');
      setActiveSession(null);
      closeAdmin();
      showToast('Você saiu do modo administrador.');
    });

    // Auth modal controls
    $('#btn-close-auth').addEventListener('click', closeAuthModal);
    $('#modal-auth').addEventListener('click', (e) => {
      if (e.target === $('#modal-auth')) closeAuthModal();
    });
    $('#auth-setup-form').addEventListener('submit', handleOwnerSetup);
    $('#auth-login-form').addEventListener('submit', handleAdminLogin);
    $$('.pass-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.dataset.target);
        if (!input) return;
        const showing = input.type === 'text';
        input.type = showing ? 'password' : 'text';
        btn.textContent = showing ? 'Mostrar' : 'Ocultar';
      });
    });

    // Admin modal close & tabs
    $('#btn-close-admin').addEventListener('click', closeAdmin);
    $('#modal-admin').addEventListener('click', (e) => {
      if (e.target === $('#modal-admin')) closeAdmin();
    });
    $$('.admin-tab').forEach((t) => {
      t.addEventListener('click', () => switchAdminTab(t.dataset.tab));
    });

    // Draw view
    $('#btn-start-draw').addEventListener('click', startDraw);
    $('#input-my-name').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') startDraw();
    });
    $('#btn-redraw').addEventListener('click', startDraw);
    $('#btn-go-write').addEventListener('click', () => openWriteView(drawnName));
    $('#btn-peek-tree').addEventListener('click', () => switchView('tree'));

    // Write view
    $('#btn-back-draw').addEventListener('click', () => {
      showDrawPhase('idle');
      switchView('draw');
    });
    $('#btn-change-recipient').addEventListener('click', () => {
      const next = prompt('Para quem você deseja escrever esta cartinha?', drawnName);
      if (next && next.trim()) {
        drawnName = next.trim();
        $('#write-recipient-name').textContent = drawnName;
        $('#preview-recipient').textContent = shortFirstName(drawnName);
      }
    });
    $('#input-message').addEventListener('input', (e) => {
      $('#char-current').textContent = e.target.value.length;
      if (e.target.value.trim().length >= 6) $('#msg-error').textContent = '';
    });
    $('#input-anonymous').addEventListener('change', (e) => {
      $('#sender-input-wrap').classList.toggle('disabled', e.target.checked);
    });
    $('#letter-form').addEventListener('submit', handleLetterSubmit);

    // Tree view controls
    $('#tree-search').addEventListener('input', (e) => {
      treeSearchTerm = e.target.value;
      applyTreeFilters();
    });
    $('#btn-random-letter').addEventListener('click', () => {
      if (!state.letters.length) {
        showToast('Ainda não há cartinhas na árvore.');
        return;
      }
      const picked = state.letters[randomInt(state.letters.length)];
      openLetterModal(picked.id, state.letters);
    });
    $('#btn-new-draw-from-tree').addEventListener('click', () => {
      showDrawPhase('idle');
      switchView('draw');
    });
    $('#btn-empty-draw').addEventListener('click', () => {
      showDrawPhase('idle');
      switchView('draw');
    });

    // Letter modal controls
    $('#btn-close-letter').addEventListener('click', closeLetterModal);
    $('#modal-letter').addEventListener('click', (e) => {
      if (e.target === $('#modal-letter')) closeLetterModal();
    });
    $('#btn-prev-letter').addEventListener('click', () => stepLetterModal(-1));
    $('#btn-next-letter').addEventListener('click', () => stepLetterModal(1));
    $('#btn-delete-letter').addEventListener('click', deleteActiveLetter);

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (!$('#modal-letter').hidden) {
        if (e.key === 'Escape') closeLetterModal();
        if (e.key === 'ArrowLeft') stepLetterModal(-1);
        if (e.key === 'ArrowRight') stepLetterModal(1);
      } else if (!$('#modal-auth').hidden && e.key === 'Escape') {
        closeAuthModal();
      } else if (!$('#modal-admin').hidden && e.key === 'Escape') {
        closeAdmin();
      } else if (document.body.classList.contains('projector-mode') && e.key === 'Escape') {
        exitProjectorMode();
        applyTreeFilters();
      }
    });

    // Admin actions
    $('#admin-participants-text').addEventListener('input', (e) => {
      const lines = e.target.value.split('\n').map((l) => l.trim()).filter(Boolean);
      $('#admin-participants-count').textContent = lines.length;
    });

    $('#btn-save-participants').addEventListener('click', () => {
      if (!requirePermission('manage_participants', 'salvar a lista de nomes')) return;
      const raw = $('#admin-participants-text').value;
      const seen = new Set();
      const cleaned = raw.split('\n')
        .map((line) => line.trim())
        .filter((name) => {
          if (!name) return false;
          const key = normalizeText(name);
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
      state.participants = cleaned;
      logAudit(`Atualizou a lista de participantes (${cleaned.length} nomes).`);
      syncBrandAndStats();
      updateAdminCoverage();
      renderAdminsTab();
      showToast(`${cleaned.length} participantes salvos com sucesso!`);
    });

    $('#btn-save-settings').addEventListener('click', () => {
      if (!requirePermission('manage_settings', 'alterar as regras do evento')) return;
      state.settings.eventTitle = $('#admin-event-title').value.trim() || DEFAULT_SETTINGS.eventTitle;
      state.settings.eventSubtitle = $('#admin-event-subtitle').value.trim() || DEFAULT_SETTINGS.eventSubtitle;
      state.settings.footerNote = $('#admin-footer-note').value.trim() || DEFAULT_SETTINGS.footerNote;
      state.settings.allowAnonymous = $('#rule-allow-anon').checked;
      state.settings.allowRedraw = $('#rule-allow-redraw').checked;
      state.settings.prioritizeUnreceived = $('#rule-prioritize-unreceived').checked;
      state.settings.projectorAdminOnly = $('#rule-projector-admin-only').checked;
      logAudit('Atualizou o título e as regras do evento.');
      syncBrandAndStats();
      renderAdminsTab();
      showToast('Configurações atualizadas!');
    });

    // Add new admin (Owner only)
    $('#add-admin-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!requirePermission('manage_admins', 'adicionar novos administradores')) return;
      const name = $('#new-admin-name').value.trim();
      const email = normalizeText($('#new-admin-email').value);
      const pass = $('#new-admin-pass').value;
      const errEl = $('#add-admin-error');
      errEl.textContent = '';

      if (name.length < 2) {
        errEl.textContent = 'Informe o nome do administrador.';
        return;
      }
      if (email.length < 3) {
        errEl.textContent = 'Informe um e-mail ou usuário válido.';
        return;
      }
      if (pass.length < 6) {
        errEl.textContent = 'A senha inicial precisa ter pelo menos 6 caracteres.';
        return;
      }
      if (state.admins.some((a) => normalizeText(a.email) === email)) {
        errEl.textContent = 'Já existe um administrador com esse e-mail/usuário.';
        return;
      }

      const salt = generateSalt();
      const passwordHash = await hashPassword(pass, salt);
      state.admins.push({
        id: uid(),
        name,
        email,
        role: 'admin',
        active: true,
        salt,
        passwordHash,
        createdAt: Date.now()
      });
      logAudit(`Adicionou novo administrador: "${name}" (${email}).`);
      $('#add-admin-form').reset();
      renderAdminsTab();
      showToast(`${name} agora tem acesso ao painel de administrador!`);
    });

    // Change own password
    $('#change-pass-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const current = getActiveSession();
      if (!current) return;
      const oldPass = $('#current-own-pass').value;
      const newPass = $('#new-own-pass').value;
      const errEl = $('#change-pass-error');
      errEl.textContent = '';

      const oldHash = await hashPassword(oldPass, current.salt);
      if (oldHash !== current.passwordHash) {
        errEl.textContent = 'Senha atual incorreta.';
        return;
      }
      if (newPass.length < 6) {
        errEl.textContent = 'A nova senha precisa ter pelo menos 6 caracteres.';
        return;
      }

      const newSalt = generateSalt();
      current.salt = newSalt;
      current.passwordHash = await hashPassword(newPass, newSalt);
      logAudit('Alterou a própria senha.');
      $('#change-pass-form').reset();
      renderAdminsTab();
      showToast('Senha atualizada com sucesso!');
    });

    $('#btn-export-json').addEventListener('click', () => {
      if (!requirePermission('manage_data', 'exportar o backup')) return;
      const isOwner = can('manage_admins');
      const exportData = {
        settings: state.settings,
        participants: state.participants,
        letters: state.letters,
        ...(isOwner ? { admins: state.admins, auditLog: state.auditLog } : {})
      };
      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `arvore-salem-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      logAudit('Exportou backup em JSON.');
      renderAdminsTab();
      showToast('Backup exportado!');
    });

    $('#input-import-json').addEventListener('change', (e) => {
      if (!requirePermission('manage_data', 'importar um backup')) {
        e.target.value = '';
        return;
      }
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!Array.isArray(parsed.letters) || !Array.isArray(parsed.participants)) {
            throw new Error('Formato inválido');
          }
          // Only owner can replace the admins list during import
          const isOwner = can('manage_admins');
          state = {
            settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
            participants: parsed.participants,
            letters: parsed.letters,
            admins: isOwner && Array.isArray(parsed.admins) && parsed.admins.some((a) => a.role === 'owner')
              ? parsed.admins
              : state.admins,
            auditLog: state.auditLog
          };
          logAudit(`Importou backup (${parsed.letters.length} cartinhas).`);
          syncBrandAndStats();
          updateAdminCoverage();
          renderAdminsTab();
          if (currentView === 'tree') renderTree();
                showToast('Backup importado com sucesso!');
        } catch {
          showToast('Não foi possível importar este arquivo JSON.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    $('#btn-remove-demos').addEventListener('click', () => {
      if (!requirePermission('manage_data', 'remover cartinhas de exemplo')) return;
      const before = state.letters.length;
      state.letters = state.letters.filter((l) => !l.isDemo);
      const removed = before - state.letters.length;
      logAudit(`Removeu ${removed} cartinhas de exemplo.`);
      syncBrandAndStats();
      updateAdminCoverage();
      renderAdminsTab();
      if (currentView === 'tree') renderTree();
        showToast(removed > 0 ? `${removed} cartinhas de exemplo removidas.` : 'Nenhuma cartinha de exemplo restante.');
    });

    $('#btn-seed-demos').addEventListener('click', () => {
      if (!requirePermission('manage_data', 'recarregar cartinhas de exemplo')) return;
      const realOnly = state.letters.filter((l) => !l.isDemo);
      state.letters = [...createDemoLetters(), ...realOnly];
      logAudit('Recarregou as cartinhas de exemplo.');
      syncBrandAndStats();
      updateAdminCoverage();
      renderAdminsTab();
      if (currentView === 'tree') renderTree();
        showToast('Cartinhas de exemplo recarregadas!');
    });

    $('#btn-clear-all').addEventListener('click', () => {
      if (!requirePermission('manage_data', 'zerar a árvore')) return;
      if (!confirm('Tem certeza que deseja apagar TODAS as cartinhas deste navegador?')) return;
      state.letters = [];
      logAudit('Zerou todas as cartinhas da árvore.');
      syncBrandAndStats();
      updateAdminCoverage();
      renderAdminsTab();
      if (currentView === 'tree') renderTree();
        showToast('Todas as cartinhas foram apagadas.');
    });
  }

  /* ---------- Gentle 3D Card Tilt (desktop pointer, subtle & calm) ---------- */
  function init3DCards() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;

    $$('.card-3d').forEach((card) => {
      const strength = card.dataset.tilt === 'normal' ? 6 : 3.2;

      card.addEventListener('pointermove', (e) => {
        // Don't tilt aggressively while user is actively typing inside a form field
        if (e.target.closest('input, textarea, select')) {
          card.style.setProperty('--tilt-x', '0deg');
          card.style.setProperty('--tilt-y', '0deg');
          return;
        }
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--tilt-x', `${(-py * strength).toFixed(2)}deg`);
        card.style.setProperty('--tilt-y', `${(px * strength).toFixed(2)}deg`);
      });

      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
      });
    });
  }

  /* ---------- Bootstrap ---------- */
  function init() {
    initStudioControls();
    syncBrandAndStats();
    bindEvents();
    init3DCards();
    renderTree();
    renderPreviewOrnament();
    initAmbientCanvas();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
