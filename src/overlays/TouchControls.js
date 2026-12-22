// Retro pixel-art mobile virtual D-pad, Action (A) button, and Cyber Deck MENU button
// Uses verified 16x16 pixel coordinates from public/assets/ui_folder/button assets.png (256x256)

const BUTTON_SHEET_URL = 'assets/ui_folder/button%20assets.png';
const UI_BANNER_BASE = 'assets/ui_folder/UI%20banners';

const RETRO_TOUCH_CSS = `
.hud-top-right {
  position: fixed;
  top: 10px;
  right: 12px;
  z-index: 60;
  display: flex;
  align-items: center;
  gap: 8px;
}
.deck-menu-btn {
  min-width: 78px;
  height: 34px;
  padding: 2px 12px 5px;
  background-color: transparent;
  background-image: url('${UI_BANNER_BASE}/Buttons/MediumButtons/ButtonMediumBlue.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  border: none;
  font-family: monospace;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 0.8px;
  color: #ffffff;
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.55);
  cursor: pointer;
}
.deck-menu-btn:active {
  background-image: url('${UI_BANNER_BASE}/Buttons/MediumButtons/ButtonMediumBlueActive.png');
  transform: translateY(2px);
}
.touch-toggle-btn {
  min-width: 60px;
  height: 34px;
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
}
.touch-toggle-btn.is-on {
  background-image: url('${UI_BANNER_BASE}/Buttons/MediumButtons/ButtonMediumGreen.png');
  color: #ffffff;
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.45);
}
.touch-controls {
  position: fixed;
  inset: 0;
  pointer-events: none;
  display: none;
  justify-content: space-between;
  align-items: flex-end;
  padding: 16px 20px;
  z-index: 50;
}
.touch-controls.is-visible {
  display: flex;
}
.dpad {
  pointer-events: auto;
  display: grid;
  grid-template-columns: repeat(3, 48px);
  grid-template-rows: repeat(3, 48px);
  gap: 0;
  touch-action: none;
}
.dpad-btn {
  width: 48px;
  height: 48px;
  background-color: transparent;
  background-image: url('${BUTTON_SHEET_URL}');
  background-size: 768px 768px;
  background-repeat: no-repeat;
  border: none;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  cursor: pointer;
  touch-action: none;
  opacity: 0.92;
  filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.55));
}
.dpad-btn.is-active {
  opacity: 1;
  filter: brightness(1.22) drop-shadow(0 0 6px rgba(56, 189, 248, 0.85));
  transform: scale(0.95);
}
.dpad-up {
  grid-column: 2;
  grid-row: 1;
  background-position: -48px 0px;
}
.dpad-left {
  grid-column: 1;
  grid-row: 2;
  background-position: 0px -48px;
}
.dpad-center {
  grid-column: 2;
  grid-row: 2;
  pointer-events: none;
}
.dpad-right {
  grid-column: 3;
  grid-row: 2;
  background-position: -96px -48px;
}
.dpad-down {
  grid-column: 2;
  grid-row: 3;
  background-position: -48px -96px;
}
.action-pad {
  pointer-events: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  margin-bottom: 12px;
}
.action-btn {
  width: 64px;
  height: 64px;
  background-color: transparent;
  background-image: url('${BUTTON_SHEET_URL}');
  background-size: 1024px 1024px;
  background-position: -192px 0px;
  background-repeat: no-repeat;
  border: none;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  cursor: pointer;
  touch-action: none;
  opacity: 0.95;
  filter: drop-shadow(0 3px 4px rgba(0, 0, 0, 0.6));
}
.action-btn.is-active {
  opacity: 1;
  filter: brightness(1.25) drop-shadow(0 0 8px rgba(250, 204, 21, 0.9));
  transform: scale(0.93);
}
.action-hint {
  font-family: monospace;
  font-size: 10px;
  font-weight: 700;
  color: #e2e8f0;
  background: rgba(15, 23, 42, 0.82);
  border: 1px solid #475569;
  padding: 2px 6px;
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

    const isCoarsePointer =
      window.matchMedia?.('(pointer: coarse)').matches || 'ontouchstart' in window;
    this.visible = Boolean(isCoarsePointer);

    // Top-right HUD bar: Pixel MENU (Cyber Deck) button + PAD toggle
    this.topBar = document.createElement('div');
    this.topBar.className = 'hud-top-right';

    this.menuBtn = document.createElement('button');
    this.menuBtn.type = 'button';
    this.menuBtn.className = 'deck-menu-btn';
    this.menuBtn.textContent = 'DECK';
    this.menuBtn.title = 'Open Cyber Deck (Seals, Journal & Field Guide)';
    this.menuBtn.setAttribute('aria-label', 'Open Cyber Deck Menu');
    this.menuBtn.addEventListener('click', () => {
      if (typeof this.onMenuClick === 'function') this.onMenuClick();
    });

    this.toggleBtn = document.createElement('button');
    this.toggleBtn.type = 'button';
    this.toggleBtn.className = 'touch-toggle-btn';
    this.toggleBtn.textContent = 'PAD';
    this.toggleBtn.title = 'Toggle mobile virtual controls';
    this.toggleBtn.addEventListener('click', () => {
      this.visible = !this.visible;
      this.syncVisibility();
    });

    this.topBar.appendChild(this.menuBtn);
    this.topBar.appendChild(this.toggleBtn);
    document.body.appendChild(this.topBar);

    // Main controls container using pixel-art button sprites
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

    this.bindDpad();
    this.bindAction();
    this.syncVisibility();
  }

  setMenuHandler(handler) {
    this.onMenuClick = handler;
  }

  bindDpad() {
    const dpad = this.root.querySelector('.dpad');
    const buttons = Array.from(dpad.querySelectorAll('.dpad-btn'));

    const setActiveDir = (dir) => {
      this.state.up = dir === 'up';
      this.state.down = dir === 'down';
      this.state.left = dir === 'left';
      this.state.right = dir === 'right';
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
    this.root.classList.toggle('is-visible', this.visible);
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
