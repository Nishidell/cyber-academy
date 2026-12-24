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
  width: min(640px, 96vw);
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
.arc-lobby-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 9px;
}
.arc-card {
  background: #13223b;
  border: 2px solid #2b4c7e;
  border-radius: 9px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
  cursor: pointer;
  color: #f8fafc;
  font-family: var(--font-pixel);
}
.arc-card:hover {
  border-color: #38bdf8;
  background: #182c4d;
}
.arc-card-badge {
  display: inline-block;
  align-self: flex-start;
  font-size: 8.5px;
  font-weight: 900;
  padding: 2px 6px;
  border-radius: 4px;
  background: #060d19;
  color: #38bdf8;
  border: 1px solid #2b4c7e;
}
.arc-card-name {
  font-size: 12px;
  font-weight: 900;
  color: #facc15;
}
.arc-card-desc {
  font-size: 9.5px;
  color: #ffffff;
  line-height: 1.38;
  flex: 1;
}
.arc-card-best {
  font-size: 9.5px;
  font-weight: 900;
  color: #4ade80;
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
    grid-template-columns: 1fr;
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
  .arc-lobby-grid {
    gap: 6px;
  }
  .arc-card {
    padding: 6px 8px;
    gap: 3px;
  }
  .arc-card-name { font-size: 10.5px; }
  .arc-card-desc { font-size: 8.5px; line-height: 1.25; }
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
      { id: 'lobby', label: 'LOBBY (6)' },
      { id: 'flappy', label: 'FLAPPY' },
      { id: 'cipherle', label: 'CIPHERLE' },
      { id: 'entropy', label: '2048' },
      { id: 'sweeper', label: 'SWEEPER' },
      { id: 'invaders', label: 'INVADERS' },
      { id: 'chaser', label: 'CHASER' }
    ];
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
    this.bodyEl.innerHTML = `
      <div class="arc-hud-row">
        <span>6 FREE-PLAY RETRO CYBER CABINETS</span>
        <span>PHANTOM_PKT TOP SCORE: 99999?!</span>
      </div>
      <div class="arc-lobby-grid">
        <button type="button" class="arc-card js-pick" data-game="flappy">
          <span class="arc-card-badge">CATALOG #3</span>
          <span class="arc-card-name">FLAPPY PACKET</span>
          <span class="arc-card-desc">Tap to glide a glowing network packet through Allow/Deny Firewall port gates!</span>
          <span class="arc-card-best">BEST: ${scores.flappy} GATES</span>
        </button>
        <button type="button" class="arc-card js-pick" data-game="cipherle">
          <span class="arc-card-badge">CATALOG #81</span>
          <span class="arc-card-name">CIPHERLE</span>
          <span class="arc-card-desc">Crack a 5-letter cybersecurity word in 6 tries and unlock its active-recall card!</span>
          <span class="arc-card-best">WINS: ${scores.cipherle}</span>
        </button>
        <button type="button" class="arc-card js-pick" data-game="entropy">
          <span class="arc-card-badge">CATALOG #30</span>
          <span class="arc-card-name">ENTROPY 2048</span>
          <span class="arc-card-desc">Swipe to merge weak passwords (1234 -> P@ss8 -> FIDO2 -> MFA VAULT)!</span>
          <span class="arc-card-best">BEST: ${scores.entropy} PTS</span>
        </button>
        <button type="button" class="arc-card js-pick" data-game="sweeper">
          <span class="arc-card-badge">CATALOG #22</span>
          <span class="arc-card-name">LOG SWEEPER</span>
          <span class="arc-card-desc">Minesweeper! Reveal safe server tiles and flag 8 hidden Logic Bombs!</span>
          <span class="arc-card-best">CLEARS: ${scores.sweeper}</span>
        </button>
        <button type="button" class="arc-card js-pick" data-game="invaders">
          <span class="arc-card-badge">CATALOG #2</span>
          <span class="arc-card-name">BOTNET INVADERS</span>
          <span class="arc-card-desc">Space Invaders! Slide a firewall turret blasting SYN-flood botnet waves!</span>
          <span class="arc-card-best">BEST: ${scores.invaders} PTS</span>
        </button>
        <button type="button" class="arc-card js-pick" data-game="chaser">
          <span class="arc-card-badge">CATALOG #1</span>
          <span class="arc-card-name">PACKET CHASER</span>
          <span class="arc-card-desc">Pac-Man LAN Maze! Eat ACK dots & grab Golden MFA Orbs to quarantine ghosts!</span>
          <span class="arc-card-best">BEST: ${scores.chaser} PTS</span>
        </button>
      </div>
    `;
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
