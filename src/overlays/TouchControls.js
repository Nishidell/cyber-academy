// Structured mobile HUD: unified GBA cross D-pad, Action (A) button, and top-right Cyber Phone bar
// Includes adjustable D-pad opacity & size settings + full Android long-press vibration suppression

import { soundManager } from '../systems/SoundManager.js';

const BUTTON_SHEET_URL = 'assets/ui_folder/button%20assets.png';
const DPAD_OPACITY_KEY = 'cyber_academy_dpad_opacity_v1';
const DPAD_SIZE_KEY = 'cyber_academy_dpad_size_v1';

const RETRO_TOUCH_CSS = `
.hud-top-right,
.hud-top-right *,
.touch-controls,
.touch-controls * {
  -webkit-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
}
.hud-top-right {
  position: fixed;
  top: max(10px, env(safe-area-inset-top));
  right: max(14px, env(safe-area-inset-right));
  z-index: 60;
  display: flex;
  align-items: center;
  gap: 8px;
}
.hud-top-right.is-hidden {
  display: none;
}
.deck-menu-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
  background: #13223b;
  border: 2px solid #38bdf8;
  border-radius: 8px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.14),
    0 3px 0 0 #060d19,
    0 6px 14px rgba(2, 6, 23, 0.65);
  font-family: var(--font-pixel-head);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.6px;
  color: #ffffff;
  cursor: pointer;
  flex-shrink: 0;
}
.deck-menu-btn:hover {
  background: #1a3052;
  border-color: #7dd3fc;
}
.deck-menu-btn:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 0 #060d19;
}
.hud-btn-icon {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
  shape-rendering: crispEdges;
}
.hud-btn-led {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 6px #4ade80;
  flex-shrink: 0;
}
.touch-toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 34px;
  padding: 0 10px;
  background: #0f172a;
  border: 2px solid #2b4c7e;
  border-radius: 8px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 3px 0 0 #060d19,
    0 6px 14px rgba(2, 6, 23, 0.6);
  font-family: var(--font-pixel-head);
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: #ffffff;
  cursor: pointer;
  flex-shrink: 0;
}
.touch-toggle-btn:hover {
  border-color: #38bdf8;
  color: #f8fafc;
}
.touch-toggle-btn:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 0 #060d19;
}
.touch-toggle-btn.is-on {
  background: #0d3324;
  border-color: #4ade80;
  color: #bbf7d0;
}
.touch-toggle-btn.is-hidden-mobile {
  display: none;
}
.touch-controls {
  position: fixed;
  inset: 0;
  pointer-events: none;
  display: none;
  justify-content: space-between;
  align-items: flex-end;
  padding:
    max(14px, env(safe-area-inset-top))
    max(22px, env(safe-area-inset-right))
    max(18px, env(safe-area-inset-bottom))
    max(22px, env(safe-area-inset-left));
  z-index: 50;
  --dpad-opacity: 0.55;
  --dpad-scale: 1;
}
.touch-controls.is-visible {
  display: flex;
}
/* Unified GBA 48x48 cross D-pad sprite (x:128, y:128) with customizable opacity & size */
.dpad {
  pointer-events: auto;
  width: 114px;
  height: 114px;
  display: grid;
  grid-template-columns: repeat(3, 38px);
  grid-template-rows: repeat(3, 38px);
  background-image: url('${BUTTON_SHEET_URL}');
  background-size: 608px 608px;
  background-position: -304px -304px;
  background-repeat: no-repeat;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  opacity: var(--dpad-opacity, 0.55);
  transform: scale(var(--dpad-scale, 1));
  transform-origin: bottom left;
  filter: drop-shadow(0 3px 5px rgba(0, 0, 0, 0.5));
  transition: opacity 0.14s ease;
  touch-action: none;
}
.dpad.is-engaging {
  opacity: min(1, calc(var(--dpad-opacity, 0.55) + 0.34));
}
.touch-controls.is-dialogue-open .dpad {
  opacity: 0;
  pointer-events: none;
}
.dpad-btn {
  width: 38px;
  height: 38px;
  background: transparent;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  touch-action: none;
}
.dpad-btn.is-active {
  background: rgba(56, 189, 248, 0.42);
  box-shadow: inset 0 0 0 2px rgba(224, 242, 254, 0.9);
}
.dpad-up {
  grid-column: 2;
  grid-row: 1;
}
.dpad-left {
  grid-column: 1;
  grid-row: 2;
}
.dpad-center {
  grid-column: 2;
  grid-row: 2;
  pointer-events: none;
}
.dpad-right {
  grid-column: 3;
  grid-row: 2;
}
.dpad-down {
  grid-column: 2;
  grid-row: 3;
}
.action-pad {
  pointer-events: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  margin-bottom: 10px;
  transform: scale(var(--dpad-scale, 1));
  transform-origin: bottom right;
}
.action-btn {
  width: 56px;
  height: 56px;
  background-color: transparent;
  background-image: url('${BUTTON_SHEET_URL}');
  background-size: 896px 896px;
  background-position: -168px 0px;
  background-repeat: no-repeat;
  border: none;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  cursor: pointer;
  touch-action: none;
  opacity: min(1, calc(var(--dpad-opacity, 0.55) + 0.16));
  filter: drop-shadow(0 3px 5px rgba(0, 0, 0, 0.55));
  transition: opacity 0.12s ease;
}
.action-btn.is-active {
  opacity: 1;
  filter: brightness(1.22) drop-shadow(0 0 10px rgba(250, 204, 21, 0.9));
  transform: scale(0.93);
}
.action-hint {
  font-family: var(--font-pixel);
  font-size: 9px;
  font-weight: 800;
  color: #ffffff;
  background: rgba(6, 13, 25, 0.88);
  border: 1px solid #2b4c7e;
  padding: 2px 7px;
  border-radius: 5px;
}
`;

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

