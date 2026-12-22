// Authentic Desktop Computer Monitor Simulation Overlay (AcademyOS / AcademyBrowser / TuxOS)
// Used when interacting with technical devices (PCs, kiosks, terminals) for true workstation immersion
import { DEPT1_DATA } from '../data/chapters/dept1_orientation.js';
import { DEPT2_DATA } from '../data/chapters/dept2_cafe_linux.js';
import { DEPT3_DATA } from '../data/chapters/dept3_arcade_merch.js';
import { soundManager } from '../systems/SoundManager.js';

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const TERMINAL_CSS = `
.term-backdrop,
.term-backdrop * {
  box-sizing: border-box;
}
.term-backdrop {
  position: fixed;
  inset: 0;
  z-index: 130;
  background: rgba(4, 8, 16, 0.88);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 10px 12px;
  font-family: monospace;
  color: #e2e8f0;
}
.term-backdrop.is-open {
  display: flex;
}
/* Hardware desktop monitor frame with dark bezel, bottom chin, and power LED */
.term-monitor {
  width: min(740px, 96vw);
  max-height: 94vh;
  background: linear-gradient(180deg, #334155 0%, #1e293b 100%);
  border: 3px solid #475569;
  border-radius: 12px;
  padding: 10px 10px 8px;
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.14),
    0 18px 40px rgba(0, 0, 0, 0.8);
  display: flex;
  flex-direction: column;
}
.term-screen {
  background: #060d19;
  border: 3px solid #020617;
  border-radius: 6px;
  box-shadow: inset 0 0 24px rgba(14, 165, 233, 0.12);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  max-height: calc(94vh - 46px);
}
.term-os-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 11px;
  background: #0f1b2e;
  border-bottom: 2px solid #1e3a5f;
  flex-shrink: 0;
}
.term-os-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.term-os-dots {
  display: flex;
  gap: 5px;
  flex-shrink: 0;
}
.term-os-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}
.term-os-dot.r { background: #ef4444; }
.term-os-dot.y { background: #facc15; }
.term-os-dot.g { background: #22c55e; }
.term-os-title {
  font-size: 11px;
  font-weight: 700;
  color: #38bdf8;
  letter-spacing: 0.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.term-close-btn {
  font-family: monospace;
  font-size: 11px;
  font-weight: 900;
  color: #fee2e2;
  background: #991b1b;
  border: 1px solid #ef4444;
  border-radius: 4px;
  padding: 4px 9px;
  cursor: pointer;
  flex-shrink: 0;
}
.term-close-btn:active {
  background: #dc2626;
}
.term-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 7px 10px;
  background: #091223;
  border-bottom: 1px solid #1e293b;
  flex-shrink: 0;
}
.term-tab {
  font-family: monospace;
  font-size: 10.5px;
  font-weight: 700;
  color: #94a3b8;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 4px;
  padding: 5px 10px;
  cursor: pointer;
}
.term-tab.is-active {
  color: #020617;
  background: #38bdf8;
  border-color: #bae6fd;
}
.term-body {
  padding: 10px 12px;
  overflow-y: auto;
  flex: 1;
  font-size: 11px;
  line-height: 1.45;
}
.term-banner {
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid #1e3a5f;
  border-left: 4px solid #38bdf8;
  padding: 7px 10px;
  margin-bottom: 9px;
  color: #cbd5e1;
}
.term-banner.is-ok {
  border-left-color: #4ade80;
  background: rgba(6, 78, 59, 0.35);
  color: #bbf7d0;
}
.term-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 8px;
}
.term-chip {
  font-family: monospace;
  font-size: 10px;
  font-weight: 700;
  color: #94a3b8;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 3px;
  padding: 4px 8px;
  cursor: pointer;
}
.term-chip.is-active {
  color: #020617;
  background: #facc15;
  border-color: #fef08a;
}
.term-log-table {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 8px;
}
.term-log-row {
  text-align: left;
  font-family: monospace;
  font-size: 11px;
  color: #e2e8f0;
  background: #0c1729;
  border: 1px solid #1e293b;
  border-radius: 3px;
  padding: 6px 8px;
  cursor: pointer;
  display: grid;
  grid-template-columns: 64px 44px 96px 1fr;
  gap: 6px;
  align-items: center;
}
.term-log-row:hover,
.term-log-row.is-selected {
  border-color: #38bdf8;
  background: #132542;
}
.term-id {
  font-weight: 700;
  color: #38bdf8;
}
.term-id.is-alert {
  color: #f87171;
}
.term-detail {
  background: #030712;
  border: 1px solid #0284c7;
  border-radius: 4px;
  padding: 8px 10px;
  color: #7dd3fc;
}
.term-q-card {
  background: #0c1729;
  border: 1px solid #1e3a5f;
  border-radius: 4px;
  padding: 9px 10px;
  margin-bottom: 8px;
}
.term-q-prompt {
  font-weight: 700;
  color: #f8fafc;
  margin-bottom: 7px;
}
.term-opts {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.term-opt {
  text-align: left;
  font-family: monospace;
  font-size: 11px;
  color: #cbd5e1;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 3px;
  padding: 6px 9px;
  cursor: pointer;
}
.term-opt.is-picked {
  color: #020617;
  background: #38bdf8;
  border-color: #e0f2fe;
  font-weight: 700;
}
.term-opt:disabled {
  cursor: default;
  opacity: 0.82;
}
.term-actions {
  display: flex;
  gap: 8px;
  margin-top: 6px;
}
.term-submit-btn {
  flex: 1;
  font-family: monospace;
  font-size: 11.5px;
  font-weight: 900;
  color: #052e16;
  background: #4ade80;
  border: 2px solid #86efac;
  border-radius: 4px;
  padding: 9px 12px;
  cursor: pointer;
}
.term-submit-btn:disabled {
  color: #86efac;
  background: #064e3b;
  border-color: #15803d;
  cursor: not-allowed;
  opacity: 0.85;
}
.term-done-close-btn {
  font-family: monospace;
  font-size: 11.5px;
  font-weight: 900;
  color: #f8fafc;
  background: #1d4ed8;
  border: 2px solid #60a5fa;
  border-radius: 4px;
  padding: 9px 14px;
  cursor: pointer;
}
.term-feedback {
  margin-top: 8px;
  padding: 8px 10px;
  border-radius: 4px;
  border: 1px solid #f59e0b;
  background: rgba(120, 53, 15, 0.35);
  color: #fde68a;
  font-weight: 700;
}
.term-feedback.is-ok {
  border-color: #4ade80;
  background: rgba(6, 78, 59, 0.45);
  color: #bbf7d0;
}
/* Dept 2 AcademyBrowser Phishing Simulation */
.browser-bar {
  display: flex;
  align-items: center;
  gap: 7px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 5px;
  padding: 5px 8px;
  margin-bottom: 9px;
}
.browser-badge {
  font-size: 9.5px;
  font-weight: 900;
  padding: 2px 6px;
  border-radius: 3px;
  flex-shrink: 0;
}
.browser-badge.is-danger {
  background: #7f1d1d;
  color: #fecaca;
  border: 1px solid #f87171;
}
.browser-badge.is-safe {
  background: #064e3b;
  color: #bbf7d0;
  border: 1px solid #4ade80;
}
.browser-url {
  font-size: 11px;
  color: #fef08a;
  overflow-x: auto;
  white-space: nowrap;
}
.phish-page {
  background: #1a1122;
  border: 2px dashed #f59e0b;
  border-radius: 6px;
  padding: 11px 12px;
  margin-bottom: 8px;
}
.phish-page.is-safe {
  background: #0a241d;
  border: 2px solid #4ade80;
}
.phish-urgent {
  display: inline-block;
  background: #dc2626;
  color: #ffffff;
  font-weight: 900;
  font-size: 10px;
  padding: 2px 7px;
  border-radius: 3px;
  margin-bottom: 6px;
}
.phish-title {
  font-size: 13px;
  font-weight: 900;
  color: #fde68a;
  margin-bottom: 4px;
}
.phish-form-mock {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  margin: 8px 0;
}
.phish-input-mock {
  background: #090d16;
  border: 1px solid #475569;
  border-radius: 3px;
  padding: 5px 8px;
  color: #64748b;
  font-size: 10px;
}
.source-box {
  background: #020612;
  border: 1px solid #1e3a5f;
  border-radius: 5px;
  padding: 8px;
  overflow-x: auto;
  font-size: 10.5px;
  line-height: 1.5;
}
.source-line {
  display: flex;
  gap: 10px;
  white-space: pre;
  padding: 1px 4px;
  border-radius: 2px;
}
.source-line.is-alert {
  background: rgba(153, 27, 27, 0.35);
  color: #fca5a5;
}
.source-line.is-clue {
  background: rgba(6, 78, 59, 0.45);
  color: #4ade80;
  font-weight: 700;
}
.source-ln {
  color: #475569;
  user-select: none;
  width: 20px;
  text-align: right;
  flex-shrink: 0;
}
/* Dept 2 TuxOS Mini Linux CLI */
.cli-goals {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 5px;
  margin-bottom: 8px;
}
.cli-goal {
  background: #0b1424;
  border: 1px solid #26354d;
  border-radius: 4px;
  padding: 5px 8px;
  font-size: 10px;
  color: #94a3b8;
}
.cli-goal.is-done {
  background: rgba(6, 78, 59, 0.38);
  border-color: #4ade80;
  color: #bbf7d0;
  font-weight: 700;
}
.cli-console {
  background: #02080d;
  border: 1px solid #14532d;
  border-radius: 5px;
  padding: 8px 10px;
  height: 150px;
  overflow-y: auto;
  font-size: 10.5px;
  line-height: 1.45;
  color: #d1fae5;
  margin-bottom: 7px;
  white-space: pre-wrap;
  word-break: break-word;
}
.cli-line-cmd {
  color: #4ade80;
  font-weight: 700;
  margin-top: 4px;
}
.cli-line-err {
  color: #fca5a5;
}
.cli-line-ok {
  color: #38bdf8;
  font-weight: 700;
}
.cli-input-row {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #030a14;
  border: 1px solid #22c55e;
  border-radius: 4px;
  padding: 4px 6px;
  margin-bottom: 7px;
}
.cli-prompt-tag {
  color: #4ade80;
  font-weight: 900;
  font-size: 10px;
  flex-shrink: 0;
}
.cli-input {
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  outline: none;
  color: #f8fafc;
  font-family: monospace;
  font-size: 11px;
}
.cli-run-btn {
  font-family: monospace;
  font-size: 10px;
  font-weight: 900;
  color: #052e16;
  background: #4ade80;
  border: none;
  border-radius: 3px;
  padding: 5px 9px;
  cursor: pointer;
  flex-shrink: 0;
}
.cli-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 8px;
}
.cli-chip {
  font-family: monospace;
  font-size: 10px;
  font-weight: 700;
  color: #a7f3d0;
  background: #0c1f1c;
  border: 1px solid #166534;
  border-radius: 4px;
  padding: 4px 8px;
  cursor: pointer;
}
.cli-chip:active {
  background: #166534;
}
/* Dept 3 AcademyDevTools (Routes, IDOR JSON, Race Condition Timeline) */
.web-resp-box {
  background: #020812;
  border: 1px solid #1e3a5f;
  border-radius: 5px;
  padding: 9px 10px;
  font-size: 10.5px;
  line-height: 1.5;
  white-space: pre-wrap;
  color: #cbd5e1;
  margin-bottom: 8px;
}
.web-resp-box.is-leak {
  border-color: #f87171;
  background: rgba(69, 10, 10, 0.35);
  color: #fecaca;
}
.web-resp-box.is-safe {
  border-color: #4ade80;
  background: rgba(6, 78, 59, 0.35);
  color: #bbf7d0;
}
.race-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 8px;
}
.race-row {
  background: #0b1424;
  border: 1px solid #1e3a5f;
  border-left: 4px solid #38bdf8;
  border-radius: 4px;
  padding: 6px 8px;
  display: grid;
  grid-template-columns: 54px 44px 1fr;
  gap: 6px;
  align-items: center;
  font-size: 10.5px;
}
.race-row.is-stale {
  border-left-color: #ef4444;
  background: rgba(69, 10, 10, 0.28);
}
.race-row.is-blocked {
  border-left-color: #4ade80;
  background: rgba(6, 78, 59, 0.25);
}
.race-bar-track {
  grid-column: 1 / -1;
  height: 5px;
  background: #0f172a;
  border-radius: 99px;
  overflow: hidden;
  margin-top: 2px;
}
.race-bar-fill {
  height: 100%;
  border-radius: 99px;
  background: #ef4444;
}
.race-row.is-blocked .race-bar-fill {
  background: #4ade80;
}
/* Bottom monitor bezel chin with engraved label and green power LED */
.term-chin {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 8px 0;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.2px;
  color: #94a3b8;
  flex-shrink: 0;
}
.term-led-wrap {
  display: flex;
  align-items: center;
  gap: 5px;
}
.term-led {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 6px #22c55e;
}
@media (max-width: 540px) {
  .term-log-row {
    grid-template-columns: 58px 40px 1fr;
  }
  .term-log-summary {
    grid-column: 1 / -1;
    color: #94a3b8;
  }
  .cli-goals {
    grid-template-columns: 1fr;
  }
  .phish-form-mock {
    grid-template-columns: 1fr;
  }
}
@media (max-height: 460px) {
  .term-backdrop {
    padding: 5px 8px;
  }
  .term-monitor {
    padding: 6px 7px 5px;
  }
  .cli-console {
    height: 102px;
  }
}
`;

