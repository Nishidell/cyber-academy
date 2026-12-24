// Dorm Wardrobe Character Customizer Overlay with live zoomed pixel mirror preview
import {
  STYLE_BASES,
  SKIN_OPTIONS,
  HAIR_OPTIONS,
  OUTFIT_OPTIONS,
  ACC_OPTIONS,
  buildCustomizedCanvas
} from '../systems/PlayerSpriteFactory.js';
import { soundManager } from '../systems/SoundManager.js';

const WARDROBE_CSS = `
.wd-backdrop,
.wd-backdrop * {
  box-sizing: border-box;
}
.wd-backdrop {
  position: fixed;
  inset: 0;
  z-index: 128;
  background: rgba(5, 10, 20, 0.85);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 10px;
  font-family: var(--font-pixel);
  color: #ffffff;
}
.wd-backdrop.is-open {
  display: flex;
}
.wd-card {
  width: min(650px, 95vw);
  max-height: 92vh;
  background: #0f172a;
  border: 2px solid #2b4c7e;
  border-radius: 12px;
  box-shadow: 0 20px 44px rgba(2, 6, 23, 0.88);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.wd-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background: #060d19;
  border-bottom: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.wd-title {
  font-size: 11.5px;
  font-weight: 900;
  color: #38bdf8;
  letter-spacing: 0.7px;
}
.wd-close {
  font-family: var(--font-pixel);
  font-size: 10px;
  font-weight: 900;
  color: #f8fafc;
  background: #060d19;
  border: 1px solid #ef4444;
  border-radius: 6px;
  padding: 4px 9px;
  cursor: pointer;
}
.wd-close:hover {
  background: #ef4444;
  color: #060d19;
}
.wd-body {
  display: grid;
  grid-template-columns: 168px 1fr;
  gap: 12px;
  padding: 12px;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}
.wd-mirror-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 7px;
  background: #060d19;
  border: 2px solid #2b4c7e;
  border-radius: 10px;
  padding: 10px 8px;
}
.wd-mirror-lbl {
  font-size: 9px;
  font-weight: 900;
  color: #38bdf8;
  letter-spacing: 0.8px;
}
.wd-canvas {
  width: 96px;
  height: 128px;
  background: radial-gradient(circle at 50% 62%, #13223b 0%, #060d19 78%);
  border: 2px solid #2b4c7e;
  border-radius: 8px;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
.wd-mirror-btns {
  display: flex;
  gap: 5px;
  width: 100%;
}
.wd-sm-btn {
  flex: 1;
  font-family: var(--font-pixel);
  font-size: 9.5px;
  font-weight: 900;
  color: #ffffff;
  background: #13223b;
  border: 1px solid #2b4c7e;
  border-radius: 6px;
  padding: 5px 4px;
  cursor: pointer;
}
.wd-sm-btn:hover { border-color: #38bdf8; }
.wd-controls {
  display: flex;
  flex-direction: column;
  gap: 9px;
  min-height: 0;
  overflow-y: auto;
  padding: 2px 4px 4px 0;
}
.wd-group-lbl {
  font-size: 9.5px;
  font-weight: 900;
  color: #38bdf8;
  margin-bottom: 4px;
}
.wd-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.wd-chip {
  font-family: var(--font-pixel);
  font-size: 9.5px;
  font-weight: 800;
  color: #ffffff;
  background: #13223b;
  border: 1px solid #2b4c7e;
  border-radius: 6px;
  padding: 4px 8px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.wd-chip:hover { border-color: #38bdf8; }
.wd-chip.is-picked {
  color: #060d19;
  background: #facc15;
  border-color: #fef08a;
}
.wd-swatch {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.5);
  display: inline-block;
}
.wd-footer {
  display: flex;
  gap: 8px;
  padding: 8px 12px;
  background: #060d19;
  border-top: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.wd-save-btn {
  flex: 1;
  font-family: var(--font-pixel);
  font-size: 11.5px;
  font-weight: 900;
  color: #060d19;
  background: #4ade80;
  border: 2px solid #060d19;
  border-radius: 8px;
  padding: 9px 10px;
  cursor: pointer;
  box-shadow: 0 2px 0 0 #060d19;
}
@media (max-width: 520px) {
  .wd-body {
    grid-template-columns: 1fr;
    overflow-y: auto;
  }
  .wd-controls {
    overflow-y: visible;
  }
  .wd-canvas {
    width: 80px;
    height: 108px;
  }
}
`;

const DIR_COLS = [3, 0, 1, 2]; // row 0 cols: down, right, up, left
const DIR_NAMES = ['FRONT', 'RIGHT', 'BACK', 'LEFT'];

