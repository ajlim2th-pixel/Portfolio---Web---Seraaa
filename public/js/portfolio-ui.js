/**
 * portfolio-ui.js
 * ============================================================================
 * Modular Foreground Controller:
 *  1. Left-Side Vertical Rail Scroll-Spy
 *  2. Section I: Cursor-Originated Slow Liquid Wave Avatar + Tech Stack & AI Stack
 *  3. Section II: 360° 3D Project Deck (1080° spin strictly on arrival at section)
 *  4. Section III: Enlarged Official BulSU Logo & Centered Highlighted GWA
 *  5. Section IV: Interactive 52x7 GitHub Contribution Heatmap
 * ============================================================================
 */

import { PORTFOLIO_CONFIG } from './portfolio-config.js';

const TWO_PI = Math.PI * 2;

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/* ============================================================================
   INLINE VECTOR BRAND LOGOS (Zero External Dependencies)
   ============================================================================ */
function getTechLogoSvg(id) {
  const logos = {
    html: `
      <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
        <path d="M4 3h16l-1.45 16.2L12 21l-6.55-1.8L4 3z" fill="#E34F26"/>
        <path d="M12 4.4v15.1l5.2-1.44L18.42 4.4H12z" fill="#EF652A"/>
        <path d="M12 10.6H8.95l-.2-2.2H12V6.3H6.5l.62 6.5H12v-2.2zm0 5.55l-.01.003-2.42-.65-.15-1.7H7.3l.28 3.35L12 18.4v-2.25z" fill="#EBEBEB"/>
        <path d="M12 10.6v2.2h2.7l-.25 2.7-2.45.65v2.25l4.42-1.25.55-6.55H12zm0-4.3v2.1h5.35l.18-2.1H12z" fill="#FFFFFF"/>
      </svg>
    `,
    css: `
      <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
        <path d="M4 3h16l-1.45 16.2L12 21l-6.55-1.8L4 3z" fill="#1572B6"/>
        <path d="M12 4.4v15.1l5.2-1.44L18.42 4.4H12z" fill="#33A9DC"/>
        <path d="M12 10.5H8.8l-.18-2.05H12V6.4H6.5l.58 6.15H12V10.5zm0 5.65l-2.4-.65-.15-1.65H7.35l.28 3.25L12 18.4v-2.25z" fill="#EBEBEB"/>
        <path d="M12 10.5v2.05h2.65l-.25 2.95-2.4.65v2.25l4.4-1.25.6-6.65H12zm0-4.1v2.05h5.3l.18-2.05H12z" fill="#FFFFFF"/>
      </svg>
    `,
    javascript: `
      <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#F7DF1E"/>
        <path d="M10.8 16.9c0 1.45-.85 2.2-2.25 2.2-1.05 0-1.75-.45-2.15-1.15l1.35-.82c.25.43.5.75 1.02.75.48 0 .78-.2.78-.98V11.2h1.25v5.7zm5.62.2c0 1.32-.95 2-2.45 2-1.22 0-2.08-.52-2.55-1.35l1.3-.78c.32.52.7.85 1.32.85.55 0 .92-.22.92-.62 0-.45-.35-.62-1.12-.95l-.42-.18c-1.2-.5-1.95-1.12-1.95-2.4 0-1.2.92-2.08 2.32-2.08 1.02 0 1.75.35 2.25 1.25l-1.22.78c-.28-.48-.58-.68-1.03-.68-.48 0-.78.3-.78.68 0 .45.3.65 1.02.95l.42.18c1.4.58 2.15 1.18 2.15 2.35z" fill="#0B0C10"/>
      </svg>
    `,
    nodejs: `
      <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
        <path d="M12 2.4L20.3 7.2v9.6L12 21.6 3.7 16.8V7.2L12 2.4z" fill="#5FA04E" fill-opacity="0.18" stroke="#5FA04E" stroke-width="1.7"/>
        <path d="M9.2 15.6V8.6l5.6 6.8V8.4" stroke="#86EFAC" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,
    kotlin: `
      <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient id="kotlin-grad" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#38BDF8"/>
            <stop offset="50%" stop-color="#7F52FF"/>
            <stop offset="100%" stop-color="#E44857"/>
          </linearGradient>
        </defs>
        <path d="M3.5 3.5h17L12 12l8.5 8.5h-17v-17z" fill="url(#kotlin-grad)"/>
      </svg>
    `,
    java: `
      <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
        <path d="M10.4 3.5c1.4 1.3-.8 2.5.4 3.9m3.2-3.4c1.2 1.2-.7 2.2.3 3.4" stroke="#FB923C" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M6.5 10.5h9.5v4a4.2 4.2 0 0 1-4.2 4.2h-1.1a4.2 4.2 0 0 1-4.2-4.2v-4z" stroke="#38BDF8" stroke-width="1.6" fill="#38BDF8" fill-opacity="0.14"/>
        <path d="M16 11.4h1.6a2 2 0 0 1 0 4H16" stroke="#38BDF8" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M5 20.5c3.5.9 9.5.9 13 0" stroke="#FB923C" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    `,
    cpp: `
      <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
        <path d="M12 2.4L20.3 7.2v9.6L12 21.6 3.7 16.8V7.2L12 2.4z" fill="#00599C" fill-opacity="0.28" stroke="#60A5FA" stroke-width="1.6"/>
        <path d="M11.8 9.2a3.4 3.4 0 1 0 0 5.6" stroke="#E0F2FE" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M13.6 12h2.4m-1.2-1.2v2.4m2.7-1.2h2.4m-1.2-1.2v2.4" stroke="#93C5FD" stroke-width="1.35" stroke-linecap="round"/>
      </svg>
    `,
    python: `
      <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
        <path d="M11.9 3.5c-3.1 0-2.9 1.35-2.9 1.35v1.5h3v.55H7.2S4.8 6.65 4.8 10.2c0 3.55 2.05 3.4 2.05 3.4h1.25v-1.75s-.07-2.05 2-2.05h3.5s1.95.03 1.95-1.9V5.45S15.85 3.5 11.9 3.5zm-1.65 1.15a.65.65 0 1 1 0 1.3.65.65 0 0 1 0-1.3z" fill="#38BDF8"/>
        <path d="M12.1 20.5c3.1 0 2.9-1.35 2.9-1.35v-1.5h-3v-.55h4.8s2.4.25 2.4-3.3c0-3.55-2.05-3.4-2.05-3.4h-1.25v1.75s.07 2.05-2 2.05h-3.5s-1.95-.03-1.95 1.9v2.45S8.15 20.5 12.1 20.5zm1.65-1.15a.65.65 0 1 1 0-1.3.65.65 0 0 1 0 1.3z" fill="#FACC15"/>
      </svg>
    `
  };
  return logos[id] || '';
}

