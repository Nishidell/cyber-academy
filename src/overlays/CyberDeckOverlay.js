// Cadet Portrait Smartphone Overlay ("Cyber Phone"): Fixed-size portrait shell
// Apps: Seals, Messages (Texts), Journal, Field Guide & Offline Save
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

const PHONE_CSS = `
.ph-backdrop,
.ph-backdrop * {
  box-sizing: border-box;
}
.ph-backdrop {
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(6, 10, 20, 0.82);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 10px;
  font-family: monospace;
  color: #f1f5f9;
}
.ph-backdrop.is-open {
  display: flex;
}
/* Fixed-size portrait smartphone hardware shell (never resizes when switching tabs) */
.ph-device {
  width: min(300px, calc(92vh * 0.62), 88vw);
  height: min(540px, 92vh);
  flex-shrink: 0;
  background: linear-gradient(160deg, #2b374b 0%, #111827 100%);
  border: 3px solid #475569;
  border-radius: 26px;
  padding: 10px 10px 8px;
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.14),
    0 18px 38px rgba(0, 0, 0, 0.82);
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
}
.ph-top-notch {
  height: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
}
.ph-earpiece {
  width: 38px;
  height: 4px;
  border-radius: 99px;
  background: #0b1120;
}
.ph-camera-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #0b1120;
  border: 1px solid #38bdf8;
}
.ph-screen {
  flex: 1;
  min-height: 0;
  background: #0f172a;
  border: 2px solid #020617;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.ph-status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 10px;
  background: #09101f;
  border-bottom: 1px solid #1e293b;
  font-size: 9px;
  font-weight: 700;
  color: #94a3b8;
  flex-shrink: 0;
}
.ph-status-right {
  display: flex;
  align-items: center;
  gap: 8px;
}
.ph-close-btn {
  font-family: monospace;
  font-size: 10px;
  font-weight: 900;
  color: #ffffff;
  background: #dc2626;
  border: 1px solid #f87171;
  border-radius: 5px;
  padding: 2px 7px;
  cursor: pointer;
}
.ph-content {
  flex: 1;
  min-height: 0;
  padding: 10px 10px 8px;
  overflow-y: auto;
  font-size: 11px;
  line-height: 1.42;
}
.ph-app-header {
  font-size: 11px;
  font-weight: 900;
  color: #38bdf8;
  letter-spacing: 0.6px;
  margin-bottom: 8px;
  padding-bottom: 5px;
  border-bottom: 1px solid #1e293b;
}
/* Fixed bottom smartphone navigation dock */
.ph-dock {
  background: #09101f;
  border-top: 1px solid #1e293b;
  padding: 6px 5px;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 4px;
  flex-shrink: 0;
}
.ph-app-btn {
  position: relative;
  font-family: monospace;
  font-size: 8.5px;
  font-weight: 800;
  color: #94a3b8;
  background: #131f35;
  border: 1px solid #26354d;
  border-radius: 7px;
  padding: 7px 2px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
}
.ph-app-btn.is-active {
  color: #020617;
  background: #38bdf8;
  border-color: #e0f2fe;
}
.ph-app-badge {
  position: absolute;
  top: -4px;
  right: -2px;
  font-size: 8px;
  font-weight: 900;
  background: #f43f5e;
  color: #ffffff;
  border-radius: 99px;
  padding: 0 4px;
  line-height: 13px;
}
.ph-app-btn.is-active .ph-app-badge {
  background: #0f172a;
  color: #38bdf8;
}
.ph-home-bar {
  width: 68px;
  height: 4px;
  border-radius: 99px;
  background: #475569;
  align-self: center;
  flex-shrink: 0;
}
.ph-card {
  background: #162238;
  border: 1px solid #2c3e5e;
  border-radius: 8px;
  padding: 8px 10px;
  margin-bottom: 7px;
  color: #e2e8f0;
}
.ph-card.is-quest {
  border-color: #4ade80;
  background: #112a24;
}
.ph-card h4 {
  color: #4ade80;
  font-size: 10.5px;
  margin-bottom: 4px;
}
.ph-card ul {
  padding-left: 15px;
}
.ph-card li {
  margin-bottom: 4px;
}
.ph-msg {
  background: #162238;
  border: 1px solid #334155;
  border-left: 4px solid #38bdf8;
  border-radius: 8px;
  padding: 8px 9px;
  margin-bottom: 7px;
}
.ph-msg.is-mika { border-left-color: #f472b6; }
.ph-msg.is-dean { border-left-color: #facc15; }
.ph-msg.is-kai { border-left-color: #4ade80; }
.ph-msg-meta {
  display: flex;
  justify-content: space-between;
  font-size: 9px;
  font-weight: 700;
  margin-bottom: 4px;
  color: #94a3b8;
}
.ph-msg-sender {
  color: #f8fafc;
}
.ph-seal-grid {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ph-seal-card {
  display: flex;
  align-items: center;
  gap: 9px;
  background: #131d31;
  border: 1px solid #2b3a55;
  border-radius: 8px;
  padding: 7px 9px;
}
.ph-seal-card.is-earned {
  border-color: #4ade80;
  background: #0b2c25;
}
.ph-seal-star {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
  background-image: url('${UI_BASE}/Buttons/CheckBoxStar.png');
}
.ph-seal-card.is-earned .ph-seal-star {
  background-image: url('${UI_BASE}/Buttons/CheckboxStarFill.png');
}
.ph-seal-name {
  font-weight: 900;
  font-size: 11px;
  color: #f8fafc;
}
.ph-seal-dept {
  font-size: 9px;
  color: #94a3b8;
}
.ph-seal-status {
  font-size: 9px;
  font-weight: 900;
  margin-top: 1px;
  color: #64748b;
}
.ph-seal-card.is-earned .ph-seal-status {
  color: #4ade80;
}
.ph-seal-stars {
  color: #facc15;
  letter-spacing: 1px;
  margin-left: 5px;
}
.ph-save-row {
  display: flex;
  justify-content: space-between;
  gap: 6px;
  margin-bottom: 4px;
  font-size: 10px;
}
.ph-btn {
  width: 100%;
  font-family: monospace;
  font-size: 10.5px;
  font-weight: 900;
  border-radius: 6px;
  padding: 8px 8px;
  cursor: pointer;
  margin-bottom: 6px;
  border: 2px solid transparent;
}
.ph-btn.is-blue {
  color: #ffffff;
  background: #2563eb;
  border-color: #60a5fa;
}
.ph-btn.is-slate {
  color: #e2e8f0;
  background: #1e293b;
  border-color: #475569;
}
.ph-btn.is-red {
  color: #ffffff;
  background: #b91c1c;
  border-color: #f87171;
  margin-bottom: 0;
}
.ph-btn-row {
  display: flex;
  gap: 6px;
}
.ph-feedback {
  margin-top: 7px;
  padding: 7px 8px;
  border-radius: 6px;
  border: 1px solid #facc15;
  background: rgba(120, 53, 15, 0.35);
  color: #fef08a;
  font-size: 10px;
  font-weight: 700;
}
.ph-feedback.is-ok {
  border-color: #4ade80;
  background: rgba(6, 78, 59, 0.45);
  color: #bbf7d0;
}
/* Keep true portrait proportions on short landscape mobile screens */
@media (max-height: 460px) {
  .ph-backdrop {
    padding: 4px;
  }
  .ph-device {
    height: 95vh;
    width: clamp(236px, calc(95vh * 0.68), 280px);
    border-radius: 20px;
    padding: 6px 6px 5px;
    gap: 4px;
  }
  .ph-top-notch {
    height: 7px;
  }
  .ph-screen {
    border-radius: 13px;
  }
  .ph-status-bar {
    padding: 4px 8px;
    font-size: 8.5px;
  }
  .ph-content {
    padding: 7px 8px 6px;
    font-size: 10px;
  }
  .ph-dock {
    padding: 4px 4px;
    gap: 3px;
  }
  .ph-app-btn {
    font-size: 7.5px;
    padding: 5px 1px;
  }
  .ph-home-bar {
    height: 3px;
    width: 56px;
  }
}
`;

