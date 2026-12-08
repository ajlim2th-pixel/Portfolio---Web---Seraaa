/**
 * tour-alwyn.js
 * ============================================================================
 * "Tour with Alwyn" — Boxless floating Messenger-style portfolio tour
 * centered on screen, minimal options, and a large glowing cyan "Alwyn" cursor.
 * ============================================================================
 */

import { PORTFOLIO_CONFIG } from './portfolio-config.js';

/* ============================================================================
   EASY-TO-EDIT TOUR SCRIPT & DIALOGUE
   ============================================================================ */

export const TOUR_WELCOME = {
  senderName: 'Alwyn',
  bubbles: [
    'Hello, My name is Alwyn and welcome to my page....',
    'See that little snake moving behind everything? That’s where I want to start.'
  ],
  replies: [
    { label: 'Show me!', action: 'start' },
    { label: 'I’ll explore on my own.', action: 'dismiss' }
  ]
};

export const PROJECT_TOUR_LINES = [
  {
    match: /\blrt\b|line|station|train/i,
    line: () => 'For this one, I turned BulSU buildings into train stations.'
  },
  {
    match: /jollibeh|kiosk/i,
    line: () =>
      'Here’s Jollibeh KIOSK—built with Java, focused on clean ordering flow and practical logic.'
  }
];

function getProjectComment(project) {
  const title = String(project?.title || '');
  const matched = PROJECT_TOUR_LINES.find((entry) => entry.match.test(title));
  if (matched) return matched.line(project);

  const desc = String(project?.description || '').trim();
  return desc ? `${title} — ${desc}` : `Here’s ${title}. Click the front card anytime to open it.`;
}

function findTechChipByName(nameRegex) {
  const chips = Array.from(document.querySelectorAll('#profile-tech-stack .stack-chip'));
  return chips.find((el) => nameRegex.test(el.textContent.trim())) || null;
}

function getEducationSummaryLines() {
  const entries = Array.isArray(PORTFOLIO_CONFIG.education)
    ? PORTFOLIO_CONFIG.education
    : PORTFOLIO_CONFIG.education
      ? [PORTFOLIO_CONFIG.education]
      : [];

  const cpE = entries.find((e) => /computer engineering/i.test(`${e.program} ${e.detail}`));
  const indTech = entries.find((e) => /industrial technology/i.test(`${e.program} ${e.detail}`));

  const line1 = cpE
    ? `I’m currently taking ${cpE.program} at ${cpE.institution}.`
    : 'I’m currently a first-year Computer Engineering student at Bulacan State University.';

  const line2 = indTech
    ? `Before this, I shifted from ${indTech.program}—and that transition pushed me even further into building both software and hardware.`
    : 'I shifted into Computer Engineering from Industrial Technology so I could focus more deeply on software and hardware systems.';

  return [line1, line2];
}

function getLiveGithubData() {
  const matrixEl = document.getElementById('github-contrib-matrix');
  const totalEl = document.getElementById('github-total-readout');
  const handleEl = document.getElementById('github-handle-label');

  const totalText = (totalEl?.textContent || '').trim();
  const isPreview = !totalText || /preview/i.test(totalText);
  const handle = (handleEl?.textContent || PORTFOLIO_CONFIG.github?.username || '').trim();

  if (!matrixEl || isPreview) {
    return { available: false, handle, totalText, bestCell: null };
  }

  const cells = Array.from(matrixEl.querySelectorAll('.contrib-cell'));
  let bestCell = null;
  let bestCount = 0;

  for (let i = cells.length - 1; i >= 0; i--) {
    const count = Number(cells[i].dataset.count || 0);
    if (count > bestCount) {
      bestCount = count;
      bestCell = cells[i];
    }
  }

  if (!bestCell && cells.length > 0) {
    bestCell = cells[cells.length - 1];
  }

  return {
    available: Boolean(bestCell),
    handle,
    totalText,
    bestCell,
    date: bestCell?.dataset.date || '',
    count: Number(bestCell?.dataset.count || 0)
  };
}

