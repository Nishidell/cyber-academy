import Phaser from 'phaser';
import { saveManager } from '../systems/SaveManager.js';
import { soundManager } from '../systems/SoundManager.js';
import { getGuideCardsByIds } from '../data/guide-cards/index.js';
import { touchControls } from '../overlays/TouchControls.js';
import { tutorialOverlay } from '../overlays/TutorialOverlay.js';
import { prologueOverlay } from '../overlays/PrologueOverlay.js';
import { updateChecker, APP_VERSION } from '../systems/UpdateChecker.js';

// Crisp 5x7 Retro GBA Pixel-Art Bitmap Font (100% offline, zero external fonts)
const PIXEL_FONT_5X7 = {
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  B: ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'],
  C: ['.####', '#....', '#....', '#....', '#....', '#....', '.####'],
  D: ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
  F: ['#####', '#....', '#....', '####.', '#....', '#....', '#....'],
  G: ['.####', '#....', '#....', '#.###', '#...#', '#...#', '.####'],
  H: ['#...#', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  I: ['.###.', '..#..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  J: ['..###', '...#.', '...#.', '...#.', '#..#.', '#..#.', '.##..'],
  K: ['#...#', '#..#.', '#.#..', '##...', '#.#..', '#..#.', '#...#'],
  L: ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
  M: ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'],
  N: ['#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#', '#...#'],
  O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
  Q: ['.###.', '#...#', '#...#', '#...#', '#.#.#', '#..#.', '.##.#'],
  R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
  S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'],
  T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
  U: ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  V: ['#...#', '#...#', '#...#', '#...#', '#...#', '.#.#.', '..#..'],
  W: ['#...#', '#...#', '#...#', '#.#.#', '#.#.#', '##.##', '#...#'],
  X: ['#...#', '#...#', '.#.#.', '..#..', '.#.#.', '#...#', '#...#'],
  Y: ['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..', '..#..'],
  Z: ['#####', '....#', '...#.', '..#..', '.#...', '#....', '#####'],
  0: ['.###.', '#..##', '#.#.#', '#.#.#', '##..#', '#...#', '.###.'],
  1: ['..#..', '.##..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  2: ['.###.', '#...#', '....#', '..##.', '.#...', '#....', '#####'],
  3: ['####.', '....#', '....#', '.###.', '....#', '....#', '####.'],
  4: ['#...#', '#...#', '#...#', '#####', '....#', '....#', '....#'],
  5: ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
  6: ['.###.', '#....', '####.', '#...#', '#...#', '#...#', '.###.'],
  7: ['#####', '....#', '...#.', '..#..', '.#...', '.#...', '.#...'],
  8: ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'],
  9: ['.###.', '#...#', '#...#', '.####', '....#', '...#.', '.##..'],
  ':': ['.....', '..#..', '..#..', '.....', '..#..', '..#..', '.....'],
  '/': ['....#', '...#.', '...#.', '..#..', '.#...', '.#...', '#....'],
  '|': ['..#..', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
  '+': ['.....', '..#..', '..#..', '#####', '..#..', '..#..', '.....'],
  '?': ['.###.', '#...#', '...#.', '..#..', '..#..', '.....', '..#..'],
  '>': ['#....', '.#...', '..#..', '...#.', '..#..', '.#...', '#....'],
  '!': ['..#..', '..#..', '..#..', '..#..', '..#..', '.....', '..#..'],
  '-': ['.....', '.....', '.....', '#####', '.....', '.....', '.....'],
  '.': ['.....', '.....', '.....', '.....', '.....', '.....', '..#..'],
  '&': ['.##..', '#..#.', '.##..', '.#.#.', '#..#.', '#..#.', '.##.#'],
  ' ': ['.....', '.....', '.....', '.....', '.....', '.....', '.....']
};

function drawPixelGlyph(ctx, ch, ox, oy, scale, colorFn) {
  const glyph = PIXEL_FONT_5X7[ch] || PIXEL_FONT_5X7[' '];
  for (let r = 0; r < 7; r += 1) {
    const rowStr = glyph[r];
    for (let c = 0; c < 5; c += 1) {
      if (rowStr[c] !== '#') continue;
      ctx.fillStyle = typeof colorFn === 'function' ? colorFn(r, c) : colorFn;
      ctx.fillRect(ox + c * scale, oy + r * scale, scale, scale);
    }
  }
}

function measurePixelText(text, scale = 1, gap = 1) {
  let w = 0;
  const upper = String(text || '').toUpperCase();
  for (let i = 0; i < upper.length; i += 1) {
    const ch = upper[i];
    const cw = ch === ' ' ? 3 * scale : 5 * scale;
    w += cw + (i < upper.length - 1 ? gap * scale : 0);
  }
  return w;
}

function drawPixelTextLine(ctx, text, x, y, scale = 1, color = '#f8fafc', shadowColor = null, gap = 1) {
  const upper = String(text || '').toUpperCase();
  let cx = x;
  for (let i = 0; i < upper.length; i += 1) {
    const ch = upper[i];
    if (ch !== ' ') {
      if (shadowColor) {
        drawPixelGlyph(ctx, ch, cx, y + scale, scale, shadowColor);
      }
      drawPixelGlyph(ctx, ch, cx, y, scale, color);
      cx += (5 + gap) * scale;
    } else {
      cx += (3 + gap) * scale;
    }
  }
}

// Renders crisp integer-pixel text onto a <canvas> element for buttons & badges
function renderPixelLabelCanvas(canvas, text, { scale = 2, color = '#f8fafc', shadow = '#040b18', gap = 1 } = {}) {
  if (!canvas) return;
  const upper = String(text || '').toUpperCase();
  const w = Math.max(8, measurePixelText(upper, scale, gap));
  const h = 7 * scale + (shadow ? scale : 0);
  canvas.width = w;
  canvas.height = h;
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, w, h);
  drawPixelTextLine(ctx, upper, 0, 0, scale, color, shadow, gap);
}

const TITLE_SCREEN_CSS = `
.title-overlay,
.title-overlay * {
  box-sizing: border-box;
}
.title-overlay {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 14px 12px 18px;
  background: linear-gradient(
    to bottom,
    rgba(4, 10, 24, 0.52) 0%,
    rgba(4, 10, 24, 0.14) 44%,
    rgba(4, 10, 24, 0.7) 100%
  );
  font-family: monospace;
  text-align: center;
  user-select: none;
}
.title-overlay::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(
    to bottom,
    rgba(6, 13, 25, 0) 0px,
    rgba(6, 13, 25, 0) 3px,
    rgba(6, 13, 25, 0.08) 4px
  );
}
.title-hero {
  position: relative;
  z-index: 1;
  width: min(560px, 95vw);
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 2px;
}
.title-pixel-logo {
  width: min(520px, 94vw);
  height: auto;
  max-height: 44vh;
  object-fit: contain;
  display: block;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  filter: drop-shadow(0 6px 14px rgba(2, 6, 23, 0.88));
}
.title-menu-stack {
  position: relative;
  z-index: 1;
  width: min(520px, 95vw);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
/* Stepped 8-bit Pixel Status Pill (zero smooth rounding) */
.title-status-strip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: rgba(6, 13, 25, 0.86);
  border: 2px solid #2b4c7e;
  box-shadow:
    0 3px 0 0 #040b18,
    inset 0 2px 0 rgba(56, 189, 248, 0.16);
}
.title-save-dot {
  width: 7px;
  height: 7px;
  background: #4ade80;
  box-shadow: 0 0 6px #4ade80;
  flex-shrink: 0;
}
.title-cta-wrap {
  width: min(296px, 84vw);
}
.title-secondary-row {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  width: 100%;
}
/* Authentic Stepped 8-Bit Pixel-Art Buttons (zero rounded corners, hard pixel shadows!) */
.title-px-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 0;
  cursor: pointer;
  outline: none;
  transition: transform 70ms steps(2), filter 100ms ease;
}
.title-px-btn:active {
  transform: translateY(3px);
}
.title-px-btn.is-primary {
  width: 100%;
  min-height: 44px;
  padding: 10px 18px;
  background: #4ade80;
  border: 2px solid #040b18;
  box-shadow:
    inset 0 3px 0 #86efac,
    inset 0 -3px 0 #16a34a,
    0 4px 0 0 #040b18,
    0 0 18px rgba(74, 222, 128, 0.45);
}
.title-px-btn.is-primary:hover {
  filter: brightness(1.06);
}
.title-px-btn.is-primary:active {
  box-shadow:
    inset 0 2px 0 #86efac,
    0 1px 0 0 #040b18;
}
.title-px-btn.is-ghost {
  min-height: 36px;
  padding: 8px 13px;
  background: rgba(11, 20, 38, 0.9);
  border: 2px solid #38bdf8;
  box-shadow:
    inset 0 2px 0 rgba(125, 211, 252, 0.25),
    inset 0 -2px 0 rgba(4, 11, 24, 0.65),
    0 4px 0 0 #040b18;
}
.title-px-btn.is-ghost:hover {
  background: rgba(19, 34, 59, 0.96);
  border-color: #7dd3fc;
}
.title-px-btn.is-ghost:active {
  box-shadow: 0 1px 0 0 #040b18;
}
.title-px-btn.is-gold {
  min-height: 36px;
  padding: 8px 13px;
  background: rgba(11, 20, 38, 0.9);
  border: 2px solid #facc15;
  box-shadow:
    inset 0 2px 0 rgba(254, 240, 138, 0.24),
    inset 0 -2px 0 rgba(4, 11, 24, 0.65),
    0 4px 0 0 #040b18;
}
.title-px-btn.is-gold:hover {
  background: rgba(34, 28, 12, 0.94);
}
.title-px-btn.is-gold:active {
  box-shadow: 0 1px 0 0 #040b18;
}
.px-label {
  display: block;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  pointer-events: none;
}
.title-px-btn svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  shape-rendering: crispEdges;
}
@media (max-height: 440px) {
  .title-overlay {
    padding: 7px 10px 10px;
  }
  .title-pixel-logo {
    width: min(410px, 80vw);
    max-height: 45vh;
  }
  .title-menu-stack {
    gap: 6px;
  }
  .title-status-strip {
    padding: 4px 9px;
  }
  .title-px-btn.is-primary {
    min-height: 36px;
    padding: 7px 14px;
  }
  .title-px-btn.is-ghost,
  .title-px-btn.is-gold {
    min-height: 31px;
    padding: 6px 10px;
  }
}
.title-ver-tag {
  position: absolute;
  right: 10px;
  bottom: 7px;
  z-index: 2;
  padding: 3px 6px;
  background: rgba(6, 13, 25, 0.76);
  border: 1px solid #2b4c7e;
  opacity: 0.9;
}
.title-upd-pill {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 3;
  display: none;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  background: #facc15;
  border: 2px solid #040b18;
  box-shadow:
    inset 0 2px 0 #fef08a,
    inset 0 -2px 0 #ca8a04,
    0 3px 0 0 #040b18;
  cursor: pointer;
}
.title-upd-pill.is-visible {
  display: inline-flex;
}
.title-upd-pill:active {
  transform: translateY(2px);
}
.title-upd-modal {
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(4, 8, 16, 0.86);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 12px;
  font-family: monospace;
}
.title-upd-modal.is-open {
  display: flex;
}
.title-upd-box {
  width: min(440px, 94vw);
  background: #060d19;
  border: 2px solid #38bdf8;
  box-shadow:
    0 0 0 3px #1e293b,
    0 18px 40px rgba(0, 0, 0, 0.9);
  padding: 14px 16px;
  text-align: left;
  color: #e2e8f0;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.title-upd-head {
  font-size: 12px;
  font-weight: 900;
  color: #facc15;
  letter-spacing: 0.7px;
}
.title-upd-vers {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #0f172a;
  border: 1px solid #2b4c7e;
  padding: 6px 9px;
  font-size: 10.5px;
  font-weight: 800;
}
.title-upd-notes {
  background: #0b1426;
  border: 1px solid #1e3a5f;
  padding: 8px 10px;
  font-size: 10px;
  line-height: 1.45;
  color: #cbd5e1;
  white-space: pre-wrap;
  max-height: 110px;
  overflow-y: auto;
}
.title-upd-tip {
  font-size: 9.5px;
  color: #86efac;
  line-height: 1.38;
}
.title-upd-actions {
  display: flex;
  gap: 8px;
}
.title-upd-dl {
  flex: 1;
  font-family: monospace;
  font-size: 11px;
  font-weight: 900;
  color: #052e16;
  background: #4ade80;
  border: 2px solid #040b18;
  box-shadow: 0 3px 0 0 #040b18;
  padding: 8px 12px;
  cursor: pointer;
}
.title-upd-close {
  font-family: monospace;
  font-size: 10.5px;
  font-weight: 900;
  color: #cbd5e1;
  background: #0f172a;
  border: 2px solid #2b4c7e;
  padding: 8px 12px;
  cursor: pointer;
}
`;

export class TitleScene extends Phaser.Scene {
  constructor() {
    super('TitleScene');
    this.overlayEl = null;
    this.logoCanvas = null;
    this.lastPulsePhase = -1;
    this.confirmNewGame = false;
  }

  create() {
    touchControls.init();
    touchControls.setGameplayHudVisible(false);
    soundManager.setOutdoorAmbience(false);
    soundManager.playBgm();

    this.buildAnimatedBackdrop();
    this.buildOverlayUi();

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.removeOverlayUi();
    });
  }

  buildAnimatedBackdrop() {
    const map = this.make.tilemap({ key: 'campus_quad' });
    const tilesets = map.tilesets
      .map((ts) => map.addTilesetImage(ts.name, ts.name))
      .filter(Boolean);

    ['ground', 'walls', 'floor_decor', 'furniture'].forEach((name, idx) => {
      if (map.getLayer(name)) {
        map.createLayer(name, tilesets, 0, 0)?.setDepth(idx);
      }
    });

    const objLayer = map.getObjectLayer('objects');
    if (objLayer) {
      for (const obj of objLayer.objects) {
        if (obj.type !== 'nature') continue;
        const props = {};
        for (const p of obj.properties || []) props[p.name] = p.value;
        const key = props.key === 'hf_oak_rustle' ? 'hf_oak_rustle' : props.key;
        if (!key || !this.textures.exists(key)) continue;
        const ax = props.anchorX ?? 8;
        const ay = props.anchorY ?? 8;
        this.add
          .image(obj.x - ax, obj.y - ay, key, 0)
          .setOrigin(0, 0)
          .setDepth(props.flat ? 4 : 100 + obj.y);
      }
    }

    this.mapWidth = map.widthInPixels;
    this.mapHeight = map.heightInPixels;
    this.cameras.main.setBounds(0, 0, this.mapWidth, this.mapHeight);
    this.cameras.main.centerOn(this.mapWidth / 2, this.mapHeight * 0.56);
    this.cameras.main.fadeIn(260, 20, 24, 36);
  }

  update(time) {
    const maxOffset = Math.max(20, (this.mapWidth - this.scale.width) / 2);
    const cx = this.mapWidth / 2 + Math.sin(time / 4800) * Math.min(72, maxOffset);
    this.cameras.main.centerOn(cx, this.mapHeight * 0.56);

    // Subtle 4-step pixel animation for circuit nodes & shield sparkle on the arched logo!
    const pulsePhase = Math.floor(time / 380) % 4;
    if (this.logoCanvas && pulsePhase !== this.lastPulsePhase) {
      this.lastPulsePhase = pulsePhase;
      this.drawPixelArchLogo(this.logoCanvas, pulsePhase);
    }
  }

  // Draws the frameless arched GBA pixel-art cyber logo onto a crisp 224x86 integer pixel canvas!
  drawPixelArchLogo(canvas, pulsePhase = 0) {
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const midX = Math.floor(W / 2);

    // 1. Stepped 45-degree Pixel Circuit Traces radiating symmetrically from the Shield Crest
    const traceCol = '#38bdf8';
    const nodeLit = pulsePhase % 2 === 0 ? '#4ade80' : '#7dd3fc';
    const nodeAlt = pulsePhase % 2 === 1 ? '#4ade80' : '#38bdf8';

    // Dark pixel backing behind traces for readability over sunlit trees
    ctx.fillStyle = '#040b18';
    ctx.fillRect(26, 20, 40, 4);
    ctx.fillRect(64, 14, 34, 4);
    ctx.fillRect(158, 20, 40, 4);
    ctx.fillRect(126, 14, 34, 4);

    // Left stepped trace
    ctx.fillStyle = traceCol;
    ctx.fillRect(28, 21, 36, 2);
    ctx.fillRect(62, 19, 4, 2);
    ctx.fillRect(64, 17, 4, 2);
    ctx.fillRect(66, 15, 32, 2);
    // Right stepped trace
    ctx.fillRect(160, 21, 36, 2);
    ctx.fillRect(158, 19, 4, 2);
    ctx.fillRect(156, 17, 4, 2);
    ctx.fillRect(126, 15, 32, 2);

    // Blinking square pixel circuit nodes
    const drawNode = (nx, ny, col) => {
      ctx.fillStyle = '#040b18';
      ctx.fillRect(nx - 1, ny - 1, 6, 6);
      ctx.fillStyle = col;
      ctx.fillRect(nx, ny, 4, 4);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(nx, ny, 1, 1);
    };
    drawNode(24, 20, nodeLit);
    drawNode(64, 14, nodeAlt);
    drawNode(156, 14, nodeAlt);
    drawNode(196, 20, nodeLit);

    // 2. Pixel-Art Blue Shield Cyber Crest at Top Center (x: midX - 11 .. midX + 11, y: 3..25)
    const sx = midX - 10;
    const sy = 4;
    // Hard 1px dark outline silhouette
    ctx.fillStyle = '#040b18';
    ctx.fillRect(sx + 2, sy - 1, 16, 2);
    ctx.fillRect(sx, sy + 1, 20, 12);
    ctx.fillRect(sx + 2, sy + 13, 16, 3);
    ctx.fillRect(sx + 4, sy + 16, 12, 3);
    ctx.fillRect(sx + 7, sy + 19, 6, 2);
    // Bright cyan shield outer plate
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(sx + 2, sy + 1, 16, 11);
    ctx.fillRect(sx + 4, sy + 12, 12, 3);
    ctx.fillRect(sx + 6, sy + 15, 8, 3);
    ctx.fillRect(sx + 8, sy + 18, 4, 1);
    // Dark navy inner core
    ctx.fillStyle = '#0c1c36';
    ctx.fillRect(sx + 4, sy + 3, 12, 8);
    ctx.fillRect(sx + 6, sy + 11, 8, 3);
    ctx.fillRect(sx + 8, sy + 14, 4, 2);
    // Bright top-left pixel specular gleam
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(sx + 3, sy + 2, 4, 1);
    ctx.fillRect(sx + 3, sy + 3, 1, 3);
    // Crisp emerald pixel checkmark inside shield
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(sx + 6, sy + 8, 2, 2);
    ctx.fillRect(sx + 8, sy + 10, 2, 2);
    ctx.fillRect(sx + 10, sy + 8, 2, 2);
    ctx.fillRect(sx + 12, sy + 6, 2, 2);

    // 3. Arched Chunky 2x Pixel-Art Title: "CYBER ACADEMY"
    const titleStr = 'CYBER ACADEMY';
    const scale = 2;
    const charW = 5 * scale; // 10px
    const step = 12; // 10px glyph + 2px spacing
    const spaceStep = 8;

    // Precompute exact horizontal widths so the arch is perfectly symmetric!
    const positions = [];
    let cursor = 0;
    for (let i = 0; i < titleStr.length; i += 1) {
      const ch = titleStr[i];
      positions.push({ ch, x: cursor });
      cursor += ch === ' ' ? spaceStep : step;
    }
    const totalW = cursor - 2;
    const startX = Math.floor((W - totalW) / 2);
    const baseTopY = 30;
    const archDepth = 12; // Outer letters drop 12px along a crisp pixel arch!

    for (const item of positions) {
      if (item.ch === ' ') continue;
      const gx = startX + item.x;
      const centerX = gx + charW / 2;
      const norm = (centerX - midX) / (totalW / 2); // -1 .. +1
      const gy = baseTopY + Math.round(archDepth * norm * norm);

      // Pass A: Thick 2px dark navy outline + hard 3D bottom drop shadow
      const outlineOffsets = [
        [-2, 0], [2, 0], [0, -2], [0, 2],
        [-2, -2], [2, -2], [-2, 2], [2, 2],
        [-2, 4], [0, 4], [2, 4]
      ];
      for (const [ox, oy] of outlineOffsets) {
        drawPixelGlyph(ctx, item.ch, gx + ox, gy + oy, scale, '#040b18');
      }

      // Pass B: Deep steel-blue 3D pixel extrusion block
      drawPixelGlyph(ctx, item.ch, gx, gy + 2, scale, '#0c3562');

      // Pass C: Multi-band cyber-metallic pixel fill (white top -> sky -> electric cyan -> deep blue)
      drawPixelGlyph(ctx, item.ch, gx, gy, scale, (row) => {
        if (row <= 1) return '#f8fafc';
        if (row === 2) return '#bae6fd';
        if (row <= 4) return '#38bdf8';
        return '#0ea5e9';
      });
    }

    // Subtle animated pixel sparkles flanking the arched title!
    const drawSparkle = (px, py, active) => {
      if (!active) return;
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(px, py - 2, 1, 5);
      ctx.fillRect(px - 2, py, 5, 1);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(px, py, 1, 1);
    };
    drawSparkle(24, 38, pulsePhase === 0 || pulsePhase === 1);
    drawSparkle(200, 38, pulsePhase === 2 || pulsePhase === 3);
    drawSparkle(midX, 27, pulsePhase === 1 || pulsePhase === 3);

    // 4. Stepped Pixel-Art Subtitle Banner: "THE BADGE TRIAL"
    const subText = 'THE BADGE TRIAL';
    const subW = measurePixelText(subText, 1, 1);
    const barW = subW + 26;
    const barX = Math.floor((W - barW) / 2);
    const barY = 66;
    const barH = 15;

    // Stepped pixel border box
    ctx.fillStyle = '#040b18';
    ctx.fillRect(barX - 1, barY + 1, barW + 2, barH - 2);
    ctx.fillRect(barX + 1, barY - 1, barW - 2, barH + 2);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(barX, barY + 1, barW, barH - 2);
    ctx.fillRect(barX + 1, barY, barW - 2, barH);
    ctx.fillStyle = '#081428';
    ctx.fillRect(barX + 1, barY + 1, barW - 2, barH - 2);
    // Emerald pixel diamond end-caps
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(barX + 5, barY + 6, 3, 3);
    ctx.fillRect(barX + barW - 8, barY + 6, 3, 3);

    drawPixelTextLine(
      ctx,
      subText,
      Math.floor((W - subW) / 2),
      barY + 4,
      1,
      '#bae6fd',
      '#040b18',
      1
    );
  }

  buildOverlayUi() {
    this.removeOverlayUi();

    let styleEl = document.getElementById('title-screen-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'title-screen-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = TITLE_SCREEN_CSS;

    const { isNew, data } = saveManager.load();
    this.hasSave = !isNew;
    this.savedData = data;
    this.confirmNewGame = false;

    const mapLabels = {
      dorm_room: 'CADET DORM',
      campus_quad: 'CAMPUS QUAD',
      orientation_hall: 'ACADEMIC 1F',
      academic_2f: 'ACADEMIC 2F',
      academic_3f: 'ACADEMIC 3F',
      cafe_linux_lab: 'DEPT 2 CAFE',
      cafe_2f: 'CAFE 2F',
      south_campus: 'SOUTH PLAZA',
      arcade_merch_wing: 'DEPT 3 ARCADE',
      ai_robotics_studio: 'DEPT 4 AI 1F',
      ai_studio_2f: 'DEPT 4 AI 2F',
      forensics_tower: 'DEPT 5 TOWER',
      forensics_2f: 'DEPT 5 2F',
      soc_command: 'DEPT 6 SOC',
      soc_2f: 'SOC HALL 2F'
    };
    const locLabel = mapLabels[data.player.currentMap] || 'CADET DORM';
    const sealsCount = data.progress.earnedSeals.length;
    const rawName = (data.player.name || 'Cadet').trim();
    const cadetLabel =
      rawName.toUpperCase() === 'CADET' ? 'CADET' : `CADET ${rawName.toUpperCase()}`;
    const statusText = `${cadetLabel} | ${sealsCount}/6 SEALS | ${locLabel}`;
    const isNarrow = window.innerWidth < 480;
    const ctaScale = 2;
    const subScale = isNarrow ? 1 : 2;
    const statusScale = window.innerWidth < 560 ? 1 : 2;

    const el = document.createElement('div');
    el.className = 'title-overlay';
    el.innerHTML = `
      <button type="button" class="title-upd-pill js-upd-pill" aria-label="New Update Available">
        <canvas class="px-label js-upd-lbl"></canvas>
      </button>

      <header class="title-hero" aria-label="Cyber Academy Title">
        <canvas class="title-pixel-logo js-logo" width="224" height="86" role="img" aria-label="Cyber Academy - The Badge Trial"></canvas>
      </header>

      <nav class="title-menu-stack" aria-label="Main Menu">
        ${
          this.hasSave
            ? `<div class="title-status-strip" aria-label="${statusText}">
                 <span class="title-save-dot" aria-hidden="true"></span>
                 <canvas class="px-label js-status-lbl"></canvas>
               </div>
               <div class="title-cta-wrap">
                 <button type="button" class="title-px-btn is-primary js-continue" aria-label="Continue Trial">
                   <svg viewBox="0 0 16 16" fill="#040b18" aria-hidden="true"><path d="M4 2H6V4H8V6H10V7H12V9H10V10H8V12H6V14H4V2Z"/></svg>
                   <canvas class="px-label js-cont-lbl"></canvas>
                 </button>
               </div>`
            : `<div class="title-cta-wrap">
                 <button type="button" class="title-px-btn is-primary js-new" aria-label="Start Trial">
                   <svg viewBox="0 0 16 16" fill="#040b18" aria-hidden="true"><path d="M4 2H6V4H8V6H10V7H12V9H10V10H8V12H6V14H4V2Z"/></svg>
                   <canvas class="px-label js-new-lbl"></canvas>
                 </button>
               </div>`
        }

        <div class="title-secondary-row">
          ${
            this.hasSave
              ? `<button type="button" class="title-px-btn is-ghost js-new" aria-label="New Game">
                   <svg viewBox="0 0 16 16" fill="#38bdf8" aria-hidden="true"><path d="M7 2H9V7H14V9H9V14H7V9H2V7H7V2Z"/></svg>
                   <canvas class="px-label js-new-lbl"></canvas>
                 </button>`
              : ''
          }
          <button type="button" class="title-px-btn is-gold js-howto" aria-label="How to Play">
            <svg viewBox="0 0 16 16" fill="#facc15" aria-hidden="true">
              <path d="M5 2H11V4H13V7H11V9H9V10H7V8H9V6H11V4H5V6H3V4H5V2ZM7 12H9V14H7V12Z"/>
            </svg>
            <canvas class="px-label js-howto-lbl"></canvas>
          </button>
          <button type="button" class="title-px-btn is-ghost js-sound" aria-label="Toggle Sound">
            <svg class="js-snd-on" viewBox="0 0 16 16" fill="#38bdf8" aria-hidden="true">
              <path d="M2 6H5V4H7V2H9V14H7V12H5V10H2V6ZM11 5H13V11H11V5ZM14 3H16V13H14V3Z"/>
            </svg>
            <svg class="js-snd-off" viewBox="0 0 16 16" fill="#94a3b8" style="display:none;" aria-hidden="true">
              <path d="M2 6H5V4H7V2H9V14H7V12H5V10H2V6ZM11 5H13V7H15V5H16V7H14V9H16V11H15V9H13V11H11V9H13V7H11V5Z"/>
            </svg>
            <canvas class="px-label js-snd-lbl"></canvas>
          </button>
        </div>
      </nav>

      <div class="title-ver-tag" aria-label="Version ${APP_VERSION}">
        <canvas class="px-label js-ver-lbl"></canvas>
      </div>

      <div class="title-upd-modal js-upd-modal" role="dialog" aria-modal="true" aria-label="App Update">
        <div class="title-upd-box">
          <div class="title-upd-head">NEW UPDATE AVAILABLE!</div>
          <div class="title-upd-vers">
            <span style="color:#94a3b8;">INSTALLED: v${APP_VERSION}</span>
            <span class="js-upd-latest" style="color:#4ade80;">LATEST: v${APP_VERSION}</span>
          </div>
          <div class="title-upd-notes js-upd-notes"></div>
          <div class="title-upd-tip">Signed release APK installs right over your current app - no uninstall needed and your local save stays intact!</div>
          <div class="title-upd-actions">
            <button type="button" class="title-upd-dl js-upd-dl">DOWNLOAD APK</button>
            <button type="button" class="title-upd-close js-upd-close">LATER</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(el);
    this.overlayEl = el;
    this.logoCanvas = el.querySelector('.js-logo');
    this.lastPulsePhase = -1;
    this.drawPixelArchLogo(this.logoCanvas, 0);

    // Draw crisp pixel-art bitmap text onto every menu button & status strip!
    if (this.hasSave) {
      renderPixelLabelCanvas(el.querySelector('.js-status-lbl'), statusText, {
        scale: statusScale,
        color: '#e2e8f0',
        shadow: '#040b18',
        gap: 1
      });
      renderPixelLabelCanvas(el.querySelector('.js-cont-lbl'), 'CONTINUE', {
        scale: ctaScale,
        color: '#040b18',
        shadow: null,
        gap: 1
      });
      renderPixelLabelCanvas(el.querySelector('.js-new-lbl'), 'NEW GAME', {
        scale: subScale,
        color: '#f8fafc',
        shadow: '#040b18',
        gap: 1
      });
    } else {
      renderPixelLabelCanvas(el.querySelector('.js-new-lbl'), 'START TRIAL', {
        scale: ctaScale,
        color: '#040b18',
        shadow: null,
        gap: 1
      });
    }

    renderPixelLabelCanvas(el.querySelector('.js-howto-lbl'), 'HOW TO PLAY', {
      scale: subScale,
      color: '#fde047',
      shadow: '#040b18',
      gap: 1
    });

    renderPixelLabelCanvas(el.querySelector('.js-ver-lbl'), `V${APP_VERSION}`, {
      scale: 1,
      color: '#7dd3fc',
      shadow: '#040b18',
      gap: 1
    });

    // Silent offline-safe background update check (lights up top-right pill ONLY when newer GitHub Release exists!)
    const updPill = el.querySelector('.js-upd-pill');
    const updLbl = el.querySelector('.js-upd-lbl');
    const updModal = el.querySelector('.js-upd-modal');
    const updLatestEl = el.querySelector('.js-upd-latest');
    const updNotesEl = el.querySelector('.js-upd-notes');
    let latestUpdateInfo = null;

    updPill.addEventListener('click', () => {
      if (!latestUpdateInfo) return;
      soundManager.playSfx('interact');
      updLatestEl.textContent = `LATEST: v${latestUpdateInfo.latestVersion}`;
      updNotesEl.textContent = latestUpdateInfo.notes;
      updModal.classList.add('is-open');
    });
    el.querySelector('.js-upd-close').addEventListener('click', () => {
      soundManager.playSfx('tap');
      updModal.classList.remove('is-open');
    });
    el.querySelector('.js-upd-dl').addEventListener('click', () => {
      soundManager.playSfx('interact');
      if (latestUpdateInfo?.downloadUrl) {
        updateChecker.openDownload(latestUpdateInfo.downloadUrl);
      }
    });

    updateChecker.check().then((res) => {
      if (!this.overlayEl || res?.status !== 'update_available') return;
      latestUpdateInfo = res;
      renderPixelLabelCanvas(updLbl, `UPDATE V${res.latestVersion}!`, {
        scale: 1,
        color: '#040b18',
        shadow: null,
        gap: 1
      });
      updPill.classList.add('is-visible');
    });

    const soundBtn = el.querySelector('.js-sound');
    const sndLblCanvas = el.querySelector('.js-snd-lbl');
    const sndOnIcon = el.querySelector('.js-snd-on');
    const sndOffIcon = el.querySelector('.js-snd-off');
    const syncSoundLabel = () => {
      const muted = soundManager.muted;
      renderPixelLabelCanvas(sndLblCanvas, muted ? 'SOUND: OFF' : 'SOUND: ON', {
        scale: subScale,
        color: muted ? '#94a3b8' : '#f8fafc',
        shadow: '#040b18',
        gap: 1
      });
      sndOnIcon.style.display = muted ? 'none' : 'block';
      sndOffIcon.style.display = muted ? 'block' : 'none';
    };
    syncSoundLabel();

    soundBtn.addEventListener('click', () => {
      soundManager.toggleMute();
      syncSoundLabel();
    });

    el.querySelector('.js-howto').addEventListener('click', () => {
      soundManager.playSfx('tap');
      tutorialOverlay.open();
    });

    const continueBtn = el.querySelector('.js-continue');
    if (continueBtn) {
      continueBtn.addEventListener('click', () => {
        soundManager.playSfx('interact');
        this.launchFromSave(this.savedData);
      });
    }

    const newBtn = el.querySelector('.js-new');
    const newLblCanvas = el.querySelector('.js-new-lbl');
    newBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      if (this.hasSave && !this.confirmNewGame) {
        this.confirmNewGame = true;
        renderPixelLabelCanvas(newLblCanvas, 'TAP TO RESET', {
          scale: subScale,
          color: '#fecaca',
          shadow: '#040b18',
          gap: 1
        });
        newBtn.style.borderColor = '#ef4444';
        return;
      }
      const fresh = saveManager.reset();
      this.removeOverlayUi();
      prologueOverlay.open({
        scene: this,
        onComplete: ({ name, gender, appearance }) => {
          fresh.player.name = name;
          fresh.player.gender = gender;
          fresh.player.appearance = appearance;
          const saved = saveManager.save(fresh);
          this.hydrateRegistry(saved.ok ? saved.data : fresh);
          soundManager.playSfx('door');
          this.scene.start('WorldScene', {
            mapKey: 'dorm_room',
            spawnName: 'player_spawn'
          });
        }
      });
    });
  }

  hydrateRegistry(data) {
    this.registry.set('storyFlags', data.progress.storyFlags);
    this.registry.set('earnedSeals', data.progress.earnedSeals);
    this.registry.set('completedPuzzles', data.progress.completedPuzzles);
    this.registry.set('journalEntries', data.progress.journalEntries);
    this.registry.set('unlockedGuideCards', data.reviewer.unlockedGuideCards);
    this.registry.set('guideCards', getGuideCardsByIds(data.reviewer.unlockedGuideCards));
    this.registry.set('drillBestTimesMs', data.reviewer.drillBestTimesMs);
    this.registry.set('masteryStars', data.reviewer.masteryStars || {});
    this.registry.set('triviaBestScore', data.reviewer.triviaBestScore || 0);
    this.registry.set('triviaBestStreak', data.reviewer.triviaBestStreak || 0);
    this.registry.set('arcadeScores', {
      flappy: data.reviewer.arcadeScores?.flappy || 0,
      cipherle: data.reviewer.arcadeScores?.cipherle || 0,
      entropy: data.reviewer.arcadeScores?.entropy || 0,
      sweeper: data.reviewer.arcadeScores?.sweeper || 0,
      invaders: data.reviewer.arcadeScores?.invaders || 0,
      chaser: data.reviewer.arcadeScores?.chaser || 0
    });
    this.registry.set('playerName', data.player.name || 'Cadet');
    this.registry.set('playerGender', data.player.gender === 'female' ? 'female' : 'male');
    this.registry.set('playerAppearance', data.player.appearance);
    this.registry.set('savedAt', data.savedAt);
    this.registry.set('saveChecksum', data.checksum);
  }

  launchFromSave(data) {
    this.hydrateRegistry(data);
    this.removeOverlayUi();
    this.scene.start('WorldScene', {
      mapKey: data.player.currentMap,
      savedPosition: {
        x: Math.round(data.player.tileX * 16),
        y: Math.round(data.player.tileY * 16),
        facing: data.player.facing
      }
    });
  }

  removeOverlayUi() {
    this.logoCanvas = null;
    if (this.overlayEl) {
      this.overlayEl.remove();
      this.overlayEl = null;
    }
  }
}
