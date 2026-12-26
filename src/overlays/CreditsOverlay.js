// Standalone Credits & Third-Party Licenses Overlay
// Uses the same 9-sliced Khaki & Rustic Brown RPG parchment container as Cadet Quest Book and Settings
import { soundManager } from '../systems/SoundManager.js';
import { APP_VERSION } from '../systems/UpdateChecker.js';

const UI_DIR = 'assets/ui_folder/rpg_ui';

const CREDITS_CSS = `
.cr-backdrop,
.cr-backdrop * {
  box-sizing: border-box;
}
.cr-backdrop {
  position: fixed;
  inset: 0;
  z-index: 128;
  background: rgba(14, 9, 5, 0.8);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 10px 12px;
  font-family: var(--font-pixel);
  color: #3a1e0c;
}
.cr-backdrop.is-open {
  display: flex;
}
.cr-tome {
  width: min(630px, 96vw);
  max-height: 92vh;
  padding: 6px 8px 8px;
  border-style: solid;
  border-width: 14px;
  border-image-source: url('${UI_DIR}/panel_brown_frame.png');
  border-image-slice: 8 fill;
  border-image-width: 16px;
  border-image-repeat: stretch;
  image-rendering: pixelated;
  filter: drop-shadow(0 16px 32px rgba(2, 6, 23, 0.85));
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.cr-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 4px;
  flex-shrink: 0;
}
.cr-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.cr-title {
  font-family: var(--font-pixel-head);
  font-size: 12px;
  font-weight: 700;
  color: #fef3c7;
  letter-spacing: 0.5px;
  text-shadow:
    -1.5px 0 0 #2b1507,
     1.5px 0 0 #2b1507,
     0 -1.5px 0 #2b1507,
     0  1.5px 0 #2b1507;
}
.cr-ver-pill {
  padding: 2px 9px 3px;
  border-style: solid;
  border-width: 4px;
  border-image-source: url('${UI_DIR}/btn_pill_tan.png');
  border-image-slice: 5 fill;
  border-image-width: 6px;
  border-image-repeat: stretch;
  font-family: var(--font-code);
  font-size: 9px;
  font-weight: 800;
  color: #3a1e0c;
  white-space: nowrap;
}
.cr-close-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  padding: 0;
  background: transparent;
  border: none;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.1s ease;
}
.cr-close-btn:hover {
  transform: scale(1.1);
}
.cr-close-btn:active {
  transform: translateY(1px) scale(0.95);
}
.cr-close-btn img {
  width: 24px;
  height: 24px;
  image-rendering: pixelated;
  filter: drop-shadow(0 2px 0 #2b1507);
}
.cr-body {
  padding: 9px 10px;
  border-style: solid;
  border-width: 8px;
  border-image-source: url('${UI_DIR}/panel_khaki_flat.png');
  border-image-slice: 6 fill;
  border-image-width: 10px;
  border-image-repeat: stretch;
  overflow-y: auto;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  scrollbar-width: thin;
  scrollbar-color: #8b5428 #f7dfc2;
}
.cr-hero {
  padding: 7px 10px 10px;
  border-style: solid;
  border-width: 7px 7px 10px 7px;
  border-image-source: url('${UI_DIR}/panel_khaki_3d.png');
  border-image-slice: 7 7 10 7 fill;
  border-image-width: 9px 9px 13px 9px;
  border-image-repeat: stretch;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.cr-hero-kicker {
  font-family: var(--font-pixel-head);
  font-size: 8.5px;
  font-weight: 700;
  color: #8c4412;
  letter-spacing: 0.5px;
}
.cr-hero-title {
  font-size: 13.5px;
  font-weight: 900;
  color: #2b1405;
}
.cr-hero-sub {
  font-size: 10.8px;
  font-weight: 600;
  color: #593216;
  line-height: 1.35;
}
.cr-sec-label {
  font-family: var(--font-pixel-head);
  font-size: 9px;
  font-weight: 700;
  color: #6b3814;
  letter-spacing: 0.6px;
  padding-top: 2px;
  border-bottom: 2px dashed rgba(139, 84, 40, 0.35);
  padding-bottom: 2px;
}
.cr-card {
  padding: 7px 9px;
  border-style: solid;
  border-width: 6px;
  border-image-source: url('${UI_DIR}/panel_tan_flat.png');
  border-image-slice: 6 fill;
  border-image-width: 8px;
  border-image-repeat: stretch;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.cr-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.cr-card-name {
  font-size: 11.5px;
  font-weight: 900;
  color: #2b1405;
}
.cr-badge {
  font-family: var(--font-code);
  font-size: 8.2px;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 4px;
  border: 1.5px solid #7c4a26;
  background: #e6c9a2;
  color: #4f2a10;
  white-space: nowrap;
}
.cr-badge.is-pending {
  background: #fef08a;
  border-color: #b45309;
  color: #451a03;
}
.cr-card-desc {
  font-size: 10.2px;
  font-weight: 600;
  color: #4a2912;
  line-height: 1.35;
}
.cr-card-meta {
  font-family: var(--font-code);
  font-size: 8.5px;
  font-weight: 700;
  color: #6b3814;
}
.cr-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 0 4px;
  flex-shrink: 0;
}
.cr-foot-hint {
  font-size: 9.5px;
  font-weight: 700;
  color: #fef3c7;
  text-shadow: 1px 1px 0 #2b1507;
}
.cr-foot-btn {
  font-family: var(--font-pixel-head);
  font-size: 9.5px;
  font-weight: 700;
  color: #2b1405;
  background: transparent;
  padding: 4px 14px 7px;
  border-style: solid;
  border-width: 6px 7px 9px 7px;
  border-image-source: url('${UI_DIR}/btn_khaki_3d.png');
  border-image-slice: 6 7 10 7 fill;
  border-image-width: 8px 9px 12px 9px;
  border-image-repeat: stretch;
  cursor: pointer;
}
.cr-foot-btn:hover {
  filter: brightness(1.06);
}
.cr-foot-btn:active {
  transform: translateY(1px);
}
@media (max-height: 540px) {
  .cr-backdrop { padding: 4px 6px; }
  .cr-tome {
    width: min(720px, 98vw);
    height: calc(100dvh - 8px);
    max-height: calc(100dvh - 8px);
    border-width: 10px;
    border-image-width: 12px;
    padding: 3px 6px 5px;
    gap: 4px;
  }
  .cr-title { font-size: 10px; }
  .cr-close-btn { width: 24px; height: 24px; }
  .cr-close-btn img { width: 20px; height: 20px; }
  .cr-body { padding: 6px 7px; gap: 5px; }
  .cr-hero { padding: 5px 8px 7px; }
  .cr-hero-title { font-size: 11.5px; }
  .cr-hero-sub { font-size: 9.5px; }
  .cr-card { padding: 5px 7px; }
  .cr-card-name { font-size: 10.5px; }
  .cr-card-desc { font-size: 9.2px; }
  .cr-foot-hint { font-size: 8.5px; }
  .cr-foot-btn { padding: 2px 10px 5px; font-size: 8.5px; }
}
`;

