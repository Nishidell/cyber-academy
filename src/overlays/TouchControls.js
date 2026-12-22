// Structured mobile HUD: unified GBA cross D-pad, Action (A) button, and clean top-right Cyber Deck bar
// Uses verified coordinates from public/assets/ui_folder/button assets.png (256x256) and UI banners

import { soundManager } from '../systems/SoundManager.js';

const BUTTON_SHEET_URL = 'assets/ui_folder/button%20assets.png';
const UI_BANNER_BASE = 'assets/ui_folder/UI%20banners';

const RETRO_TOUCH_CSS = `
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
.sound-hud-btn {
  min-width: 66px;
  height: 36px;
  padding: 2px 10px 5px;
  background-color: transparent;
  background-image: url('${UI_BANNER_BASE}/Buttons/MediumButtons/ButtonMediumWhite.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  border: none;
  font-family: monospace;
  font-size: 10px;
  font-weight: 900;
  color: #1f2937;
  cursor: pointer;
  flex-shrink: 0;
}
.sound-hud-btn.is-muted {
  background-image: url('${UI_BANNER_BASE}/Buttons/MediumButtons/ButtonMediumRed.png');
  color: #ffffff;
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.45);
}
.deck-menu-btn {
  min-width: 82px;
  height: 36px;
  padding: 2px 14px 5px;
  background-color: transparent;
  background-image: url('${UI_BANNER_BASE}/Buttons/MediumButtons/ButtonMediumBlue.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  border: none;
  font-family: monospace;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.8px;
  color: #ffffff;
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.55);
  cursor: pointer;
  flex-shrink: 0;
}
.deck-menu-btn:active {
  background-image: url('${UI_BANNER_BASE}/Buttons/MediumButtons/ButtonMediumBlueActive.png');
  transform: translateY(2px);
}
.touch-toggle-btn {
  min-width: 62px;
  height: 36px;
  padding: 2px 10px 5px;
  background-color: transparent;
  background-image: url('${UI_BANNER_BASE}/Buttons/MediumButtons/ButtonMediumWhite.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  border: none;
  font-family: monospace;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 0.8px;
  color: #1f2937;
  cursor: pointer;
  flex-shrink: 0;
}
.touch-toggle-btn.is-on {
  background-image: url('${UI_BANNER_BASE}/Buttons/MediumButtons/ButtonMediumGreen.png');
  color: #ffffff;
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.45);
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
}
.touch-controls.is-visible {
  display: flex;
}
/* Unified GBA 48x48 cross D-pad sprite (x:128, y:128) scaled cleanly to 114x114 with low idle opacity */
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
  opacity: 0.5;
  filter: drop-shadow(0 3px 5px rgba(0, 0, 0, 0.5));
  transition: opacity 0.14s ease;
  touch-action: none;
}
.dpad.is-engaging {
  opacity: 0.94;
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
  opacity: 0.72;
  filter: drop-shadow(0 3px 5px rgba(0, 0, 0, 0.55));
  transition: opacity 0.12s ease;
}
.action-btn.is-active {
  opacity: 1;
  filter: brightness(1.22) drop-shadow(0 0 10px rgba(250, 204, 21, 0.9));
  transform: scale(0.93);
}
.action-hint {
  font-family: monospace;
  font-size: 9px;
  font-weight: 700;
  color: #e2e8f0;
  background: rgba(15, 23, 42, 0.75);
  border: 1px solid #475569;
  padding: 2px 6px;
  border-radius: 3px;
}
`;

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

    // Structured top-right HUD bar (clean DECK button; PAD toggle shown on desktop only)
    this.topBar = document.createElement('div');
    this.topBar.className = 'hud-top-right';

    this.menuBtn = document.createElement('button');
    this.menuBtn.type = 'button';
    this.menuBtn.className = 'deck-menu-btn';
    this.menuBtn.textContent = 'PHONE';
    this.menuBtn.title = 'Open Cadet Phone (Seals, Texts, Journal, Guide & Save)';
    this.menuBtn.setAttribute('aria-label', 'Open Cadet Phone');
    this.menuBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      if (typeof this.onMenuClick === 'function') this.onMenuClick();
    });

    this.soundBtn = document.createElement('button');
    this.soundBtn.type = 'button';
    this.soundBtn.className = 'sound-hud-btn';
    this.soundBtn.title = 'Toggle Music and Sound Effects';
    this.soundBtn.addEventListener('click', () => {
      soundManager.toggleMute();
    });

    const syncSoundBtn = (isMuted) => {
      this.soundBtn.textContent = isMuted ? 'MUTE' : 'SFX';
      this.soundBtn.classList.toggle('is-muted', isMuted);
    };
    syncSoundBtn(soundManager.muted);
    soundManager.onMuteChange(syncSoundBtn);

    this.toggleBtn = document.createElement('button');
    this.toggleBtn.type = 'button';
    this.toggleBtn.className = `touch-toggle-btn ${isTouchDevice ? 'is-hidden-mobile' : ''}`;
    this.toggleBtn.textContent = 'PAD';
    this.toggleBtn.title = 'Toggle mobile virtual controls';
    this.toggleBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.visible = !this.visible;
      this.syncVisibility();
    });

    this.topBar.appendChild(this.soundBtn);
    this.topBar.appendChild(this.menuBtn);
    this.topBar.appendChild(this.toggleBtn);
    document.body.appendChild(this.topBar);

    // Unified cross D-pad + Action (A) pad
    this.root = document.createElement('div');
    this.root.className = 'touch-controls';
    this.root.innerHTML = `
      <div class="dpad" aria-label="Directional Pad">
        <button type="button" class="dpad-btn dpad-up" data-dir="up" aria-label="Up"></button>
        <button type="button" class="dpad-btn dpad-left" data-dir="left" aria-label="Left"></button>
        <div class="dpad-center"></div>
        <button type="button" class="dpad-btn dpad-right" data-dir="right" aria-label="Right"></button>
        <button type="button" class="dpad-btn dpad-down" data-dir="down" aria-label="Down"></button>
      </div>
      <div class="action-pad">
        <button type="button" class="action-btn" aria-label="Interact"></button>
        <span class="action-hint">TALK / USE</span>
      </div>
    `;
    document.body.appendChild(this.root);

    this.actionHintEl = this.root.querySelector('.action-hint');
    this.bindDpad();
    this.bindAction();
    this.syncVisibility();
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