function getAiLogoSvg(id) {
  const logos = {
    'codex-pro': `
      <svg class="w-5 h-5 shrink-0 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 3l7.5 4.3v9.4L12 21l-7.5-4.3V7.3L12 3z"/>
        <path stroke-linecap="round" stroke-linejoin="round" d="M8.5 10.2l2.3 1.8-2.3 1.8m4.2 0h2.8"/>
      </svg>
    `,
    'gemini-plus': `
      <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient id="gemini-star" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#7DD3FC"/>
            <stop offset="55%" stop-color="#38BDF8"/>
            <stop offset="100%" stop-color="#818CF8"/>
          </linearGradient>
        </defs>
        <path d="M12 2.5C12.7 8.1 15.9 11.3 21.5 12c-5.6.7-8.8 3.9-9.5 9.5-.7-5.6-3.9-8.8-9.5-9.5 5.6-.7 8.8-3.9 9.5-9.5z" fill="url(#gemini-star)"/>
      </svg>
    `,
    claude: `
      <svg class="w-5 h-5 shrink-0 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
        <path d="M12 3.2v17.6M3.2 12h17.6M5.8 5.8l12.4 12.4M18.2 5.8L5.8 18.2"/>
        <circle cx="12" cy="12" r="2.2" fill="#0A0A0C" stroke="currentColor" stroke-width="1.6"/>
      </svg>
    `
  };
  return logos[id] || '';
}

function getProjectIconSvg(type) {
  const icons = {
    wallet: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9z"/><path stroke-linecap="round" stroke-linejoin="round" d="M16 12h5"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    waves: '<path stroke-linecap="round" stroke-linejoin="round" d="M8.5 16.5a5 5 0 0 1 0-9m7 9a5 5 0 0 0 0-9M5.5 19.5a9.5 9.5 0 0 1 0-15m13 15a9.5 9.5 0 0 0 0-15"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path stroke-linecap="round" d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4M18 9h4m-4 6h4"/>',
    terminal: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 17l6-5-6-5m8 12h8"/>',
    circuit: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M8 6h8M6 8v6a4 4 0 0 0 4 4h6"/>'
  };

  return `
    <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
      ${icons[type] || icons.cpu}
    </svg>
  `;
}

function getGithubMarkSvg() {
  return `
    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>
    </svg>
  `;
}

/* ============================================================================
   1. BARE LEFT-SIDE VERTICAL RAIL SCROLL-SPY
   ============================================================================ */
function initSideNavScrollSpy() {
  const links = Array.from(document.querySelectorAll('#side-nav .side-nav-link'));
  const sectionIds = ['profile', 'projects', 'education', 'contributions'];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  if (links.length === 0 || sections.length === 0) return;

  function setActive(activeId) {
    links.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.section === activeId);
    });
  }

  function updateActiveOnScroll() {
    const focalY = window.scrollY + window.innerHeight * 0.36;
    let currentId = sections[0].id;

    for (let i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= focalY) {
        currentId = sections[i].id;
      }
    }

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
      currentId = sections[sections.length - 1].id;
    }

    setActive(currentId);
  }

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        updateActiveOnScroll();
        ticking = false;
      });
    },
    { passive: true }
  );

  updateActiveOnScroll();
}

