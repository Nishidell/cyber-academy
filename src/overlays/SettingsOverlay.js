// Standalone Khaki & Rustic Brown Settings Overlay
// Matches the exact 9-sliced parchment format of Cadet Quest Book (no phone frame)
import { soundManager } from '../systems/SoundManager.js';
import { touchControls } from './TouchControls.js';
import { normalizePlayerName } from '../systems/PlayerProfile.js';
import { updateChecker, APP_VERSION } from '../systems/UpdateChecker.js';
import { creditsOverlay } from './CreditsOverlay.js';

const UI_DIR = 'assets/ui_folder/rpg_ui';

const SETTINGS_CSS = `
.st-backdrop,
.st-backdrop * {
  box-sizing: border-box;
}
.st-backdrop {
  position: fixed;
  inset: 0;
  z-index: 125;
  background: rgba(14, 9, 5, 0.78);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 10px 12px;
  font-family: var(--font-pixel);
  color: #3a1e0c;
}
.st-backdrop.is-open {
  display: flex;
}
.st-tome {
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
.st-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 4px;
  flex-shrink: 0;
}
.st-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.st-title {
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
.st-ver-pill {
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
.st-close-btn {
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
.st-close-btn:hover {
  transform: scale(1.1);
}
.st-close-btn:active {
  transform: translateY(1px) scale(0.95);
}
.st-close-btn img {
  width: 24px;
  height: 24px;
  image-rendering: pixelated;
  filter: drop-shadow(0 2px 0 #2b1507);
}
.st-body {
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
.st-sec-label {
  font-family: var(--font-pixel-head);
  font-size: 9px;
  font-weight: 700;
  color: #6b3814;
  letter-spacing: 0.6px;
  padding-top: 2px;
  border-bottom: 2px dashed rgba(139, 84, 40, 0.35);
  padding-bottom: 2px;
}
.st-card {
  padding: 7px 10px;
  border-style: solid;
  border-width: 6px;
  border-image-source: url('${UI_DIR}/panel_tan_flat.png');
  border-image-slice: 6 fill;
  border-image-width: 8px;
  border-image-repeat: stretch;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.st-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.st-row-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
}
.st-row-title {
  font-size: 11.5px;
  font-weight: 900;
  color: #2b1405;
}
.st-row-sub {
  font-size: 9.8px;
  font-weight: 600;
  color: #593216;
  line-height: 1.3;
}
.st-row-actions {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
}
.st-toggle {
  font-family: var(--font-pixel-head);
  font-size: 8.8px;
  font-weight: 700;
  padding: 3px 11px 4px;
  border-radius: 5px;
  border: 2px solid #15803d;
  background: #dcfce7;
  color: #14532d;
  cursor: pointer;
  min-width: 58px;
  text-align: center;
}
.st-toggle.is-off {
  border-color: #b91c1c;
  background: #fee2e2;
  color: #7f1d1d;
}
.st-toggle:active {
  transform: translateY(1px);
}
.st-pill-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px 9px 3px;
  border-style: solid;
  border-width: 4px;
  border-image-source: url('${UI_DIR}/btn_pill_tan.png');
  border-image-slice: 5 fill;
  border-image-width: 6px;
  border-image-repeat: stretch;
  background: transparent;
  image-rendering: pixelated;
  font-family: var(--font-pixel-head);
  font-size: 8.2px;
  font-weight: 700;
  color: #3a1e0c;
  cursor: pointer;
  white-space: nowrap;
}
.st-pill-btn:hover {
  filter: brightness(1.06);
}
.st-pill-btn:active {
  transform: translateY(1px);
}
.st-track-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 8px;
  border-radius: 5px;
  background: rgba(139, 84, 40, 0.12);
  border: 1px dashed rgba(139, 84, 40, 0.45);
}
.st-track-name {
  font-size: 10.5px;
  font-weight: 900;
  color: #2b1405;
  text-align: center;
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.st-slider-row {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.st-slider-lbl {
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  font-weight: 700;
  color: #4a2912;
}
.st-slider-lbl strong {
  font-family: var(--font-code);
  color: #8c4412;
}
.st-range {
  width: 100%;
  accent-color: #8c4412;
  cursor: pointer;
}
.st-info-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px 12px;
}
.st-info-item {
  display: flex;
  justify-content: space-between;
  gap: 6px;
  font-size: 10px;
  color: #4a2912;
}
.st-info-item strong {
  color: #2b1405;
  text-align: right;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.st-btn-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
}
.st-btn {
  font-family: var(--font-pixel-head);
  font-size: 8.8px;
  font-weight: 700;
  color: #2b1405;
  background: transparent;
  padding: 5px 10px 8px;
  border-style: solid;
  border-width: 6px 7px 9px 7px;
  border-image-source: url('${UI_DIR}/btn_khaki_3d.png');
  border-image-slice: 6 7 10 7 fill;
  border-image-width: 8px 9px 12px 9px;
  border-image-repeat: stretch;
  cursor: pointer;
  text-align: center;
}
.st-btn:hover:not(:disabled) {
  filter: brightness(1.05);
}
.st-btn:active:not(:disabled) {
  transform: translateY(1px);
}
.st-btn:disabled {
  opacity: 0.65;
  cursor: wait;
}
.st-btn.is-wide {
  grid-column: span 2;
}
.st-btn.is-green {
  color: #14532d;
}
.st-btn.is-danger {
  color: #991b1b;
}
.st-feedback {
  padding: 6px 9px;
  border-radius: 5px;
  border: 2px solid #b45309;
  background: #fef3c7;
  color: #78350f;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.35;
}
.st-feedback.is-ok {
  border-color: #15803d;
  background: #dcfce7;
  color: #14532d;
}
.st-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 0 4px;
  flex-shrink: 0;
}
.st-foot-hint {
  font-size: 9.5px;
  font-weight: 700;
  color: #fef3c7;
  text-shadow: 1px 1px 0 #2b1507;
}
.st-foot-btn {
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
.st-foot-btn:hover {
  filter: brightness(1.06);
}
.st-foot-btn:active {
  transform: translateY(1px);
}
@media (max-width: 480px) {
  .st-info-grid {
    grid-template-columns: 1fr;
  }
}
@media (max-height: 540px) {
  .st-backdrop { padding: 4px 6px; }
  .st-tome {
    width: min(720px, 98vw);
    height: calc(100dvh - 8px);
    max-height: calc(100dvh - 8px);
    border-width: 10px;
    border-image-width: 12px;
    padding: 3px 6px 5px;
    gap: 4px;
  }
  .st-title { font-size: 10px; }
  .st-close-btn { width: 24px; height: 24px; }
  .st-close-btn img { width: 20px; height: 20px; }
  .st-body { padding: 6px 7px; gap: 5px; }
  .st-card { padding: 5px 8px; gap: 4px; }
  .st-row-title { font-size: 10.5px; }
  .st-row-sub { font-size: 9px; }
  .st-btn { padding: 3px 8px 6px; font-size: 8px; }
  .st-foot-hint { font-size: 8.5px; }
  .st-foot-btn { padding: 2px 10px 5px; font-size: 8.5px; }
}
`;

