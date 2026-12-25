// BitBot Active-Recall Trivia Drill Overlay (South Plaza Helper Drone Holo-Screen)
// Rapid-fire 5-question randomized cyber quiz with live streak, explanations, & saved best score
import { pickTriviaQuestions } from '../data/trivia/index.js';
import { soundManager } from '../systems/SoundManager.js';

const TRIVIA_CSS = `
.bb-backdrop,
.bb-backdrop * {
  box-sizing: border-box;
}
.bb-backdrop {
  position: fixed;
  inset: 0;
  z-index: 128;
  background: rgba(4, 8, 16, 0.88);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 10px 12px;
  font-family: var(--font-pixel);
  color: #ffffff;
}
.bb-backdrop.is-open {
  display: flex;
}
.bb-panel {
  width: min(630px, 95vw);
  max-height: 92vh;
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
.bb-screen {
  position: relative;
  background: #060d19;
  border: 2px solid #2b4c7e;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  max-height: calc(92vh - 40px);
}
.bb-screen::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  background: repeating-linear-gradient(
    to bottom,
    rgba(6, 13, 25, 0) 0px,
    rgba(6, 13, 25, 0) 2px,
    rgba(6, 13, 25, 0.1) 3px,
    rgba(6, 13, 25, 0.1) 4px
  );
}
.bb-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 11px;
  background: #0f172a;
  border-bottom: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.bb-head-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.bb-dots {
  display: flex;
  gap: 5px;
  flex-shrink: 0;
}
.bb-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.bb-dot.r { background: #ef4444; }
.bb-dot.y { background: #facc15; }
.bb-dot.g { background: #4ade80; }
.bb-title {
  font-size: 11px;
  font-weight: 900;
  color: #38bdf8;
  letter-spacing: 0.6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.bb-close {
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
  flex-shrink: 0;
}
.bb-close:hover {
  background: #ef4444;
  color: #060d19;
}
.bb-notice-slot {
  display: none;
  padding: 7px 12px 0;
  background: #060d19;
  flex-shrink: 0;
}
.bb-notice-slot.is-visible {
  display: block;
}
.bb-body {
  padding: 11px 13px;
  overflow-y: auto;
  flex: 1;
  font-size: 11px;
  line-height: 1.45;
  scrollbar-width: thin;
  scrollbar-color: #2b4c7e #060d19;
}
.bb-body::-webkit-scrollbar { width: 6px; }
.bb-body::-webkit-scrollbar-track { background: #060d19; }
.bb-body::-webkit-scrollbar-thumb { background: #2b4c7e; border-radius: 3px; }
.bb-footer-slot {
  display: none;
  padding: 8px 12px;
  background: #0b1426;
  border-top: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.bb-footer-slot.is-visible {
  display: block;
}
.bb-chin {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 8px 0;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1px;
  color: #f1f5f9;
  flex-shrink: 0;
}
.bb-led-wrap {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #4ade80;
}
.bb-led {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 7px #4ade80;
}
@keyframes bbWrongShake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-5px); }
  40% { transform: translateX(5px); }
  60% { transform: translateX(-3px); }
  80% { transform: translateX(3px); }
}
.bb-screen.is-wrong-flash {
  animation: bbWrongShake 0.36s ease-in-out;
  border-color: #ef4444 !important;
  box-shadow: inset 0 0 22px rgba(239, 68, 68, 0.32), 0 0 16px rgba(239, 68, 68, 0.45) !important;
}
.bb-hero {
  background: #13223b;
  border: 1px solid #2b4c7e;
  border-radius: 8px;
  padding: 10px 12px;
  margin-bottom: 10px;
  font-family: var(--font-body);
  font-size: 12.5px;
  line-height: 1.46;
}
.bb-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 7px;
  margin-bottom: 10px;
}
.bb-stat-box {
  background: #0f172a;
  border: 1px solid #2b4c7e;
  border-radius: 7px;
  padding: 7px;
  text-align: center;
}
.bb-stat-k { font-size: 8.5px; color: #f1f5f9; font-weight: 800; }
.bb-stat-v { font-size: 14px; color: #facc15; font-weight: 900; margin-top: 2px; }
.bb-topics {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.bb-topic {
  font-family: var(--font-pixel);
  font-size: 10px;
  font-weight: 800;
  color: #f1f5f9;
  background: #0f172a;
  border: 1px solid #2b4c7e;
  border-radius: 6px;
  padding: 5px 9px;
  cursor: pointer;
}
.bb-topic.is-active {
  color: #38bdf8;
  background: #13223b;
  border: 2px solid #38bdf8;
}
.bb-meta-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 10px;
  font-weight: 900;
  color: #38bdf8;
  margin-bottom: 7px;
}
.bb-streak {
  color: #facc15;
}
.bb-q-box {
  background: #13223b;
  border: 1px solid #2b4c7e;
  border-radius: 8px;
  padding: 10px 11px;
  margin-bottom: 9px;
}
.bb-tag {
  display: inline-block;
  font-size: 8.5px;
  font-weight: 900;
  color: #060d19;
  background: #38bdf8;
  border-radius: 4px;
  padding: 2px 6px;
  margin-bottom: 5px;
}
.bb-q-txt {
  font-family: var(--font-body);
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.42;
  color: #f8fafc;
}
.bb-opts {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.bb-opt {
  text-align: left;
  font-family: var(--font-body);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.38;
  color: #ffffff;
  background: #0f172a;
  border: 1px solid #2b4c7e;
  border-radius: 7px;
  padding: 8px 10px;
  cursor: pointer;
}
.bb-opt:hover:not(:disabled) {
  border-color: #38bdf8;
  background: #13223b;
}
.bb-opt.is-right {
  border-color: #4ade80;
  background: rgba(6, 78, 59, 0.52);
  color: #bbf7d0;
  font-weight: 900;
}
.bb-opt.is-wrong {
  border-color: #ef4444;
  background: rgba(127, 29, 29, 0.45);
  color: #fecaca;
}
.bb-why {
  padding: 7px 10px;
  border-radius: 6px;
  border: 1px solid #f59e0b;
  background: rgba(120, 53, 15, 0.36);
  color: #fde68a;
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.42;
}
.bb-why.is-ok {
  border-color: #4ade80;
  background: rgba(6, 78, 59, 0.45);
  color: #bbf7d0;
}
.bb-why.is-wrong {
  border: 2px solid #ef4444;
  background: rgba(127, 29, 29, 0.92);
  color: #ffffff;
}
.bb-btn-go:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.bb-btn-row {
  display: flex;
  gap: 8px;
}
.bb-btn-go {
  flex: 1;
  font-family: var(--font-pixel);
  font-size: 11px;
  font-weight: 900;
  color: #052e16;
  background: #4ade80;
  border: 2px solid #86efac;
  border-radius: 7px;
  padding: 8px 12px;
  box-shadow: 0 2px 0 0 #060d19;
  cursor: pointer;
}
.bb-btn-sec {
  font-family: var(--font-pixel);
  font-size: 10.5px;
  font-weight: 900;
  color: #e0f2fe;
  background: #0369a1;
  border: 2px solid #38bdf8;
  border-radius: 7px;
  padding: 8px 13px;
  cursor: pointer;
}
`;