function hasUsableSnakeControls() {
  const isTouchOnly = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  if (isTouchOnly) return false;
  const controlEl = document.querySelector('#hud-toggle-btn, #control-hint-btn, #hud-control-pill, .engine-hud');
  if (!controlEl) return false;
  const style = window.getComputedStyle(controlEl);
  return style.display !== 'none' && style.visibility !== 'hidden';
}

function isSideNavVisible() {
  const nav = document.getElementById('side-nav');
  if (!nav) return false;
  const style = window.getComputedStyle(nav);
  return style.display !== 'none' && style.visibility !== 'hidden' && nav.offsetWidth > 0;
}

/**
 * Master ordered step list.
 * Quick replies are only included where strictly needed (play Snake, check all projects, or exit).
 */
function buildTourSteps({ includeProjectWalkthrough }) {
  const playable = hasUsableSnakeControls();
  const projects =
    window.__portfolioCarousel?.getProjects?.() ||
    (PORTFOLIO_CONFIG.projects || []).filter((p) => p.title && !p.title.includes('PLACEHOLDER'));

  const hasJollibeh = projects.some((p) => /jollibeh|kiosk/i.test(p.title));
  const aiNames = (PORTFOLIO_CONFIG.aiTools || []).map((a) => a.name).filter(Boolean);
  const [eduLine1, eduLine2] = getEducationSummaryLines();

  const steps = [
    /* ---------- 1. SNAKE & SDO 304 STAR ---------- */
    {
      id: 'snake-origin',
      section: 'snake',
      canvasTarget: 'snake',
      keepBackgroundClear: true,
      bubbles: ['Remember the old Snake game where you eat an apple? That’s where this started.']
    },
    {
      id: 'snake-star',
      section: 'snake',
      canvasTarget: 'star',
      keepBackgroundClear: true,
      bubbles: ['See that little light it’s chasing? That’s my version of the apple.']
    },
    {
      id: 'snake-sdo304',
      section: 'snake',
      canvasTarget: 'star',
      keepBackgroundClear: true,
      bubbles: [
        'I based it on my favorite view of the Sun, NASA’s SDO 304 images. I gave mine a bright red-yellow glow and little rays.'
      ]
    },
    {
      id: 'snake-control',
      section: 'snake',
      target: playable ? () => document.querySelector('#hud-toggle-btn, .engine-hud') : null,
      canvasTarget: playable ? null : 'snake',
      keepBackgroundClear: true,
      bubbles: [
        playable
          ? 'You can take over the snake, too. Want to try it, or should I show you around?'
          : 'On a keyboard, you can even take over the snake yourself. Let’s look around the rest of my page.'
      ],
      replies: playable ? [{ label: 'Try Snake', action: 'play-snake' }] : []
    },

    /* ---------- 2. PROFILE & NAVIGATION ---------- */
    {
      id: 'profile-photo',
      section: 'profile',
      scrollTo: '#profile',
      target: () => document.getElementById('wave-avatar-stage'),
      bubbles: ['This is me. Hover over my photo, or tap it, and you’ll meet Seraaa.']
    },
    {
      id: 'profile-nav',
      section: 'profile',
      target: () => (isSideNavVisible() ? document.getElementById('side-nav') : document.getElementById('profile')),
      bubbles: [
        isSideNavVisible()
          ? 'Over on the left rail, you can jump straight between Profile, Projects, Education, and Contributions.'
          : 'On mobile, just scroll down to move through Profile, Projects, Education, and my GitHub activity.'
      ]
    },

    /* ---------- 3. TECH STACK & AI STACK ---------- */
    {
      id: 'tech-stack',
      section: 'profile',
      target: () => findTechChipByName(/^java$/i) || document.getElementById('profile-tech-stack'),
      bubbles: [
        hasJollibeh
          ? 'These are the languages and tools I build with—like Java, which I used for Jollibeh KIOSK.'
          : 'These are the core languages and tools I use across my web, desktop, and systems builds.'
      ]
    },
    {
      id: 'ai-stack',
      section: 'profile',
      target: () => document.getElementById('profile-ai-stack'),
      bubbles: [
        aiNames.length > 0
          ? `And here’s my AI stack—${aiNames.join(', ')}—which I use to prototype faster and debug tricky ideas.`
          : 'And here’s my AI stack I pair with my coding workflow to prototype and debug faster.'
      ]
    },

    /* ---------- 4. PROJECTS ---------- */
    {
      id: 'projects-deck',
      section: 'projects',
      scrollTo: '#projects',
      target: () => document.getElementById('project-carousel-viewport'),
      bubbles: [
        'Welcome to my projects deck. Click a side card, drag, or swipe to bring any build to the front.'
      ]
    },
    {
      id: 'projects-all',
      section: 'projects',
      target: () => document.getElementById('open-all-projects-btn'),
      bubbles: [
        `You can open All Projects anytime to see everything in one grid—or I can walk you through all ${projects.length} cards right here.`
      ],
      replies: [{ label: 'Check all projects', action: 'walk-projects' }]
    }
  ];

  if (includeProjectWalkthrough && projects.length > 0) {
    projects.forEach((project, idx) => {
      steps.push({
        id: `project-card-${idx}`,
        section: 'projects',
        scrollTo: '#projects',
        projectIndex: idx,
        target: () =>
          document.querySelector(`#project-carousel-rotor .project-card-3d[data-index="${idx}"]`) ||
          document.getElementById('project-carousel-viewport'),
        onEnter: () => {
          window.__portfolioCarousel?.focusIndex?.(idx);
        },
        bubbles: [getProjectComment(project)]
      });
    });
  }

  /* ---------- 5. EDUCATION ---------- */
  steps.push({
    id: 'education',
    section: 'education',
    scrollTo: '#education',
    target: () => document.getElementById('education-list') || document.getElementById('education'),
    bubbles: [eduLine1, eduLine2]
  });

  /* ---------- 6. GITHUB ACTIVITY ---------- */
  steps.push({
    id: 'github-activity',
    section: 'contributions',
    scrollTo: '#contributions',
    resolveDynamic: () => {
      const gh = getLiveGithubData();
      if (gh.available && gh.bestCell) {
        const unit = gh.count === 1 ? 'contribution' : 'contributions';
        return {
          target: () => gh.bestCell,
          bubbles: [
            `This heatmap tracks my live GitHub activity (${gh.totalText.toLowerCase()}). Right here on ${gh.date}, I logged ${gh.count} ${unit}.`
          ]
        };
      }
      return {
        target: () => document.getElementById('github-contrib-link'),
        bubbles: [
          `Here’s my GitHub profile (${gh.handle || 'link right here'})—tap it anytime to inspect my latest commits and repos.`
        ]
      };
    }
  });

  steps.push({
    id: 'github-profile-link',
    section: 'contributions',
    target: () => document.getElementById('github-contrib-link'),
    bubbles: ['Click or tap anywhere on this card to jump straight to my GitHub profile.']
  });

  /* ---------- 7. FINISH ---------- */
  steps.push({
    id: 'finish',
    section: 'finish',
    target: () => document.getElementById('github-contrib-link'),
    hidePointer: true,
    bubbles: [
      'Thanks for letting me show you around. I’ll leave you with the projects so you can try one yourself.'
    ],
    replies: [{ label: 'Explore projects', action: 'explore-projects' }]
  });

  return steps;
}