function buildMessages(state) {
  const flags = state.storyFlags || {};
  const seals = state.earnedSeals || [];
  const list = [];

  if (flags.reportedDept3Complete) {
    list.push({
      sender: 'MENTOR LEO',
      time: '09:05',
      tone: 'dean',
      body: '3 of 6 Seals down! Our merch API is finally safe from IDOR & race conditions. Get ready for Dept 4: AI & Robotics Studio next!'
    });
  }

  if (seals.includes('web_seal') && !flags.reportedDept3Complete) {
    list.push({
      sender: 'ACADEMY SYSTEM',
      time: 'NOW',
      tone: 'dean',
      body: 'Web Seal verified! Talk to Mentor Leo inside Arcade & Merch Wing to log your Chapter 3 completion.'
    });
  }

  if (flags.reportedDept2Complete) {
    list.push({
      sender: 'DEAN VERA',
      time: '08:44',
      tone: 'dean',
      body: 'South Gate unlocked! Head south into South Campus Plaza and report to Mentor Leo in Dept 3: Arcade & Merch Wing.'
    });
    list.push({
      sender: 'MIKA',
      time: '08:42',
      tone: 'mika',
      body: 'Heard you saved Kai from that fake coffee site and fixed the Linux kiosk! Pretty impressive. Catch you around campus!'
    });
  }

  if (seals.includes('shell_seal') && !flags.reportedDept2Complete) {
    list.push({
      sender: 'ACADEMY SYSTEM',
      time: 'NOW',
      tone: 'dean',
      body: 'Shell Seal verified! Return to Dean Vera in the Campus Quad to log your Chapter 2 completion.'
    });
  }

  if (flags.inspectedCafePhishing) {
    list.push({
      sender: 'KAI',
      time: '08:31',
      tone: 'kai',
      body: 'WHOA!! "cyber-acaderny" with an R-N instead of an M?! You literally saved my Academy login! Good luck on that Linux terminal!'
    });
  }

  if (flags.reportedDept1Complete) {
    list.push({
      sender: 'KAI',
      time: '08:25',
      tone: 'kai',
      body: 'Yo!! Free iced latte portal at the Campus Cafe right now! Meet me inside Dept 2 before they run out!!'
    });
  }

  if (seals.includes('identity_seal') && !flags.reportedDept1Complete) {
    list.push({
      sender: 'ACADEMY SYSTEM',
      time: 'NOW',
      tone: 'dean',
      body: 'Identity Seal verified! Return to Dean Vera in the Campus Quad to log your Chapter 1 completion.'
    });
  }

  if (flags.metDeanVera) {
    list.push({
      sender: 'KAI',
      time: '08:16',
      tone: 'kai',
      body: 'Bet I snag the Identity Seal before you!! Wait... what does Windows Event ID 4720 mean again??'
    });
    list.push({
      sender: 'DEAN VERA',
      time: '08:15',
      tone: 'dean',
      body: 'Trial Rule #1: Prove everything with real evidence. Check the Notice Board and Roster Book inside Orientation Hall first.'
    });
  }

  if (flags.readRejectionText) {
    list.push({
      sender: 'MIKA',
      time: '08:01',
      tone: 'mika',
      body: "Hey! You're really nice, I just want to focus on myself right now. Good luck with the Badge Trial though!"
    });
  }

  return list;
}