class WardrobeOverlay {
  constructor() {
    this.isOpen = false;
    this.initialized = false;
    this.scene = null;
    this.draft = null;
    this.dirIdx = 0;
    this.onSaveLook = null;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('wardrobe-overlay-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'wardrobe-overlay-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = WARDROBE_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'wd-backdrop';
    this.backdrop.innerHTML = `
      <div class="wd-card" role="dialog" aria-modal="true" aria-label="Dorm Wardrobe Character Customizer">
        <div class="wd-head">
          <span class="wd-title">DORM WARDROBE // CADET CUSTOMIZER</span>
          <button type="button" class="wd-close">EXIT [X]</button>
        </div>
        <div class="wd-body">
          <div class="wd-mirror-col">
            <span class="wd-mirror-lbl">LIVE MIRROR (<span class="js-dir-lbl">FRONT</span>)</span>
            <canvas class="wd-canvas js-mirror" width="96" height="128"></canvas>
            <div class="wd-mirror-btns">
              <button type="button" class="wd-sm-btn js-turn">TURN</button>
              <button type="button" class="wd-sm-btn js-rand">RANDOM</button>
            </div>
          </div>
          <div class="wd-controls js-controls"></div>
        </div>
        <div class="wd-footer">
          <button type="button" class="wd-save-btn js-save">SAVE LOOK &amp; WEAR IT!</button>
        </div>
      </div>
    `;
    document.body.appendChild(this.backdrop);

    this.canvasEl = this.backdrop.querySelector('.js-mirror');
    this.dirLblEl = this.backdrop.querySelector('.js-dir-lbl');
    this.controlsEl = this.backdrop.querySelector('.js-controls');

    this.backdrop.querySelector('.wd-close').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
    });
    this.backdrop.addEventListener('pointerdown', (e) => {
      this.backdropDown = e.target === this.backdrop;
    });
    this.backdrop.addEventListener('click', (e) => {
      if (
        this.backdropDown &&
        e.target === this.backdrop &&
        performance.now() - this.openedAt > 380
      ) {
        this.close();
      }
      this.backdropDown = false;
    });

    this.backdrop.querySelector('.js-turn').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.dirIdx = (this.dirIdx + 1) % 4;
      this.drawPreview();
    });

    this.backdrop.querySelector('.js-rand').addEventListener('click', () => {
      soundManager.playSfx('interact');
      const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
      const acc = pick(ACC_OPTIONS);
      this.draft = {
        base: pick(STYLE_BASES).id,
        skin: pick(SKIN_OPTIONS).id,
        hair: pick(HAIR_OPTIONS).id,
        outfit: pick(OUTFIT_OPTIONS).id,
        acc: acc.id,
        accColor: acc.color
      };
      this.render();
    });

    this.backdrop.querySelector('.js-save').addEventListener('click', () => {
      soundManager.playSfx('save');
      const finalLook = { ...this.draft };
      this.close();
      if (typeof this.onSaveLook === 'function') {
        this.onSaveLook(finalLook);
      }
    });

    window.addEventListener('keydown', (e) => {
      if (this.isOpen && e.key === 'Escape') {
        e.preventDefault();
        this.close();
      }
    });
  }

  open({ scene, currentAppearance, onSaveLook }) {
    this.init();
    this.scene = scene;
    this.onSaveLook = onSaveLook;
    this.dirIdx = 0;
    this.draft = {
      base: 'player',
      skin: 'default',
      hair: 'default',
      outfit: 'default',
      acc: 'none',
      accColor: '#38bdf8',
      ...(currentAppearance || {})
    };
    this.openedAt = performance.now();
    this.backdropDown = false;
    this.isOpen = true;
    this.backdrop.classList.add('is-open');
    this.render();
  }

  close() {
    this.isOpen = false;
    this.backdrop?.classList.remove('is-open');
  }

  render() {
    this.controlsEl.innerHTML = '';

    const makeSection = (title, items, currentId, onPick) => {
      const sec = document.createElement('div');
      sec.innerHTML = `<div class="wd-group-lbl">${title}</div><div class="wd-chips"></div>`;
      const wrap = sec.querySelector('.wd-chips');
      for (const item of items) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `wd-chip ${currentId === item.id ? 'is-picked' : ''}`;
        btn.innerHTML = `${
          item.swatch ? `<span class="wd-swatch" style="background:${item.swatch}"></span>` : ''
        }<span>${item.label}</span>`;
        btn.addEventListener('click', () => {
          soundManager.playSfx('tap');
          onPick(item);
          this.render();
        });
        wrap.appendChild(btn);
      }
      this.controlsEl.appendChild(sec);
    };

    makeSection('1. BASE CHARACTER', STYLE_BASES, this.draft.base, (item) => {
      this.draft.base = item.id;
    });
    makeSection('2. SKIN TONE', SKIN_OPTIONS, this.draft.skin, (item) => {
      this.draft.skin = item.id;
    });
    makeSection('3. HAIR COLOR', HAIR_OPTIONS, this.draft.hair, (item) => {
      this.draft.hair = item.id;
    });
    makeSection('4. CAMPUS OUTFIT', OUTFIT_OPTIONS, this.draft.outfit, (item) => {
      this.draft.outfit = item.id;
    });
    makeSection('5. ACCESSORY', ACC_OPTIONS, this.draft.acc, (item) => {
      this.draft.acc = item.id;
      this.draft.accColor = item.color;
    });

    this.drawPreview();
  }

  drawPreview() {
    if (!this.scene || !this.canvasEl) return;
    this.dirLblEl.textContent = DIR_NAMES[this.dirIdx];
    const sheet = buildCustomizedCanvas(this.scene, this.draft);
    if (!sheet) return;
    const ctx = this.canvasEl.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, this.canvasEl.width, this.canvasEl.height);
    const col = DIR_COLS[this.dirIdx];
    // Draw 16x32 frame zoomed 4x (64x128) centered horizontally in 96x128 mirror
    ctx.drawImage(sheet, col * 16, 0, 16, 32, 16, 0, 64, 128);
  }
}

export const wardrobeOverlay = new WardrobeOverlay();