/* ============================================================================
   TOUR CONTROLLER & RENDERER
   ============================================================================ */

export function initTourWithAlwyn(options = {}) {
  if (document.getElementById('tour-alwyn-root')) return null;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isReducedMotion = () => reducedMotionQuery.matches;

  const state = {
    phase: 'welcome', // 'welcome' | 'touring' | 'paused-snake' | 'dismissed'
    steps: [],
    stepIndex: -1,
    includeProjectWalkthrough: false,
    runToken: 0,
    activeHighlightEl: null,
    trackingRaf: null,
    pointerPos: { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 },
    pointerVisible: false,
    currentCanvasTarget: null,
    currentDomTargetFn: null
  };

  function getEngine() {
    return options.engine || window.__snakeEngine || null;
  }

  function getAvatarUrl() {
    const svgImg = document.getElementById('avatar-img-real');
    const href = svgImg?.getAttribute('href');
    return href || PORTFOLIO_CONFIG.profile?.realFacePath || '';
  }

  /* ---------- Build Boxless Floating Conversation UI ---------- */
  const root = document.createElement('aside');
  root.id = 'tour-alwyn-root';
  root.className = 'tour-panel is-welcome';
  root.setAttribute('role', 'region');
  root.setAttribute('aria-label', 'Tour with Alwyn');

  root.innerHTML = `
    <div class="tour-body" id="tour-body">
      <div class="tour-chat-row">
        <div class="tour-avatar-wrap" aria-hidden="true">
          <img id="tour-avatar-img" class="tour-avatar-img" alt="Alwyn" />
          <span id="tour-avatar-fallback" class="tour-avatar-fallback">A</span>
        </div>
        <div class="tour-thread-col">
          <div class="tour-sender-row">
            <span class="tour-sender-name">${TOUR_WELCOME.senderName}</span>
            <span class="tour-progress font-mono-tech" id="tour-progress-label"></span>
          </div>
          <div class="tour-messages" id="tour-messages" aria-live="polite" aria-atomic="false"></div>
        </div>
      </div>

      <div class="tour-replies" id="tour-replies"></div>
    </div>

    <div class="tour-controls-bar" id="tour-footer" hidden>
      <button type="button" class="tour-nav-btn" id="tour-back-btn">Back</button>
      <button type="button" class="tour-nav-btn tour-nav-btn-primary" id="tour-next-btn">Next</button>
      <button type="button" class="tour-nav-btn" id="tour-skip-btn">Explore on my own</button>
    </div>
  `;
  // Large, high-visibility Cyan Guide Cursor ("Alwyn") — purely visual, never intercepts clicks
  const guideCursor = document.createElement('div');
  guideCursor.id = 'tour-guide-cursor';
  guideCursor.className = 'tour-guide-cursor';
  guideCursor.setAttribute('aria-hidden', 'true');
  guideCursor.innerHTML = `
    <span class="tour-cursor-beacon"></span>
    <svg class="tour-cursor-svg" width="46" height="46" viewBox="0 0 46 46" fill="none">
      <path
        d="M6 5L38 19.5L23.5 24.2L18.8 39L6 5Z"
        fill="#38bdf8"
        stroke="#020617"
        stroke-width="2.6"
        stroke-linejoin="round"
      />
    </svg>
    <span class="tour-cursor-label font-mono-tech">Alwyn</span>
  `;

  const resumeBtn = document.createElement('button');
  resumeBtn.id = 'tour-resume-btn';
  resumeBtn.type = 'button';
  resumeBtn.className = 'tour-floating-pill tour-resume-pill font-mono-tech';
  resumeBtn.hidden = true;
  resumeBtn.textContent = 'Resume tour';

  const replayBtn = document.createElement('button');
  replayBtn.id = 'tour-replay-btn';
  replayBtn.type = 'button';
  replayBtn.className = 'tour-floating-pill tour-replay-pill font-mono-tech';
  replayBtn.hidden = true;
  replayBtn.textContent = 'Replay tour';

  document.body.appendChild(root);
  document.body.appendChild(guideCursor);
  document.body.appendChild(resumeBtn);
  document.body.appendChild(replayBtn);

  const messagesEl = root.querySelector('#tour-messages');
  const repliesEl = root.querySelector('#tour-replies');
  const footerEl = root.querySelector('#tour-footer');
  const progressEl = root.querySelector('#tour-progress-label');
  const backBtn = root.querySelector('#tour-back-btn');
  const nextBtn = root.querySelector('#tour-next-btn');
  const skipBtn = root.querySelector('#tour-skip-btn');
  const avatarImg = root.querySelector('#tour-avatar-img');
  const avatarFallback = root.querySelector('#tour-avatar-fallback');

  /* ---------- Profile Avatar ---------- */
  const avatarSrc = getAvatarUrl();
  if (avatarSrc) {
    avatarImg.src = avatarSrc;
    avatarImg.onload = () => {
      avatarImg.style.display = 'block';
      avatarFallback.style.display = 'none';
    };
    avatarImg.onerror = () => {
      avatarImg.style.display = 'none';
      avatarFallback.style.display = 'flex';
    };
  } else {
    avatarImg.style.display = 'none';
    avatarFallback.style.display = 'flex';
  }

  /* ---------- Spacebar Isolation ---------- */
  [root, resumeBtn, replayBtn].forEach((el) => {
    el.addEventListener('keydown', (e) => {
      if (e.code === 'Space' || e.key === ' ') {
        e.stopPropagation();
      }
    });
  });

  /* ---------- Timing & Scroll Utilities ---------- */
  function sleep(ms, token) {
    if (isReducedMotion() || ms <= 0) return Promise.resolve(token === state.runToken);
    return new Promise((resolve) => {
      setTimeout(() => resolve(token === state.runToken), ms);
    });
  }

  function waitForScrollSettle(token, maxMs = 850) {
    if (isReducedMotion()) return Promise.resolve(token === state.runToken);
    return new Promise((resolve) => {
      let lastY = window.scrollY;
      let stableFrames = 0;
      const start = performance.now();

      function tick() {
        if (token !== state.runToken) return resolve(false);
        const nowY = window.scrollY;
        if (Math.abs(nowY - lastY) < 1) {
          stableFrames += 1;
        } else {
          stableFrames = 0;
          lastY = nowY;
        }
        if (stableFrames >= 6 || performance.now() - start > maxMs) {
          return resolve(true);
        }
        requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    });
  }

  async function scrollToTarget(selectorOrEl, token) {
    const el =
      typeof selectorOrEl === 'string'
        ? document.querySelector(selectorOrEl)
        : selectorOrEl;
    if (!el) return true;

    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const alreadyInView = rect.top >= 60 && rect.bottom <= vh - 60;
    if (alreadyInView) return true;

    el.scrollIntoView({
      behavior: isReducedMotion() ? 'auto' : 'smooth',
      block: 'center'
    });

    return waitForScrollSettle(token);
  }

  /* ---------- Target Highlighting ---------- */
  function clearHighlight() {
    if (state.activeHighlightEl) {
      state.activeHighlightEl.classList.remove('tour-target-highlight');
      state.activeHighlightEl = null;
    }
  }

  function highlightElement(el) {
    clearHighlight();
    if (!el || el === document.body) return;
    el.classList.add('tour-target-highlight');
    state.activeHighlightEl = el;
  }

  /* ---------- Guide Pointer & Overlap Avoidance ---------- */
  function setPointerVisible(visible) {
    state.pointerVisible = visible;
    guideCursor.classList.toggle('is-visible', visible);
  }

  function applyPointerPosition(x, y, instant = false) {
    const clampedX = Math.max(12, Math.min(window.innerWidth - 115, x));
    const clampedY = Math.max(12, Math.min(window.innerHeight - 58, y));
    state.pointerPos.x = clampedX;
    state.pointerPos.y = clampedY;

    if (instant || isReducedMotion()) {
      guideCursor.classList.add('is-instant');
    } else {
      guideCursor.classList.remove('is-instant');
    }
    guideCursor.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
  }

  function computePointBesideRect(rect) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let x = rect.right + 12;
    let y = rect.top + Math.min(rect.height * 0.35, 42);

    if (x > vw - 125) {
      x = Math.max(16, rect.left - 24);
    }
    if (rect.width > vw * 0.65) {
      x = Math.min(vw - 125, rect.left + rect.width * 0.72);
      y = rect.top + 16;
    }
    if (y > vh - 68) {
      y = Math.max(20, rect.top - 16);
    }
    return { x, y };
  }

  function avoidOverlapWithTarget(targetRect, keepBackgroundClear = false) {
    if (keepBackgroundClear || !targetRect) {
      root.classList.remove('tour-pos-top');
      return;
    }
    // Floating chat sits centered near bottom by default; move to top-center if target is in lower half
    const shouldMoveTop = targetRect.bottom > window.innerHeight * 0.62;
    root.classList.toggle('tour-pos-top', shouldMoveTop);
  }

  function stopLiveTracking() {
    if (state.trackingRaf !== null) {
      cancelAnimationFrame(state.trackingRaf);
      state.trackingRaf = null;
    }
    state.currentCanvasTarget = null;
    state.currentDomTargetFn = null;
  }

  function startCanvasTracking(targetKey) {
    stopLiveTracking();
    state.currentCanvasTarget = targetKey;
    setPointerVisible(true);

    function tick() {
      if (state.currentCanvasTarget !== targetKey || state.phase !== 'touring') return;
      const engine = getEngine();
      const targets = engine?.getVisualTargets?.();
      const pt = targets?.[targetKey];

      if (pt) {
        const offsetX = targetKey === 'star' ? 28 : 30;
        const offsetY = targetKey === 'star' ? 22 : 24;
        const desiredX = pt.x + offsetX;
        const desiredY = pt.y + offsetY;

        if (isReducedMotion()) {
          applyPointerPosition(desiredX, desiredY, true);
        } else {
          const nextX = state.pointerPos.x + (desiredX - state.pointerPos.x) * 0.18;
          const nextY = state.pointerPos.y + (desiredY - state.pointerPos.y) * 0.18;
          applyPointerPosition(nextX, nextY, true);
        }
      }

      state.trackingRaf = requestAnimationFrame(tick);
    }

    const initialPt = getEngine()?.getVisualTargets?.()?.[targetKey];
    if (initialPt && isReducedMotion()) {
      applyPointerPosition(initialPt.x + 28, initialPt.y + 22, true);
    }

    state.trackingRaf = requestAnimationFrame(tick);
  }

  function trackDomElement(el) {
    stopLiveTracking();
    if (!el) {
      setPointerVisible(false);
      return;
    }
    state.currentDomTargetFn = () => el;
    const rect = el.getBoundingClientRect();
    const { x, y } = computePointBesideRect(rect);
    setPointerVisible(true);
    applyPointerPosition(x, y, isReducedMotion());
  }

  /* ---------- Messenger Bubble Helpers (Adaptive Character-by-Character Typing) ---------- */
  function clearMessages() {
    messagesEl.innerHTML = '';
    repliesEl.innerHTML = '';
  }

  function appendTypingIndicator() {
    const el = document.createElement('div');
    el.className = 'tour-bubble tour-typing';
    el.setAttribute('aria-label', 'Alwyn is typing');
    el.innerHTML = '<span></span><span></span><span></span>';
    messagesEl.appendChild(el);
    return el;
  }

  function getCharDelayMs(charCount) {
    // Comfortable ~28ms/char for short messages; scales down to 10ms/char for longer ones
    const baseMs = 28;
    const minMs = 10;
    const targetDurationMs = 1500;
    if (charCount <= 52) return baseMs;
    return Math.max(minMs, Math.min(baseMs, Math.round(targetDurationMs / charCount)));
  }

  function typeBubble(text, token) {
    const el = document.createElement('div');
    el.className = 'tour-bubble';
    el.setAttribute('aria-label', text);

    const visibleSpan = document.createElement('span');
    visibleSpan.setAttribute('aria-hidden', 'true');
    el.appendChild(visibleSpan);

    messagesEl.appendChild(el);

    if (isReducedMotion()) {
      visibleSpan.textContent = text;
      return Promise.resolve(true);
    }

    const chars = Array.from(text);
    const delayMs = getCharDelayMs(chars.length);
    el.classList.add('is-typing');

    return new Promise((resolve) => {
      let index = 0;
      let startTime = null;

      function frame(now) {
        if (token !== state.runToken) {
          el.classList.remove('is-typing');
          return resolve(false);
        }

        if (startTime === null) startTime = now;
        const targetCount = Math.min(chars.length, Math.floor((now - startTime) / delayMs) + 1);

        if (targetCount > index) {
          index = targetCount;
          visibleSpan.textContent = chars.slice(0, index).join('');
        }

        if (index >= chars.length) {
          el.classList.remove('is-typing');
          return resolve(true);
        }

        requestAnimationFrame(frame);
      }

      requestAnimationFrame(frame);
    });
  }

  function renderReplies(replies = []) {
    repliesEl.innerHTML = '';
    if (!Array.isArray(replies) || replies.length === 0) return;

    replies.forEach((reply) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tour-reply-btn';
      btn.textContent = reply.label;
      btn.addEventListener('click', () => handleReplyAction(reply.action));
      repliesEl.appendChild(btn);
    });
  }

  async function revealBubbles(bubbles, token, { initialTypingMs = 260, betweenMs = 420 } = {}) {
    for (let i = 0; i < bubbles.length; i++) {
      if (token !== state.runToken) return false;

      if (!isReducedMotion() && (i > 0 || initialTypingMs > 0)) {
        const typingEl = appendTypingIndicator();
        const delay = i === 0 ? initialTypingMs : betweenMs;
        const ok = await sleep(delay, token);
        typingEl.remove();
        if (!ok) return false;
      }

      const okTyped = await typeBubble(bubbles[i], token);
      if (!okTyped) return false;
    }
    return true;
  }

  /* ---------- Welcome Sequence (Floats Dead-Center, Does NOT Move Page) ---------- */
  async function showWelcome() {
    state.runToken += 1;
    const token = state.runToken;

    state.phase = 'welcome';
    state.stepIndex = -1;
    stopLiveTracking();
    clearHighlight();
    setPointerVisible(false);

    root.hidden = false;
    root.classList.add('is-welcome');
    root.classList.remove('tour-pos-top');
    footerEl.hidden = true;
    progressEl.textContent = '';
    resumeBtn.hidden = true;
    replayBtn.hidden = true;

    clearMessages();

    const okFirst = await typeBubble(TOUR_WELCOME.bubbles[0], token);
    if (!okFirst) return;

    const okSecond = await revealBubbles([TOUR_WELCOME.bubbles[1]], token, {
      initialTypingMs: 520
    });
    if (!okSecond) return;

    renderReplies(TOUR_WELCOME.replies);
  }

  /* ---------- Step Runner ---------- */
  async function goToStep(index) {
    state.runToken += 1;
    const token = state.runToken;

    if (index < 0) index = 0;
    if (index >= state.steps.length) {
      dismissTour({ focusReplay: true });
      return;
    }

    state.phase = 'touring';
    state.stepIndex = index;
    const rawStep = state.steps[index];
    const dynamic = typeof rawStep.resolveDynamic === 'function' ? rawStep.resolveDynamic() : {};
    const step = { ...rawStep, ...dynamic };

    root.hidden = false;
    root.classList.remove('is-welcome');
    footerEl.hidden = false;
    resumeBtn.hidden = true;
    replayBtn.hidden = true;

    progressEl.textContent = `${index + 1}/${state.steps.length}`;
    backBtn.disabled = index === 0;
    nextBtn.textContent = index === state.steps.length - 1 ? 'Done' : 'Next';

    clearHighlight();
    clearMessages();

    if (typeof step.onEnter === 'function') {
      step.onEnter();
    }

    if (step.scrollTo) {
      const ok = await scrollToTarget(step.scrollTo, token);
      if (!ok) return;
    } else if (step.section === 'snake' && window.scrollY > 120) {
      window.scrollTo({ top: 0, behavior: isReducedMotion() ? 'auto' : 'smooth' });
      const ok = await waitForScrollSettle(token);
      if (!ok) return;
    }

    if (typeof step.projectIndex === 'number' && !isReducedMotion()) {
      const ok = await sleep(260, token);
      if (!ok) return;
    }

    if (step.hidePointer) {
      stopLiveTracking();
      setPointerVisible(false);
      avoidOverlapWithTarget(null, false);
    } else if (step.canvasTarget) {
      startCanvasTracking(step.canvasTarget);
      avoidOverlapWithTarget(null, true);
      if (!isReducedMotion()) {
        const ok = await sleep(280, token);
        if (!ok) return;
      }
    } else {
      const targetEl = typeof step.target === 'function' ? step.target() : null;
      if (targetEl) {
        const okScroll = await scrollToTarget(targetEl, token);
        if (!okScroll) return;
        highlightElement(targetEl);
        avoidOverlapWithTarget(targetEl.getBoundingClientRect(), Boolean(step.keepBackgroundClear));
        trackDomElement(targetEl);
        if (!isReducedMotion()) {
          const okGlide = await sleep(340, token);
          if (!okGlide) return;
        }
      } else {
        stopLiveTracking();
        setPointerVisible(false);
      }
    }

    const okBubbles = await revealBubbles(step.bubbles || [], token, {
      initialTypingMs: 260,
      betweenMs: 520
    });
    if (!okBubbles) return;

    renderReplies(step.replies || []);
  }

  /* ---------- Actions ---------- */
  function startTour() {
    state.includeProjectWalkthrough = false;
    state.steps = buildTourSteps({ includeProjectWalkthrough: false });
    goToStep(0);
  }

  function pauseForSnake() {
    state.runToken += 1;
    state.phase = 'paused-snake';
    stopLiveTracking();
    clearHighlight();
    setPointerVisible(false);

    root.hidden = true;
    resumeBtn.hidden = false;
    replayBtn.hidden = true;

    const engine = getEngine();
    if (engine && typeof engine.setMode === 'function') {
      engine.setMode('player');
    }
    resumeBtn.focus();
  }

  function resumeFromSnake() {
    const engine = getEngine();
    if (engine && typeof engine.setMode === 'function') {
      engine.setMode('ai');
    }
    resumeBtn.hidden = true;
    root.hidden = false;
    goToStep(state.stepIndex + 1);
  }

  function dismissTour({ focusReplay = false, scrollToProjects = false } = {}) {
    state.runToken += 1;
    state.phase = 'dismissed';
    stopLiveTracking();
    clearHighlight();
    setPointerVisible(false);

    root.hidden = true;
    resumeBtn.hidden = true;
    replayBtn.hidden = false;

    if (scrollToProjects) {
      const projectsEl = document.getElementById('projects');
      projectsEl?.scrollIntoView({
        behavior: isReducedMotion() ? 'auto' : 'smooth',
        block: 'start'
      });
    }

    if (focusReplay) {
      replayBtn.focus();
    }
  }

  function handleReplyAction(action) {
    switch (action) {
      case 'start':
        startTour();
        break;
      case 'dismiss':
        dismissTour({ focusReplay: true });
        break;
      case 'play-snake':
        pauseForSnake();
        break;
      case 'walk-projects': {
        state.includeProjectWalkthrough = true;
        const currentId = state.steps[state.stepIndex]?.id;
        state.steps = buildTourSteps({ includeProjectWalkthrough: true });
        const idx = state.steps.findIndex((s) => s.id === currentId);
        goToStep(idx >= 0 ? idx + 1 : state.stepIndex + 1);
        break;
      }
      case 'explore-projects':
        dismissTour({ focusReplay: true, scrollToProjects: true });
        break;
      default:
        break;
    }
  }

  /* ---------- Button & Keyboard Listeners ---------- */
  backBtn.addEventListener('click', () => goToStep(state.stepIndex - 1));
  nextBtn.addEventListener('click', () => goToStep(state.stepIndex + 1));
  skipBtn.addEventListener('click', () => dismissTour({ focusReplay: true }));
  resumeBtn.addEventListener('click', resumeFromSnake);
  replayBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: isReducedMotion() ? 'auto' : 'smooth' });
    showWelcome();
    root.querySelector('.tour-reply-btn, #tour-skip-btn')?.focus();
  });

  

  const syncDomPointer = () => {
    if (state.phase !== 'touring' || !state.currentDomTargetFn) return;
    const el = state.currentDomTargetFn();
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const { x, y } = computePointBesideRect(rect);
    applyPointerPosition(x, y, true);
  };
  window.addEventListener('scroll', syncDomPointer, { passive: true });
  window.addEventListener('resize', syncDomPointer, { passive: true });

  showWelcome();

  return {
    replay: showWelcome,
    dismiss: () => dismissTour({ focusReplay: false })
  };
}