class TouchControls {
  constructor() {
    this.state = {
      up: false,
      down: false,
      left: false,
      right: false
    };
    this.actionQueued = false;
    this.initialized = false;
    this.visible = false;
    this.gameplayHudVisible = true;
    this.dialogueMode = false;
    this.onMenuClick = null;

    this.dpadOpacityPct = 55;
    this.dpadSizePct = 100;
    try {
      const savedOp = Number(window.localStorage.getItem(DPAD_OPACITY_KEY));
      if (Number.isFinite(savedOp) && savedOp >= 20 && savedOp <= 100) {
        this.dpadOpacityPct = Math.round(savedOp);
      }
      const savedSz = Number(window.localStorage.getItem(DPAD_SIZE_KEY));
      if (Number.isFinite(savedSz) && savedSz >= 70 && savedSz <= 145) {
        this.dpadSizePct = Math.round(savedSz);
      }
    } catch {
      // Ignore localStorage failures
    }
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('retro-touch-controls-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'retro-touch-controls-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = RETRO_TOUCH_CSS;

    const isTouchDevice =
      window.matchMedia?.('(pointer: coarse)').matches || 'ontouchstart' in window;
    this.visible = Boolean(isTouchDevice);

    // Structured top-right HUD bar
    this.topBar = document.createElement('div');
    this.topBar.className = 'hud-top-right';

    this.menuBtn = document.createElement('button');
    this.menuBtn.type = 'button';
    this.menuBtn.className = 'deck-menu-btn';
    this.menuBtn.innerHTML =
      '<svg class="hud-btn-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 1h8v14H4V1zm2 2v8h4V3H6zm1 10v1h2v-1H7z"/></svg><span>PHONE</span><span class="hud-btn-led"></span>';
    this.menuBtn.title = 'Open Cadet Phone (Apps, Map, Music, Guide & Settings)';
    this.menuBtn.setAttribute('aria-label', 'Open Cadet Phone');
    this.menuBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      if (typeof this.onMenuClick === 'function') this.onMenuClick();
    });