class TerminalOverlay {
  constructor() {
    this.isOpen = false;
    this.initialized = false;
    this.mode = 'dept1_terminal';
    this.activeTab = 'logs';
    this.selectedFilter = 'ALL';
    this.selectedLogIndex = 3;
    this.answers = {};
    this.kioskAnswers = {};
    this.dept3Answers = {};
    this.selectedRoutePath = '/';
    this.selectedIdorId = '1042';
    this.feedback = null;
    this.getState = null;
    this.onDept1Solved = null;
    this.onDept2KioskVerified = null;
    this.onDept2CliSolved = null;
    this.onDept3Solved = null;
    this.cliWasSolved = false;
    this.resetCliSession(false);
  }

  resetCliSession(alreadySolved = false) {
    this.cliWasSolved = alreadySolved;
    this.cliHistory = [
      {
        kind: 'ok',
        text: alreadySolved
          ? 'TuxOS v6.8 LTS (Sandbox Mode) - /opt/cafe-kiosk is SECURED.'
          : 'TuxOS v6.8 LTS - Connected to /opt/cafe-kiosk. Type a command or tap a chip below.'
      }
    ];
    this.cliProgress = {
      listedAll: alreadySolved,
      readSecret: alreadySolved,
      greppedRedirect: alreadySolved,
      fixedPerms: alreadySolved
    };
    this.kioskConfMode = alreadySolved ? '644' : '777';
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('terminal-overlay-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'terminal-overlay-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = TERMINAL_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'term-backdrop';
    this.backdrop.innerHTML = `
      <div class="term-monitor" role="dialog" aria-modal="true" aria-label="AcademyOS Workstation Monitor">
        <div class="term-screen">
          <div class="term-os-bar">
            <div class="term-os-left">
              <div class="term-os-dots">
                <span class="term-os-dot r"></span>
                <span class="term-os-dot y"></span>
                <span class="term-os-dot g"></span>
              </div>
              <div class="term-os-title">AcademyOS v4.2 // Event Viewer Console</div>
            </div>
            <button type="button" class="term-close-btn">EXIT [X]</button>
          </div>
          <div class="term-nav"></div>
          <div class="term-body"></div>
        </div>
        <div class="term-chin">
          <span class="term-chin-label">CYBER ACADEMY WORKSTATION // NODE-01</span>
          <span class="term-led-wrap"><span class="term-led"></span>PWR</span>
        </div>
      </div>
    `;
    document.body.appendChild(this.backdrop);

    this.titleEl = this.backdrop.querySelector('.term-os-title');
    this.navEl = this.backdrop.querySelector('.term-nav');
    this.bodyEl = this.backdrop.querySelector('.term-body');
    this.chinLabelEl = this.backdrop.querySelector('.term-chin-label');

    this.backdrop.querySelector('.term-close-btn').addEventListener('click', () => {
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

  open({
    mode = 'dept1_terminal',
    getState,
    onDept1Solved,
    onDept2KioskVerified,
    onDept2CliSolved,
    onDept3Solved
  }) {
    this.init();
    this.mode = mode;
    this.getState = getState;
    this.onDept1Solved = onDept1Solved;
    this.onDept2KioskVerified = onDept2KioskVerified;
    this.onDept2CliSolved = onDept2CliSolved;
    this.onDept3Solved = onDept3Solved;
    this.feedback = null;

    const state = this.getState ? this.getState() : { earnedSeals: [], storyFlags: {} };
    if (mode === 'dept1_terminal') {
      this.activeTab = 'logs';
    } else if (mode === 'dept2_cafe_kiosk') {
      this.activeTab = 'browser';
    } else if (mode === 'dept2_linux_cli') {
      this.activeTab = 'cli';
      const hasShellSeal = (state.earnedSeals || []).includes(DEPT2_DATA.sealId);
      if (hasShellSeal !== this.cliWasSolved || (!hasShellSeal && !this.cliProgress.listedAll)) {
        this.resetCliSession(hasShellSeal);
      }
    } else if (mode === 'dept3_web_inspector') {
      this.activeTab = 'routes';
    }

    this.isOpen = true;
    this.backdrop.classList.add('is-open');
    this.render();
  }

  close() {
    this.isOpen = false;
    this.backdrop?.classList.remove('is-open');
  }

  render() {
    const state = this.getState ? this.getState() : { earnedSeals: [], storyFlags: {} };
    if (this.mode === 'dept1_terminal') {
      this.renderDept1(state);
    } else if (this.mode === 'dept2_cafe_kiosk') {
      this.renderDept2Kiosk(state);
    } else if (this.mode === 'dept2_linux_cli') {
      this.renderDept2Cli(state);
    } else if (this.mode === 'dept3_web_inspector') {
      this.renderDept3Web(state);
    }
  }

  // =========================================================================
  // DEPT 1: ORIENTATION HALL - EVENT VIEWER CONSOLE
  // =========================================================================
  renderDept1(state) {
    const solved = (state.earnedSeals || []).includes(DEPT1_DATA.sealId);
    if (solved) {
      for (const q of DEPT1_DATA.questions) {
        this.answers[q.id] = q.answer;
      }
    }

    this.titleEl.textContent = 'AcademyOS // Orientation Event Viewer';
    this.chinLabelEl.textContent = 'CYBER ACADEMY WORKSTATION // NODE-01';
    this.navEl.style.display = 'flex';

    const tabs = [
      { id: 'logs', label: '1. EVENT VIEWER' },
      { id: 'audit', label: solved ? '2. AUDIT [VERIFIED]' : '2. REMEDIATION AUDIT' }
    ];

    this.renderNavTabs(tabs);
    if (this.activeTab === 'logs') this.renderDept1Logs(solved);
    else this.renderDept1Audit(solved);
  }

  renderNavTabs(tabs) {
    this.navEl.innerHTML = '';
    for (const tab of tabs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `term-tab ${this.activeTab === tab.id ? 'is-active' : ''}`;
      btn.textContent = tab.label;
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.activeTab = tab.id;
        this.feedback = null;
        this.render();
      });
      this.navEl.appendChild(btn);
    }
  }

  renderDept1Logs(solved) {
    const filtered =
      this.selectedFilter === 'ALL'
        ? DEPT1_DATA.logs
        : DEPT1_DATA.logs.filter((l) => l.eventId === this.selectedFilter);

    const activeLog = filtered[this.selectedLogIndex] || filtered[0];

    this.bodyEl.innerHTML = `
      <div class="term-banner ${solved ? 'is-ok' : ''}">
        ${
          solved
            ? '[STATUS: ONLINE] Welcome screen restored. Rogue account removed and Identity Seal granted.'
            : `[ALERT] ${DEPT1_DATA.briefing}`
        }
      </div>
      <div class="term-filters"></div>
      <div class="term-log-table"></div>
      <div class="term-detail"></div>
    `;

    const filtersWrap = this.bodyEl.querySelector('.term-filters');
    for (const f of DEPT1_DATA.filters) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `term-chip ${this.selectedFilter === f.id ? 'is-active' : ''}`;
      btn.textContent = f.label;
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.selectedFilter = f.id;
        this.selectedLogIndex = 0;
        this.render();
      });
      filtersWrap.appendChild(btn);
    }

