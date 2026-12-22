// Cyber Deck Overlay styled with uploaded UI Banner assets (BackgroundTabsMenu, Tabs, Close, Title, Stars, Buttons)
import { DEPT1_DATA } from '../data/chapters/dept1_orientation.js';
import { soundManager } from '../systems/SoundManager.js';

const UI_BASE = 'assets/ui_folder/UI%20banners';

const ALL_SEALS = [
  { id: 'identity_seal', name: 'Identity Seal', dept: 'Dept 1: Orientation Hall' },
  { id: 'shell_seal', name: 'Shell Seal', dept: 'Dept 2: Cafe & Linux Lab' },
  { id: 'web_seal', name: 'Web Seal', dept: 'Dept 3: Arcade & Merch Wing' },
  { id: 'guardrail_seal', name: 'Guardrail Seal', dept: 'Dept 4: AI & Robotics Studio' },
  { id: 'forensics_seal', name: 'Forensics Seal', dept: 'Dept 5: Forensics & Signals Tower' },
  { id: 'soc_seal', name: 'SOC Seal', dept: 'Dept 6: SOC Command' }
];

const CYBER_DECK_CSS = `
.cd-backdrop {
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(10, 14, 24, 0.78);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 16px 12px;
  font-family: monospace;
  color: #1f2937;
}
.cd-backdrop.is-open {
  display: flex;
}
.cd-wrapper {
  position: relative;
  width: min(680px, 96vw);
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  padding-top: 22px;
}
.cd-top-bar {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding: 0 18px;
  position: relative;
  z-index: 3;
  margin-bottom: -6px;
}
.cd-tabs {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  flex-wrap: wrap;
}
.cd-tab {
  min-width: 108px;
  height: 38px;
  padding: 4px 14px 6px;
  border: none;
  background-color: transparent;
  background-image: url('${UI_BASE}/Buttons/Tab.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  font-family: monospace;
  font-size: 11px;
  font-weight: 700;
  color: #3f362d;
  cursor: pointer;
  transition: transform 0.08s ease;
}
.cd-tab:hover {
  transform: translateY(-2px);
}
.cd-tab.is-active {
  height: 42px;
  background-image: url('${UI_BASE}/Buttons/TabActive.png');
  color: #111827;
}
.cd-close-btn {
  width: 44px;
  height: 40px;
  border: none;
  background-color: transparent;
  background-image: url('${UI_BASE}/Buttons/ButtonClose.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  color: #ffffff;
  font-family: monospace;
  font-size: 16px;
  font-weight: 900;
  text-shadow: 0 2px 0 rgba(0, 0, 0, 0.45);
  cursor: pointer;
  margin-bottom: 4px;
  flex-shrink: 0;
}
.cd-close-btn:active {
  background-image: url('${UI_BASE}/Buttons/ButtonCloseActive.png');
  transform: translateY(2px);
}
.cd-shell {
  position: relative;
  z-index: 2;
  background-color: transparent;
  background-image: url('${UI_BASE}/Backgrounds/BackgroundTabsMenu.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  padding: 20px 22px 22px;
  display: flex;
  flex-direction: column;
  max-height: calc(90vh - 58px);
  filter: drop-shadow(0 12px 24px rgba(0, 0, 0, 0.55));
}
.cd-title-banner {
  align-self: center;
  min-width: 240px;
  max-width: 92%;
  padding: 9px 22px 11px;
  margin: -4px 0 10px;
  background-image: url('${UI_BASE}/TitleContainers/TitleContainerCharacterName.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  text-align: center;
  color: #ffffff;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.8px;
  text-shadow: 0 2px 0 rgba(15, 23, 42, 0.65);
}
.cd-body {
  overflow-y: auto;
  flex: 1;
  padding: 4px 6px 6px;
  font-size: 12px;
  line-height: 1.45;
  color: #1f2937;
}
.cd-brief {
  background: rgba(255, 255, 255, 0.62);
  border: 2px solid #2c241d;
  border-radius: 6px;
  padding: 8px 11px;
  margin-bottom: 10px;
  color: #1f2937;
  font-weight: 700;
}
.cd-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.cd-filter-btn {
  min-width: 82px;
  padding: 7px 12px 9px;
  border: none;
  background-color: transparent;
  background-image: url('${UI_BASE}/Buttons/MediumButtons/ButtonMediumWhite.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  font-family: monospace;
  font-size: 11px;
  font-weight: 700;
  color: #1f2937;
  cursor: pointer;
}
.cd-filter-btn.is-active {
  background-image: url('${UI_BASE}/Buttons/MediumButtons/ButtonMediumBlue.png');
  color: #ffffff;
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.5);
}
.cd-terminal-inset {
  background: #0f172a;
  border: 3px solid #1e293b;
  border-radius: 6px;
  padding: 8px;
  margin-bottom: 10px;
}
.cd-log-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.cd-log-row {
  text-align: left;
  font-family: monospace;
  font-size: 11px;
  color: #e2e8f0;
  background: #162238;
  border: 2px solid #2b3c58;
  border-radius: 4px;
  padding: 7px 9px;
  cursor: pointer;
  display: grid;
  grid-template-columns: 64px 48px 98px 1fr;
  gap: 6px;
  align-items: center;
}
.cd-log-row:hover,
.cd-log-row.is-selected {
  border-color: #38bdf8;
  background: #1e3354;
}
.cd-log-id {
  font-weight: 700;
  color: #facc15;
}
.cd-log-id.is-alert {
  color: #f87171;
}
.cd-log-detail {
  background: #0b1220;
  border: 2px solid #38bdf8;
  border-radius: 6px;
  padding: 9px 11px;
  color: #bae6fd;
}
.cd-question {
  background: rgba(255, 255, 255, 0.68);
  border: 2px solid #2c241d;
  border-radius: 6px;
  padding: 10px;
  margin-bottom: 10px;
}
.cd-q-prompt {
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
}
.cd-options {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.cd-opt-btn {
  text-align: left;
  font-family: monospace;
  font-size: 11px;
  font-weight: 700;
  color: #1f2937;
  background: #f8fafc;
  border: 2px solid #64748b;
  border-radius: 5px;
  padding: 7px 10px;
  cursor: pointer;
}
.cd-opt-btn.is-picked {
  color: #ffffff;
  background: #2563eb;
  border-color: #1e3a8a;
}
.cd-submit-btn {
  width: 100%;
  min-height: 46px;
  padding: 10px 16px 13px;
  border: none;
  background-color: transparent;
  background-image: url('${UI_BASE}/Buttons/LargeButtons/ButtonLargeGreen.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  font-family: monospace;
  font-size: 13px;
  font-weight: 900;
  color: #ffffff;
  text-shadow: 0 2px 0 rgba(0, 0, 0, 0.45);
  cursor: pointer;
  margin-top: 2px;
}
.cd-submit-btn:active {
  background-image: url('${UI_BASE}/Buttons/LargeButtons/ButtonLargeGreenActive.png');
  transform: translateY(2px);
}
.cd-blue-btn {
  width: 100%;
  min-height: 44px;
  padding: 9px 14px 12px;
  border: none;
  background-color: transparent;
  background-image: url('${UI_BASE}/Buttons/LargeButtons/ButtonLargeBlue.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  font-family: monospace;
  font-size: 12px;
  font-weight: 900;
  color: #ffffff;
  text-shadow: 0 2px 0 rgba(0, 0, 0, 0.45);
  cursor: pointer;
  margin-bottom: 8px;
}
.cd-blue-btn:active {
  background-image: url('${UI_BASE}/Buttons/LargeButtons/ButtonLargeBlueActive.png');
  transform: translateY(2px);
}
.cd-red-btn {
  width: 100%;
  min-height: 44px;
  padding: 9px 14px 12px;
  border: none;
  background-color: transparent;
  background-image: url('${UI_BASE}/Buttons/LargeButtons/ButtonLargeRed.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  font-family: monospace;
  font-size: 12px;
  font-weight: 900;
  color: #ffffff;
  text-shadow: 0 2px 0 rgba(0, 0, 0, 0.45);
  cursor: pointer;
}
.cd-red-btn:active {
  background-image: url('${UI_BASE}/Buttons/LargeButtons/ButtonLargeRedActive.png');
  transform: translateY(2px);
}
.cd-save-slot {
  background-image: url('${UI_BASE}/SaveSlots/SaveSlot.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  border: 2px solid #2c241d;
  border-radius: 6px;
  padding: 12px 14px;
  margin-bottom: 10px;
  color: #1f2937;
}
.cd-save-row {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
  font-size: 11px;
}
.cd-save-row strong {
  color: #111827;
}
.cd-feedback {
  margin-top: 10px;
  padding: 9px 11px;
  border: 2px solid #b45309;
  border-radius: 6px;
  background: #fef3c7;
  color: #78350f;
  font-weight: 700;
}
.cd-feedback.is-success {
  border-color: #15803d;
  background: #dcfce7;
  color: #14532d;
}
.cd-seal-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(195px, 1fr));
  gap: 8px;
}
.cd-seal-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background-image: url('${UI_BASE}/SaveSlots/SaveSlot.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  border: 2px solid #2c241d;
  border-radius: 6px;
}
.cd-seal-card.is-earned {
  background-image: url('${UI_BASE}/SaveSlots/SaveSlotActivepng.png');
  border-color: #15803d;
}
.cd-seal-star {
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
  background-image: url('${UI_BASE}/Buttons/CheckBoxStar.png');
}
.cd-seal-card.is-earned .cd-seal-star {
  background-image: url('${UI_BASE}/Buttons/CheckboxStarFill.png');
}
.cd-seal-name {
  font-weight: 900;
  color: #111827;
}
.cd-seal-dept {
  font-size: 10px;
  color: #374151;
}
.cd-seal-status {
  font-size: 10px;
  font-weight: 900;
  margin-top: 2px;
  color: #6b7280;
}
.cd-seal-card.is-earned .cd-seal-status {
  color: #15803d;
}
.cd-card {
  background: rgba(255, 255, 255, 0.72);
  border: 2px solid #2c241d;
  border-radius: 6px;
  padding: 10px 12px;
  margin-bottom: 9px;
  color: #1f2937;
}
.cd-card h4 {
  color: #1d4ed8;
  margin-bottom: 6px;
  font-size: 12px;
}
.cd-card ul {
  padding-left: 16px;
}
.cd-card li {
  margin-bottom: 4px;
}
@media (max-width: 520px) {
  .cd-shell {
    padding: 14px 12px 16px;
  }
  .cd-tab {
    min-width: 82px;
    padding: 4px 8px 6px;
    font-size: 10px;
  }
  .cd-log-row {
    grid-template-columns: 58px 44px 1fr;
  }
  .cd-log-summary {
    grid-column: 1 / -1;
    color: #cbd5e1;
  }
}
`;

