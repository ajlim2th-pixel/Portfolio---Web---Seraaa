/**
 * main.js
 * Connects SnakeBackgroundEngine (10s AI autopilot intact) to the control prompt
 * and global Spacebar / WASD / Arrow / Escape keyboard controls.
 */

import { SnakeBackgroundEngine } from './snake-engine.js';

const CONTROL_KEYS = new Set([
  'w',
  'a',
  's',
  'd',
  'arrowup',
  'arrowdown',
  'arrowleft',
  'arrowright'
]);

function isTypingInFormField(target) {
  if (!target) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

function isTourElement(target) {
  return Boolean(
    target &&
      typeof target.closest === 'function' &&
      target.closest('#tour-alwyn-root, #tour-replay-btn, #tour-resume-btn')
  );
}

function initPortfolioEngine() {
  const canvas = document.getElementById('bg-canvas');
  const toggleBtn = document.getElementById('hud-toggle-btn');

  if (!canvas) return;

  function renderControlPrompt({ mode }) {
    if (!toggleBtn) return;
    toggleBtn.dataset.mode = mode;
    toggleBtn.textContent =
      mode === 'player'
        ? 'WASD / ARROWS TO MOVE // ESC TO EXIT'
        : 'PRESS SPACE TO TAKE CONTROL';
  }

  const engine = new SnakeBackgroundEngine(canvas, {
    gridSize: 36,
    auraUnits: 5,
    onStateChange: renderControlPrompt
  });

  window.__snakeEngine = engine;
  window.__PORTFOLIO_ENGINE__ = engine;

  engine.start();

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      engine.toggleMode();
      toggleBtn.blur();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (isTypingInFormField(e.target)) return;

    const key = e.key.toLowerCase();

    if (e.code === 'Space' || key === ' ') {
      if (isTourElement(e.target)) return;
      e.preventDefault();
      if (engine.getState().mode === 'ai') {
        engine.setMode('player');
      }
      return;
    }

    if (key === 'escape') {
      if (engine.getState().mode === 'player') {
        e.preventDefault();
        engine.setMode('ai');
      }
      return;
    }

    if (engine.getState().mode === 'player' && CONTROL_KEYS.has(key)) {
      if (key.startsWith('arrow')) e.preventDefault();
      engine.setKeyState(key, true);
    }
  });

  window.addEventListener('keyup', (e) => {
    const key = e.key.toLowerCase();
    if (CONTROL_KEYS.has(key)) {
      engine.setKeyState(key, false);
    }
  });

  window.addEventListener('blur', () => {
    CONTROL_KEYS.forEach((k) => engine.setKeyState(k, false));
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPortfolioEngine);
} else {
  initPortfolioEngine();
}