class BitBotTriviaOverlay {
  constructor() {
    this.isOpen = false;
    this.initialized = false;
    this.openedAt = 0;
    this.backdropDown = false;
    this.phase = 'lobby'; // 'lobby' | 'quiz' | 'done'
    this.topic = 'ALL';
    this.deck = [];
    this.idx = 0;
    this.pickedIdx = null;
    this.score = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.nextLockUntil = 0;
    this.nextLockTimer = null;
    this.wrongFlashTimer = null;
    this.getState = null;
    this.onRecordResult = null;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('bitbot-trivia-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'bitbot-trivia-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = TRIVIA_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'bb-backdrop';
    this.backdrop.innerHTML = `
      <div class="bb-panel" role="dialog" aria-modal="true" aria-label="BitBot Active-Recall Trivia">
        <div class="bb-screen">
          <div class="bb-head">
            <div class="bb-head-left">
              <div class="bb-dots">
                <span class="bb-dot r"></span>
                <span class="bb-dot y"></span>
                <span class="bb-dot g"></span>
              </div>
              <span class="bb-title">BITBOT HOLO-QUIZ // ACTIVE-RECALL TRIVIA</span>
            </div>
            <button type="button" class="bb-close">EXIT [X]</button>
          </div>
          <div class="bb-notice-slot js-bb-notice" aria-live="polite"></div>
          <div class="bb-body"></div>
          <div class="bb-footer-slot js-bb-footer"></div>
        </div>
        <div class="bb-chin">
          <span>BITBOT DRONE // OFFLINE DRILL MODULE</span>
          <span class="bb-led-wrap"><span class="bb-led"></span>PWR</span>
        </div>
      </div>
    `;
    document.body.appendChild(this.backdrop);
    this.screenEl = this.backdrop.querySelector('.bb-screen');
    this.noticeEl = this.backdrop.querySelector('.js-bb-notice');
    this.bodyEl = this.backdrop.querySelector('.bb-body');
    this.footerEl = this.backdrop.querySelector('.js-bb-footer');

    this.backdrop.querySelector('.bb-close').addEventListener('click', () => {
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

    window.addEventListener('keydown', (e) => {
      if (this.isOpen && e.key === 'Escape') {
        e.preventDefault();
        this.close();
      }
    });
  }

  open({ getState, onRecordResult }) {
    this.init();
    this.getState = getState;
    this.onRecordResult = onRecordResult;
    this.phase = 'lobby';
    this.openedAt = performance.now();
    this.backdropDown = false;
    this.isOpen = true;
    this.backdrop.classList.add('is-open');
    soundManager.setTaskMusicActive(true);
    this.render();
  }

  clearFeedbackTimers() {
    this.nextLockUntil = 0;
    if (this.nextLockTimer) {
      clearInterval(this.nextLockTimer);
      this.nextLockTimer = null;
    }
    if (this.wrongFlashTimer) {
      clearTimeout(this.wrongFlashTimer);
      this.wrongFlashTimer = null;
    }
    this.screenEl?.classList.remove('is-wrong-flash');
  }

  close() {
    if (!this.isOpen) return;
    this.clearFeedbackTimers();
    this.isOpen = false;
    this.backdrop?.classList.remove('is-open');
    soundManager.setTaskMusicActive(false);
  }

  startRun() {
    this.clearFeedbackTimers();
    soundManager.playSfx('interact');
    this.deck = pickTriviaQuestions(this.topic, 5);
    this.idx = 0;
    this.pickedIdx = null;
    this.score = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.phase = 'quiz';
    this.render();
  }

  render() {
    const state = this.getState
      ? this.getState()
      : { earnedSeals: [], triviaBestScore: 0, triviaBestStreak: 0 };

    if (this.phase === 'lobby') this.renderLobby(state);
    else if (this.phase === 'quiz') this.renderQuiz();
    else this.renderDone(state);
  }

  renderLobby(state) {
    const topics = [
      { id: 'ALL', label: 'ALL TOPICS (MIX)' },
      { id: '0', label: '101: BASICS' },
      { id: '1', label: 'CH 1: EVENT LOGS' },
      { id: '2', label: 'CH 2: PHISH & LINUX' },
      { id: '3', label: 'CH 3: WEB & IDOR' },
      { id: '4', label: 'CH 4: AI SECURITY' },
      { id: '5', label: 'CH 5: FORENSICS' },
      { id: '6', label: 'CH 6: SOC & SIEM' }
    ];

    this.noticeEl.innerHTML = '';
    this.noticeEl.classList.remove('is-visible');

    this.bodyEl.innerHTML = `
      <div class="bb-hero">
        <strong>BITBOT:</strong> "Beep-boop! Ready for a rapid-fire 5-question active-recall drill? Pick a topic below - great for solo review or challenging a friend!"
      </div>
      <div class="bb-stats">
        <div class="bb-stat-box">
          <div class="bb-stat-k">SEALS EARNED</div>
          <div class="bb-stat-v">${state.earnedSeals.length} / 6</div>
        </div>
        <div class="bb-stat-box">
          <div class="bb-stat-k">BEST QUIZ SCORE</div>
          <div class="bb-stat-v">${state.triviaBestScore || 0} / 5</div>
        </div>
        <div class="bb-stat-box">
          <div class="bb-stat-k">BEST STREAK</div>
          <div class="bb-stat-v">${state.triviaBestStreak || 0}</div>
        </div>
      </div>
      <div class="bb-topics js-topics"></div>
    `;

    this.footerEl.innerHTML = `
      <div class="bb-btn-row">
        <button type="button" class="bb-btn-go js-start">START 5-QUESTION TRIVIA DRILL!</button>
      </div>
    `;
    this.footerEl.classList.add('is-visible');

    const topicsEl = this.bodyEl.querySelector('.js-topics');
    for (const t of topics) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `bb-topic ${this.topic === t.id ? 'is-active' : ''}`;
      btn.textContent = t.label;
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.topic = t.id;
        this.render();
      });
      topicsEl.appendChild(btn);
    }

    this.footerEl.querySelector('.js-start').addEventListener('click', () => this.startRun());
  }

