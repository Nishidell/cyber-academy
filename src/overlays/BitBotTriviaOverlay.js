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
  background: rgba(4, 10, 22, 0.86);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 10px;
  font-family: monospace;
  color: #f1f5f9;
}
.bb-backdrop.is-open {
  display: flex;
}
.bb-panel {
  width: min(620px, 95vw);
  max-height: 92vh;
  background: linear-gradient(180deg, #0d1c33 0%, #07101f 100%);
  border: 3px solid #38bdf8;
  border-radius: 14px;
  box-shadow:
    0 0 26px rgba(56, 189, 248, 0.25),
    0 18px 38px rgba(0, 0, 0, 0.85);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.bb-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 12px;
  background: #0a1628;
  border-bottom: 2px solid #0284c7;
}
.bb-title {
  font-size: 12px;
  font-weight: 900;
  color: #38bdf8;
  letter-spacing: 0.7px;
}
.bb-close {
  font-family: monospace;
  font-size: 10.5px;
  font-weight: 900;
  color: #fee2e2;
  background: #991b1b;
  border: 1px solid #ef4444;
  border-radius: 4px;
  padding: 3px 9px;
  cursor: pointer;
}
.bb-body {
  padding: 12px 14px;
  overflow-y: auto;
  font-size: 11px;
  line-height: 1.45;
}
.bb-hero {
  background: #0b182c;
  border: 1px solid #1e3a5f;
  border-radius: 8px;
  padding: 11px 12px;
  margin-bottom: 10px;
}
.bb-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 7px;
  margin-bottom: 10px;
}
.bb-stat-box {
  background: #0c1729;
  border: 1px solid #1e3a5f;
  border-radius: 6px;
  padding: 7px;
  text-align: center;
}
.bb-stat-k { font-size: 8.5px; color: #94a3b8; font-weight: 800; }
.bb-stat-v { font-size: 14px; color: #facc15; font-weight: 900; margin-top: 2px; }
.bb-topics {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.bb-topic {
  font-family: monospace;
  font-size: 10px;
  font-weight: 800;
  color: #94a3b8;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 5px;
  padding: 5px 9px;
  cursor: pointer;
}
.bb-topic.is-active {
  color: #020617;
  background: #38bdf8;
  border-color: #e0f2fe;
}
.bb-meta-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 10px;
  font-weight: 900;
  color: #38bdf8;
  margin-bottom: 6px;
}
.bb-streak {
  color: #facc15;
}
.bb-q-box {
  background: #0b182c;
  border: 1px solid #1e3a5f;
  border-radius: 7px;
  padding: 10px 11px;
  margin-bottom: 9px;
}
.bb-tag {
  display: inline-block;
  font-size: 9px;
  font-weight: 900;
  color: #020617;
  background: #38bdf8;
  border-radius: 3px;
  padding: 1px 6px;
  margin-bottom: 5px;
}
.bb-q-txt {
  font-size: 12px;
  font-weight: 900;
  color: #f8fafc;
}
.bb-opts {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 9px;
}
.bb-opt {
  text-align: left;
  font-family: monospace;
  font-size: 11px;
  color: #e2e8f0;
  background: #0f1d35;
  border: 1px solid #334155;
  border-radius: 5px;
  padding: 8px 10px;
  cursor: pointer;
}
.bb-opt:hover:not(:disabled) {
  border-color: #38bdf8;
  background: #162b4d;
}
.bb-opt.is-right {
  border-color: #4ade80;
  background: rgba(6, 78, 59, 0.5);
  color: #bbf7d0;
  font-weight: 900;
}
.bb-opt.is-wrong {
  border-color: #ef4444;
  background: rgba(127, 29, 29, 0.45);
  color: #fecaca;
}
.bb-why {
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid #38bdf8;
  background: rgba(14, 165, 233, 0.14);
  color: #bae6fd;
  margin-bottom: 9px;
  font-size: 10.5px;
}
.bb-why.is-ok {
  border-color: #4ade80;
  background: rgba(6, 78, 59, 0.42);
  color: #bbf7d0;
}
.bb-btn-row {
  display: flex;
  gap: 8px;
}
.bb-btn-go {
  flex: 1;
  font-family: monospace;
  font-size: 11.5px;
  font-weight: 900;
  color: #052e16;
  background: #4ade80;
  border: 2px solid #86efac;
  border-radius: 5px;
  padding: 9px 12px;
  cursor: pointer;
}
.bb-btn-sec {
  font-family: monospace;
  font-size: 11px;
  font-weight: 900;
  color: #f8fafc;
  background: #1d4ed8;
  border: 2px solid #60a5fa;
  border-radius: 5px;
  padding: 9px 13px;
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
        <div class="bb-head">
          <span class="bb-title">BITBOT HOLO-QUIZ // ACTIVE-RECALL TRIVIA</span>
          <button type="button" class="bb-close">EXIT [X]</button>
        </div>
        <div class="bb-body"></div>
      </div>
    `;
    document.body.appendChild(this.backdrop);
    this.bodyEl = this.backdrop.querySelector('.bb-body');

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

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.backdrop?.classList.remove('is-open');
    soundManager.setTaskMusicActive(false);
  }

  startRun() {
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
      { id: '1', label: 'CH 1: EVENT LOGS' },
      { id: '2', label: 'CH 2: PHISH & LINUX' },
      { id: '3', label: 'CH 3: WEB & IDOR' },
      { id: '4', label: 'CH 4: AI SECURITY' },
      { id: '5', label: 'CH 5: FORENSICS' }
    ];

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
      <div class="bb-btn-row">
        <button type="button" class="bb-btn-go js-start">START 5-QUESTION TRIVIA DRILL!</button>
      </div>
    `;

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

    this.bodyEl.querySelector('.js-start').addEventListener('click', () => this.startRun());
  }

  renderQuiz() {
    const item = this.deck[this.idx];
    const answered = this.pickedIdx !== null;
    const isCorrect = answered && this.pickedIdx === item.answer;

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
      ${
        answered
          ? `<div class="bb-why ${isCorrect ? 'is-ok' : ''}">
               <strong>${isCorrect ? 'CORRECT!' : 'NOT QUITE!'}</strong> ${item.why}
             </div>
             <div class="bb-btn-row">
               <button type="button" class="bb-btn-go js-next">
                 ${this.idx + 1 >= this.deck.length ? 'SEE FINAL SCORE ->' : 'NEXT QUESTION ->'}
               </button>
             </div>`
          : ''
      }
    `;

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
        this.pickedIdx = i;
        if (i === item.answer) {
          soundManager.playSfx('interact');
          this.score += 1;
          this.streak += 1;
          if (this.streak > this.maxStreak) this.maxStreak = this.streak;
        } else {
          soundManager.playSfx('error');
          this.streak = 0;
        }
        this.render();
      });
      optsEl.appendChild(btn);
    });

    if (answered) {
      this.bodyEl.querySelector('.js-next').addEventListener('click', () => {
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
        <div style="color:#94a3b8;">
          All-Time Best: ${state.triviaBestScore || this.score} / 5 | Best Streak: ${
            state.triviaBestStreak || this.maxStreak
          }
        </div>
      </div>
      <div class="bb-btn-row">
        <button type="button" class="bb-btn-go js-again">PLAY ANOTHER 5</button>
        <button type="button" class="bb-btn-sec js-lobby">CHANGE TOPIC</button>
      </div>
    `;

    this.bodyEl.querySelector('.js-again').addEventListener('click', () => this.startRun());
    this.bodyEl.querySelector('.js-lobby').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.phase = 'lobby';
      this.render();
    });
  }
}

export const bitBotTrivia = new BitBotTriviaOverlay();
