// Structured mobile HUD: unified GBA cross D-pad, Action (A) button, and top-right Cyber Phone bar
// Includes adjustable D-pad opacity & size settings + full Android long-press vibration suppression

import { soundManager } from '../systems/SoundManager.js';

const BUTTON_SHEET_URL = 'assets/ui_folder/button%20assets.png';
const UI_DIR = 'assets/ui_folder/rpg_ui';
const BOOK_ICON_URL = `${UI_DIR}/icon_book.png`;
const PHONE_ICON_URL = `${UI_DIR}/icon_phone.png`;
const SETTINGS_ICON_URL = `${UI_DIR}/icon_settings.png`;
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
  top: max(8px, env(safe-area-inset-top));
  right: max(10px, env(safe-area-inset-right));
  z-index: 60;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 11px 7px;
  border-style: solid;
  border-width: 7px 7px 10px 7px;
  border-image-source: url('${UI_DIR}/panel_khaki_3d.png');
  border-image-slice: 7 7 10 7 fill;
  border-image-width: 9px 9px 13px 9px;
  border-image-repeat: stretch;
  image-rendering: pixelated;
  filter: drop-shadow(0 4px 8px rgba(2, 6, 23, 0.55));
}
.hud-top-right.is-hidden {
  display: none;
}
.quest-book-btn,
.deck-menu-btn,
.settings-gear-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  padding: 0;
  background: transparent;
  border: none;
  border-radius: 4px;
  box-shadow: none;
  color: #3a1e0c;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.1s ease, filter 0.12s ease;
}
.quest-book-btn:hover,
.deck-menu-btn:hover,
.settings-gear-btn:hover {
  transform: translateY(-1px) scale(1.08);
  filter: brightness(1.08);
}
.quest-book-btn:active,
.deck-menu-btn:active,
.settings-gear-btn:active {
  transform: translateY(2px) scale(0.94);
}
.hud-icon-img {
  width: 42px;
  height: 42px;
  transform: scale(1.14);
  display: block;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  pointer-events: none;
  filter: drop-shadow(0 1.5px 2px rgba(36, 18, 7, 0.45));
}
@media (max-height: 520px) {
  .hud-top-right {
    top: max(5px, env(safe-area-inset-top));
    right: max(8px, env(safe-area-inset-right));
    gap: 10px;
    padding: 3px 9px 6px;
    border-width: 6px 6px 8px 6px;
    border-image-width: 8px 8px 10px 8px;
  }
  .quest-book-btn,
  .deck-menu-btn,
  .settings-gear-btn {
    width: 36px;
    height: 36px;
  }
  .hud-icon-img {
    width: 36px;
    height: 36px;
    transform: scale(1.14);
  }
}
.hud-btn-icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1.5px 0 #060d19) drop-shadow(0 -1px 0 #060d19) drop-shadow(1px 0 0 #060d19) drop-shadow(-1px 0 0 #060d19);
}
.hud-btn-led {
  position: absolute;
  top: 2px;
  right: 3px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 0 1.5px #060d19, 0 0 6px #4ade80;
  pointer-events: none;
}
.touch-toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  padding: 2px 6px;
  background: transparent;
  border: none;
  border-radius: 5px;
  box-shadow: none;
  font-family: var(--font-pixel-head);
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.4px;
  color: #3a1e0c;
  text-shadow: none;
  filter: none;
  cursor: pointer;
  flex-shrink: 0;
}
.touch-toggle-btn:hover {
  color: #8b4a1b;
}
.touch-toggle-btn:active {
  transform: translateY(1px) scale(0.96);
}
.touch-toggle-btn.is-on {
  color: #15803d;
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
  pointer-events: none;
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
.touch-controls.is-dialogue-open .dpad-btn {
  pointer-events: none;
}
.dpad-btn {
  pointer-events: auto;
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
  font-size: 10px;
  font-weight: 800;
  color: #ffffff;
  background: transparent;
  border: none;
  padding: 0;
  text-shadow:
    -1.5px 0 0 #060d19,
     1.5px 0 0 #060d19,
     0 -1.5px 0 #060d19,
     0  1.5px 0 #060d19;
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
    this.actionHeld = false;
    this.initialized = false;
    this.visible = false;
    this.gameplayHudVisible = true;
    this.dialogueMode = false;
    this.onMenuClick = null;
    this.onQuestBookClick = null;
    this.onSettingsClick = null;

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

    // Structured top-right HUD bar: Quest Book icon BEFORE Phone icon (icon-only, frameless!)
    this.topBar = document.createElement('div');
    this.topBar.className = 'hud-top-right';

    this.questBookBtn = document.createElement('button');
    this.questBookBtn.type = 'button';
    this.questBookBtn.className = 'quest-book-btn';
    this.questBookBtn.innerHTML = `<img class="hud-icon-img" src="${BOOK_ICON_URL}" alt="Quest Book" draggable="false" />`;
    this.questBookBtn.title = 'Open Quest Book (Main Quests & Side Quests)';
    this.questBookBtn.setAttribute('aria-label', 'Open Quest Book');
    this.questBookBtn.addEventListener('click', () => {
      soundManager.playSfx('page');
      if (typeof this.onQuestBookClick === 'function') this.onQuestBookClick();
    });

    this.menuBtn = document.createElement('button');
    this.menuBtn.type = 'button';
    this.menuBtn.className = 'deck-menu-btn';
    this.menuBtn.innerHTML = `<img class="hud-icon-img" src="${PHONE_ICON_URL}" alt="Cadet Phone" draggable="false" /><span class="hud-btn-led"></span>`;
    this.menuBtn.title = 'Open Cadet Phone (Messages, Map, Music, Seals & Guide)';
    this.menuBtn.setAttribute('aria-label', 'Open Cadet Phone');
    this.menuBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      if (typeof this.onMenuClick === 'function') this.onMenuClick();
    });

    this.settingsBtn = document.createElement('button');
    this.settingsBtn.type = 'button';
    this.settingsBtn.className = 'settings-gear-btn';
    this.settingsBtn.innerHTML = `<img class="hud-icon-img" src="${SETTINGS_ICON_URL}" alt="Settings" draggable="false" />`;
    this.settingsBtn.title = 'Open Game Settings, Controller, Updates & Save';
    this.settingsBtn.setAttribute('aria-label', 'Open Settings');
    this.settingsBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      if (typeof this.onSettingsClick === 'function') this.onSettingsClick();
    });

    this.toggleBtn = document.createElement('button');
    this.toggleBtn.type = 'button';
    this.toggleBtn.className = `touch-toggle-btn ${isTouchDevice ? 'is-hidden-mobile' : ''}`;
    this.toggleBtn.innerHTML =
      '<svg class="hud-btn-icon" style="filter:none;" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M6 2h4v4h4v4h-4v4H6v-4H2V6h4V2z"/></svg><span>PAD</span>';
    this.toggleBtn.title = 'Toggle mobile virtual controls';
    this.toggleBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.visible = !this.visible;
      this.syncVisibility();
    });

    this.topBar.appendChild(this.questBookBtn);
    this.topBar.appendChild(this.menuBtn);
    this.topBar.appendChild(this.settingsBtn);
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

  setQuestBookHandler(handler) {
    this.onQuestBookClick = handler;
  }

  setSettingsHandler(handler) {
    this.onSettingsClick = handler;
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

    // Prevent Android WebView touchstart long-press haptic buzz on the 4 cross arms only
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
      btn.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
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
      this.actionHeld = true;
      this.actionQueued = true;
    });

    const clear = () => {
      this.actionHeld = false;
      actionBtn.classList.remove('is-active');
    };
    actionBtn.addEventListener('pointerup', clear);
    actionBtn.addEventListener('pointercancel', clear);
    actionBtn.addEventListener('pointerleave', clear);
    window.addEventListener('blur', clear);
  }

  syncVisibility() {
    this.root.classList.toggle('is-visible', this.gameplayHudVisible && this.visible);
    this.toggleBtn.classList.toggle('is-on', this.visible);
  }

  isActionHeld() {
    return Boolean(this.actionHeld);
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