  renderQuiz() {
    const item = this.deck[this.idx];
    const answered = this.pickedIdx !== null;
    const isCorrect = answered && this.pickedIdx === item.answer;

    if (answered) {
      this.noticeEl.innerHTML = `
        <div class="bb-why ${isCorrect ? 'is-ok' : 'is-wrong'}">
          <strong>${isCorrect ? 'CORRECT!' : 'WRONG ANSWER!'}</strong> ${item.why}
        </div>
      `;
      this.noticeEl.classList.add('is-visible');
    } else {
      this.noticeEl.innerHTML = '';
      this.noticeEl.classList.remove('is-visible');
    }

    this.bodyEl.innerHTML = `
      <div class="bb-meta-bar">
        <span>QUESTION ${this.idx + 1} / ${this.deck.length} | SCORE: ${this.score}</span>
        <span class="bb-streak">STREAK: ${this.streak}</span>
      </div>
      <div class="bb-q-box">
        <div class="bb-tag">${item.tag}</div>
        <div class="bb-q-txt">${item.q}</div>
      </div>
      <div class="bb-opts js-opts"></div>
    `;

    if (answered) {
      const remMs = this.nextLockUntil - Date.now();
      const locked = remMs > 0;
      const baseLabel =
        this.idx + 1 >= this.deck.length ? 'SEE FINAL SCORE ->' : 'NEXT QUESTION ->';
      const sec = locked ? Math.max(1, Math.ceil(remMs / 1000)) : 0;
      this.footerEl.innerHTML = `
        <div class="bb-btn-row">
          <button type="button" class="bb-btn-go js-next" ${locked ? 'disabled' : ''}>
            ${locked ? `READ EXPLANATION (${sec}s)...` : baseLabel}
          </button>
        </div>
      `;
      this.footerEl.classList.add('is-visible');
    } else {
      this.footerEl.innerHTML = '';
      this.footerEl.classList.remove('is-visible');
    }

    const optsEl = this.bodyEl.querySelector('.js-opts');
    item.options.forEach((optText, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      let cls = '';
      if (answered) {
        if (i === item.answer) cls = 'is-right';
        else if (i === this.pickedIdx) cls = 'is-wrong';
      }
      btn.className = `bb-opt ${cls}`;
      btn.textContent = optText;
      btn.disabled = answered;
      btn.addEventListener('click', () => {
        if (this.pickedIdx !== null) return;
        this.pickedIdx = i;
        if (i === item.answer) {
          soundManager.playSfx('interact');
          this.score += 1;
          this.streak += 1;
          if (this.streak > this.maxStreak) this.maxStreak = this.streak;
          this.nextLockUntil = 0;
        } else {
          soundManager.playSfx('error');
          this.streak = 0;
          this.nextLockUntil = Date.now() + 2000;
          if (this.screenEl) {
            this.screenEl.classList.remove('is-wrong-flash');
            void this.screenEl.offsetWidth;
            this.screenEl.classList.add('is-wrong-flash');
            if (this.wrongFlashTimer) clearTimeout(this.wrongFlashTimer);
            this.wrongFlashTimer = setTimeout(() => {
              this.screenEl?.classList.remove('is-wrong-flash');
              this.wrongFlashTimer = null;
            }, 420);
          }
          if (this.nextLockTimer) clearInterval(this.nextLockTimer);
          this.nextLockTimer = setInterval(() => {
            const btnNext = this.footerEl?.querySelector('.js-next');
            const rem = this.nextLockUntil - Date.now();
            if (!btnNext || !this.isOpen || this.phase !== 'quiz') {
              clearInterval(this.nextLockTimer);
              this.nextLockTimer = null;
              return;
            }
            if (rem > 0) {
              btnNext.disabled = true;
              btnNext.textContent = `READ EXPLANATION (${Math.max(1, Math.ceil(rem / 1000))}s)...`;
            } else {
              clearInterval(this.nextLockTimer);
              this.nextLockTimer = null;
              this.nextLockUntil = 0;
              btnNext.disabled = false;
              btnNext.textContent =
                this.idx + 1 >= this.deck.length ? 'SEE FINAL SCORE ->' : 'NEXT QUESTION ->';
            }
          }, 250);
        }
        this.render();
      });
      optsEl.appendChild(btn);
    });

    if (answered) {
      this.footerEl.querySelector('.js-next').addEventListener('click', () => {
        if (Date.now() < this.nextLockUntil) return;
        this.clearFeedbackTimers();
        soundManager.playSfx('tap');
        this.idx += 1;
        this.pickedIdx = null;
        if (this.idx >= this.deck.length) {
          soundManager.playSfx(this.score >= 4 ? 'seal' : 'save');
          if (typeof this.onRecordResult === 'function') {
            this.onRecordResult(this.score, this.maxStreak);
          }
          this.phase = 'done';
        }
        this.render();
      });
    }
  }