class CreditsOverlay {
  constructor() {
    this.isOpen = false;
    this.initialized = false;
    this.onBack = null;
    this.openedAt = 0;
    this.backdropDown = false;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('credits-overlay-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'credits-overlay-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = CREDITS_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'cr-backdrop';
    this.backdrop.innerHTML = `
      <div class="cr-tome" role="dialog" aria-modal="true" aria-label="Credits and Attributions">
        <div class="cr-header">
          <div class="cr-title-wrap">
            <span class="cr-title">CREDITS &amp; LICENSES</span>
            <span class="cr-ver-pill">v${APP_VERSION}</span>
          </div>
          <button type="button" class="cr-close-btn js-cr-close" title="Close Credits" aria-label="Close Credits">
            <img src="${UI_DIR}/icon_close.png" alt="Close" draggable="false" />
          </button>
        </div>
        <div class="cr-body">
          <div class="cr-hero">
            <span class="cr-hero-kicker">OFFLINE PIXEL CYBERSECURITY RPG</span>
            <div class="cr-hero-title">Cyber Academy: Blue Shield Trial</div>
            <div class="cr-hero-sub">Built as an interactive active-recall cybersecurity and SQL adventure for mobile and desktop. Huge thanks to the pixel artists, audio creators, and open-source communities below!</div>
          </div>

          <div class="cr-sec-label">PIXEL ART, TILESETS &amp; SPRITES</div>
          <div class="cr-card">
            <div class="cr-card-top">
              <span class="cr-card-name">LimeZu</span>
              <span class="cr-badge">PIXEL ART PACKS</span>
            </div>
            <div class="cr-card-desc">Modern Exteriors 16x16, Modern Interiors Free 16x16, Kitchen &amp; More 16x16, Serene Village Revamped 16x16, and Modern Character Sprites.</div>
            <div class="cr-card-meta">Source: limezu.itch.io</div>
          </div>

          <div class="cr-card">
            <div class="cr-card-top">
              <span class="cr-card-name">Honeyfield Core Nature Pack</span>
              <span class="cr-badge">CC0 1.0 UNIVERSAL</span>
            </div>
            <div class="cr-card-desc">Campus trees, bushes, flowers, animated butterflies, ducks, and outdoor environmental foliage sprites.</div>
          </div>

          <div class="cr-sec-label">MUSIC, AMBIENCE &amp; SOUND</div>
          <div class="cr-card">
            <div class="cr-card-top">
              <span class="cr-card-name">moxobna (City Street Ambience)</span>
              <span class="cr-badge">FREESOUND #36734</span>
            </div>
            <div class="cr-card-desc">University West Street urban ambient background recording.</div>
            <div class="cr-card-meta">Source: Freesound.org</div>
          </div>

          <div class="cr-card">
            <div class="cr-card-top">
              <span class="cr-card-name">Campus &amp; Minigame BGM Soundtrack</span>
              <span class="cr-badge is-pending">ARTIST NAME TO CONFIRM</span>
            </div>
            <div class="cr-card-desc">Bundled campus radio tracks (Soothing Backyard, The Cafe, Whiteboard Sprint, Bus Shelter Jazz, Slow Ride, Panorama, Let's Go, Traffic Lights, Party Tonight) and campus outdoor ambience.</div>
          </div>

          <div class="cr-sec-label">FONTS &amp; TYPOGRAPHY</div>
          <div class="cr-card">
            <div class="cr-card-top">
              <span class="cr-card-name">Pixelify Sans</span>
              <span class="cr-badge">SIL OFL 1.1</span>
            </div>
            <div class="cr-card-desc">Copyright 2021 The Pixelify Sans Project Authors.</div>
            <div class="cr-card-meta">Source: github.com/eifetx/Pixelify-Sans</div>
          </div>

          <div class="cr-card">
            <div class="cr-card-top">
              <span class="cr-card-name">Silkscreen</span>
              <span class="cr-badge">SIL OFL 1.1</span>
            </div>
            <div class="cr-card-desc">Copyright 2001 The Silkscreen Project Authors.</div>
            <div class="cr-card-meta">Source: github.com/googlefonts/silkscreen</div>
          </div>

          <div class="cr-sec-label">ENGINE &amp; OPEN-SOURCE STACK</div>
          <div class="cr-card">
            <div class="cr-card-top">
              <span class="cr-card-name">Phaser, Vite &amp; Capacitor</span>
              <span class="cr-badge">MIT LICENSE</span>
            </div>
            <div class="cr-card-desc">Powered by Phaser 2D game engine, Vite bundler, Tiled JSON tilemaps, and Ionic Capacitor Android runtime.</div>
          </div>
        </div>
        <div class="cr-footer">
          <span class="cr-foot-hint">Thank you for playing Cyber Academy!</span>
          <button type="button" class="cr-foot-btn js-cr-back">BACK TO SETTINGS</button>
        </div>
      </div>
    `;
    document.body.appendChild(this.backdrop);

    this.backBtnEl = this.backdrop.querySelector('.js-cr-back');

    const handleClose = (goBack) => {
      soundManager.playSfx('tap');
      const cb = goBack ? this.onBack : null;
      this.close();
      if (typeof cb === 'function') cb();
    };

    this.backdrop.querySelector('.js-cr-close').addEventListener('click', () => handleClose(false));
    this.backBtnEl.addEventListener('click', () => handleClose(true));

    this.backdrop.addEventListener('pointerdown', (e) => {
      this.backdropDown = e.target === this.backdrop;
    });
    this.backdrop.addEventListener('click', (e) => {
      if (this.backdropDown && e.target === this.backdrop && performance.now() - this.openedAt > 300) {
        handleClose(false);
      }
      this.backdropDown = false;
    });

    window.addEventListener('keydown', (e) => {
      if (this.isOpen && e.key === 'Escape') {
        e.preventDefault();
        handleClose(true);
      }
    });
  }

  open({ onBack = null } = {}) {
    this.init();
    this.onBack = onBack;
    if (this.backBtnEl) {
      this.backBtnEl.textContent = typeof onBack === 'function' ? 'BACK TO SETTINGS' : 'CLOSE';
    }
    this.openedAt = performance.now();
    this.backdropDown = false;
    this.isOpen = true;
    this.backdrop.classList.add('is-open');
    const body = this.backdrop.querySelector('.cr-body');
    if (body) body.scrollTop = 0;
  }

  close() {
    this.isOpen = false;
    this.backdrop?.classList.remove('is-open');
  }
}

export const creditsOverlay = new CreditsOverlay();