function buildLogoMarkup(item) {
  return `
    <div class="w-6 h-6 shrink-0 flex items-center justify-center">
      <img
        src="${item.logoPath}"
        alt="${item.name} logo"
        loading="lazy"
        class="w-6 h-6 object-contain"
        onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');"
      />
      <span class="hidden w-6 h-6 rounded-md bg-white/[0.06] border border-white/10 font-mono-tech text-[9px] text-slate-400 flex items-center justify-center">
        ${item.short}
      </span>
    </div>
  `;
}

function initProfileStacks() {
  const techContainer = document.getElementById('profile-tech-stack');
  const aiContainer = document.getElementById('profile-ai-stack');

  if (techContainer && Array.isArray(PORTFOLIO_CONFIG.techStack)) {
    techContainer.innerHTML = PORTFOLIO_CONFIG.techStack
      .map(
        (tech) => `
        <div class="stack-chip rounded-xl px-3.5 py-2.5 flex items-center gap-3">
          ${buildLogoMarkup(tech)}
          <span class="font-mono-tech text-xs text-slate-200 tracking-wide">${tech.name}</span>
        </div>
      `
  )
      .join('');
  }

  if (aiContainer && Array.isArray(PORTFOLIO_CONFIG.aiTools)) {
    aiContainer.innerHTML = PORTFOLIO_CONFIG.aiTools
      .map((ai) => {
        const tierClasses = ai.isFreeTier
          ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300'
          : 'bg-sky-500/12 border-sky-400/25 text-sky-300';

        return `
          <div class="ai-tool-card rounded-xl p-4 flex flex-col gap-2.5">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2.5">
                ${buildLogoMarkup(ai)}
                <span class="font-mono-tech text-xs font-semibold text-slate-100 tracking-wide">${ai.name}</span>
              </div>
              <span class="px-2 py-0.5 rounded-md border font-mono-tech text-[9.5px] tracking-[0.14em] uppercase ${tierClasses}">
                ${ai.tier}
              </span>
            </div>
            <p class="text-xs leading-relaxed font-light text-slate-400">
              ${ai.description}
            </p>
          </div>
        `;
      })
      .join('');
  }
}
/* ============================================================================
   3. SECTION I: CURSOR-ORIGINATED SLOW LIQUID WAVE AVATAR REVEAL
   ============================================================================ */