    const tableWrap = this.bodyEl.querySelector('.term-log-table');
    filtered.forEach((entry, idx) => {
      const isAlert = entry.eventId === '4720' || entry.eventId === '4732';
      const row = document.createElement('button');
      row.type = 'button';
      row.className = `term-log-row ${entry === activeLog ? 'is-selected' : ''}`;
      row.innerHTML = `
        <span>${entry.time}</span>
        <span class="term-id ${isAlert ? 'is-alert' : ''}">${entry.eventId}</span>
        <span>${entry.account}</span>
        <span class="term-log-summary">${entry.summary}</span>
      `;
      row.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.selectedLogIndex = idx;
        this.render();
      });
      tableWrap.appendChild(row);
    });

    const detailWrap = this.bodyEl.querySelector('.term-detail');
    if (activeLog) {
      detailWrap.innerHTML = `<strong>&gt; EVENT ${activeLog.eventId} [${activeLog.account}]:</strong><br/>${activeLog.details}`;
    }
  }

  renderDept1Audit(solved) {
    this.bodyEl.innerHTML = '';

    for (const q of DEPT1_DATA.questions) {
      const card = document.createElement('div');
      card.className = 'term-q-card';
      card.innerHTML = `<div class="term-q-prompt">${q.prompt}</div><div class="term-opts"></div>`;
      const optsEl = card.querySelector('.term-opts');

      for (const opt of q.options) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `term-opt ${this.answers[q.id] === opt.value ? 'is-picked' : ''}`;
        btn.textContent = opt.label;
        btn.disabled = solved;
        if (!solved) {
          btn.addEventListener('click', () => {
            soundManager.playSfx('tap');
            this.answers[q.id] = opt.value;
            this.feedback = null;
            this.render();
          });
        }
        optsEl.appendChild(btn);
      }

      this.bodyEl.appendChild(card);
    }

    const actions = document.createElement('div');
    actions.className = 'term-actions';

    const submitBtn = document.createElement('button');
    submitBtn.type = 'button';
    submitBtn.className = 'term-submit-btn';
    submitBtn.disabled = solved;
    submitBtn.textContent = solved
      ? 'AUDIT VERIFIED - IDENTITY SEAL GRANTED'
      : 'EXECUTE REMEDIATION & VERIFY';
    if (!solved) {
      submitBtn.addEventListener('click', () => this.handleVerifyDept1());
    }
    actions.appendChild(submitBtn);

    if (solved) {
      actions.appendChild(this.makeCloseMonitorBtn());
    }

    this.bodyEl.appendChild(actions);

    if (solved) {
      const okBox = document.createElement('div');
      okBox.className = 'term-feedback is-ok';
      okBox.textContent =
        'VERIFIED! Rogue account phantom_guest removed from Administrators. Field Guide Card #1 unlocked in your Phone!';
      this.bodyEl.appendChild(okBox);
    } else if (this.feedback) {
      const fb = document.createElement('div');
      fb.className = `term-feedback ${this.feedback.ok ? 'is-ok' : ''}`;
      fb.textContent = this.feedback.message;
      this.bodyEl.appendChild(fb);
    }
  }

  handleVerifyDept1() {
    const state = this.getState ? this.getState() : { earnedSeals: [] };
    if ((state.earnedSeals || []).includes(DEPT1_DATA.sealId)) return;

    for (const q of DEPT1_DATA.questions) {
      if (!this.answers[q.id]) {
        soundManager.playSfx('error');
        this.feedback = {
          ok: false,
          message: 'Select an answer for all 3 audit checks before executing remediation.'
        };
        this.render();
        return;
      }
    }

    for (const q of DEPT1_DATA.questions) {
      if (this.answers[q.id] !== q.answer) {
        soundManager.playSfx('error');
        this.feedback = {
          ok: false,
          message: `Audit mismatch on "${q.prompt}" Hint: ${q.hint}`
        };
        this.render();
        return;
      }
    }

    soundManager.playSfx('seal');
    if (typeof this.onDept1Solved === 'function') {
      this.onDept1Solved();
    }
    this.feedback = null;
    this.render();
  }

  // =========================================================================
  // DEPT 2 (PART 1): CAFE KIOSK - PHISHING BROWSER & VIEW PAGE SOURCE
  // =========================================================================
  renderDept2Kiosk(state) {
    const flags = state.storyFlags || {};
    const hasShellSeal = (state.earnedSeals || []).includes(DEPT2_DATA.sealId);
    const verified = Boolean(flags.inspectedCafePhishing || hasShellSeal);

    if (verified) {
      for (const q of DEPT2_DATA.kiosk.questions) {
        this.kioskAnswers[q.id] = q.answer;
      }
    }

    this.titleEl.textContent = DEPT2_DATA.kiosk.title;
    this.chinLabelEl.textContent = 'CAMPUS CAFE KIOSK // NODE-02A';
    this.navEl.style.display = 'flex';

    const tabs = [
      { id: 'browser', label: '1. BROWSER' },
      { id: 'source', label: '2. VIEW SOURCE' },
      { id: 'check', label: verified ? '3. CHECK [VERIFIED]' : '3. PHISHING CHECK' }
    ];

    this.renderNavTabs(tabs);

    if (this.activeTab === 'browser') this.renderKioskBrowser(hasShellSeal, verified);
    else if (this.activeTab === 'source') this.renderKioskSource();
    else this.renderKioskCheck(verified);
  }

  renderKioskBrowser(hasShellSeal, verified) {
    const kiosk = DEPT2_DATA.kiosk;
    this.bodyEl.innerHTML = `
      <div class="term-banner ${verified ? 'is-ok' : ''}">
        ${
          hasShellSeal
            ? '[KIOSK RESTORED] Malicious redirect removed. Cafe Kiosk now loads the official HTTPS menu portal!'
            : verified
              ? '[PHISHING LOGGED] Great catch! Now move to the green Linux Lab Terminal on the right to audit /opt/cafe-kiosk.'
              : `[WARNING] ${kiosk.briefing}`
        }
      </div>
      <div class="browser-bar">
        <span class="browser-badge ${hasShellSeal ? 'is-safe' : 'is-danger'}">${
          hasShellSeal ? 'HTTPS SAFE' : 'NOT SECURE'
        }</span>
        <span class="browser-url">${hasShellSeal ? kiosk.officialUrl : kiosk.url}</span>
      </div>
      <div class="phish-page ${hasShellSeal ? 'is-safe' : ''}">
        ${
          hasShellSeal
            ? `
          <div class="phish-title" style="color:#4ade80;">CYBER ACADEMY CAMPUS CAFE - OFFICIAL MENU</div>
          <div>Espresso Byte (2 Cr) | Matcha Packet Latte (3 Cr) | Cold Brew Firewall (3 Cr)</div>
          <div style="margin-top:6px;color:#94a3b8;">No Academy password required. Verified TLS connection active.</div>
        `
            : `
          <div class="phish-urgent">URGENT - OFFER EXPIRES IN 00:59!</div>
          <div class="phish-title">FREE ICED LATTE FOR FIRST 5 CADETS!!</div>
          <div>Verify your Cyber Acaderny student login immediately to claim your free drink!</div>
          <div class="phish-form-mock">
            <div class="phish-input-mock">Academy Username (blocked)</div>
            <div class="phish-input-mock">Academy Password (blocked)</div>
          </div>
          <div style="font-size:10px;color:#fca5a5;">
            Notice anything weird in the URL bar? Tap VIEW SOURCE to inspect index.html!
          </div>
        `
        }
      </div>
    `;

    const srcBtn = document.createElement('button');
    srcBtn.type = 'button';
    srcBtn.className = 'term-done-close-btn';
    srcBtn.textContent = 'INSPECT HTML PAGE SOURCE ->';
    srcBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.activeTab = 'source';
      this.render();
    });
    this.bodyEl.appendChild(srcBtn);
  }

  renderKioskSource() {
    const linesHtml = DEPT2_DATA.kiosk.sourceLines
      .map((line, idx) => {
        const isAlert = line.includes('steal-creds') || line.includes('Acaderny');
        const isClue = line.includes('<!--');
        const cls = isClue ? 'is-clue' : isAlert ? 'is-alert' : '';
        return `<div class="source-line ${cls}"><span class="source-ln">${String(idx + 1).padStart(
          2,
          '0'
        )}</span><span>${escapeHtml(line)}</span></div>`;
      })
      .join('');

    this.bodyEl.innerHTML = `
      <div class="term-banner">
        <strong>view-source:${DEPT2_DATA.kiosk.url}</strong> - Check form action targets and hidden HTML comments!
      </div>
      <div class="source-box">${linesHtml}</div>
      <div class="term-actions"></div>
    `;

    const actions = this.bodyEl.querySelector('.term-actions');
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'term-submit-btn';
    nextBtn.textContent = 'PROCEED TO PHISHING CHECK ->';
    nextBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.activeTab = 'check';
      this.render();
    });
    actions.appendChild(nextBtn);
  }

  renderKioskCheck(verified) {
    this.bodyEl.innerHTML = '';

    for (const q of DEPT2_DATA.kiosk.questions) {
      const card = document.createElement('div');
      card.className = 'term-q-card';
      card.innerHTML = `<div class="term-q-prompt">${q.prompt}</div><div class="term-opts"></div>`;
      const optsEl = card.querySelector('.term-opts');

      for (const opt of q.options) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `term-opt ${this.kioskAnswers[q.id] === opt.value ? 'is-picked' : ''}`;
        btn.textContent = opt.label;
        btn.disabled = verified;
        if (!verified) {
          btn.addEventListener('click', () => {
            soundManager.playSfx('tap');
            this.kioskAnswers[q.id] = opt.value;
            this.feedback = null;
            this.render();
          });
        }
        optsEl.appendChild(btn);
      }

      this.bodyEl.appendChild(card);
    }

    const actions = document.createElement('div');
    actions.className = 'term-actions';

    const submitBtn = document.createElement('button');
    submitBtn.type = 'button';
    submitBtn.className = 'term-submit-btn';
    submitBtn.disabled = verified;
    submitBtn.textContent = verified
      ? 'PHISHING CONFIRMED - LINUX LAB UNLOCKED'
      : 'VERIFY PHISHING REPORT';
    if (!verified) {
      submitBtn.addEventListener('click', () => this.handleVerifyDept2Kiosk());
    }
    actions.appendChild(submitBtn);

    if (verified) {
      actions.appendChild(this.makeCloseMonitorBtn());
    }

    this.bodyEl.appendChild(actions);

    if (verified) {
      const okBox = document.createElement('div');
      okBox.className = 'term-feedback is-ok';
      okBox.textContent =
        'CONFIRMED! You stopped Kai from getting phished and uncovered /opt/cafe-kiosk/.secret_menu. Head to the green Linux Lab Terminal!';
      this.bodyEl.appendChild(okBox);
    } else if (this.feedback) {
      const fb = document.createElement('div');
      fb.className = `term-feedback ${this.feedback.ok ? 'is-ok' : ''}`;
      fb.textContent = this.feedback.message;
      this.bodyEl.appendChild(fb);
    }
  }

  handleVerifyDept2Kiosk() {
    const state = this.getState ? this.getState() : { storyFlags: {}, earnedSeals: [] };
    if (state.storyFlags?.inspectedCafePhishing || (state.earnedSeals || []).includes(DEPT2_DATA.sealId)) {
      return;
    }

    for (const q of DEPT2_DATA.kiosk.questions) {
      if (!this.kioskAnswers[q.id]) {
        soundManager.playSfx('error');
        this.feedback = {
          ok: false,
          message: 'Answer both phishing checks before logging the report.'
        };
        this.render();
        return;
      }
    }

    for (const q of DEPT2_DATA.kiosk.questions) {
      if (this.kioskAnswers[q.id] !== q.answer) {
        soundManager.playSfx('error');
        this.feedback = {
          ok: false,
          message: `Check mismatch! Hint: ${q.hint}`
        };
        this.render();
        return;
      }
    }

    soundManager.playSfx('save');
    if (typeof this.onDept2KioskVerified === 'function') {
      this.onDept2KioskVerified();
    }
    this.feedback = null;
    this.render();
  }

  // =========================================================================
  // DEPT 2 (PART 2): LINUX LAB TERMINAL - INTERACTIVE MINI LINUX CLI
  // =========================================================================
  renderDept2Cli(state) {
    const solved = (state.earnedSeals || []).includes(DEPT2_DATA.sealId);
    const cli = DEPT2_DATA.cli;
    const p = this.cliProgress;
    const allDone = solved || (p.listedAll && p.readSecret && p.greppedRedirect && p.fixedPerms);

    this.titleEl.textContent = cli.title;
    this.chinLabelEl.textContent = 'LINUX LAB WORKSTATION // NODE-02B';
    this.navEl.style.display = 'none';

    const historyHtml = this.cliHistory
      .map((entry) => {
        const cls =
          entry.kind === 'cmd'
            ? 'cli-line-cmd'
            : entry.kind === 'err'
              ? 'cli-line-err'
              : entry.kind === 'ok'
                ? 'cli-line-ok'
                : '';
        return `<div class="${cls}">${escapeHtml(entry.text)}</div>`;
      })
      .join('');

    this.bodyEl.innerHTML = `
      <div class="term-banner ${solved ? 'is-ok' : ''}">
        ${
          solved
            ? '[STATUS: SECURED] /opt/cafe-kiosk hardened & Shell Seal earned! CLI remains open for sandbox practice.'
            : `[LINUX LAB] ${cli.briefing}`
        }
      </div>
      <div class="cli-goals">
        <div class="cli-goal ${p.listedAll ? 'is-done' : ''}">${p.listedAll ? '[OK]' : '[1]'} List dotfiles & perms (ls -la)</div>
        <div class="cli-goal ${p.readSecret ? 'is-done' : ''}">${p.readSecret ? '[OK]' : '[2]'} Read hidden clue (cat .secret_menu)</div>
        <div class="cli-goal ${p.greppedRedirect ? 'is-done' : ''}">${p.greppedRedirect ? '[OK]' : '[3]'} Find hijack (grep redirect kiosk.conf)</div>
        <div class="cli-goal ${p.fixedPerms ? 'is-done' : ''}">${p.fixedPerms ? '[OK]' : '[4]'} Lock 777 config (chmod 644 kiosk.conf)</div>
      </div>
      <div class="cli-console" id="cli-console-box">${historyHtml}</div>
      <div class="cli-input-row">
        <span class="cli-prompt-tag">$</span>
        <input
          type="text"
          class="cli-input"
          placeholder="Type Linux command (or tap a chip below)..."
          autocomplete="off"
          autocapitalize="none"
          spellcheck="false"
        />
        <button type="button" class="cli-run-btn">RUN</button>
      </div>
      <div class="cli-chips"></div>
      <div class="term-actions"></div>
    `;

    const consoleBox = this.bodyEl.querySelector('#cli-console-box');
    consoleBox.scrollTop = consoleBox.scrollHeight;

    const inputEl = this.bodyEl.querySelector('.cli-input');
    const runBtn = this.bodyEl.querySelector('.cli-run-btn');

    const submitCommand = (refocus = false) => {
      const cmd = inputEl.value.trim();
      if (!cmd) return;
      this.executeCliCommand(cmd);
      if (refocus) {
        this.bodyEl.querySelector('.cli-input')?.focus();
      }
    };

    runBtn.addEventListener('click', () => submitCommand(false));
    inputEl.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') {
        e.preventDefault();
        submitCommand(true);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        this.close();
      }
    });

    const chipsWrap = this.bodyEl.querySelector('.cli-chips');
    for (const chipCmd of cli.quickChips) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'cli-chip';
      chip.textContent = chipCmd;
      chip.addEventListener('click', () => {
        this.executeCliCommand(chipCmd);
      });
      chipsWrap.appendChild(chip);
    }

    const actions = this.bodyEl.querySelector('.term-actions');
    const claimBtn = document.createElement('button');
    claimBtn.type = 'button';
    claimBtn.className = 'term-submit-btn';
    claimBtn.disabled = solved || !allDone;
    claimBtn.textContent = solved
      ? 'KIOSK HARDENED - SHELL SEAL GRANTED'
      : allDone
        ? 'VERIFY FIX & CLAIM SHELL SEAL'
        : 'COMPLETE ALL 4 CLI TASKS TO VERIFY';
    if (!solved && allDone) {
      claimBtn.addEventListener('click', () => {
        soundManager.playSfx('seal');
        if (typeof this.onDept2CliSolved === 'function') {
          this.onDept2CliSolved();
        }
        this.render();
      });
    }
    actions.appendChild(claimBtn);

    if (solved) {
      actions.appendChild(this.makeCloseMonitorBtn());
      const okBox = document.createElement('div');
      okBox.className = 'term-feedback is-ok';
      okBox.textContent =
        'VERIFIED! Shell Seal earned and Analyst Field Guide Card #2 unlocked in your Phone! Report back to Dean Vera in the Quad.';
      this.bodyEl.appendChild(okBox);
    }
  }

  executeCliCommand(rawCmd) {
    const clean = rawCmd.trim().replace(/\s+/g, ' ');
    const parts = clean.split(' ');
    const base = parts[0].toLowerCase();
    const args = parts.slice(1);
    const files = DEPT2_DATA.cli.files;

    this.cliHistory.push({ kind: 'cmd', text: `${DEPT2_DATA.cli.prompt} ${clean}` });

    if (base === 'clear') {
      soundManager.playSfx('tap');
      this.cliHistory = [{ kind: 'ok', text: 'Console cleared. Working directory: /opt/cafe-kiosk' }];
      this.render();
      return;
    }

    if (base === 'help') {
      soundManager.playSfx('tap');
      this.cliHistory.push({
        kind: 'out',
        text: [
          'Available commands in /opt/cafe-kiosk:',
          '  pwd                      Show current directory',
          '  ls / ls -la              List files (use -la for hidden dotfiles & permissions)',
          '  cat <file>               Read file contents (e.g. cat .secret_menu)',
          '  grep <word> <file>       Search text inside a file (e.g. grep redirect kiosk.conf)',
          '  chmod <644|600> <file>   Change file permissions (fix 777 on kiosk.conf)',
          '  whoami / clear           Show user or clear screen'
        ].join('\n')
      });
      this.render();
      return;
    }

    if (base === 'pwd') {
      soundManager.playSfx('tap');
      this.cliHistory.push({ kind: 'out', text: '/opt/cafe-kiosk' });
      this.render();
      return;
    }

    if (base === 'whoami') {
      soundManager.playSfx('tap');
      this.cliHistory.push({ kind: 'out', text: 'cadet (Junior Defender Trial)' });
      this.render();
      return;
    }

    if (base === 'ls' || base === 'll') {
      soundManager.playSfx('tap');
      const flagStr = args.join(' ');
      const showAll = base === 'll' || (flagStr.includes('a') && flagStr.includes('l')) || flagStr === '-la' || flagStr === '-al';
      const permStr =
        this.kioskConfMode === '644'
          ? '-rw-r--r--'
          : this.kioskConfMode === '600'
            ? '-rw-------'
            : '-rwxrwxrwx';

      if (showAll) {
        this.cliProgress.listedAll = true;
        const permNote = this.kioskConfMode === '777' ? '  <-- DANGER: world-writable 777!' : '  (secured)';
        this.cliHistory.push({
          kind: 'out',
          text: [
            'total 24',
            'drwxr-xr-x 2 root kiosk 4096 Dec 22 08:20 .',
            'drwxr-xr-x 5 root root  4096 Dec 22 08:10 ..',
            '-rw-r--r-- 1 root kiosk  248 Dec 22 08:21 .secret_menu',
            `${permStr} 1 root kiosk  312 Dec 22 08:22 kiosk.conf${permNote}`,
            '-rw-r--r-- 1 root kiosk  184 Dec 22 08:15 menu.txt',
            '-rwxr-xr-x 1 root kiosk  410 Dec 22 08:15 order_sync.sh'
          ].join('\n')
        });
      } else if (flagStr.includes('a')) {
        this.cliHistory.push({
          kind: 'out',
          text: '.  ..  .secret_menu  kiosk.conf  menu.txt  order_sync.sh\n(Tip: run "ls -la" to inspect file permissions too!)'
        });
      } else {
        this.cliHistory.push({
          kind: 'out',
          text: 'kiosk.conf  menu.txt  order_sync.sh\n(Tip: hidden dotfiles start with "." - run "ls -la" to reveal them and check permissions!)'
        });
      }
      this.render();
      return;
    }

    if (base === 'cat') {
      const target = (args[0] || '').replace(/^\/opt\/cafe-kiosk\//, '').replace(/^\.\//, '');
      if (!target) {
        soundManager.playSfx('error');
        this.cliHistory.push({ kind: 'err', text: 'Usage: cat <filename> (example: cat .secret_menu)' });
      } else if (target === 'kiosk.conf') {
        soundManager.playSfx('tap');
        const content = this.kioskConfMode === '777' ? files['kiosk.conf'] : files['kiosk.conf.secured'];
        this.cliHistory.push({ kind: 'out', text: content.join('\n') });
      } else if (files[target]) {
        soundManager.playSfx('tap');
        if (target === '.secret_menu') this.cliProgress.readSecret = true;
        this.cliHistory.push({ kind: 'out', text: files[target].join('\n') });
      } else {
        soundManager.playSfx('error');
        this.cliHistory.push({ kind: 'err', text: `cat: ${target}: No such file or directory` });
      }
      this.render();
      return;
    }

    if (base === 'grep') {
      const cleanedArgs = args.filter((a) => !a.startsWith('-'));
      const pattern = (cleanedArgs[0] || '').replace(/^["']|["']$/g, '');
      const target = (cleanedArgs[1] || '').replace(/^\/opt\/cafe-kiosk\//, '').replace(/^\.\//, '');
      if (!pattern || !target) {
        soundManager.playSfx('error');
        this.cliHistory.push({ kind: 'err', text: 'Usage: grep <pattern> <file> (example: grep redirect kiosk.conf)' });
      } else if (target === 'kiosk.conf' || files[target]) {
        const lines =
          target === 'kiosk.conf'
            ? this.kioskConfMode === '777'
              ? files['kiosk.conf']
              : files['kiosk.conf.secured']
            : files[target];
        const matches = lines.filter((line) => line.toLowerCase().includes(pattern.toLowerCase()));
        if (matches.length) {
          soundManager.playSfx('tap');
          if (target === 'kiosk.conf' && pattern.toLowerCase().includes('redirect')) {
            this.cliProgress.greppedRedirect = true;
          }
          this.cliHistory.push({ kind: 'ok', text: matches.join('\n') });
        } else {
          soundManager.playSfx('tap');
          this.cliHistory.push({ kind: 'out', text: `(no lines matched "${pattern}" in ${target})` });
        }
      } else {
        soundManager.playSfx('error');
        this.cliHistory.push({ kind: 'err', text: `grep: ${target}: No such file or directory` });
      }
      this.render();
      return;
    }

    if (base === 'chmod') {
      const modeArg = args[0] || '';
      const target = (args[1] || '').replace(/^\/opt\/cafe-kiosk\//, '').replace(/^\.\//, '');
      if (!modeArg || !target) {
        soundManager.playSfx('error');
        this.cliHistory.push({ kind: 'err', text: 'Usage: chmod <mode> <file> (example: chmod 644 kiosk.conf)' });
      } else if (target !== 'kiosk.conf') {
        soundManager.playSfx('error');
        this.cliHistory.push({
          kind: 'err',
          text: `Only kiosk.conf has unsafe 777 permissions right now! Try: chmod 644 kiosk.conf`
        });
      } else if (modeArg === '644' || modeArg === '600' || modeArg === '0644' || modeArg === '0600') {
        soundManager.playSfx('save');
        this.kioskConfMode = modeArg.endsWith('600') ? '600' : '644';
        this.cliProgress.fixedPerms = true;
        const sym = this.kioskConfMode === '600' ? '-rw-------' : '-rw-r--r--';
        this.cliHistory.push({
          kind: 'ok',
          text: `SUCCESS! Updated kiosk.conf permissions to ${sym} (${this.kioskConfMode}).\nWorld-writable 777 removed and injected phishing redirect purged!`
        });
      } else if (modeArg === '777') {
        soundManager.playSfx('error');
        this.cliHistory.push({
          kind: 'err',
          text: '777 lets ANY user overwrite kiosk.conf! Use chmod 644 kiosk.conf or chmod 600 kiosk.conf instead.'
        });
      } else {
        soundManager.playSfx('error');
        this.cliHistory.push({
          kind: 'err',
          text: `Use least-privilege config permissions: chmod 644 kiosk.conf (rw-r--r--) or chmod 600 kiosk.conf (rw-------).`
        });
      }
      this.render();
      return;
    }

    soundManager.playSfx('error');
    this.cliHistory.push({
      kind: 'err',
      text: `bash: ${base}: command not found (type "help" or tap a quick-command chip below)`
    });
    this.render();
  }

  // =========================================================================
  // DEPT 3: ARCADE & MERCH WING - WEB ENUMERATION, IDOR & RACE TIMELINE
  // =========================================================================
  renderDept3Web(state) {
    const solved = (state.earnedSeals || []).includes(DEPT3_DATA.sealId);
    if (solved) {
      for (const q of DEPT3_DATA.questions) {
        this.dept3Answers[q.id] = q.answer;
      }
    }

    this.titleEl.textContent = DEPT3_DATA.title;
    this.chinLabelEl.textContent = 'ARCADE MERCH KIOSK // NODE-03';
    this.navEl.style.display = 'flex';

    const tabs = [
      { id: 'routes', label: '1. ROUTES' },
      { id: 'idor', label: '2. API & IDOR' },
      { id: 'race', label: '3. RACE TIMELINE' },
      { id: 'patch', label: solved ? '4. PATCH [VERIFIED]' : '4. PATCH & VERIFY' }
    ];

    this.renderNavTabs(tabs);

    if (this.activeTab === 'routes') this.renderDept3Routes(solved);
    else if (this.activeTab === 'idor') this.renderDept3Idor(solved);
    else if (this.activeTab === 'race') this.renderDept3Race(solved);
    else this.renderDept3Patch(solved);
  }

  renderDept3Routes(solved) {
    const activeRoute =
      DEPT3_DATA.routes.find((r) => r.path === this.selectedRoutePath) || DEPT3_DATA.routes[0];

    this.bodyEl.innerHTML = `
      <div class="term-banner ${solved ? 'is-ok' : ''}">
        ${
          solved
            ? '[PORTAL HARDENED] Staging route /dev-vouchers disabled, IDOR patched, and atomic redeem locks active!'
            : `[WEB ENUMERATION] ${DEPT3_DATA.briefing}`
        }
      </div>
      <div class="term-filters"></div>
      <div class="browser-bar">
        <span class="browser-badge ${
          solved && activeRoute.path === '/dev-vouchers'
            ? 'is-safe'
            : activeRoute.alert
              ? 'is-danger'
              : 'is-safe'
        }">${
          solved && activeRoute.path === '/dev-vouchers' ? '403 BLOCKED' : activeRoute.status
        }</span>
        <span class="browser-url">https://merch.cyber-academy.local${activeRoute.path}</span>
      </div>
      <div class="web-resp-box ${
        solved && activeRoute.path === '/dev-vouchers'
          ? 'is-safe'
          : activeRoute.alert
            ? 'is-leak'
            : ''
      }"></div>
    `;

    const chips = this.bodyEl.querySelector('.term-filters');
    for (const r of DEPT3_DATA.routes) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `term-chip ${activeRoute.path === r.path ? 'is-active' : ''}`;
      btn.textContent = `GET ${r.path}`;
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.selectedRoutePath = r.path;
        this.render();
      });
      chips.appendChild(btn);
    }

    const respBox = this.bodyEl.querySelector('.web-resp-box');
    if (solved && activeRoute.path === '/dev-vouchers') {
      respBox.textContent =
        '403 FORBIDDEN\nStaging panel /dev-vouchers removed from production and protected behind admin auth!';
    } else {
      respBox.textContent = activeRoute.body.join('\n');
    }

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'term-done-close-btn';
    nextBtn.textContent = 'TEST /api/order IDOR ->';
    nextBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.activeTab = 'idor';
      this.render();
    });
    this.bodyEl.appendChild(nextBtn);
  }

  renderDept3Idor(solved) {
    const rec =
      DEPT3_DATA.idorRecords.find((r) => r.id === this.selectedIdorId) || DEPT3_DATA.idorRecords[0];
    const blockedNow = solved && rec.isLeak;

    this.bodyEl.innerHTML = `
      <div class="term-banner ${solved ? 'is-ok' : ''}">
        ${
          solved
            ? '[IDOR PATCHED] Backend now checks the authenticated session before returning any cadet_id order.'
            : '[IDOR TEST] You are logged in as cadet_id=1042. Tap another cadet_id below to see if the server enforces ownership!'
        }
      </div>
      <div class="term-filters"></div>
      <div class="browser-bar">
        <span class="browser-badge ${
          blockedNow ? 'is-safe' : rec.isLeak ? 'is-danger' : 'is-safe'
        }">${blockedNow ? '403 FORBIDDEN' : rec.status}</span>
        <span class="browser-url">GET /api/order?cadet_id=${rec.id}</span>
      </div>
      <div class="web-resp-box ${
        blockedNow ? 'is-safe' : rec.isLeak ? 'is-leak' : ''
      }"></div>
      <div class="term-detail"></div>
    `;

    const chips = this.bodyEl.querySelector('.term-filters');
    for (const item of DEPT3_DATA.idorRecords) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `term-chip ${rec.id === item.id ? 'is-active' : ''}`;
      btn.textContent = item.label;
      btn.addEventListener('click', () => {
        soundManager.playSfx(item.isLeak && !solved ? 'error' : 'tap');
        this.selectedIdorId = item.id;
        this.render();
      });
      chips.appendChild(btn);
    }

    const respBox = this.bodyEl.querySelector('.web-resp-box');
    const detailBox = this.bodyEl.querySelector('.term-detail');
    if (blockedNow) {
      respBox.textContent = '{\n  "error": "403 Forbidden",\n  "message": "Authenticated cadet 1042 cannot access cadet_id ' + rec.id + '."\n}';
      detailBox.innerHTML =
        '<strong>&gt; SERVER-SIDE AUTHORIZATION VERIFIED:</strong> Direct object reference attacks are now blocked!';
    } else {
      respBox.textContent = rec.json.join('\n');
      detailBox.innerHTML = `<strong>&gt; API ANALYSIS:</strong> ${rec.note}`;
    }

    const actions = document.createElement('div');
    actions.className = 'term-actions';
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'term-done-close-btn';
    nextBtn.textContent = 'INSPECT RACE TIMELINE ->';
    nextBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.activeTab = 'race';
      this.render();
    });
    actions.appendChild(nextBtn);
    this.bodyEl.appendChild(actions);
  }

  renderDept3Race(solved) {
    this.bodyEl.innerHTML = `
      <div class="term-banner ${solved ? 'is-ok' : ''}">
        ${
          solved
            ? '[ATOMIC LOCK ACTIVE] Row lock ensures only Request #1 redeems FREE-HOODIE-2026; parallel duplicates get 409 Conflict!'
            : '[RACE CONDITION LOG] 5 simultaneous POST /api/redeem hits for voucher FREE-HOODIE-2026 (Limit: 1) arrived within 4ms!'
        }
      </div>
      <div class="race-list"></div>
      <div class="term-detail">
        ${
          solved
            ? '<strong>&gt; FINAL DB STATE:</strong> uses_left = 0 (1 hoodie redeemed, 4 parallel retries safely rejected!).'
            : '<strong>&gt; FINAL DB STATE (+9ms):</strong> uses_left = -4 -> 5 Limited Hoodies drained from 1 voucher before the database updated!'
        }
      </div>
      <div class="term-actions"></div>
    `;

    const listEl = this.bodyEl.querySelector('.race-list');
    DEPT3_DATA.raceTimeline.forEach((row, idx) => {
      const item = document.createElement('div');
      const isBlocked = solved && idx > 0;
      item.className = `race-row ${isBlocked ? 'is-blocked' : row.stale ? 'is-stale' : ''}`;
      const barWidth = Math.min(100, 26 + idx * 17);
      item.innerHTML = `
        <strong>${row.req}</strong>
        <span style="color:#facc15;">${row.offset}</span>
        <span>${
          isBlocked
            ? '409 CONFLICT - Row locked, voucher already redeemed (blocked!)'
            : `${row.method}: ${row.detail}`
        }</span>
        <div class="race-bar-track"><div class="race-bar-fill" style="width:${barWidth}%"></div></div>
      `;
      listEl.appendChild(item);
    });

    const actions = this.bodyEl.querySelector('.term-actions');
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'term-submit-btn';
    nextBtn.textContent = 'PROCEED TO PATCH & VERIFY ->';
    nextBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.activeTab = 'patch';
      this.render();
    });
    actions.appendChild(nextBtn);
  }

  renderDept3Patch(solved) {
    this.bodyEl.innerHTML = '';

    for (const q of DEPT3_DATA.questions) {
      const card = document.createElement('div');
      card.className = 'term-q-card';
      card.innerHTML = `<div class="term-q-prompt">${q.prompt}</div><div class="term-opts"></div>`;
      const optsEl = card.querySelector('.term-opts');

      for (const opt of q.options) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `term-opt ${this.dept3Answers[q.id] === opt.value ? 'is-picked' : ''}`;
        btn.textContent = opt.label;
        btn.disabled = solved;
        if (!solved) {
          btn.addEventListener('click', () => {
            soundManager.playSfx('tap');
            this.dept3Answers[q.id] = opt.value;
            this.feedback = null;
            this.render();
          });
        }
        optsEl.appendChild(btn);
      }

      this.bodyEl.appendChild(card);
    }

    const actions = document.createElement('div');
    actions.className = 'term-actions';

    const submitBtn = document.createElement('button');
    submitBtn.type = 'button';
    submitBtn.className = 'term-submit-btn';
    submitBtn.disabled = solved;
    submitBtn.textContent = solved
      ? 'PORTAL PATCHED - WEB SEAL GRANTED'
      : 'DEPLOY PATCH & CLAIM WEB SEAL';
    if (!solved) {
      submitBtn.addEventListener('click', () => this.handleVerifyDept3());
    }
    actions.appendChild(submitBtn);

    if (solved) {
      actions.appendChild(this.makeCloseMonitorBtn());
    }

    this.bodyEl.appendChild(actions);

    if (solved) {
      const okBox = document.createElement('div');
      okBox.className = 'term-feedback is-ok';
      okBox.textContent =
        'VERIFIED! Web Seal earned and Analyst Field Guide Card #3 unlocked in your Phone! Report back to Mentor Leo.';
      this.bodyEl.appendChild(okBox);
    } else if (this.feedback) {
      const fb = document.createElement('div');
      fb.className = `term-feedback ${this.feedback.ok ? 'is-ok' : ''}`;
      fb.textContent = this.feedback.message;
      this.bodyEl.appendChild(fb);
    }
  }

  handleVerifyDept3() {
    const state = this.getState ? this.getState() : { earnedSeals: [] };
    if ((state.earnedSeals || []).includes(DEPT3_DATA.sealId)) return;

    for (const q of DEPT3_DATA.questions) {
      if (!this.dept3Answers[q.id]) {
        soundManager.playSfx('error');
        this.feedback = {
          ok: false,
          message: 'Answer all 3 web security checks before deploying the patch.'
        };
        this.render();
        return;
      }
    }

    for (const q of DEPT3_DATA.questions) {
      if (this.dept3Answers[q.id] !== q.answer) {
        soundManager.playSfx('error');
        this.feedback = {
          ok: false,
          message: `Audit mismatch on "${q.prompt}" Hint: ${q.hint}`
        };
        this.render();
        return;
      }
    }

    soundManager.playSfx('seal');
    if (typeof this.onDept3Solved === 'function') {
      this.onDept3Solved();
    }
    this.feedback = null;
    this.render();
  }

  makeCloseMonitorBtn() {
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'term-done-close-btn';
    closeBtn.textContent = 'CLOSE MONITOR';
    closeBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
    });
    return closeBtn;
  }
}

export const terminalOverlay = new TerminalOverlay();
