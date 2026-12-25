// Dept 3 Playable Retro Arcade Cabinets (6 Games: Flappy Packet, Cipherle, Entropy 2048, Log Sweeper, Botnet Invaders, Packet Chaser!)
// Matches our Google Stitch Workstation Monitor design: Notifications at TOP, primary controls pinned at BOTTOM!
import { soundManager } from '../systems/SoundManager.js';
import { LogSweeperGame } from './arcade/logSweeperGame.js';
import { BotnetInvadersGame } from './arcade/botnetInvadersGame.js';
import { PacketChaserGame } from './arcade/packetChaserGame.js';

const CIPHERLE_WORDS = [
  { word: 'PROXY', tip: 'An intermediary server that forwards and inspects network requests.' },
  { word: 'TOKEN', tip: 'A signed proof of session identity (never expose tokens in plain URLs!).' },
  { word: 'SHELL', tip: 'A command-line interface like Bash for inspecting and managing Linux hosts.' },
  { word: 'PATCH', tip: 'A software update that fixes known security vulnerabilities (CVEs).' },
  { word: 'SPOOF', tip: 'Disguising a domain, IP, or email sender to impersonate a trusted source.' },
  { word: 'LOGIN', tip: 'Authentication event verifying a user identity before granting access.' },
  { word: 'CYBER', tip: 'Relating to computer networks, digital defense, and information security.' },
  { word: 'LINUX', tip: 'Open-source OS powering campus kiosks, cloud servers, and Android devices.' },
  { word: 'CRYPT', tip: 'Short for cryptography - protecting confidentiality using mathematical keys.' },
  { word: 'ALERT', tip: 'A SIEM notification triggered when logs match suspicious activity.' },
  { word: 'AUDIT', tip: 'Systematic review of permissions, logs, and configs against policy.' },
  { word: 'PORTS', tip: 'Logical network endpoints like 22 (SSH), 53 (DNS), and 443 (HTTPS).' },
  { word: 'HTTPS', tip: 'HTTP wrapped inside TLS encryption to stop eavesdropping and tampering.' },
  { word: 'ADMIN', tip: 'High-privilege account that must follow Least Privilege strictly.' },
  { word: 'TRACE', tip: 'Following network hops, logs, or artifacts back to an incident origin.' },
  { word: 'NONCE', tip: 'A unique number-used-once value that prevents replay and duplicate attacks.' }
];

const ENTROPY_TIERS = {
  2: { label: '1234', bg: '#1e293b', fg: '#94a3b8', bd: '#334155' },
  4: { label: 'pass', bg: '#312e81', fg: '#c7d2fe', bd: '#6366f1' },
  8: { label: 'P@ss8', bg: '#1e3a5f', fg: '#7dd3fc', bd: '#38bdf8' },
  16: { label: '12Chr', bg: '#0c4a6e', fg: '#bae6fd', bd: '#0ea5e9' },
  32: { label: 'Phras', bg: '#14532d', fg: '#86efac', bd: '#22c55e' },
  64: { label: 'Salt!', bg: '#065f46', fg: '#6ee7b7', bd: '#10b981' },
  128: { label: 'SHA256', bg: '#713f12', fg: '#fef08a', bd: '#eab308' },
  256: { label: 'TOTP', bg: '#7c2d12', fg: '#fed7aa', bd: '#f97316' },
  512: { label: 'FIDO2', bg: '#701a75', fg: '#f5d0fe', bd: '#d946ef' },
  1024: { label: 'ZeroT', bg: '#881337', fg: '#fecdd3', bd: '#f43f5e' },
  2048: { label: 'VAULT', bg: '#facc15', fg: '#060d19', bd: '#fef08a' }
};

const PORT_GATES = ['PORT 443', 'PORT 22', 'PORT 53', 'PORT 80', 'TLS 1.3'];