class SettingsOverlay {
  constructor() {
    this.isOpen = false;
    this.initialized = false;
    this.openedAt = 0;
    this.backdropDown = false;
    this.saveMessage = null;
    this.confirmReset = false;
    this.isCheckingUpdate = false;
    this.lastOpts = null;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('settings-overlay-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'settings-overlay-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = SETTINGS_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'st-backdrop';
    this.backdrop.innerHTML = `
      <div class="st-tome" role="dialog" aria-modal="true" aria-label="Game Settings">
        <div class="st-header">
          <div class="st-title-wrap">
            <span class="st-title">GAME SETTINGS</span>
            <span class="st-ver-pill">v${APP_VERSION}</span>
          </div>
          <button type="button" class="st-close-btn js-st-close" title="Close Settings" aria-label="Close Settings">
            <img src="${UI_DIR}/icon_close.png" alt="Close" draggable="false" />
          </button>
        </div>
        <div class="st-body js-st-body"></div>
        <div class="st-footer">
          <span class="st-foot-hint">Offline settings &amp; saves stay on your device</span>
          <button type="button" class="st-foot-btn js-st-done">CLOSE</button>
        </div>
      </div>
    `;
    document.body.appendChild(this.backdrop);

    this.bodyEl = this.backdrop.querySelector('.js-st-body');

    const closeAll = () => {
      soundManager.playSfx('tap');
      this.close();
    };
    this.backdrop.querySelector('.js-st-close').addEventListener('click', closeAll);
    this.backdrop.querySelector('.js-st-done').addEventListener('click', closeAll);

    this.backdrop.addEventListener('pointerdown', (e) => {
      this.backdropDown = e.target === this.backdrop;
    });
    this.backdrop.addEventListener('click', (e) => {
      if (this.backdropDown && e.target === this.backdrop && performance.now() - this.openedAt > 300) {
        this.close();
      }
      this.backdropDown = false;
    });

    window.addEventListener('keydown', (e) => {
      if (this.isOpen && !creditsOverlay.isOpen && e.key === 'Escape') {
        e.preventDefault();
        this.close();
      }
    });
  }

  open(opts = {}) {
    this.init();
    this.lastOpts = opts;
    this.saveMessage = null;
    this.confirmReset = false;
    this.isCheckingUpdate = false;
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
    const opts = this.lastOpts || {};
    const state =
      typeof opts.getState === 'function'
        ? opts.getState()
        : {
            playerName: 'Cadet',
            mapTitle: 'CADET DORM',
            earnedSeals: [],
            triviaBestScore: 0,
            triviaBestStreak: 0,
            savedAt: null,
            saveStatus: 'READY'
          };

    const padCfg = touchControls.getSettings();
    const activeTrack = soundManager.getSelectedTrack();
    const bgmPlaying = soundManager.isBgmPlaying();
    const formattedTime = state.savedAt
      ? new Date(state.savedAt).toLocaleString()
      : 'Not saved yet';

    const upd = updateChecker.getCachedResult();
    let updStatusTxt = 'TAP TO CHECK';
    let updStatusCol = '#6b3814';
    if (this.isCheckingUpdate) {
      updStatusTxt = 'CHECKING...';
      updStatusCol = '#0369a1';
    } else if (upd?.status === 'update_available') {
      updStatusTxt = `UPDATE v${upd.latestVersion} READY!`;
      updStatusCol = '#15803d';
    } else if (upd?.status === 'up_to_date') {
      updStatusTxt = 'UP TO DATE';
      updStatusCol = '#15803d';
    } else if (upd?.status === 'no_releases') {
      updStatusTxt = `UP TO DATE (v${APP_VERSION})`;
      updStatusCol = '#0369a1';
    } else if (upd?.status === 'offline') {
      updStatusTxt = 'OFFLINE (LOCAL MODE)';
      updStatusCol = '#b45309';
    }

    this.bodyEl.innerHTML = `
      <div class="st-sec-label">AUDIO &amp; VIBRATION</div>
      <div class="st-card">
        <div class="st-row">
          <div class="st-row-text">
            <span class="st-row-title">Vibration (Interact &amp; Alerts)</span>
            <span class="st-row-sub">Tactile pulse on interact, wrong answers, and victories.</span>
          </div>
          <div class="st-row-actions">
            ${soundManager.hapticsEnabled ? '<button type="button" class="st-pill-btn js-hap-test">TEST</button>' : ''}
            <button type="button" class="st-toggle ${soundManager.hapticsEnabled ? '' : 'is-off'} js-hap-toggle">
              ${soundManager.hapticsEnabled ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        <div class="st-row">
          <div class="st-row-text">
            <span class="st-row-title">Master Sound (Music &amp; SFX)</span>
            <span class="st-row-sub">Mutes or unmutes all campus audio and minigame cues.</span>
          </div>
          <button type="button" class="st-toggle ${soundManager.muted ? 'is-off' : ''} js-mute-toggle">
            ${soundManager.muted ? 'MUTED' : 'ON'}
          </button>
        </div>

        <div class="st-row">
          <div class="st-row-text">
            <span class="st-row-title">Campus Background Music</span>
            <span class="st-row-sub">Pause/resume BGM or switch your Campus Radio track.</span>
          </div>
          <button type="button" class="st-toggle ${bgmPlaying ? '' : 'is-off'} js-bgm-toggle">
            ${bgmPlaying ? 'PLAY' : 'PAUSED'}
          </button>
        </div>

        <div class="st-track-bar">
          <button type="button" class="st-pill-btn js-track-prev">&lt; PREV</button>
          <span class="st-track-name">${activeTrack.name} (${activeTrack.vibe})</span>
          <button type="button" class="st-pill-btn js-track-next">NEXT &gt;</button>
        </div>
      </div>

      <div class="st-sec-label">ARROW CONTROLLER (MOBILE D-PAD)</div>
      <div class="st-card">
        <div class="st-row">
          <div class="st-row-text">
            <span class="st-row-title">Touch D-Pad &amp; Action Pad</span>
            <span class="st-row-sub">Adjust mobile button size and transparency live.</span>
          </div>
          <button type="button" class="st-pill-btn js-pad-reset">RESET</button>
        </div>
        <div class="st-slider-row">
          <div class="st-slider-lbl">
            <span>Controller Size</span>
            <strong class="js-sz-val">${padCfg.sizePct}%</strong>
          </div>
          <input type="range" class="st-range js-sz-range" min="70" max="145" step="5" value="${padCfg.sizePct}" />
        </div>
        <div class="st-slider-row">
          <div class="st-slider-lbl">
            <span>Controller Opacity</span>
            <strong class="js-op-val">${padCfg.opacityPct}%</strong>
          </div>
          <input type="range" class="st-range js-op-range" min="20" max="100" step="5" value="${padCfg.opacityPct}" />
        </div>
      </div>

      <div class="st-sec-label">SAVE &amp; GAME CONTROLS</div>
      <div class="st-card">
        <div class="st-info-grid">
          <div class="st-info-item"><span>Cadet:</span><strong>${normalizePlayerName(state.playerName)}</strong></div>
          <div class="st-info-item"><span>Location:</span><strong>${state.mapTitle || 'CADET DORM'}</strong></div>
          <div class="st-info-item"><span>Seals:</span><strong>${(state.earnedSeals || []).length} / 6</strong></div>
          <div class="st-info-item"><span>BitBot Best:</span><strong>${state.triviaBestScore || 0}/5 (Streak ${state.triviaBestStreak || 0})</strong></div>
          <div class="st-info-item"><span>Last Saved:</span><strong>${formattedTime}</strong></div>
          <div class="st-info-item"><span>Integrity:</span><strong>${state.saveStatus || 'READY'}</strong></div>
        </div>

        <div class="st-btn-grid">
          <button type="button" class="st-btn is-wide is-green js-save-now">SAVE PROGRESS NOW</button>
          <button type="button" class="st-btn js-how-to-play">HOW TO PLAY</button>
          <button type="button" class="st-btn js-return-title">TITLE SCREEN</button>
          <button type="button" class="st-btn is-wide is-danger js-reset-save">
            ${this.confirmReset ? 'TAP AGAIN TO CONFIRM RESET' : 'RESET SAVE DATA'}
          </button>
        </div>

        ${
          this.saveMessage
            ? `<div class="st-feedback ${this.saveMessage.ok ? 'is-ok' : ''}">${this.saveMessage.text}</div>`
            : ''
        }
      </div>

      <div class="st-sec-label">APP VERSION, UPDATES &amp; CREDITS</div>
      <div class="st-card">
        <div class="st-info-grid">
          <div class="st-info-item"><span>App Version:</span><strong>v${APP_VERSION}</strong></div>
          <div class="st-info-item"><span>Update Status:</span><strong style="color:${updStatusCol};">${updStatusTxt}</strong></div>
        </div>
        <div class="st-btn-grid">
          ${
            upd?.status === 'update_available'
              ? `<button type="button" class="st-btn is-wide is-green js-dl-update">DOWNLOAD v${upd.latestVersion} APK (IN-PLACE)</button>`
              : ''
          }
          <button type="button" class="st-btn js-check-update" ${this.isCheckingUpdate ? 'disabled' : ''}>
            ${this.isCheckingUpdate ? 'CHECKING...' : 'CHECK UPDATES'}
          </button>
          <button type="button" class="st-btn js-open-credits">CREDITS -&gt;</button>
        </div>
      </div>
    `;

    // Wire audio & vibration handlers
    this.bodyEl.querySelector('.js-hap-toggle')?.addEventListener('click', () => {
      soundManager.toggleHaptics();
      soundManager.playSfx('tap');
      this.render();
    });

    this.bodyEl.querySelector('.js-hap-test')?.addEventListener('click', () => {
      soundManager.vibrate([35, 45, 35]);
      soundManager.playSfx('interact');
    });

    this.bodyEl.querySelector('.js-mute-toggle')?.addEventListener('click', () => {
      soundManager.toggleMute();
      this.render();
    });

    this.bodyEl.querySelector('.js-bgm-toggle')?.addEventListener('click', () => {
      soundManager.toggleBgmPaused();
      soundManager.playSfx('tap');
      this.render();
    });

    this.bodyEl.querySelector('.js-track-prev')?.addEventListener('click', () => {
      soundManager.stepTrack(-1);
      soundManager.playSfx('tap');
      this.render();
    });

    this.bodyEl.querySelector('.js-track-next')?.addEventListener('click', () => {
      soundManager.stepTrack(1);
      soundManager.playSfx('tap');
      this.render();
    });

    // Wire Arrow Controller sliders
    const szVal = this.bodyEl.querySelector('.js-sz-val');
    const opVal = this.bodyEl.querySelector('.js-op-val');
    this.bodyEl.querySelector('.js-sz-range')?.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      touchControls.setSize(val);
      if (szVal) szVal.textContent = `${val}%`;
    });
    this.bodyEl.querySelector('.js-op-range')?.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      touchControls.setOpacity(val);
      if (opVal) opVal.textContent = `${val}%`;
    });
    this.bodyEl.querySelector('.js-pad-reset')?.addEventListener('click', () => {
      soundManager.playSfx('tap');
      touchControls.resetSettings();
      this.render();
    });

    // Wire Save / How to Play / Title / Reset
    this.bodyEl.querySelector('.js-save-now')?.addEventListener('click', () => {
      this.confirmReset = false;
      if (typeof opts.onManualSave === 'function') {
        const ok = opts.onManualSave();
        this.saveMessage = ok
          ? { ok: true, text: 'Offline save verified! Reloading will resume right here.' }
          : { ok: false, text: 'Could not write to local storage.' };
      }
      this.render();
    });

    this.bodyEl.querySelector('.js-how-to-play')?.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
      if (typeof opts.onOpenTutorial === 'function') opts.onOpenTutorial();
    });

    this.bodyEl.querySelector('.js-return-title')?.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
      if (typeof opts.onReturnTitle === 'function') opts.onReturnTitle();
    });

    this.bodyEl.querySelector('.js-reset-save')?.addEventListener('click', () => {
      if (!this.confirmReset) {
        soundManager.playSfx('error');
        this.confirmReset = true;
        this.saveMessage = {
          ok: false,
          text: 'Warning: Clears all Seals, Texts, Notes, Wardrobe, and Guide cards. Tap Reset again to confirm.'
        };
        this.render();
        return;
      }
      soundManager.playSfx('tap');
      this.confirmReset = false;
      this.close();
      if (typeof opts.onResetSave === 'function') opts.onResetSave();
    });

    // Wire Update Checker & Credits
    this.bodyEl.querySelector('.js-check-update')?.addEventListener('click', () => {
      if (this.isCheckingUpdate) return;
      soundManager.playSfx('tap');
      this.isCheckingUpdate = true;
      this.render();
      updateChecker.check({ force: true }).then((res) => {
        this.isCheckingUpdate = false;
        if (res?.status === 'update_available') {
          soundManager.playSfx('chime');
        }
        if (this.isOpen) {
          this.render();
        }
      });
    });

    this.bodyEl.querySelector('.js-dl-update')?.addEventListener('click', () => {
      soundManager.playSfx('interact');
      const curUpd = updateChecker.getCachedResult();
      if (curUpd?.downloadUrl) {
        updateChecker.openDownload(curUpd.downloadUrl);
      }
    });

    this.bodyEl.querySelector('.js-open-credits')?.addEventListener('click', () => {
      soundManager.playSfx('page');
      const savedOpts = this.lastOpts;
      this.close();
      creditsOverlay.open({
        onBack: () => this.open(savedOpts)
      });
    });
  }
}

export const settingsOverlay = new SettingsOverlay();