function initWaveAvatar() {
  const stage = document.getElementById('wave-avatar-stage');
  const filterGroup = document.getElementById('avatar-filter-group');
  const turbulence = document.getElementById('avatar-turbulence');
  const displacement = document.getElementById('avatar-displacement');
  const wavePath = document.getElementById('avatar-wave-path');
  const waveCrest = document.getElementById('avatar-wave-crest');

  const imgReal = document.getElementById('avatar-img-real');
  const imgChar = document.getElementById('avatar-img-char');
  const fallbackReal = document.getElementById('avatar-fallback-real');
  const fallbackChar = document.getElementById('avatar-fallback-char');

  if (!stage || !turbulence || !displacement || !wavePath) return;

  function attachAsset(paths, svgImgEl, fallbackEl) {
    const candidates = Array.isArray(paths) ? paths : [paths];
    let idx = 0;

    function tryNext() {
      if (idx >= candidates.length) return;
      const src = candidates[idx++];
      if (!src) return tryNext();

      const probe = new Image();
      probe.onload = () => {
        svgImgEl.setAttribute('href', src);
        svgImgEl.style.display = 'block';
        if (fallbackEl) fallbackEl.style.display = 'none';
      };
      probe.onerror = tryNext;
      probe.src = src;
    }

    tryNext();
  }

  attachAsset(PORTFOLIO_CONFIG.profile.realFacePath, imgReal, fallbackReal);
  attachAsset(
    [PORTFOLIO_CONFIG.profile.characterAvatarPath, '/assets/character-avatar.png'],
    imgChar,
    fallbackChar
  );

  const BOX = 320;
  const EXPAND_DURATION = 1.45;
  const RETRACT_DURATION = 1.35;

  let rawT = 0;
  let target = 0;
  let originX = BOX / 2;
  let originY = BOX / 2;
  let phase = 0;
  let rafId = null;
  let lastTime = performance.now();

  function pointerToSvgCoords(clientX, clientY) {
    const rect = stage.getBoundingClientRect();
    return {
      x: clamp(((clientX - rect.left) / rect.width) * BOX, 0, BOX),
      y: clamp(((clientY - rect.top) / rect.height) * BOX, 0, BOX)
    };
  }

  function getMaxCornerRadius(ox, oy) {
    return (
      Math.max(
        Math.hypot(ox, oy),
        Math.hypot(BOX - ox, oy),
        Math.hypot(ox, BOX - oy),
        Math.hypot(BOX - ox, BOX - oy)
      ) + 34
    );
  }

  function buildRadialWavePath(easedP, ox, oy, t) {
    if (easedP <= 0.001) {
      return `M ${ox.toFixed(2)} ${oy.toFixed(2)} Z`;
    }
    if (easedP >= 0.999) {
      return `M 0 0 L ${BOX} 0 L ${BOX} ${BOX} L 0 ${BOX} Z`;
    }

    const maxR = getMaxCornerRadius(ox, oy);
    const baseR = easedP * maxR;
    const envelope = Math.sin(easedP * Math.PI);
    const amp1 = 15 * envelope;
    const amp2 = 7 * envelope;
    const amp3 = 4 * envelope;

    const samples = 64;
    let d = '';

    for (let i = 0; i < samples; i++) {
      const theta = (i / samples) * TWO_PI;
      const r = Math.max(
        0,
        baseR +
          Math.sin(theta * 5 + t * 2.8) * amp1 +
          Math.cos(theta * 8 - t * 3.6) * amp2 +
          Math.sin(theta * 3 + t * 1.9) * amp3
      );
      const px = ox + Math.cos(theta) * r;
      const py = oy + Math.sin(theta) * r;
      d += i === 0 ? `M ${px.toFixed(2)} ${py.toFixed(2)} ` : `L ${px.toFixed(2)} ${py.toFixed(2)} `;
    }

    return d + 'Z';
  }

  function step(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    phase += dt;

    if (target > rawT) {
      rawT = Math.min(1, rawT + dt / EXPAND_DURATION);
    } else if (target < rawT) {
      rawT = Math.max(0, rawT - dt / RETRACT_DURATION);
    }

    const easedP = easeInOutCubic(rawT);
    const settled = (target === 1 && rawT >= 1) || (target === 0 && rawT <= 0);
    const envelope = Math.sin(easedP * Math.PI);

    const pathData = buildRadialWavePath(easedP, originX, originY, phase);
    wavePath.setAttribute('d', pathData);

    if (waveCrest) {
      if (settled) {
        waveCrest.setAttribute('opacity', '0');
      } else {
        waveCrest.setAttribute('d', pathData);
        waveCrest.setAttribute('opacity', (envelope * 0.72).toFixed(3));
      }
    }

    const dispScale = settled ? 0 : envelope * 26;
    if (dispScale > 0.25) {
      filterGroup.setAttribute('filter', 'url(#avatar-wave-filter)');
      displacement.setAttribute('scale', dispScale.toFixed(2));
      const fx = (0.012 + envelope * 0.008).toFixed(4);
      const fy = (0.018 + Math.sin(phase * 2.2) * 0.005).toFixed(4);
      turbulence.setAttribute('baseFrequency', `${fx} ${fy}`);
    } else {
      filterGroup.removeAttribute('filter');
      displacement.setAttribute('scale', '0');
    }

    if (!settled) {
      rafId = requestAnimationFrame(step);
    } else {
      rafId = null;
    }
  }

  function triggerTransition(nextTarget) {
    target = nextTarget;
    if (rafId === null) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(step);
    }
  }

  stage.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return;
    if (rawT <= 0.05) {
      const pt = pointerToSvgCoords(e.clientX, e.clientY);
      originX = pt.x;
      originY = pt.y;
    }
    triggerTransition(1);
  });

  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const pt = pointerToSvgCoords(e.clientX, e.clientY);
    if (target === 1 && rawT < 0.35) {
      originX += (pt.x - originX) * 0.14;
      originY += (pt.y - originY) * 0.14;
    }
  });

  stage.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'mouse') return;
    if (rawT >= 0.95) {
      const pt = pointerToSvgCoords(e.clientX, e.clientY);
      originX = pt.x;
      originY = pt.y;
    }
    triggerTransition(0);
  });

  stage.addEventListener('click', (e) => {
    if (e.pointerType === 'mouse') return;
    const pt = pointerToSvgCoords(e.clientX, e.clientY);
    if (rawT <= 0.05 || rawT >= 0.95) {
      originX = pt.x;
      originY = pt.y;
    }
    triggerTransition(target === 1 ? 0 : 1);
  });

  stage.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      originX = BOX / 2;
      originY = BOX / 2;
      triggerTransition(target === 1 ? 0 : 1);
    }
  });
}

/* ============================================================================
   4. SECTION II: 360° 3D PROJECT DECK (STRICT ARRIVAL 1080° SPIN)
   ============================================================================ */
/* ============================================================================
   4. SECTION II: TIGHT FANNED 360° PROJECT DECK (CLICK SIDE CARDS TO CENTER)
   ============================================================================ */