const ARCADE_CSS = `
.arc-backdrop,
.arc-backdrop * {
  box-sizing: border-box;
}
.arc-backdrop {
  position: fixed;
  inset: 0;
  z-index: 136;
  background: rgba(4, 8, 16, 0.9);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 10px 12px;
  font-family: var(--font-pixel);
  color: #ffffff;
}
.arc-backdrop.is-open {
  display: flex;
}
.arc-shell {
  width: min(700px, 96vw);
  max-height: 94vh;
  background: #1e293b;
  border: 2px solid #2b4c7e;
  border-radius: 14px;
  padding: 9px 9px 7px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 20px 44px rgba(2, 6, 23, 0.88);
  display: flex;
  flex-direction: column;
}
.arc-screen {
  position: relative;
  background: #060d19;
  border: 2px solid #2b4c7e;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  max-height: calc(94vh - 40px);
}
.arc-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 11px;
  background: #0f172a;
  border-bottom: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.arc-title {
  font-size: 11px;
  font-weight: 900;
  color: #facc15;
  letter-spacing: 0.5px;
}
.arc-tabs {
  display: flex;
  gap: 6px;
  padding: 6px 11px;
  background: rgba(15, 23, 42, 0.85);
  border-bottom: 1px solid #2b4c7e;
  flex-wrap: wrap;
  flex-shrink: 0;
}
.arc-tab {
  font-family: var(--font-pixel);
  font-size: 9.5px;
  font-weight: 900;
  color: #f1f5f9;
  background: #060d19;
  border: 1px solid #2b4c7e;
  border-radius: 6px;
  padding: 5px 9px;
  cursor: pointer;
}
.arc-tab.is-active {
  color: #38bdf8;
  background: #13223b;
  border: 2px solid #38bdf8;
}
.arc-notice {
  display: none;
  padding: 7px 11px 0;
  background: #060d19;
  flex-shrink: 0;
}
.arc-notice.is-visible {
  display: block;
}
.arc-notice-box {
  padding: 6px 9px;
  border-radius: 6px;
  border: 1px solid #f59e0b;
  background: rgba(120, 53, 15, 0.36);
  color: #fde68a;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.38;
}
.arc-notice-box.is-ok {
  border-color: #4ade80;
  background: rgba(6, 78, 59, 0.45);
  color: #bbf7d0;
}
.arc-body {
  padding: 10px 12px;
  overflow-y: auto;
  flex: 1;
}
.arc-footer {
  display: flex;
  gap: 7px;
  padding: 8px 12px;
  background: #0b1426;
  border-top: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.arc-lobby-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 9px;
}
.arc-lobby-prompt {
  font-family: var(--font-pixel-head);
  font-size: 10px;
  font-weight: 700;
  color: #facc15;
  letter-spacing: 0.6px;
}
.arc-lobby-sub {
  font-family: var(--font-code);
  font-size: 9px;
  font-weight: 700;
  color: #4ade80;
  background: rgba(6, 78, 59, 0.45);
  border: 1px solid #22c55e;
  border-radius: 99px;
  padding: 2px 8px;
}
.arc-lobby-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.arc-card {
  position: relative;
  background: linear-gradient(180deg, #162642 0%, #0b1426 100%);
  border: 2px solid var(--cab-border, #2b4c7e);
  border-radius: 10px;
  padding: 5px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  text-align: left;
  cursor: pointer;
  color: #f8fafc;
  font-family: var(--font-pixel);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.12),
    0 5px 14px rgba(2, 6, 23, 0.62);
  transition: transform 0.12s ease, border-color 0.12s ease, box-shadow 0.12s ease;
}
.arc-card:hover,
.arc-card:focus-visible {
  transform: translateY(-2px);
  border-color: var(--cab-accent, #38bdf8);
  box-shadow:
    0 0 0 1px var(--cab-accent, #38bdf8),
    0 8px 20px rgba(2, 6, 23, 0.78);
  outline: none;
}
.arc-card:active {
  transform: translateY(0);
}
.arc-poster-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 160 / 84;
  border-radius: 6px;
  overflow: hidden;
  border: 1.5px solid #1e293b;
  background: #040814;
}
.arc-poster-cv {
  width: 100%;
  height: 100%;
  display: block;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
.arc-poster-scanlines {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.03) 0px,
    rgba(255, 255, 255, 0.03) 1px,
    transparent 1px,
    transparent 3px
  );
}
.arc-poster-hi {
  position: absolute;
  top: 4px;
  right: 4px;
  font-family: var(--font-code);
  font-size: 8px;
  font-weight: 700;
  color: #4ade80;
  background: rgba(4, 10, 22, 0.88);
  border: 1px solid rgba(74, 222, 128, 0.55);
  border-radius: 4px;
  padding: 1px 5px;
  line-height: 1.25;
}
.arc-card-plate {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 2px 3px 2px;
}
.arc-card-name {
  font-family: var(--font-pixel-head);
  font-size: 10.5px;
  font-weight: 700;
  color: var(--cab-accent, #facc15);
  letter-spacing: 0.3px;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.arc-card-desc {
  font-family: var(--font-pixel);
  font-size: 10.5px;
  color: #e2e8f0;
  line-height: 1.25;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.arc-hud-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 10px;
  font-weight: 900;
  color: #38bdf8;
  margin-bottom: 6px;
}
.arc-stage-canvas {
  width: 100%;
  height: auto;
  max-height: 220px;
  display: block;
  background: #040a16;
  border: 2px solid #2b4c7e;
  border-radius: 8px;
  image-rendering: pixelated;
  cursor: pointer;
  touch-action: none;
}
/* Cipherle Grid & Keypad */
.ciph-grid {
  display: grid;
  grid-template-rows: repeat(6, 1fr);
  gap: 4px;
  width: min(230px, 100%);
  margin: 0 auto 8px;
}
.ciph-row {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 4px;
}
.ciph-cell {
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 900;
  background: #0b1426;
  border: 2px solid #2b4c7e;
  border-radius: 5px;
  color: #f8fafc;
}
.ciph-cell.is-green {
  background: #15803d;
  border-color: #4ade80;
  color: #ffffff;
}
.ciph-cell.is-amber {
  background: #a16207;
  border-color: #facc15;
  color: #ffffff;
}
.ciph-cell.is-miss {
  background: #1e293b;
  border-color: #334155;
  color: #e2e8f0;
}
.ciph-kb {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.ciph-kb-row {
  display: flex;
  justify-content: center;
  gap: 3px;
}
.ciph-key {
  min-width: 24px;
  height: 28px;
  padding: 0 5px;
  font-family: var(--font-pixel);
  font-size: 10.5px;
  font-weight: 900;
  color: #f8fafc;
  background: #13223b;
  border: 1px solid #2b4c7e;
  border-radius: 5px;
  cursor: pointer;
}
.ciph-key.is-wide {
  padding: 0 8px;
  font-size: 9.5px;
}
.ciph-key.is-green { background: #15803d; border-color: #4ade80; }
.ciph-key.is-amber { background: #a16207; border-color: #facc15; }
.ciph-key.is-miss { background: #0f172a; border-color: #1e293b; color: #e2e8f0; }
/* Entropy 2048 Grid */
.e2048-board {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  width: min(268px, 100%);
  margin: 0 auto;
  padding: 7px;
  background: #0b1426;
  border: 2px solid #2b4c7e;
  border-radius: 9px;
  touch-action: none;
}
.e2048-cell {
  height: 50px;
  border-radius: 6px;
  border: 2px solid #1e293b;
  background: #060d19;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  line-height: 1.1;
}
.e2048-val {
  font-size: 11px;
  font-weight: 900;
}
.e2048-pts {
  font-size: 8px;
  opacity: 0.78;
}
.arc-action-btn {
  flex: 1;
  font-family: var(--font-pixel);
  font-size: 11px;
  font-weight: 900;
  padding: 8px 10px;
  border-radius: 7px;
  cursor: pointer;
  border: 2px solid #38bdf8;
  background: #0369a1;
  color: #f0f9ff;
}
.arc-action-btn.is-primary {
  background: #4ade80;
  border-color: #86efac;
  color: #052e16;
}
.arc-action-btn.is-warn {
  background: #facc15;
  border-color: #fef08a;
  color: #060d19;
}
/* Log Sweeper (Minesweeper 7x7 Grid) */
.swp-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  width: min(266px, 100%);
  margin: 0 auto;
  padding: 6px;
  background: #0b1426;
  border: 2px solid #2b4c7e;
  border-radius: 9px;
}
.swp-cell {
  height: 31px;
  font-family: var(--font-pixel);
  font-size: 12px;
  font-weight: 900;
  border-radius: 5px;
  border: 2px solid #2b4c7e;
  background: #13223b;
  color: #f8fafc;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.swp-cell:hover:not(.is-open) {
  border-color: #38bdf8;
  background: #1b3154;
}
.swp-cell.is-open {
  background: #060d19;
  border-color: #1e293b;
  cursor: default;
}
.swp-cell.is-flag {
  background: #713f12;
  border-color: #facc15;
  color: #fef08a;
}
.swp-cell.is-bomb {
  background: #7f1d1d;
  border-color: #ef4444;
  color: #ffffff;
}
.arc-action-btn.is-ghost {
  flex: 0 0 auto;
  background: #0f172a;
  border-color: #475569;
  color: #ffffff;
}
.arc-exit-btn {
  height: 26px;
  font-family: var(--font-pixel);
  font-size: 10px;
  font-weight: 900;
  color: #f8fafc;
  background: #060d19;
  border: 1px solid #ef4444;
  border-radius: 6px;
  padding: 0 9px;
  cursor: pointer;
}
.arc-exit-btn:hover {
  background: #ef4444;
  color: #060d19;
}
.arc-chin {
  display: flex;
  justify-content: space-between;
  padding: 5px 8px 0;
  font-size: 9px;
  font-weight: 700;
  color: #f1f5f9;
  flex-shrink: 0;
}
@media (max-width: 560px) {
  .arc-lobby-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
  .arc-card {
    padding: 4px;
    gap: 4px;
  }
  .arc-card-name {
    font-size: 9.5px;
    text-align: center;
  }
  .arc-card-desc {
    display: none;
  }
}
@media (max-height: 540px) {
  .arc-backdrop {
    padding: 3px 6px;
  }
  .arc-shell {
    width: min(860px, 99vw);
    height: calc(100dvh - 6px);
    max-height: calc(100dvh - 6px);
    padding: 4px;
    border-radius: 10px;
  }
  .arc-screen {
    flex: 1;
    height: 100%;
    max-height: none;
    border-radius: 7px;
  }
  .arc-chin {
    display: none;
  }
  .arc-bar {
    padding: 3px 8px;
  }
  .arc-title { font-size: 10px; }
  .arc-exit-btn { height: 22px; font-size: 9px; padding: 0 7px; }
  .arc-tabs {
    padding: 3px 8px;
    gap: 4px;
    flex-wrap: nowrap;
    overflow-x: auto;
  }
  .arc-tab {
    font-size: 8.5px;
    padding: 2.5px 6px;
    white-space: nowrap;
  }
  .arc-notice {
    position: absolute;
    top: 56px;
    left: 8px;
    right: 8px;
    z-index: 19;
    padding: 0;
    background: transparent;
    pointer-events: none;
  }
  .arc-notice-box {
    pointer-events: auto;
    background: rgba(15, 23, 42, 0.96);
    padding: 4px 8px;
    font-size: 9px;
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.78);
  }
  .arc-body {
    padding: 5px 8px;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }
  .arc-hud-row {
    font-size: 9px;
    margin-bottom: 3px;
    flex-shrink: 0;
  }
  .arc-stage-canvas {
    flex: 1 1 0;
    min-height: 0;
    width: auto;
    height: 100%;
    max-width: 100%;
    max-height: 100%;
    margin: 0 auto;
    object-fit: contain;
  }
  .arc-lobby-head {
    margin-bottom: 4px;
  }
  .arc-lobby-prompt { font-size: 8.8px; }
  .arc-lobby-sub { font-size: 8px; padding: 1px 6px; }
  .arc-lobby-grid {
    flex: 1;
    min-height: 0;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-rows: repeat(2, minmax(0, 1fr));
    gap: 6px;
  }
  .arc-card {
    padding: 4px;
    gap: 3px;
    min-height: 0;
  }
  .arc-poster-wrap {
    flex: 1;
    min-height: 0;
    aspect-ratio: auto;
  }
  .arc-poster-cv {
    object-fit: cover;
  }
  .arc-poster-hi {
    font-size: 7.5px;
    padding: 1px 4px;
    top: 3px;
    right: 3px;
  }
  .arc-card-plate {
    padding: 1px 2px 0;
  }
  .arc-card-name {
    font-size: 9px;
    text-align: center;
  }
  .arc-card-desc {
    display: none;
  }
  .ciph-grid { gap: 2px; margin-bottom: 4px; width: min(190px, 100%); }
  .ciph-row { gap: 2px; }
  .ciph-cell { height: 20px; font-size: 11px; }
  .ciph-kb { gap: 2px; }
  .ciph-key { min-width: 22px; height: 22px; font-size: 9.5px; }
  .e2048-board { gap: 4px; padding: 5px; width: min(230px, 100%); }
  .e2048-cell { height: 37px; }
  .e2048-val { font-size: 10px; }
  .swp-grid { gap: 2.5px; padding: 4px; width: min(220px, 100%); }
  .swp-cell { height: 24px; font-size: 10.5px; }
  .arc-footer {
    padding: 4px 8px;
    gap: 6px;
  }
  .arc-action-btn {
    padding: 5px 8px;
    font-size: 9.5px;
  }
}
`;