class CyberDeckOverlay {
  constructor() {
    this.isOpen = false;
    this.initialized = false;
    this.activeTab = 'seals';
    this.saveMessage = null;
    this.confirmReset = false;
    this.getState = null;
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
    styleEl.textContent = PHONE_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'ph-backdrop';
    this.backdrop.innerHTML = `
      <div class="ph-device" role="dialog" aria-modal="true" aria-label="Cadet Cyber Phone">
        <div class="ph-top-notch" aria-hidden="true">
          <span class="ph-earpiece"></span>
          <span class="ph-camera-dot"></span>
        </div>
        <div class="ph-screen">
          <div class="ph-status-bar">
            <span>CYBER-PHONE</span>
            <div class="ph-status-right">
              <span>98%</span>
              <button type="button" class="ph-close-btn" aria-label="Close Phone">X</button>
            </div>
          </div>
          <div class="ph-content"></div>
          <div class="ph-dock"></div>
        </div>
        <div class="ph-home-bar" aria-hidden="true"></div>
      </div>
    `;
    document.body.appendChild(this.backdrop);

    this.dockEl = this.backdrop.querySelector('.ph-dock');
    this.contentEl = this.backdrop.querySelector('.ph-content');

    this.backdrop.querySelector('.ph-close-btn').addEventListener('click', () => {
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

  open({ initialTab = 'seals', getState, onManualSave, onResetSave, onOpenTutorial, onReturnTitle }) {
    this.init();
    this.getState = getState;
    this.onManualSave = onManualSave;
    this.onResetSave = onResetSave;
    this.onOpenTutorial = onOpenTutorial;
    this.onReturnTitle = onReturnTitle;
    this.activeTab = initialTab;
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
      : { earnedSeals: [], journalEntries: [], guideCards: [], storyFlags: {} };
    const msgs = buildMessages(state);

    const apps = [
      { id: 'seals', label: 'SEALS', badge: `${state.earnedSeals.length}/6` },
      { id: 'messages', label: 'TEXTS', badge: msgs.length ? `${msgs.length}` : '' },
      { id: 'journal', label: 'NOTES', badge: '' },
      { id: 'guide', label: 'GUIDE', badge: state.guideCards.length ? `${state.guideCards.length}` : '' },
      { id: 'save', label: 'SAVE', badge: '' }
    ];

    this.dockEl.innerHTML = '';
    for (const app of apps) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ph-app-btn ${this.activeTab === app.id ? 'is-active' : ''}`;
      btn.innerHTML = `<span>${app.label}</span>${
        app.badge ? `<span class="ph-app-badge">${app.badge}</span>` : ''
      }`;
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.activeTab = app.id;
        this.confirmReset = false;
        this.contentEl.scrollTop = 0;
        this.render();
      });
      this.dockEl.appendChild(btn);
    }

    if (this.activeTab === 'seals') this.renderSeals(state);
    else if (this.activeTab === 'messages') this.renderMessages(msgs);
    else if (this.activeTab === 'journal') this.renderJournal(state);
    else if (this.activeTab === 'guide') this.renderGuide(state);
    else this.renderSave(state);
  }

  renderSeals(state) {
    const masteryStars = state.masteryStars || {};
    this.contentEl.innerHTML = `
      <div class="ph-app-header">DEPARTMENT SEALS (${state.earnedSeals.length} / 6)</div>
      <div class="ph-seal-grid"></div>
    `;
    const grid = this.contentEl.querySelector('.ph-seal-grid');
    for (const seal of ALL_SEALS) {
      const earned = state.earnedSeals.includes(seal.id);
      const stars = earned ? Math.max(1, Math.min(3, masteryStars[seal.id] || 3)) : 0;
      const starStr = earned ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '';
      const card = document.createElement('div');
      card.className = `ph-seal-card ${earned ? 'is-earned' : ''}`;
      card.innerHTML = `
        <div class="ph-seal-star"></div>
        <div>
          <div class="ph-seal-name">${seal.name}</div>
          <div class="ph-seal-dept">${seal.dept}</div>
          <div class="ph-seal-status">${earned ? 'EARNED' : 'LOCKED'}${
            earned ? `<span class="ph-seal-stars">${starStr}</span>` : ''
          }</div>
        </div>
      `;
      grid.appendChild(card);
    }
  }

  renderMessages(msgs) {
    this.contentEl.innerHTML = '<div class="ph-app-header">CADET MESSAGES</div>';
    if (msgs.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'ph-card';
      empty.textContent = 'No saved messages yet. Check your buzzing Dorm Desk PC!';
      this.contentEl.appendChild(empty);
      return;
    }

    for (const m of msgs) {
      const box = document.createElement('div');
      box.className = `ph-msg is-${m.tone}`;
      box.innerHTML = `
        <div class="ph-msg-meta">
          <span class="ph-msg-sender">${m.sender}</span>
          <span>${m.time}</span>
        </div>
        <div>${m.body}</div>
      `;
      this.contentEl.appendChild(box);
    }
  }

  renderJournal(state) {
    const questHtml = state.activeQuest
      ? `<div class="ph-card is-quest">
           <h4>ACTIVE QUEST: ${state.activeQuest.title}</h4>
           <div>${state.activeQuest.detail}</div>
         </div>`
      : '';

    this.contentEl.innerHTML = `<div class="ph-app-header">DORM JOURNAL</div>${questHtml}`;
    const entries = state.journalEntries.length
      ? state.journalEntries
      : ['No journal entries yet. Check your Dorm Desk PC to start!'];
    for (const entry of entries) {
      const card = document.createElement('div');
      card.className = 'ph-card';
      card.textContent = entry;
      this.contentEl.appendChild(card);
    }
  }

  renderGuide(state) {
    this.contentEl.innerHTML = '<div class="ph-app-header">ANALYST FIELD GUIDE</div>';
    if (!state.guideCards.length) {
      const empty = document.createElement('div');
      empty.className = 'ph-card';
      empty.textContent =
        'No Field Guide cards unlocked yet. Audit the Event Viewer in Orientation Hall to unlock Card #1!';
      this.contentEl.appendChild(empty);
      return;
    }

    for (const cardData of state.guideCards) {
      const card = document.createElement('div');
      card.className = 'ph-card';
      const items = cardData.bullets.map((b) => `<li>${b}</li>`).join('');
      card.innerHTML = `<h4>${cardData.title}</h4><ul>${items}</ul>`;
      this.contentEl.appendChild(card);
    }
  }

  renderSave(state) {
    const formattedTime = state.savedAt
      ? new Date(state.savedAt).toLocaleString()
      : 'Not saved yet';

    this.contentEl.innerHTML = `
      <div class="ph-app-header">OFFLINE SAVE & SETTINGS</div>
      <div class="ph-card">
        <div class="ph-save-row"><span>Location:</span><strong>${state.mapTitle || 'CADET DORM'}</strong></div>
        <div class="ph-save-row"><span>Seals:</span><strong>${state.earnedSeals.length} / 6</strong></div>
        <div class="ph-save-row"><span>Saved:</span><strong>${formattedTime}</strong></div>
        <div class="ph-save-row"><span>Check:</span><strong>${state.saveStatus || 'READY'}</strong></div>
      </div>
    `;

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'ph-btn is-blue';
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
    this.contentEl.appendChild(saveBtn);

    const row = document.createElement('div');
    row.className = 'ph-btn-row';

    const howBtn = document.createElement('button');
    howBtn.type = 'button';
    howBtn.className = 'ph-btn is-slate';
    howBtn.textContent = 'HOW TO PLAY';
    howBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
      if (typeof this.onOpenTutorial === 'function') this.onOpenTutorial();
    });

    const titleBtn = document.createElement('button');
    titleBtn.type = 'button';
    titleBtn.className = 'ph-btn is-slate';
    titleBtn.textContent = 'TITLE';
    titleBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
      if (typeof this.onReturnTitle === 'function') this.onReturnTitle();
    });

    row.appendChild(howBtn);
    row.appendChild(titleBtn);
    this.contentEl.appendChild(row);

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'ph-btn is-red';
    resetBtn.textContent = this.confirmReset
      ? 'TAP AGAIN TO CONFIRM RESET'
      : 'RESET SAVE DATA';
    resetBtn.addEventListener('click', () => {
      if (!this.confirmReset) {
        soundManager.playSfx('error');
        this.confirmReset = true;
        this.saveMessage = {
          ok: false,
          text: 'Warning: Clears all Seals, Texts, Journal, and Guide cards. Tap Reset again to confirm.'
        };
        this.render();
        return;
      }
      soundManager.playSfx('tap');
      this.confirmReset = false;
      this.close();
      if (typeof this.onResetSave === 'function') this.onResetSave();
    });
    this.contentEl.appendChild(resetBtn);

    if (this.saveMessage) {
      const msg = document.createElement('div');
      msg.className = `ph-feedback ${this.saveMessage.ok ? 'is-ok' : ''}`;
      msg.textContent = this.saveMessage.text;
      this.contentEl.appendChild(msg);
    }
  }
}

export const cyberDeck = new CyberDeckOverlay();