    this.toggleBtn = document.createElement('button');
    this.toggleBtn.type = 'button';
    this.toggleBtn.className = `touch-toggle-btn ${isTouchDevice ? 'is-hidden-mobile' : ''}`;
    this.toggleBtn.innerHTML =
      '<svg class="hud-btn-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M6 2h4v4h4v4h-4v4H6v-4H2V6h4V2z"/></svg><span>PAD</span>';
    this.toggleBtn.title = 'Toggle mobile virtual controls';
    this.toggleBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.visible = !this.visible;
      this.syncVisibility();
    });

    this.topBar.appendChild(this.menuBtn);
    this.topBar.appendChild(this.toggleBtn);
    document.body.appendChild(this.topBar);

    // Unified cross D-pad + Action (A) pad using non-selectable div controls to stop Android long-press buzz
    this.root = document.createElement('div');
    this.root.className = 'touch-controls';
    this.root.innerHTML = `
      <div class="dpad" aria-label="Directional Pad">
        <div role="button" tabindex="-1" class="dpad-btn dpad-up" data-dir="up" aria-label="Up"></div>
        <div role="button" tabindex="-1" class="dpad-btn dpad-left" data-dir="left" aria-label="Left"></div>
        <div class="dpad-center"></div>
        <div role="button" tabindex="-1" class="dpad-btn dpad-right" data-dir="right" aria-label="Right"></div>
        <div role="button" tabindex="-1" class="dpad-btn dpad-down" data-dir="down" aria-label="Down"></div>
      </div>
      <div class="action-pad">
        <div role="button" tabindex="-1" class="action-btn" aria-label="Interact"></div>
        <span class="action-hint">TALK / USE</span>
      </div>
    `;
    document.body.appendChild(this.root);

    // Block Android native long-press context menu & vibration across the entire control layer
    this.root.addEventListener('contextmenu', (e) => e.preventDefault());

    this.actionHintEl = this.root.querySelector('.action-hint');
    this.applyControlStyle();
    this.bindDpad();
    this.bindAction();
    this.syncVisibility();
  }

  getSettings() {
    return {
      opacityPct: this.dpadOpacityPct,
      sizePct: this.dpadSizePct
    };
  }

  setOpacity(pct) {
    this.dpadOpacityPct = Math.round(clamp(Number(pct) || 55, 20, 100));
    try {
      window.localStorage.setItem(DPAD_OPACITY_KEY, String(this.dpadOpacityPct));
    } catch {
      // Ignore storage failures
    }
    this.applyControlStyle();
  }

  setSize(pct) {
    this.dpadSizePct = Math.round(clamp(Number(pct) || 100, 70, 145));
    try {
      window.localStorage.setItem(DPAD_SIZE_KEY, String(this.dpadSizePct));
    } catch {
      // Ignore storage failures
    }
    this.applyControlStyle();
  }

  resetSettings() {
    this.setOpacity(55);
    this.setSize(100);
  }

  applyControlStyle() {
    if (!this.root) return;
    this.root.style.setProperty('--dpad-opacity', String((this.dpadOpacityPct / 100).toFixed(2)));
    this.root.style.setProperty('--dpad-scale', String((this.dpadSizePct / 100).toFixed(2)));
  }

  setMenuHandler(handler) {
    this.onMenuClick = handler;
  }

  setGameplayHudVisible(show) {
    this.gameplayHudVisible = Boolean(show);
    if (!this.initialized) return;
    this.topBar.classList.toggle('is-hidden', !this.gameplayHudVisible);
    this.syncVisibility();
  }

  setDialogueMode(isOpen) {
    const next = Boolean(isOpen);
    if (this.dialogueMode === next) return;
    this.dialogueMode = next;
    if (!this.initialized) return;
    this.root.classList.toggle('is-dialogue-open', next);
    if (this.actionHintEl) {
      this.actionHintEl.textContent = next ? 'NEXT' : 'TALK / USE';
    }
    if (next) {
      this.state.up = false;
      this.state.down = false;
      this.state.left = false;
      this.state.right = false;
    }
  }

  bindDpad() {
    const dpad = this.root.querySelector('.dpad');
    const buttons = Array.from(dpad.querySelectorAll('.dpad-btn'));

    // Prevent Android WebView touchstart long-press haptic buzz when holding walk directions
    dpad.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
    dpad.addEventListener('contextmenu', (e) => e.preventDefault());

    const setActiveDir = (dir) => {
      this.state.up = dir === 'up';
      this.state.down = dir === 'down';
      this.state.left = dir === 'left';
      this.state.right = dir === 'right';
      dpad.classList.toggle('is-engaging', Boolean(dir));
      for (const btn of buttons) {
        btn.classList.toggle('is-active', btn.dataset.dir === dir);
      }
    };

    let activePointerId = null;

    for (const btn of buttons) {
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        activePointerId = e.pointerId;
        setActiveDir(btn.dataset.dir);
      });
    }

    window.addEventListener('pointermove', (e) => {
      if (activePointerId !== e.pointerId) return;
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const hitBtn = el?.closest?.('.dpad-btn');
      setActiveDir(hitBtn ? hitBtn.dataset.dir : null);
    });

    const release = (e) => {
      if (activePointerId !== e.pointerId) return;
      activePointerId = null;
      setActiveDir(null);
    };

    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    window.addEventListener('blur', () => {
      activePointerId = null;
      setActiveDir(null);
    });
  }

  bindAction() {
    const actionBtn = this.root.querySelector('.action-btn');

    actionBtn.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
    actionBtn.addEventListener('contextmenu', (e) => e.preventDefault());

    actionBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      actionBtn.classList.add('is-active');
      this.actionQueued = true;
    });

    const clear = () => actionBtn.classList.remove('is-active');
    actionBtn.addEventListener('pointerup', clear);
    actionBtn.addEventListener('pointercancel', clear);
    actionBtn.addEventListener('pointerleave', clear);
  }

  syncVisibility() {
    this.root.classList.toggle('is-visible', this.gameplayHudVisible && this.visible);
    this.toggleBtn.classList.toggle('is-on', this.visible);
  }

  consumeAction() {
    if (!this.actionQueued) return false;
    this.actionQueued = false;
    return true;
  }

  reset() {
    this.state.up = false;
    this.state.down = false;
    this.state.left = false;
    this.state.right = false;
    this.actionQueued = false;
  }
}

export const touchControls = new TouchControls();