class CyberDeckOverlay {
  constructor() {
    this.isOpen = false;
    this.initialized = false;
    this.activeTab = 'seals';
    this.showTerminalTabs = false;
    this.selectedFilter = 'ALL';
    this.selectedLogIndex = 3;
    this.answers = {};
    this.feedback = null;
    this.saveMessage = null;
    this.confirmReset = false;
    this.getState = null;
    this.onDept1Solved = null;
    this.onManualSave = null;
    this.onResetSave = null;
    this.onOpenTutorial = null;
    this.onReturnTitle = null;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('cyber-deck-overlay-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'cyber-deck-overlay-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = CYBER_DECK_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'cd-backdrop';
    this.backdrop.innerHTML = `
      <div class="cd-wrapper" role="dialog" aria-modal="true" aria-label="Cyber Deck">
        <div class="cd-top-bar">
          <div class="cd-tabs"></div>
          <button type="button" class="cd-close-btn" aria-label="Close">X</button>
        </div>
        <div class="cd-shell">
          <div class="cd-title-banner">CYBER DECK</div>
          <div class="cd-body"></div>
        </div>
      </div>
    `;
    document.body.appendChild(this.backdrop);

    this.titleEl = this.backdrop.querySelector('.cd-title-banner');
    this.tabsEl = this.backdrop.querySelector('.cd-tabs');
    this.bodyEl = this.backdrop.querySelector('.cd-body');

    this.backdrop.querySelector('.cd-close-btn').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
    });
    this.backdrop.addEventListener('click', (e) => {
      if (e.target === this.backdrop) this.close();
    });