class ArcadeCabinetOverlay {
  constructor() {
    this.isOpen = false;
    this.initialized = false;
    this.activeGame = 'lobby'; // 'lobby' | 'flappy' | 'cipherle' | 'entropy' | 'sweeper' | 'invaders' | 'chaser'
    this.getScores = null;
    this.onRecordScore = null;
    this.notice = null;
    this.rafId = null;
    this.keyHandler = null;
    this.extraCleanups = [];

    // Built-in & modular arcade cabinet engines
    this.flappy = null;
    this.cipherle = null;
    this.entropy = null;
    this.sweeper = new LogSweeperGame();
    this.invaders = new BotnetInvadersGame();
    this.chaser = new PacketChaserGame();
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('arcade-cabinet-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'arcade-cabinet-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = ARCADE_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'arc-backdrop';
    this.backdrop.innerHTML = `
      <div class="arc-shell" role="dialog" aria-modal="true" aria-label="Cyber Academy Retro Arcade">
        <div class="arc-screen">
          <div class="arc-bar">
            <div class="arc-title">DEPT 3 // RETRO CYBER ARCADE PODS</div>
            <button type="button" class="arc-exit-btn js-close">EXIT [X]</button>
          </div>
          <div class="arc-tabs js-tabs"></div>
          <div class="arc-notice js-notice" aria-live="polite"></div>
          <div class="arc-body js-body"></div>
          <div class="arc-footer js-footer"></div>
        </div>
        <div class="arc-chin">
          <span>ARCADE PODS // OFFLINE HIGH-SCORE MEMORY</span>
          <span style="color:#4ade80;">FREE PLAY</span>
        </div>
      </div>
    `;
    document.body.appendChild(this.backdrop);

    this.tabsEl = this.backdrop.querySelector('.js-tabs');
    this.noticeEl = this.backdrop.querySelector('.js-notice');
    this.bodyEl = this.backdrop.querySelector('.js-body');
    this.footerEl = this.backdrop.querySelector('.js-footer');

    this.backdrop.querySelector('.js-close').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
    });