function initProjectCarousel() {
  const projectsSection = document.getElementById('projects');
  const viewport = document.getElementById('project-carousel-viewport');
  const rotor = document.getElementById('project-carousel-rotor');
  const allProjectsBtn = document.getElementById('open-all-projects-btn');
  const modal = document.getElementById('all-projects-modal');
  const closeModalBtn = document.getElementById('close-all-projects-btn');
  const modalGrid = document.getElementById('all-projects-grid');

  if (!viewport || !rotor) return;

  const projects = PORTFOLIO_CONFIG.projects;
  const count = projects.length;
  const stepAngle = 360 / count;

  let currentAngle = 0;
  let targetAngle = 0;
  let isPointerDown = false;
  let isDragging = false;
  let activePointerId = null;
  let dragStartX = 0;
  let dragStartTarget = 0;
  let suppressClickUntil = 0;
  let wheelDebounce = null;
  let deckMetrics = { spreadX: 205, dropY: 38, maxTilt: 10 };

  let hasTriggeredIntroSpin = false;
  const introSpin = {
    active: false,
    startTime: 0,
    duration: 3600,
    startAngle: 0,
    totalDelta: -1080
  };

  function getActiveIndex(angleDeg) {
    const raw = Math.round(-angleDeg / stepAngle);
    return ((raw % count) + count) % count;
  }

  function getShortestTargetForIndex(index, fromAngle) {
    const desiredMod = -index * stepAngle;
    const delta = ((desiredMod - fromAngle) % 360 + 540) % 360 - 180;
    return fromAngle + delta;
  }

  function snapToNearestCard() {
    targetAngle = Math.round(targetAngle / stepAngle) * stepAngle;
  }

  function openProjectUrl(url) {
    window.open(url || '#', '_blank', 'noopener,noreferrer');
  }

  function createProjectCardMarkup(project) {
    const tagsHtml = project.tags
      .map(
        (tag) =>
          `<span class="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 font-mono-tech text-[10px] tracking-[0.14em] text-slate-200 uppercase">${tag}</span>`
      )
      .join('');

    const badgeIcon =
      project.platform === 'github'
        ? getGithubMarkSvg()
        : '<span class="w-1.5 h-1.5 rounded-full bg-sky-400"></span>';

    return `
      <div class="flex flex-col gap-4">
        <div class="flex flex-wrap items-center gap-2">
          ${tagsHtml}
        </div>

        <div class="flex items-start gap-3.5">
          <div class="w-11 h-11 shrink-0 rounded-xl overflow-hidden flex items-center justify-center text-sky-300">
            <img
              data-project-logo="${project.logoPath || ''}"
              alt="${project.title} logo"
              class="w-full h-full object-contain hidden"
            />
            <span class="w-full h-full rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center">
              ${getProjectIconSvg(project.icon)}
            </span>
          </div>
          <h3 class="font-mono-tech text-sm sm:text-[15px] font-semibold text-slate-100 leading-snug pt-0.5">
            ${project.title}
          </h3>
        </div>

        <p class="text-xs sm:text-[13px] text-slate-400 leading-relaxed line-clamp-2 font-light">
          ${project.description}
        </p>
      </div>

      <div class="pt-4 mt-2 border-t border-white/[0.08] flex items-center justify-between">
        <span class="font-mono-tech text-[10px] tracking-[0.18em] text-slate-500 uppercase">
          ${project.platform === 'github' ? 'REPOSITORY' : 'DEPLOYMENT'}
        </span>
        <a
          href="${project.url}"
          target="_blank"
          rel="noopener noreferrer"
          data-card-action="true"
          class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.07] hover:bg-sky-500/20 border border-white/10 hover:border-sky-400/50 font-mono-tech text-[11px] text-slate-100 transition-colors"
        >
          ${badgeIcon}
          <span>${project.badgeLabel}</span>
        </a>
      </div>
    `;
  }

  const cardElements = projects.map((project, index) => {
    const el = document.createElement('article');
    el.className = 'project-card-3d';
    el.dataset.index = String(index);
    el.innerHTML = createProjectCardMarkup(project);

    // Clicking any card mid-1080° spin immediately stops the spin and brings it to the center
    el.addEventListener('pointerdown', (e) => {
      if (!introSpin.active) return;
      e.stopPropagation();
      introSpin.active = false;
      suppressClickUntil = performance.now() + 300;
      targetAngle = getShortestTargetForIndex(index, currentAngle);
    });

    // Click left or right card -> bring to middle; click middle card -> open project URL
    el.addEventListener('click', (e) => {
      if (performance.now() < suppressClickUntil) {
        e.preventDefault();
        return;
      }

      const activeIdx = getActiveIndex(targetAngle);

      if (index !== activeIdx) {
        e.preventDefault();
        e.stopPropagation();
        targetAngle = getShortestTargetForIndex(index, currentAngle);
        return;
      }

      if (!e.target.closest('a[data-card-action]')) {
        openProjectUrl(project.url);
      }
    });

    rotor.appendChild(el);
    return el;
  });

  if (modalGrid) {
    modalGrid.innerHTML = projects
      .map(
        (p) => `
        <a
          href="${p.url}"
          target="_blank"
          rel="noopener noreferrer"
          class="block bg-[#111114] border border-white/10 hover:border-sky-400/50 rounded-2xl p-5 transition-colors"
        >
          ${createProjectCardMarkup(p).replace(
            /<a[\s\S]*?<\/a>/,
            `<span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.07] border border-white/10 font-mono-tech text-[11px] text-sky-300">${p.badgeLabel}</span>`
          )}
        </a>
      `
      )
      .join('');
  }
document.querySelectorAll('img[data-project-logo]').forEach((imgEl) => {
    const path = imgEl.dataset.projectLogo;
    if (path) resolveLogoImage(imgEl, path);
  });


  function computeDeckMetrics() {
    if (window.innerWidth <= 640) {
      deckMetrics = { spreadX: 112, dropY: 30, maxTilt: 9 };
    } else if (window.innerWidth <= 900) {
      deckMetrics = { spreadX: 168, dropY: 34, maxTilt: 10 };
    } else {
      deckMetrics = { spreadX: 205, dropY: 38, maxTilt: 10 };
    }
  }

  function updateCarouselTransforms(now) {
    if (introSpin.active) {
      const u = clamp((now - introSpin.startTime) / introSpin.duration, 0, 1);
      const eased = 1 - Math.pow(1 - u, 3);
      currentAngle = introSpin.startAngle + introSpin.totalDelta * eased;
      targetAngle = currentAngle;

      if (u >= 1) {
        introSpin.active = false;
        snapToNearestCard();
      }
    } else {
      currentAngle += (targetAngle - currentAngle) * 0.14;
    }

    const activeIdx = getActiveIndex(currentAngle);
    const { spreadX, dropY, maxTilt } = deckMetrics;
    const visibleSpan = stepAngle * 1.15;

    for (let i = 0; i < count; i++) {
      const cardAngle = i * stepAngle;
      const rel = ((cardAngle + currentAngle) % 360 + 540) % 360 - 180;
      const absRel = Math.abs(rel);
      const relRad = (rel * Math.PI) / 180;

      const sinR = Math.sin(relRad);
      const cosR = Math.cos(relRad);

      const x = sinR * spreadX;
      const y = (1 - cosR) * dropY;
      const rotZ = sinR * maxTilt;
      const scale = 0.8 + 0.2 * ((cosR + 1) * 0.5);
      const zIndex = Math.round((cosR + 1) * 50);

      // Keep center card and immediate left/right neighbors crisp; fade rear cards cleanly
      let opacity;
      if (absRel <= visibleSpan) {
        opacity = 1 - (absRel / visibleSpan) * 0.16;
      } else {
        opacity = Math.max(0, 0.84 * (1 - (absRel - visibleSpan) / (stepAngle * 0.65)));
      }

      const el = cardElements[i];
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      el.style.zIndex = String(zIndex);
      el.style.opacity = opacity.toFixed(3);

      const isFrontActive = i === activeIdx && absRel < 16 && !introSpin.active;
      const isVisibleSide = absRel <= visibleSpan && !isFrontActive;

      el.style.pointerEvents = absRel <= visibleSpan ? 'auto' : 'none';
      el.classList.toggle('is-active', isFrontActive);
      el.classList.toggle('is-side-clickable', isVisibleSide);
    }

    requestAnimationFrame(updateCarouselTransforms);
  }

  // Strict Arrival Trigger for 1080° Spin
  if (projectsSection) {
    let userScrolledOrNavigated = false;

    function isAtProjectsSection() {
      const rect = projectsSection.getBoundingClientRect();
      const vh = window.innerHeight;
      const sectionCenter = rect.top + rect.height * 0.5;
      return (
        rect.top <= vh * 0.42 &&
        rect.bottom >= vh * 0.42 &&
        sectionCenter >= vh * 0.15 &&
        sectionCenter <= vh * 0.85
      );
    }

    function checkArrival() {
      if (hasTriggeredIntroSpin || !userScrolledOrNavigated) return;
      if (isAtProjectsSection()) {
        hasTriggeredIntroSpin = true;
        introSpin.active = true;
        introSpin.startTime = performance.now();
        introSpin.startAngle = currentAngle;
        cleanupArrivalListeners();
      }
    }

    function markUserNavigation() {
      userScrolledOrNavigated = true;
      checkArrival();
    }

    function onWindowScroll() {
      if (window.scrollY > 60) {
        userScrolledOrNavigated = true;
      }
      checkArrival();
    }

    function cleanupArrivalListeners() {
      window.removeEventListener('scroll', onWindowScroll);
      window.removeEventListener('wheel', markUserNavigation);
      window.removeEventListener('touchmove', markUserNavigation);
    }

    window.addEventListener('scroll', onWindowScroll, { passive: true });
    window.addEventListener('wheel', markUserNavigation, { passive: true });
    window.addEventListener('touchmove', markUserNavigation, { passive: true });

    const projectsNavLink = document.querySelector('a[href="#projects"]');
    if (projectsNavLink) {
      projectsNavLink.addEventListener('click', () => {
        userScrolledOrNavigated = true;
      });
    }
  }

  // Pointer Drag Support (only captures pointer once actual drag > 6px begins)
  viewport.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isPointerDown = true;
    isDragging = false;
    activePointerId = e.pointerId;
    dragStartX = e.clientX;
    dragStartTarget = targetAngle;
  });

  viewport.addEventListener('pointermove', (e) => {
    if (!isPointerDown || e.pointerId !== activePointerId) return;
    const dx = e.clientX - dragStartX;

    if (!isDragging && Math.abs(dx) > 6) {
      isDragging = true;
      if (introSpin.active) {
        introSpin.active = false;
        dragStartTarget = currentAngle;
      }
      viewport.classList.add('is-dragging');
      viewport.setPointerCapture(e.pointerId);
    }

    if (isDragging) {
      targetAngle = dragStartTarget + dx * 0.28;
    }
  });

  function endDrag(e) {
    if (!isPointerDown) return;
    if (isDragging) {
      suppressClickUntil = performance.now() + 80;
      viewport.classList.remove('is-dragging');
      if (activePointerId !== null && viewport.hasPointerCapture(activePointerId)) {
        viewport.releasePointerCapture(activePointerId);
      }
      snapToNearestCard();
    }
    isPointerDown = false;
    isDragging = false;
    activePointerId = null;
  }

  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);

  viewport.addEventListener(
    'wheel',
    (e) => {
      const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (Math.abs(horiz) < 2) return;
      e.preventDefault();
      if (introSpin.active) {
        introSpin.active = false;
        targetAngle = currentAngle;
      }
      targetAngle -= horiz * 0.14;
      clearTimeout(wheelDebounce);
      wheelDebounce = setTimeout(snapToNearestCard, 160);
    },
    { passive: false }
  );

  if (allProjectsBtn && modal && closeModalBtn) {
    allProjectsBtn.addEventListener('click', () => {
      modal.classList.remove('hidden');
      allProjectsBtn.blur();
    });
    closeModalBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });
  }

  computeDeckMetrics();
  window.addEventListener('resize', computeDeckMetrics, { passive: true });
  requestAnimationFrame(updateCarouselTransforms);
}

/* ============================================================================
   5. SECTION III: MULTI-ENTRY EDUCATION RENDERER
   ============================================================================ */

function resolveLogoImage(imgEl, basePath) {
  const cleanBase = String(basePath || '').replace(/\.[^/.]+$/, '');
  const fileName = cleanBase.split('/').pop();
  const candidates = [
    basePath,
    `/assets/logos/${fileName}.svg`,
    `/assets/logos/${fileName}.png`,
    `/assets/logos/${fileName}.webp`,
    `/assets/logos/${fileName}.jpg`,
    `/assets/${fileName}.svg`,
    `/assets/${fileName}.png`,
    `/assets/${fileName}.webp`,
    `/assets/${fileName}.jpg`
  ].filter(Boolean);

  const queue = [...new Set(candidates)];
  let index = 0;

  function tryNext() {
    if (index >= queue.length) return;
    const candidate = queue[index++];
    const probe = new Image();
    probe.onload = () => {
      imgEl.src = candidate;
      imgEl.classList.remove('hidden');
      if (imgEl.nextElementSibling) {
        imgEl.nextElementSibling.classList.add('hidden');
      }
    };
    probe.onerror = tryNext;
    probe.src = candidate;
  }

  tryNext();
}

function initEducation() {
  const listEl = document.getElementById('education-list');
  if (!listEl) return;

  const entries = Array.isArray(PORTFOLIO_CONFIG.education)
    ? PORTFOLIO_CONFIG.education
    : [PORTFOLIO_CONFIG.education];

  listEl.innerHTML = entries
    .map((item) => {
      const cleanValue = String(item.badgeValue || item.gwa || '')
        .replace(/^\[|\]$/g, '')
        .trim();

      const badgeMarkup = cleanValue
        ? `
            <div class="${item.highlightBadge ? 'gwa-highlight-badge' : 'bg-[#111114]/90 border border-white/10'} flex flex-col items-center justify-center text-center gap-1 rounded-xl px-6 py-4 min-w-[136px] shrink-0 self-center md:self-auto">
              <span class="font-mono-tech text-[11px] tracking-[0.26em] uppercase ${item.highlightBadge ? 'text-sky-400/90' : 'text-slate-400'}">
                ${item.badgeLabel || 'GWA'}
              </span>
              <span class="font-mono-tech tabular-nums leading-none ${item.highlightBadge ? 'gwa-value text-3xl sm:text-4xl font-bold text-sky-300' : 'text-base sm:text-lg font-semibold text-slate-200 tracking-wider'}">
                ${cleanValue}
              </span>
            </div>
          `
        : '';

      return `
        <article class="pointer-events-auto bg-[#0a0a0c]/75 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 shadow-[0_16px_50px_rgba(0,0,0,0.6)]">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div class="flex items-center gap-5 sm:gap-6 text-left">
              <div class="w-20 h-20 sm:w-24 sm:h-24 shrink-0 flex items-center justify-center">
                <img
                  data-edu-logo="${item.logoPath || ''}"
                  alt="${item.institution} seal"
                  style="transform: scale(${item.logoScale || 1});"
                  class="w-full h-full object-contain rounded-full hidden"
                />
                <span class="font-mono-tech text-xs tracking-widest text-sky-400/80 uppercase text-center leading-tight">
                  ${item.fallbackText || 'EDU'}
                </span>
              </div>

              <div class="flex flex-col gap-1.5">
                <h3 class="text-lg sm:text-xl font-semibold text-slate-100 tracking-tight">
                  ${item.institution}
                </h3>
                <p class="text-sm sm:text-base text-slate-200 font-light">
                  ${item.program}
                </p>
                ${
                  item.detail
                    ? `<span class="font-mono-tech text-[11px] tracking-[0.14em] text-slate-400 uppercase mt-0.5">${item.detail}</span>`
                    : ''
                }
              </div>
            </div>

            ${badgeMarkup}
          </div>
        </article>
      `;
    })
    .join('');

  listEl.querySelectorAll('img[data-edu-logo]').forEach((imgEl) => {
    const path = imgEl.dataset.eduLogo;
    if (path) resolveLogoImage(imgEl, path);
  });
}
/* ============================================================================
   6. SECTION IV: GITHUB 52x7 CONTRIBUTION HEATMAP
   ============================================================================ */
async function initGithubContributions() {
  const linkEl = document.getElementById('github-contrib-link');
  const handleEl = document.getElementById('github-handle-label');
  const totalEl = document.getElementById('github-total-readout');
  const matrixEl = document.getElementById('github-contrib-matrix');
  const hoverReadout = document.getElementById('github-cell-hover-readout');

  if (!matrixEl || !linkEl) return;

  const { username, profileUrl } = PORTFOLIO_CONFIG.github;
  linkEl.href = profileUrl;
  if (handleEl) handleEl.textContent = username;

  let days = [];
  let total = 0;
  let source = 'live';

  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`
    );
    if (!res.ok) throw new Error('GitHub API request failed');

    const raw = await res.json();
    const allDays = Array.isArray(raw.contributions) ? raw.contributions : [];

    // Keep exact 52 weeks x 7 days = 364 squares
    days = allDays.slice(-364).map((d) => ({
      date: d.date,
      count: Number(d.count) || 0,
      level: Math.min(4, Math.max(0, Number(d.level) || 0))
    }));

    total =
      raw.total && typeof raw.total.lastYear === 'number'
        ? raw.total.lastYear
        : days.reduce((sum, d) => sum + d.count, 0);
  } catch {
    // Graceful procedural fallback if API is unreachable
    source = 'preview';
    const today = new Date();
    for (let i = 363; i >= 0; i--) {
      const dt = new Date(today);
      dt.setDate(today.getDate() - i);
      const count = (i * 7) % 5 === 0 ? ((i % 4) + 1) : 0;
      const level = count === 0 ? 0 : Math.min(4, count);
      days.push({
        date: dt.toISOString().slice(0, 10),
        count,
        level
      });
      total += count;
    }
  }

  if (totalEl) {
    const suffix = source === 'live' ? 'CONTRIBUTIONS (12M)' : 'CONTRIBUTIONS · PREVIEW MATRIX';
    totalEl.textContent = `${total.toLocaleString()} ${suffix}`;
  }

  const fragment = document.createDocumentFragment();
  days.forEach((day) => {
    const cell = document.createElement('span');
    cell.className = `contrib-cell contrib-level-${day.level}`;
    cell.dataset.date = day.date;
    cell.dataset.count = String(day.count);
    fragment.appendChild(cell);
  });

  matrixEl.innerHTML = '';
  matrixEl.appendChild(fragment);

  matrixEl.addEventListener('mouseover', (e) => {
    const cell = e.target.closest('.contrib-cell');
    if (!cell || !hoverReadout) return;
    const count = Number(cell.dataset.count);
    const label = count === 1 ? 'contribution' : 'contributions';
    hoverReadout.textContent = `${cell.dataset.date} // ${count} ${label}`;
  });

  matrixEl.addEventListener('mouseleave', () => {
    if (hoverReadout) {
      hoverReadout.textContent = 'CLICK OR TAP MATRIX TO OPEN GITHUB PROFILE';
    }
  });
}

/* ============================================================================
   BOOT FOREGROUND MODULES
   ============================================================================ */
function initPortfolioUI() {
  initSideNavScrollSpy();
  initProfileStacks();
  initWaveAvatar();
  initProjectCarousel();
  initEducation();
  initGithubContributions();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPortfolioUI);
} else {
  initPortfolioUI();
}