  renderDone(state) {
    this.noticeEl.innerHTML = '';
    this.noticeEl.classList.remove('is-visible');
    const rank =
      this.score === 5
        ? 'PERFECT 5 / 5 - BLUE SHIELD PRO!'
        : this.score >= 3
          ? 'SHARP ANALYST!'
          : 'WARM-UP COMPLETE - KEEP REVIEWING!';

    this.bodyEl.innerHTML = `
      <div class="bb-hero" style="text-align:center;">
        <div style="font-size:15px;font-weight:900;color:#4ade80;margin-bottom:5px;">${rank}</div>
        <div style="font-size:20px;font-weight:900;color:#facc15;margin-bottom:6px;">
          SCORE: ${this.score} / ${this.deck.length} (MAX STREAK: ${this.maxStreak})
        </div>
        <div style="color:#f1f5f9;">
          All-Time Best: ${state.triviaBestScore || this.score} / 5 | Best Streak: ${
            state.triviaBestStreak || this.maxStreak
          }
        </div>
      </div>
    `;

    this.footerEl.innerHTML = `
      <div class="bb-btn-row">
        <button type="button" class="bb-btn-go js-again">PLAY ANOTHER 5</button>
        <button type="button" class="bb-btn-sec js-lobby">CHANGE TOPIC</button>
      </div>
    `;
    this.footerEl.classList.add('is-visible');

    this.footerEl.querySelector('.js-again').addEventListener('click', () => this.startRun());
    this.footerEl.querySelector('.js-lobby').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.phase = 'lobby';
      this.render();
    });
  }
}

export const bitBotTrivia = new BitBotTriviaOverlay();