    window.addEventListener('keydown', (e) => {
      if (this.isOpen && e.key === 'Escape') {
        e.preventDefault();
        this.close();
      }
    });
  }

  registerCleanup(fn) {
    if (typeof fn === 'function') this.extraCleanups.push(fn);
  }

  cleanupLoop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.keyHandler) {
      window.removeEventListener('keydown', this.keyHandler);
      this.keyHandler = null;
    }
    while (this.extraCleanups.length) {
      const fn = this.extraCleanups.pop();
      try {
        fn();
      } catch {
        // Ignore cleanup errors
      }
    }
  }

  open({ getScores, onRecordScore, initialGame = 'lobby' } = {}) {
    this.init();
    this.cleanupLoop();
    this.getScores = getScores;
    this.onRecordScore = onRecordScore;
    this.activeGame = initialGame;
    this.notice = null;
    this.isOpen = true;
    this.backdrop.classList.add('is-open');
    soundManager.setTaskMusicActive(true);
    this.render();
  }

  close() {
    if (!this.isOpen) return;
    this.cleanupLoop();
    this.isOpen = false;
    this.backdrop?.classList.remove('is-open');
    soundManager.setTaskMusicActive(false);
  }

  readScores() {
    const raw = this.getScores ? this.getScores() : {};
    return {
      flappy: Number(raw?.flappy) || 0,
      cipherle: Number(raw?.cipherle) || 0,
      entropy: Number(raw?.entropy) || 0,
      sweeper: Number(raw?.sweeper) || 0,
      invaders: Number(raw?.invaders) || 0,
      chaser: Number(raw?.chaser) || 0
    };
  }

  saveScore(key, value) {
    if (typeof this.onRecordScore === 'function') {
      this.onRecordScore(key, value);
    }
  }

  setNotice(text, ok = false) {
    this.notice = text ? { text, ok } : null;
    if (!this.noticeEl) return;
    if (!this.notice) {
      this.noticeEl.innerHTML = '';
      this.noticeEl.classList.remove('is-visible');
      return;
    }
    this.noticeEl.innerHTML = `<div class="arc-notice-box ${ok ? 'is-ok' : ''}"></div>`;
    this.noticeEl.querySelector('.arc-notice-box').textContent = text;
    this.noticeEl.classList.add('is-visible');
  }

  selectGame(id) {
    soundManager.playSfx('tap');
    this.cleanupLoop();
    this.activeGame = id;
    this.notice = null;
    if (id === 'flappy') this.resetFlappy();
    else if (id === 'cipherle' && !this.cipherle) this.resetCipherle();
    else if (id === 'entropy' && !this.entropy) this.resetEntropy();
    else if (id === 'sweeper') this.sweeper.reset();
    else if (id === 'invaders') this.invaders.reset();
    else if (id === 'chaser') this.chaser.reset();
    this.render();
  }

  render() {
    this.cleanupLoop();
    this.setNotice(this.notice?.text || null, Boolean(this.notice?.ok));

    const tabs = [
      { id: 'lobby', label: '<- CABINETS' },
      { id: 'invaders', label: 'INVADERS' },
      { id: 'sweeper', label: 'SWEEPER' },
      { id: 'chaser', label: 'CHASER' },
      { id: 'flappy', label: 'FLAPPY' },
      { id: 'cipherle', label: 'CIPHERLE' },
      { id: 'entropy', label: '2048' }
    ];
    this.tabsEl.style.display = this.activeGame === 'lobby' ? 'none' : 'flex';
    this.tabsEl.innerHTML = '';
    for (const t of tabs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `arc-tab ${this.activeGame === t.id ? 'is-active' : ''}`;
      btn.textContent = t.label;
      btn.addEventListener('click', () => this.selectGame(t.id));
      this.tabsEl.appendChild(btn);
    }

    if (this.activeGame === 'lobby') this.renderLobby();
    else if (this.activeGame === 'flappy') this.renderFlappy();
    else if (this.activeGame === 'cipherle') this.renderCipherle();
    else if (this.activeGame === 'entropy') this.renderEntropy();
    else if (this.activeGame === 'sweeper') this.sweeper.render(this);
    else if (this.activeGame === 'invaders') this.invaders.render(this);
    else this.chaser.render(this);
  }

  renderLobby() {
    const scores = this.readScores();
    const cabinets = [
      {
        id: 'invaders',
        title: 'BOTNET INVADERS',
        tagline: 'Blast SYN-flood botnet waves',
        accent: '#4ade80',
        border: '#166534',
        hi: scores.invaders > 0 ? `HI ${scores.invaders}` : 'NEW'
      },
      {
        id: 'sweeper',
        title: 'LOG SWEEPER',
        tagline: 'Flag 8 hidden logic bombs',
        accent: '#facc15',
        border: '#854d0e',
        hi: scores.sweeper > 0 ? `${scores.sweeper} CLR` : 'NEW'
      },
      {
        id: 'chaser',
        title: 'PACKET CHASER',
        tagline: 'Eat ACK dots & trap ghosts',
        accent: '#38bdf8',
        border: '#1d4ed8',
        hi: scores.chaser > 0 ? `HI ${scores.chaser}` : 'NEW'
      },
      {
        id: 'flappy',
        title: 'FLAPPY PACKET',
        tagline: 'Glide through firewall gates',
        accent: '#2dd4bf',
        border: '#0f766e',
        hi: scores.flappy > 0 ? `${scores.flappy} GTS` : 'NEW'
      },
      {
        id: 'cipherle',
        title: 'CIPHERLE',
        tagline: 'Crack 5-letter cyber words',
        accent: '#c084fc',
        border: '#6b21a8',
        hi: scores.cipherle > 0 ? `${scores.cipherle} WIN` : 'NEW'
      },
      {
        id: 'entropy',
        title: 'ENTROPY 2048',
        tagline: 'Merge weak keys into VAULT',
        accent: '#fb923c',
        border: '#9a3412',
        hi: scores.entropy > 0 ? `HI ${scores.entropy}` : 'NEW'
      }
    ];

    this.bodyEl.innerHTML = `
      <div class="arc-lobby-head">
        <span class="arc-lobby-prompt">SELECT AN ARCADE CABINET</span>
        <span class="arc-lobby-sub">FREE PLAY | 6 CABINETS</span>
      </div>
      <div class="arc-lobby-grid">
        ${cabinets
          .map(
            (cab) => `
          <button
            type="button"
            class="arc-card js-pick"
            data-game="${cab.id}"
            style="--cab-accent:${cab.accent};--cab-border:${cab.border};"
            aria-label="${cab.title}: ${cab.tagline}"
          >
            <div class="arc-poster-wrap">
              <canvas class="arc-poster-cv js-poster" data-game="${cab.id}" width="160" height="84"></canvas>
              <div class="arc-poster-scanlines"></div>
              <span class="arc-poster-hi">${cab.hi}</span>
            </div>
            <div class="arc-card-plate">
              <span class="arc-card-name">${cab.title}</span>
              <span class="arc-card-desc">${cab.tagline}</span>
            </div>
          </button>
        `
          )
          .join('')}
      </div>
    `;

    this.bodyEl.querySelectorAll('.js-poster').forEach((cv) => {
      this.drawArcadePoster(cv, cv.dataset.game);
    });
    this.bodyEl.querySelectorAll('.js-pick').forEach((card) => {
      card.addEventListener('click', () => this.selectGame(card.dataset.game));
    });
    this.footerEl.innerHTML = `
      <button type="button" class="arc-action-btn is-primary js-leave">BACK TO ARCADE FLOOR</button>
    `;
    this.footerEl.querySelector('.js-leave').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
    });
  }

  // Crisp 160x84 Pixel-Art Arcade Marquee Posters for all 6 Cabinets
  drawArcadePoster(canvas, gameId) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const W = canvas.width;
    const H = canvas.height;

    const px = (x, y, w, h, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };

    const drawMask = (mask, ox, oy, scale, color) => {
      ctx.fillStyle = color;
      for (let r = 0; r < mask.length; r++) {
        const row = mask[r];
        for (let c = 0; c < row.length; c++) {
          if (row[c] === '#') {
            ctx.fillRect(ox + c * scale, oy + r * scale, scale, scale);
          }
        }
      }
    };

    // Tiny 3x5 pixel font for razor-sharp retro poster tiles & digits
    const GLYPHS = {
      '0': ['###', '#.#', '#.#', '#.#', '###'],
      '1': ['.#.', '##.', '.#.', '.#.', '###'],
      '2': ['###', '..#', '###', '#..', '###'],
      '3': ['###', '..#', '###', '..#', '###'],
      '4': ['#.#', '#.#', '###', '..#', '..#'],
      '5': ['###', '#..', '###', '..#', '###'],
      '6': ['###', '#..', '###', '#.#', '###'],
      '8': ['###', '#.#', '###', '#.#', '###'],
      B: ['##.', '#.#', '###', '#.#', '##.'],
      C: ['###', '#..', '#..', '#..', '###'],
      E: ['###', '#..', '##.', '#..', '###'],
      F: ['###', '#..', '##.', '#..', '#..'],
      O: ['###', '#.#', '#.#', '#.#', '###'],
      P: ['###', '#.#', '###', '#..', '#..'],
      R: ['###', '#.#', '##.', '#.#', '#.#'],
      S: ['###', '#..', '###', '..#', '###'],
      T: ['###', '.#.', '.#.', '.#.', '.#.'],
      Y: ['#.#', '#.#', '.#.', '.#.', '.#.']
    };
    const drawWord = (word, ox, oy, scale, color, gap = 1) => {
      let cx = ox;
      for (const ch of word) {
        const g = GLYPHS[ch];
        if (g) drawMask(g, cx, oy, scale, color);
        cx += (3 + gap) * scale;
      }
    };

    if (gameId === 'invaders') {
      px(0, 0, W, H, '#050914');
      px(0, 56, W, 28, '#071326');
      // Starfield
      [
        [10, 8], [26, 18], [52, 7], [96, 11], [134, 9], [148, 22], [16, 42], [144, 48], [64, 46]
      ].forEach(([sx, sy]) => px(sx, sy, 2, 2, '#94a3b8'));

      const alienA = [
        '..#...#..',
        '...#.#...',
        '..#####..',
        '.##.#.##.',
        '#########',
        '#.#####.#',
        '#.#...#.#',
        '...#.#...'
      ];
      const alienB = [
        '...###...',
        '.#######.',
        '##.###.##',
        '#########',
        '..##.##..',
        '.#..#..#.'
      ];
      // Row 1: Crimson SYN Invaders (symmetrically centered; middle one exploding!)
      [11, 41, 101, 131].forEach((ax) => drawMask(alienA, ax, 10, 2, '#f87171'));
      // Pixel burst explosion where laser hits center invader
      px(72, 11, 16, 14, 'rgba(250, 204, 21, 0.28)');
      px(76, 14, 8, 8, '#facc15');
      px(70, 9, 3, 3, '#fb923c');
      px(87, 9, 3, 3, '#fb923c');
      px(70, 22, 3, 3, '#f87171');
      px(87, 22, 3, 3, '#f87171');
      // Row 2: Violet Bot Drones
      [21, 51, 91, 121].forEach((ax) => drawMask(alienB, ax, 32, 2, '#c084fc'));
      // Firewall Bunkers
      [20, 122].forEach((bx) => {
        px(bx, 56, 18, 8, '#22c55e');
        px(bx + 4, 60, 10, 4, '#071326');
        px(bx + 2, 54, 14, 2, '#86efac');
      });
      // Golden Laser Beam
      px(79, 22, 3, 38, '#facc15');
      px(80, 22, 1, 38, '#ffffff');
      // Cyan Firewall Turret
      px(68, 68, 25, 8, '#38bdf8');
      px(74, 63, 13, 6, '#38bdf8');
      px(78, 59, 5, 5, '#e0f2fe');
      px(0, 78, W, 6, '#14532d');
      px(0, 78, W, 2, '#4ade80');
      return;
    }

    if (gameId === 'sweeper') {
      px(0, 0, W, H, '#081224');
      // Subtle board frame
      px(10, 6, 140, 72, '#0b1930');
      px(10, 6, 140, 2, '#2b4c7e');
      px(10, 76, 140, 2, '#2b4c7e');
      px(10, 6, 2, 72, '#2b4c7e');
      px(148, 6, 2, 72, '#2b4c7e');

      // 5x3 Zoomed Server Grid
      const cols = 5;
      const rows = 3;
      const tw = 24;
      const th = 20;
      const gx = 16;
      const gy = 10;
      const layout = [
        ['open:1', 'open:2', 'flag', 'open:1', 'closed'],
        ['open:1', 'bomb', 'open:3', 'open:2', 'closed'],
        ['closed', 'open:2', 'open:1', 'flag', 'closed']
      ];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = gx + c * (tw + 2);
          const y = gy + r * (th + 2);
          const cell = layout[r][c];
          if (cell === 'closed') {
            px(x, y, tw, th, '#1b3154');
            px(x, y, tw, 2, '#3b5d94');
            px(x, y, 2, th, '#3b5d94');
            px(x, y + th - 2, tw, 2, '#0f1c33');
            px(x + tw - 2, y, 2, th, '#0f1c33');
          } else if (cell === 'flag') {
            px(x, y, tw, th, '#422006');
            px(x, y, tw, 2, '#facc15');
            px(x, y + th - 2, tw, 2, '#a16207');
            px(x + 9, y + 4, 2, 12, '#fef08a');
            px(x + 11, y + 4, 7, 6, '#ef4444');
            px(x + 6, y + 15, 10, 2, '#facc15');
          } else if (cell === 'bomb') {
            px(x, y, tw, th, '#7f1d1d');
            px(x, y, tw, 2, '#ef4444');
            px(x, y + th - 2, tw, 2, '#ef4444');
            // Chunky pixel Logic Bomb
            px(x + 7, y + 6, 10, 10, '#0f172a');
            px(x + 5, y + 8, 14, 6, '#0f172a');
            px(x + 11, y + 4, 2, 14, '#0f172a');
            px(x + 8, y + 8, 3, 3, '#f87171');
            px(x + 14, y + 3, 3, 3, '#facc15');
            px(x + 16, y + 2, 2, 2, '#ffffff');
          } else {
            px(x, y, tw, th, '#060d19');
            px(x, y, tw, 1, '#1e293b');
            const num = cell.split(':')[1];
            const numColor = num === '1' ? '#38bdf8' : num === '2' ? '#4ade80' : '#facc15';
            drawWord(num, x + 9, y + 5, 2, numColor);
          }
        }
      }
      return;
    }

    if (gameId === 'chaser') {
      px(0, 0, W, H, '#040814');
      // Classic Electric-Blue LAN Maze Walls
      const wall = (x, y, w, h) => {
        px(x, y, w, h, '#1d4ed8');
        px(x + 2, y + 2, Math.max(0, w - 4), Math.max(0, h - 4), '#071430');
      };
      wall(4, 4, 152, 8);
      wall(4, 72, 152, 8);
      wall(18, 22, 34, 12);
      wall(108, 22, 34, 12);
      wall(18, 52, 34, 10);
      wall(108, 52, 34, 10);
      wall(68, 22, 24, 12);

      // Glowing ACK dots along the corridor
      [12, 24, 36, 76, 88, 100].forEach((dx) => px(dx, 41, 4, 4, '#e0f2fe'));
      [60, 96].forEach((dx) => {
        px(dx, 15, 3, 3, '#e0f2fe');
        px(dx, 64, 3, 3, '#e0f2fe');
      });

      // Pulsing Golden MFA Power Orb ahead of Pac-Packet
      px(108, 36, 14, 14, 'rgba(250, 204, 21, 0.28)');
      px(111, 39, 8, 8, '#facc15');
      px(113, 41, 4, 4, '#ffffff');

      // Chomping Golden Pac-Packet
      const pac = [
        '..#####..',
        '.#######.',
        '#####.###',
        '######...',
        '#####....',
        '######...',
        '#########',
        '.#######.',
        '..#####..'
      ];
      drawMask(pac, 44, 34, 2, '#facc15');
      px(52, 38, 2, 2, '#060d19');

      // Red & Cyan Pixel Malware Ghosts
      const ghost = [
        '..#####..',
        '.#######.',
        '#########',
        '##.##.##.',
        '#########',
        '#########',
        '#########',
        '#.#.#.#.#'
      ];
      drawMask(ghost, 129, 35, 2, '#f87171');
      px(133, 40, 3, 3, '#ffffff');
      px(139, 40, 3, 3, '#ffffff');
      px(133, 41, 1, 2, '#1d4ed8');
      px(139, 41, 1, 2, '#1d4ed8');

      drawMask(ghost, 72, 50, 2, '#38bdf8');
      px(76, 55, 3, 3, '#ffffff');
      px(82, 55, 3, 3, '#ffffff');
      px(78, 56, 1, 2, '#0f172a');
      px(84, 56, 1, 2, '#0f172a');
      return;
    }

    if (gameId === 'flappy') {
      // Cyber twilight sky bands
      px(0, 0, W, 26, '#061124');
      px(0, 26, W, 26, '#0a1f3d');
      px(0, 52, W, 20, '#0f2d52');
      // Distant server skyline
      [
        [6, 52, 14, 20], [24, 44, 16, 28], [44, 56, 12, 16], [116, 48, 16, 24], [136, 42, 18, 30]
      ].forEach(([bx, by, bw, bh]) => px(bx, by, bw, bh, '#071326'));
      // Floor rail
      px(0, 72, W, 12, '#0f172a');
      px(0, 72, W, 2, '#38bdf8');

      // Firewall Port Pillar 1 (Emerald ALLOW 443)
      px(76, 0, 20, 24, '#16a34a');
      px(73, 20, 26, 6, '#22c55e');
      px(73, 20, 26, 2, '#86efac');
      px(76, 52, 20, 20, '#16a34a');
      px(73, 52, 26, 6, '#22c55e');
      px(73, 52, 26, 2, '#86efac');
      drawWord('443', 80, 62, 1, '#ecfdf5');

      // Firewall Port Pillar 2 (Crimson DENY 22)
      px(124, 0, 18, 34, '#b91c1c');
      px(121, 30, 24, 6, '#ef4444');
      px(121, 30, 24, 2, '#fca5a5');
      drawWord('22', 129, 14, 1, '#fef2f2');
      px(124, 60, 18, 12, '#b91c1c');
      px(121, 60, 24, 6, '#ef4444');

      // Thruster trail + Glowing Winged Cyan Packet
      px(22, 41, 5, 3, '#facc15');
      px(30, 39, 6, 4, '#fb923c');
      px(39, 34, 18, 13, '#38bdf8');
      px(41, 36, 14, 9, '#0284c7');
      px(43, 38, 10, 2, '#e0f2fe');
      px(43, 41, 7, 2, '#bae6fd');
      // Crisp white pixel wing + eye
      px(41, 29, 9, 5, '#ffffff');
      px(43, 27, 5, 2, '#bae6fd');
      px(52, 36, 3, 3, '#ffffff');
      px(54, 37, 1, 2, '#060d19');
      return;
    }

    if (gameId === 'cipherle') {
      px(0, 0, W, H, '#0a0b1e');
      // Soft ambient glow behind winning row
      px(14, 50, 132, 26, 'rgba(34, 197, 94, 0.16)');
      const rows = [
        [
          ['P', '#1e293b', '#475569'],
          ['O', '#1e293b', '#475569'],
          ['R', '#a16207', '#facc15'],
          ['T', '#1e293b', '#475569'],
          ['S', '#1e293b', '#475569']
        ],
        [
          ['C', '#15803d', '#4ade80'],
          ['R', '#a16207', '#facc15'],
          ['Y', '#a16207', '#facc15'],
          ['P', '#1e293b', '#475569'],
          ['T', '#1e293b', '#475569']
        ],
        [
          ['C', '#15803d', '#4ade80'],
          ['Y', '#15803d', '#4ade80'],
          ['B', '#15803d', '#4ade80'],
          ['E', '#15803d', '#4ade80'],
          ['R', '#15803d', '#4ade80']
        ]
      ];
      rows.forEach((row, r) => {
        row.forEach(([ch, bg, bd], c) => {
          const x = 22 + c * 24;
          const y = 10 + r * 22;
          px(x, y, 20, 18, bd);
          px(x + 2, y + 2, 16, 14, bg);
          drawWord(ch, x + 7, y + 4, 2, '#ffffff');
        });
      });
      // Sparkles
      [
        [10, 56], [148, 54], [14, 70], [144, 68]
      ].forEach(([sx, sy]) => px(sx, sy, 3, 3, '#facc15'));
      return;
    }

    // Default / entropy: ENTROPY 2048 Vault Board
    px(0, 0, W, H, '#091326');
    px(10, 6, 140, 72, '#0f1d38');
    px(10, 6, 140, 2, '#334155');
    px(10, 76, 140, 2, '#334155');
    // Left 2x3 rising entropy tiers (2, 4, 8, 16, 32, 64)
    const smallTiles = [
      [16, 12, '#1e293b', '#475569', '2', '#cbd5e1'],
      [50, 12, '#312e81', '#818cf8', '4', '#e0e7ff'],
      [16, 34, '#0c4a6e', '#38bdf8', '8', '#bae6fd'],
      [50, 34, '#065f46', '#34d399', '16', '#a7f3d0'],
      [16, 56, '#7c2d12', '#fb923c', '32', '#fed7aa'],
      [50, 56, '#701a75', '#e879f9', '64', '#f5d0fe']
    ];
    smallTiles.forEach(([tx, ty, bg, bd, txt, fg]) => {
      px(tx, ty, 30, 18, bd);
      px(tx + 2, ty + 2, 26, 14, bg);
      const ox = txt.length === 1 ? tx + 12 : tx + 8;
      drawWord(txt, ox, ty + 4, 2, fg);
    });
    // Hero Golden 2048 Vault Tile on Right
    px(86, 12, 58, 62, '#fef08a');
    px(89, 15, 52, 56, '#facc15');
    // Subtle diagonal pixel shine
    px(93, 18, 12, 4, '#fef9c3');
    px(93, 22, 6, 4, '#fef9c3');
    // Pixel Padlock emblem on top half
    px(109, 20, 12, 4, '#713f12');
    px(107, 24, 3, 6, '#713f12');
    px(120, 24, 3, 6, '#713f12');
    px(104, 30, 22, 14, '#713f12');
    px(113, 34, 4, 6, '#fef08a');
    // Crisp centered 2048 digits on bottom half
    drawWord('2048', 100, 51, 2, '#060d19', 1);
  }

  // =========================================================================
  // GAME 1: CATALOG #3 FLAPPY PACKET (FIREWALL PORT FLAPPER)
  // =========================================================================
  resetFlappy() {
    this.flappy = {
      state: 'ready', // 'ready' | 'play' | 'over'
      y: 96,
      vy: 0,
      score: 0,
      pipes: [],
      particles: [],
      spawnDist: 0,
      pipeCount: 0,
      lastTs: performance.now()
    };
  }

  renderFlappy() {
    if (!this.flappy) this.resetFlappy();
    const best = this.readScores().flappy;

    this.bodyEl.innerHTML = `
      <div class="arc-hud-row">
        <span>FLAPPY PACKET // FIREWALL GATES</span>
        <span class="js-flappy-score">SCORE: ${this.flappy.score} | BEST: ${best}</span>
      </div>
      <canvas class="arc-stage-canvas js-flappy-cv" width="380" height="196"></canvas>
    `;
    this.footerEl.innerHTML = `
      <button type="button" class="arc-action-btn is-ghost js-back">CABINETS</button>
      <button type="button" class="arc-action-btn is-primary js-flap">FLAP PACKET [TAP / SPACE]</button>
    `;

    const canvas = this.bodyEl.querySelector('.js-flappy-cv');
    const ctx = canvas.getContext('2d');
    const scoreEl = this.bodyEl.querySelector('.js-flappy-score');
    const flapBtn = this.footerEl.querySelector('.js-flap');

    const doFlap = () => {
      if (this.flappy.state === 'over') {
        this.resetFlappy();
        this.flappy.state = 'play';
        this.flappy.vy = -175;
        this.setNotice(null);
        soundManager.playSfx('tap');
        return;
      }
      if (this.flappy.state === 'ready') {
        this.flappy.state = 'play';
        this.setNotice(null);
      }
      this.flappy.vy = -175;
      soundManager.playSfx('tap');
      for (let i = 0; i < 5; i += 1) {
        this.flappy.particles.push({
          x: 78,
          y: this.flappy.y + 4,
          vx: -(30 + Math.random() * 40),
          vy: (Math.random() - 0.5) * 45,
          life: 0.25,
          color: '#38bdf8'
        });
      }
    };

    this.footerEl.querySelector('.js-back').addEventListener('click', () => this.selectGame('lobby'));
    flapBtn.addEventListener('click', doFlap);
    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      doFlap();
    });

    this.keyHandler = (e) => {
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        doFlap();
      }
    };
    window.addEventListener('keydown', this.keyHandler);

    this.flappy.lastTs = performance.now();
    const loop = (ts) => {
      const f = this.flappy;
      const dt = Math.min(0.04, (ts - f.lastTs) / 1000);
      f.lastTs = ts;

      const W = canvas.width;
      const H = canvas.height;
      const GAP = 68;
      const PX = 92;

      if (f.state === 'play') {
        f.vy += 490 * dt;
        f.y += f.vy * dt;

        f.spawnDist += 116 * dt;
        if (f.spawnDist >= 152) {
          f.spawnDist = 0;
          f.pipeCount += 1;
          const gapY = 48 + Math.random() * (H - 96);
          f.pipes.push({
            x: W + 24,
            gapY,
            passed: false,
            label: PORT_GATES[f.pipeCount % PORT_GATES.length]
          });
        }

        for (let i = f.pipes.length - 1; i >= 0; i -= 1) {
          const p = f.pipes[i];
          p.x -= 116 * dt;

          // Score check
          if (!p.passed && p.x + 18 < PX) {
            p.passed = true;
            f.score += 1;
            soundManager.playSfx('interact');
            const curBest = Math.max(this.readScores().flappy, f.score);
            if (f.score > this.readScores().flappy) this.saveScore('flappy', f.score);
            scoreEl.textContent = `SCORE: ${f.score} | BEST: ${curBest}`;
            for (let k = 0; k < 8; k += 1) {
              f.particles.push({
                x: PX + 8,
                y: f.y,
                vx: (Math.random() - 0.5) * 90,
                vy: (Math.random() - 0.5) * 90,
                life: 0.35,
                color: '#4ade80'
              });
            }
          }

          // Collision check
          const hitX = PX + 10 > p.x - 16 && PX - 10 < p.x + 16;
          const hitY = f.y - 8 < p.gapY - GAP / 2 || f.y + 8 > p.gapY + GAP / 2;
          if (hitX && hitY) {
            f.state = 'over';
            soundManager.playSfx('error');
            this.setNotice(
              `Packet dropped by Firewall! Score: ${f.score}. Tap FLAP or press Space to launch again!`,
              false
            );
          }

          if (p.x < -40) f.pipes.splice(i, 1);
        }

        if (f.y < 10 || f.y > H - 10) {
          f.state = 'over';
          soundManager.playSfx('error');
          this.setNotice(
            `Out of network bounds! Score: ${f.score}. Tap FLAP or press Space to launch again!`,
            false
          );
        }
      }

      flapBtn.textContent =
        f.state === 'over' ? 'PLAY AGAIN [TAP / SPACE]' : 'FLAP PACKET [TAP / SPACE]';

      // Draw pixel frame
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = '#050c19';
      ctx.fillRect(0, 0, W, H);
      // Scrolling digital grid
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += 24) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
      }

      // Draw Firewall Pillars
      for (const p of f.pipes) {
        const topH = Math.max(0, Math.round(p.gapY - GAP / 2));
        const botY = Math.round(p.gapY + GAP / 2);
        const px = Math.round(p.x - 16);

        ctx.fillStyle = '#7f1d1d';
        ctx.fillRect(px, 0, 32, topH);
        ctx.fillRect(px, botY, 32, H - botY);
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.strokeRect(px, 0, 32, topH);
        ctx.strokeRect(px, botY, 32, H - botY);

        // Glowing green ALLOW rim right around the safe opening!
        ctx.fillStyle = '#4ade80';
        ctx.fillRect(px - 2, topH - 4, 36, 4);
        ctx.fillRect(px - 2, botY, 36, 4);

        ctx.fillStyle = '#86efac';
        ctx.font = 'bold 7.5px "Pixelify Sans", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(p.label, p.x, p.gapY + 3);
      }

      // Draw BitBot Packet Bird
      const by = Math.round(f.y);
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(PX - 11, by - 8, 22, 16);
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 2;
      ctx.strokeRect(PX - 11, by - 8, 22, 16);
      // Wing + glowing visor
      ctx.fillStyle = '#facc15';
      ctx.fillRect(PX - 15, by - 2 + (f.vy < 0 ? -3 : 2), 6, 5);
      ctx.fillStyle = '#060d19';
      ctx.fillRect(PX - 1, by - 4, 9, 8);
      ctx.fillStyle = '#4ade80';
      ctx.fillRect(PX + 1, by - 2, 2, 4);
      ctx.fillRect(PX + 5, by - 2, 2, 4);

      for (let i = f.particles.length - 1; i >= 0; i -= 1) {
        const pt = f.particles[i];
        pt.life -= dt;
        if (pt.life <= 0) { f.particles.splice(i, 1); continue; }
        pt.x += pt.vx * dt; pt.y += pt.vy * dt;
        ctx.fillStyle = pt.color;
        ctx.fillRect(Math.round(pt.x), Math.round(pt.y), 3, 3);
      }

      if (f.state === 'ready') {
        ctx.fillStyle = 'rgba(6, 13, 25, 0.78)';
        ctx.fillRect(74, 68, 232, 56);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.strokeRect(74, 68, 232, 56);
        ctx.fillStyle = '#facc15';
        ctx.font = 'bold 11px "Pixelify Sans", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('TAP OR PRESS SPACE TO LAUNCH!', W / 2, 92);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 8.5px "Pixelify Sans", monospace';
        ctx.fillText('Fly through green ALLOW port openings!', W / 2, 110);
      }

      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  // =========================================================================
  // GAME 2: CATALOG #81 CIPHERLE (5-LETTER CYBER WORDLE)
  // =========================================================================
  resetCipherle() {
    const pick = CIPHERLE_WORDS[Math.floor(Math.random() * CIPHERLE_WORDS.length)];
    this.cipherle = {
      target: pick.word,
      tip: pick.tip,
      rows: [], // { word, states: ['green'|'amber'|'miss'] }
      draft: '',
      keyStates: {},
      done: false,
      won: false
    };
  }

  scoreCipherleGuess(guess, target) {
    const res = ['miss', 'miss', 'miss', 'miss', 'miss'];
    const remain = target.split('');
    for (let i = 0; i < 5; i += 1) {
      if (guess[i] === target[i]) {
        res[i] = 'green';
        remain[i] = null;
      }
    }
    for (let i = 0; i < 5; i += 1) {
      if (res[i] === 'green') continue;
      const idx = remain.indexOf(guess[i]);
      if (idx >= 0) {
        res[i] = 'amber';
        remain[idx] = null;
      }
    }
    return res;
  }

  renderCipherle() {
    if (!this.cipherle) this.resetCipherle();
    const c = this.cipherle;
    const wins = this.readScores().cipherle;

    let gridHtml = '';
    for (let r = 0; r < 6; r += 1) {
      const doneRow = c.rows[r];
      const isCur = !c.done && r === c.rows.length;
      gridHtml += '<div class="ciph-row">';
      for (let col = 0; col < 5; col += 1) {
        const ch = doneRow ? doneRow.word[col] : isCur ? c.draft[col] || '' : '';
        const cls = doneRow ? `is-${doneRow.states[col]}` : '';
        gridHtml += `<div class="ciph-cell ${cls}">${ch}</div>`;
      }
      gridHtml += '</div>';
    }

    const kbRows = [
      ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
      ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
      ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'DEL']
    ];
    const kbHtml = kbRows
      .map(
        (row) =>
          `<div class="ciph-kb-row">${row
            .map((k) => {
              const st = c.keyStates[k];
              const cls = `${k.length > 1 ? 'is-wide' : ''} ${st ? `is-${st}` : ''}`;
              return `<button type="button" class="ciph-key ${cls}" data-k="${k}">${k}</button>`;
            })
            .join('')}</div>`
      )
      .join('');

    this.bodyEl.innerHTML = `
      <div class="arc-hud-row">
        <span>CIPHERLE // 5-LETTER CYBER TERMS</span>
        <span>WINS: ${wins}</span>
      </div>
      <div class="ciph-grid">${gridHtml}</div>
      <div class="ciph-kb">${kbHtml}</div>
    `;

    this.footerEl.innerHTML = `
      <button type="button" class="arc-action-btn is-ghost js-back">CABINETS</button>
      <button type="button" class="arc-action-btn is-primary js-new-word">NEW WORD</button>
    `;

    const submitGuess = () => {
      if (c.done) return;
      if (c.draft.length < 5) {
        soundManager.playSfx('error');
        this.setNotice('Enter all 5 letters first! (Hint: Cyber terms like PROXY, SHELL, PATCH, TOKEN...)', false);
        return;
      }
      const states = this.scoreCipherleGuess(c.draft, c.target);
      c.rows.push({ word: c.draft, states });
      const rank = { miss: 1, amber: 2, green: 3 };
      for (let i = 0; i < 5; i += 1) {
        const ch = c.draft[i];
        const prev = c.keyStates[ch];
        if (!prev || rank[states[i]] > rank[prev]) {
          c.keyStates[ch] = states[i];
        }
      }
      const guessed = c.draft;
      c.draft = '';

      if (guessed === c.target) {
        c.done = true;
        c.won = true;
        soundManager.playSfx('save');
        this.saveScore('cipherle', this.readScores().cipherle + 1);
        this.setNotice(`CRACKED "${c.target}"! ${c.tip}`, true);
      } else if (c.rows.length >= 6) {
        c.done = true;
        soundManager.playSfx('error');
        this.setNotice(`Out of tries! Word was "${c.target}": ${c.tip}`, false);
      } else {
        soundManager.playSfx('tap');
        this.setNotice(null);
      }
      this.render();
    };

    const handleKey = (k) => {
      if (c.done) return;
      if (k === 'DEL' || k === 'BACKSPACE') {
        if (c.draft.length > 0) {
          soundManager.playSfx('tap');
          c.draft = c.draft.slice(0, -1);
          this.render();
        }
      } else if (k === 'ENTER') {
        submitGuess();
      } else if (/^[A-Z]$/.test(k) && c.draft.length < 5) {
        soundManager.playSfx('tap');
        c.draft += k;
        this.render();
      }
    };

    this.bodyEl.querySelectorAll('.ciph-key').forEach((btn) => {
      btn.addEventListener('click', () => handleKey(btn.dataset.k));
    });
    this.footerEl.querySelector('.js-back').addEventListener('click', () => this.selectGame('lobby'));
    this.footerEl.querySelector('.js-new-word').addEventListener('click', () => {
      soundManager.playSfx('interact');
      this.resetCipherle();
      this.setNotice('Fresh 5-letter cyber word generated! Green = exact spot, Amber = wrong spot.', true);
      this.render();
    });

    this.keyHandler = (e) => {
      const k = e.key.toUpperCase();
      if (k === 'ENTER' || k === 'BACKSPACE' || /^[A-Z]$/.test(k)) {
        e.preventDefault();
        handleKey(k);
      }
    };
    window.addEventListener('keydown', this.keyHandler);
  }

  // =========================================================================
  // GAME 3: CATALOG #30 ENTROPY 2048 (PASSWORD STRENGTH MERGER)
  // =========================================================================
  resetEntropy() {
    const grid = [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ];
    this.entropy = { grid, score: 0, over: false };
    this.spawnEntropyTile();
    this.spawnEntropyTile();
  }

  spawnEntropyTile() {
    const empty = [];
    for (let r = 0; r < 4; r += 1) {
      for (let c = 0; c < 4; c += 1) {
        if (this.entropy.grid[r][c] === 0) empty.push([r, c]);
      }
    }
    if (!empty.length) return;
    const [r, c] = empty[Math.floor(Math.random() * empty.length)];
    this.entropy.grid[r][c] = Math.random() < 0.85 ? 2 : 4;
  }

  hasEntropyMoves() {
    const g = this.entropy.grid;
    for (let r = 0; r < 4; r += 1) {
      for (let c = 0; c < 4; c += 1) {
        if (g[r][c] === 0) return true;
        if (c < 3 && g[r][c] === g[r][c + 1]) return true;
        if (r < 3 && g[r][c] === g[r + 1][c]) return true;
      }
    }
    return false;
  }

  moveEntropy(dir) {
    if (this.entropy.over) return;
    const g = this.entropy.grid;
    let moved = false;
    let gained = 0;

    const slideLine = (arr) => {
      const nums = arr.filter((v) => v !== 0);
      const out = [];
      for (let i = 0; i < nums.length; i += 1) {
        if (i + 1 < nums.length && nums[i] === nums[i + 1]) {
          const merged = nums[i] * 2;
          out.push(merged);
          gained += merged;
          i += 1;
        } else {
          out.push(nums[i]);
        }
      }
      while (out.length < 4) out.push(0);
      return out;
    };

    for (let i = 0; i < 4; i += 1) {
      let line;
      if (dir === 'left') line = [g[i][0], g[i][1], g[i][2], g[i][3]];
      else if (dir === 'right') line = [g[i][3], g[i][2], g[i][1], g[i][0]];
      else if (dir === 'up') line = [g[0][i], g[1][i], g[2][i], g[3][i]];
      else line = [g[3][i], g[2][i], g[1][i], g[0][i]];

      const next = slideLine(line);
      for (let j = 0; j < 4; j += 1) {
        if (line[j] !== next[j]) moved = true;
      }

      if (dir === 'left') {
        for (let j = 0; j < 4; j += 1) g[i][j] = next[j];
      } else if (dir === 'right') {
        for (let j = 0; j < 4; j += 1) g[i][3 - j] = next[j];
      } else if (dir === 'up') {
        for (let j = 0; j < 4; j += 1) g[j][i] = next[j];
      } else {
        for (let j = 0; j < 4; j += 1) g[3 - j][i] = next[j];
      }
    }

    if (!moved) return;
    soundManager.playSfx(gained > 0 ? 'interact' : 'tap');
    this.entropy.score += gained;
    if (this.entropy.score > this.readScores().entropy) {
      this.saveScore('entropy', this.entropy.score);
    }
    this.spawnEntropyTile();

    if (!this.hasEntropyMoves()) {
      this.entropy.over = true;
      soundManager.playSfx('error');
      this.setNotice(`Board locked! Final Entropy Score: ${this.entropy.score}. Tap RESET to beat your best!`, false);
    } else if (gained >= 256) {
      this.setNotice(`High-entropy merge (+${gained})! Hardware MFA & Passphrases crush brute-force attacks!`, true);
    }
    this.render();
  }

  renderEntropy() {
    if (!this.entropy) this.resetEntropy();
    const e = this.entropy;
    const best = Math.max(this.readScores().entropy, e.score);

    let cellsHtml = '';
    for (let r = 0; r < 4; r += 1) {
      for (let c = 0; c < 4; c += 1) {
        const v = e.grid[r][c];
        const tier = ENTROPY_TIERS[v] || (v > 2048 ? ENTROPY_TIERS[2048] : null);
        if (!tier) {
          cellsHtml += '<div class="e2048-cell"></div>';
        } else {
          cellsHtml += `
            <div class="e2048-cell" style="background:${tier.bg};color:${tier.fg};border-color:${tier.bd};">
              <span class="e2048-val">${tier.label}</span>
              <span class="e2048-pts">${v}</span>
            </div>
          `;
        }
      }
    }

    this.bodyEl.innerHTML = `
      <div class="arc-hud-row">
        <span>ENTROPY 2048 // SWIPE OR USE ARROWS</span>
        <span>SCORE: ${e.score} | BEST: ${best}</span>
      </div>
      <div class="e2048-board js-eboard">${cellsHtml}</div>
    `;

    this.footerEl.innerHTML = `
      <button type="button" class="arc-action-btn is-ghost js-back">CABINETS</button>
      <button type="button" class="arc-action-btn js-mv" data-d="left">&lt;</button>
      <button type="button" class="arc-action-btn js-mv" data-d="up">^</button>
      <button type="button" class="arc-action-btn js-mv" data-d="down">v</button>
      <button type="button" class="arc-action-btn js-mv" data-d="right">&gt;</button>
      <button type="button" class="arc-action-btn is-primary js-reset">RESET</button>
    `;

    this.footerEl.querySelector('.js-back').addEventListener('click', () => this.selectGame('lobby'));
    this.footerEl.querySelector('.js-reset').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.resetEntropy();
      this.setNotice(null);
      this.render();
    });
    this.footerEl.querySelectorAll('.js-mv').forEach((btn) => {
      btn.addEventListener('click', () => this.moveEntropy(btn.dataset.d));
    });

    // Swipe gesture support on mobile touchscreens!
    const board = this.bodyEl.querySelector('.js-eboard');
    let sx = 0;
    let sy = 0;
    board.addEventListener('pointerdown', (ev) => {
      sx = ev.clientX;
      sy = ev.clientY;
    });
    board.addEventListener('pointerup', (ev) => {
      const dx = ev.clientX - sx;
      const dy = ev.clientY - sy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) return;
      if (Math.abs(dx) > Math.abs(dy)) this.moveEntropy(dx > 0 ? 'right' : 'left');
      else this.moveEntropy(dy > 0 ? 'down' : 'up');
    });

    this.keyHandler = (ev) => {
      if (ev.key === 'ArrowLeft' || ev.key === 'a' || ev.key === 'A') { ev.preventDefault(); this.moveEntropy('left'); }
      else if (ev.key === 'ArrowRight' || ev.key === 'd' || ev.key === 'D') { ev.preventDefault(); this.moveEntropy('right'); }
      else if (ev.key === 'ArrowUp' || ev.key === 'w' || ev.key === 'W') { ev.preventDefault(); this.moveEntropy('up'); }
      else if (ev.key === 'ArrowDown' || ev.key === 's' || ev.key === 'S') { ev.preventDefault(); this.moveEntropy('down'); }
    };
    window.addEventListener('keydown', this.keyHandler);
  }
}

export const arcadeCabinet = new ArcadeCabinetOverlay();