    window.addEventListener('keydown', (e) => {
      if (this.isOpen && e.key === 'Escape') {
        e.preventDefault();
        this.close();
      }
    });
  }

  open({ mode = 'menu', getState, onDept1Solved, onManualSave, onResetSave, onOpenTutorial, onReturnTitle }) {
    this.init();
    this.getState = getState;
    this.onDept1Solved = onDept1Solved;
    this.onManualSave = onManualSave;
    this.onResetSave = onResetSave;
    this.onOpenTutorial = onOpenTutorial;
    this.onReturnTitle = onReturnTitle;
    this.showTerminalTabs = mode === 'dept1_terminal';
    this.activeTab = mode === 'dept1_terminal' ? 'logs' : 'seals';
    this.feedback = null;
    this.saveMessage = null;
    this.confirmReset = false;
    this.isOpen = true;
    this.backdrop.classList.add('is-open');
    this.render();
  }

  close() {
    this.isOpen = false;
    this.backdrop?.classList.remove('is-open');
  }

  render() {
    const state = this.getState
      ? this.getState()
      : { earnedSeals: [], journalEntries: [], guideCards: [] };

    this.titleEl.textContent = this.showTerminalTabs
      ? DEPT1_DATA.title
      : 'CYBER DECK';

    const tabs = this.showTerminalTabs
      ? [
          { id: 'logs', label: 'EVENT LOGS' },
          { id: 'audit', label: 'AUDIT' },
          { id: 'guide', label: 'GUIDE' }
        ]
      : [
          { id: 'seals', label: 'SEALS' },
          { id: 'journal', label: 'JOURNAL' },
          { id: 'guide', label: 'GUIDE' },
          { id: 'save', label: 'SAVE' }
        ];

    this.tabsEl.innerHTML = '';
    for (const tab of tabs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cd-tab ${this.activeTab === tab.id ? 'is-active' : ''}`;
      btn.textContent = tab.label;
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.activeTab = tab.id;
        this.confirmReset = false;
        this.render();
      });
      this.tabsEl.appendChild(btn);
    }

    if (this.activeTab === 'logs') this.renderLogsTab(state);
    else if (this.activeTab === 'audit') this.renderAuditTab(state);
    else if (this.activeTab === 'seals') this.renderSealsTab(state);
    else if (this.activeTab === 'journal') this.renderJournalTab(state);
    else if (this.activeTab === 'save') this.renderSaveTab(state);
    else this.renderGuideTab(state);
  }

  renderLogsTab(state) {
    const solved = state.earnedSeals.includes(DEPT1_DATA.sealId);
    const filtered =
      this.selectedFilter === 'ALL'
        ? DEPT1_DATA.logs
        : DEPT1_DATA.logs.filter((l) => l.eventId === this.selectedFilter);

    const activeLog = filtered[this.selectedLogIndex] || filtered[0];

    this.bodyEl.innerHTML = `
      <div class="cd-brief">
        ${solved ? 'WELCOME SCREEN RESTORED! You earned the Identity Seal. Review logs anytime.' : DEPT1_DATA.briefing}
      </div>
      <div class="cd-filters"></div>
      <div class="cd-terminal-inset">
        <div class="cd-log-list"></div>
      </div>
      <div class="cd-log-detail"></div>
    `;

    const filtersWrap = this.bodyEl.querySelector('.cd-filters');
    for (const f of DEPT1_DATA.filters) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cd-filter-btn ${this.selectedFilter === f.id ? 'is-active' : ''}`;
      btn.textContent = f.label;
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.selectedFilter = f.id;
        this.selectedLogIndex = 0;
        this.render();
      });
      filtersWrap.appendChild(btn);
    }

    const listWrap = this.bodyEl.querySelector('.cd-log-list');
    filtered.forEach((entry, idx) => {
      const isAlert = entry.eventId === '4720' || entry.eventId === '4732';
      const row = document.createElement('button');
      row.type = 'button';
      row.className = `cd-log-row ${entry === activeLog ? 'is-selected' : ''}`;
      row.innerHTML = `
        <span>${entry.time}</span>
        <span class="cd-log-id ${isAlert ? 'is-alert' : ''}">${entry.eventId}</span>
        <span>${entry.account}</span>
        <span class="cd-log-summary">${entry.summary}</span>
      `;
      row.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.selectedLogIndex = idx;
        this.render();
      });
      listWrap.appendChild(row);
    });

    const detailWrap = this.bodyEl.querySelector('.cd-log-detail');
    if (activeLog) {
      detailWrap.innerHTML = `<strong>LOG DETAIL [${activeLog.eventId} / ${activeLog.account}]:</strong><br/>${activeLog.details}`;
    }
  }

  renderAuditTab(state) {
    const solved = state.earnedSeals.includes(DEPT1_DATA.sealId);
    this.bodyEl.innerHTML = '';

    if (solved) {
      const done = document.createElement('div');
      done.className = 'cd-feedback is-success';
      done.textContent =
        'IDENTITY SEAL EARNED! Orientation Hall welcome screen is restored and Field Guide Card #1 is unlocked.';
      this.bodyEl.appendChild(done);
    }

    for (const q of DEPT1_DATA.questions) {
      const card = document.createElement('div');
      card.className = 'cd-question';
      card.innerHTML = `<div class="cd-q-prompt">${q.prompt}</div><div class="cd-options"></div>`;
      const optsEl = card.querySelector('.cd-options');

      for (const opt of q.options) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `cd-opt-btn ${this.answers[q.id] === opt.value ? 'is-picked' : ''}`;
        btn.textContent = opt.label;
        btn.addEventListener('click', () => {
          soundManager.playSfx('tap');
          this.answers[q.id] = opt.value;
          this.feedback = null;
          this.render();
        });
        optsEl.appendChild(btn);
      }

      this.bodyEl.appendChild(card);
    }

    const submitBtn = document.createElement('button');
    submitBtn.type = 'button';
    submitBtn.className = 'cd-submit-btn';
    submitBtn.textContent = solved ? 'RE-VERIFY AUDIT (DRILL CHECK)' : 'VERIFY EVIDENCE & RESTORE KIOSK';
    submitBtn.addEventListener('click', () => this.handleVerify());
    this.bodyEl.appendChild(submitBtn);

    if (this.feedback) {
      const fb = document.createElement('div');
      fb.className = `cd-feedback ${this.feedback.ok ? 'is-success' : ''}`;
      fb.textContent = this.feedback.message;
      this.bodyEl.appendChild(fb);
    }
  }

  handleVerify() {
    for (const q of DEPT1_DATA.questions) {
      if (!this.answers[q.id]) {
        soundManager.playSfx('error');
        this.feedback = {
          ok: false,
          message: 'Select an answer for all 3 audit checks before submitting evidence.'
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

    this.feedback = {
      ok: true,
      message:
        'VERIFIED! Rogue account phantom_guest removed from Administrators. Identity Seal earned & Field Guide Card #1 unlocked!'
    };
    this.render();
  }

  renderSealsTab(state) {
    const count = state.earnedSeals.length;
    this.bodyEl.innerHTML = `
      <div class="cd-brief">
        Junior Defender Trial Progress: <strong>${count} / 6 Department Seals Earned</strong>
      </div>
      <div class="cd-seal-grid"></div>
    `;
    const grid = this.bodyEl.querySelector('.cd-seal-grid');
    for (const seal of ALL_SEALS) {
      const earned = state.earnedSeals.includes(seal.id);
      const card = document.createElement('div');
      card.className = `cd-seal-card ${earned ? 'is-earned' : ''}`;
      card.innerHTML = `
        <div class="cd-seal-star"></div>
        <div>
          <div class="cd-seal-name">${seal.name}</div>
          <div class="cd-seal-dept">${seal.dept}</div>
          <div class="cd-seal-status">${earned ? 'EARNED' : 'LOCKED'}</div>
        </div>
      `;
      grid.appendChild(card);
    }
  }

  renderJournalTab(state) {
    const questHtml = state.activeQuest
      ? `<div class="cd-card" style="border-color:#2563eb;">
           <h4>ACTIVE QUEST: ${state.activeQuest.title}</h4>
           <div>${state.activeQuest.detail}</div>
         </div>`
      : '';

    this.bodyEl.innerHTML = `${questHtml}<div class="cd-brief">Cadet Dorm Journal: Tracks your journey from heartbreak to mastery.</div>`;
    const entries = state.journalEntries.length
      ? state.journalEntries
      : ['No journal entries yet. Check your Dorm Desk PC to begin!'];
    for (const entry of entries) {
      const card = document.createElement('div');
      card.className = 'cd-card';
      card.textContent = entry;
      this.bodyEl.appendChild(card);
    }
  }

  renderGuideTab(state) {
    this.bodyEl.innerHTML =
      '<div class="cd-brief">Analyst Field Guide: Active-recall cybersecurity notes unlocked by clearing wings.</div>';

    if (!state.guideCards.length) {
      const empty = document.createElement('div');
      empty.className = 'cd-card';
      empty.textContent =
        'No Field Guide cards unlocked yet. Audit the Event Viewer Terminal in Orientation Hall to unlock your first card!';
      this.bodyEl.appendChild(empty);
      return;
    }

    for (const cardData of state.guideCards) {
      const card = document.createElement('div');
      card.className = 'cd-card';
      const items = cardData.bullets.map((b) => `<li>${b}</li>`).join('');
      card.innerHTML = `<h4>${cardData.title}</h4><ul>${items}</ul>`;
      this.bodyEl.appendChild(card);
    }
  }

  renderSaveTab(state) {
    const formattedTime = state.savedAt
      ? new Date(state.savedAt).toLocaleString()
      : 'Not saved yet';

    this.bodyEl.innerHTML = `
      <div class="cd-brief">
        Offline Local Save: Progress auto-saves at doors and milestones, or save manually below.
      </div>
      <div class="cd-save-slot">
        <div class="cd-save-row"><span>Location:</span><strong>${state.mapTitle || 'CADET DORM'}</strong></div>
        <div class="cd-save-row"><span>Seals Earned:</span><strong>${state.earnedSeals.length} / 6</strong></div>
        <div class="cd-save-row"><span>Last Saved:</span><strong>${formattedTime}</strong></div>
        <div class="cd-save-row"><span>Integrity Checksum:</span><strong>${state.checksum || 'PENDING'} (${state.saveStatus || 'READY'})</strong></div>
      </div>
    `;

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'cd-blue-btn';
    saveBtn.textContent = 'SAVE PROGRESS NOW';
    saveBtn.addEventListener('click', () => {
      this.confirmReset = false;
      if (typeof this.onManualSave === 'function') {
        const ok = this.onManualSave();
        this.saveMessage = ok
          ? { ok: true, text: 'Offline save verified! Reloading will resume right here.' }
          : { ok: false, text: 'Could not write to local storage.' };
      }
      this.render();
    });
    this.bodyEl.appendChild(saveBtn);

    const utilityRow = document.createElement('div');
    utilityRow.style.display = 'flex';
    utilityRow.style.gap = '8px';
    utilityRow.style.marginBottom = '8px';

    const howBtn = document.createElement('button');
    howBtn.type = 'button';
    howBtn.className = 'cd-filter-btn';
    howBtn.style.flex = '1';
    howBtn.textContent = 'HOW TO PLAY';
    howBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
      if (typeof this.onOpenTutorial === 'function') this.onOpenTutorial();
    });

    const homeBtn = document.createElement('button');
    homeBtn.type = 'button';
    homeBtn.className = 'cd-filter-btn';
    homeBtn.style.flex = '1';
    homeBtn.textContent = 'TITLE SCREEN';
    homeBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
      if (typeof this.onReturnTitle === 'function') this.onReturnTitle();
    });

    utilityRow.appendChild(howBtn);
    utilityRow.appendChild(homeBtn);
    this.bodyEl.appendChild(utilityRow);

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'cd-red-btn';
    resetBtn.textContent = this.confirmReset
      ? 'TAP AGAIN TO CONFIRM FULL RESET'
      : 'RESET SAVE DATA';
    resetBtn.addEventListener('click', () => {
      if (!this.confirmReset) {
        this.confirmReset = true;
        this.saveMessage = {
          ok: false,
          text: 'Warning: Reset clears all Seals, Journal entries, and Field Guide cards. Tap Reset again to confirm.'
        };
        this.render();
        return;
      }
      this.confirmReset = false;
      this.close();
      if (typeof this.onResetSave === 'function') {
        this.onResetSave();
      }
    });
    this.bodyEl.appendChild(resetBtn);

    if (this.saveMessage) {
      const msg = document.createElement('div');
      msg.className = `cd-feedback ${this.saveMessage.ok ? 'is-success' : ''}`;
      msg.textContent = this.saveMessage.text;
      this.bodyEl.appendChild(msg);
    }
  }
}

export const cyberDeck = new CyberDeckOverlay();
