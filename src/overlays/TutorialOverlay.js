// Interactive 3-Step "How to Play" Cadet Manual Overlay (Google Stitch Hardware Console Design)
import { soundManager } from '../systems/SoundManager.js';

const TUTORIAL_STEPS = [
  {
    badge: 'STEP 1 OF 3',
    heading: 'MOVE & EXPLORE CAMPUS',
    bullets: [
      'Mobile: Use the bottom-left cross D-Pad to walk around rooms and campus paths.',
      'Mobile: Tap the bottom-right A button when [E] appears to talk, read signs, or open doors.',
      'Desktop: Use Arrow keys or WASD to move, and E, Space, or Enter to interact.'
    ]
  },
  {
    badge: 'STEP 2 OF 3',
    heading: 'INVESTIGATE & PROVE WITH EVIDENCE',
    bullets: [
      'Explore each campus wing to investigate real cybersecurity incidents and protect Academy systems.',
      'Talk to Dean Vera, Kai, and classmates, and inspect bulletin boards and rosters for clues.',
      'Open department terminals to review quick briefings, play hands-on security challenges, and earn Department Seals.'
    ]
  },
  {
    badge: 'STEP 3 OF 3',
    heading: 'CADET PHONE & OFFLINE STUDY',
    bullets: [
      'Tap PHONE at the top-right anytime to check your 6 Department Seals, Messages, Campus Map, and Music.',
      'Every cleared wing unlocks an Analyst Field Guide card for quick offline active-recall review.',
      'Your progress auto-saves offline with an integrity checksum, or save manually in PHONE -> SAVE.'
    ]
  }
];

const TUTORIAL_CSS = `
.tut-backdrop,
.tut-backdrop * {
  box-sizing: border-box;
}
.tut-backdrop {
  position: fixed;
  inset: 0;
  z-index: 160;
  background: rgba(4, 8, 16, 0.88);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 12px;
  font-family: var(--font-pixel);
  color: #ffffff;
}
.tut-backdrop.is-open {
  display: flex;
}
.tut-panel {
  position: relative;
  width: min(560px, 95vw);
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
.tut-screen {
  position: relative;
  background: #060d19;
  border: 2px solid #2b4c7e;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  max-height: calc(92vh - 40px);
}
.tut-screen::after {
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
.tut-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 11px;
  background: #0f172a;
  border-bottom: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.tut-head-left {
  display: flex;
  align-items: center;
  gap: 8px;
}
.tut-dots {
  display: flex;
  gap: 5px;
}
.tut-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.tut-dot.r { background: #ef4444; }
.tut-dot.y { background: #facc15; }
.tut-dot.g { background: #4ade80; }
.tut-title-ribbon {
  color: #38bdf8;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 0.7px;
}
.tut-close-btn {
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
.tut-close-btn:hover {
  background: #ef4444;
  color: #060d19;
}
.tut-body {
  padding: 12px 14px;
  overflow-y: auto;
  flex: 1;
  scrollbar-width: thin;
  scrollbar-color: #2b4c7e #060d19;
}
.tut-body::-webkit-scrollbar { width: 6px; }
.tut-body::-webkit-scrollbar-track { background: #060d19; }
.tut-body::-webkit-scrollbar-thumb { background: #2b4c7e; border-radius: 3px; }
.tut-card {
  background: #13223b;
  border: 1px solid #2b4c7e;
  border-radius: 9px;
  padding: 13px 14px;
}
.tut-badge {
  display: inline-block;
  font-size: 9px;
  font-weight: 900;
  color: #060d19;
  background: #facc15;
  padding: 2px 8px;
  border-radius: 99px;
  margin-bottom: 7px;
}
.tut-heading {
  font-size: 13px;
  font-weight: 900;
  color: #f8fafc;
  margin-bottom: 9px;
}
.tut-list {
  padding-left: 16px;
  margin: 0;
  font-size: 11px;
  line-height: 1.55;
  color: #ffffff;
}
.tut-list li {
  margin-bottom: 7px;
}
.tut-list li:last-child {
  margin-bottom: 0;
}
.tut-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  background: #0b1426;
  border-top: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.tut-step-dots {
  display: flex;
  gap: 6px;
}
.tut-step-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #334155;
}
.tut-step-dot.is-active {
  background: #38bdf8;
}
.tut-nav-btn {
  min-width: 96px;
  height: 34px;
  padding: 0 13px;
  border: 1px solid #2b4c7e;
  border-radius: 7px;
  background: #0f172a;
  font-family: var(--font-pixel);
  font-size: 10.5px;
  font-weight: 900;
  color: #ffffff;
  cursor: pointer;
}
.tut-nav-btn:hover:not(:disabled) {
  border-color: #38bdf8;
  color: #f8fafc;
}
.tut-nav-btn.is-primary {
  background: #4ade80;
  border: 2px solid #86efac;
  color: #052e16;
  box-shadow: 0 2px 0 0 #060d19;
}
.tut-nav-btn:disabled {
  opacity: 0.42;
  cursor: default;
}
.tut-chin {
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
.tut-led-wrap {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #4ade80;
}
.tut-led {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 7px #4ade80;
}
`;

class TutorialOverlay {
  constructor() {
    this.isOpen = false;
    this.initialized = false;
    this.stepIndex = 0;
    this.onClose = null;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('tutorial-overlay-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'tutorial-overlay-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = TUTORIAL_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'tut-backdrop';
    this.backdrop.innerHTML = `
      <div class="tut-panel" role="dialog" aria-modal="true" aria-label="How to Play">
        <div class="tut-screen">
          <div class="tut-header">
            <div class="tut-head-left">
              <div class="tut-dots">
                <span class="tut-dot r"></span>
                <span class="tut-dot y"></span>
                <span class="tut-dot g"></span>
              </div>
              <div class="tut-title-ribbon">CADET MANUAL // HOW TO PLAY</div>
            </div>
            <button type="button" class="tut-close-btn" aria-label="Close">EXIT [X]</button>
          </div>
          <div class="tut-body">
            <div class="tut-card"></div>
          </div>
          <div class="tut-footer">
            <button type="button" class="tut-nav-btn tut-prev">&lt;- BACK</button>
            <div class="tut-step-dots js-tut-dots"></div>
            <button type="button" class="tut-nav-btn is-primary tut-next">NEXT -&gt;</button>
          </div>
        </div>
        <div class="tut-chin">
          <span>CYBER ACADEMY // FIELD ORIENTATION</span>
          <span class="tut-led-wrap"><span class="tut-led"></span>PWR</span>
        </div>
      </div>
    `;
    document.body.appendChild(this.backdrop);

    this.cardEl = this.backdrop.querySelector('.tut-card');
    this.dotsEl = this.backdrop.querySelector('.js-tut-dots');
    this.prevBtn = this.backdrop.querySelector('.tut-prev');
    this.nextBtn = this.backdrop.querySelector('.tut-next');

    this.backdrop.querySelector('.tut-close-btn').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
    });

    this.prevBtn.addEventListener('click', () => {
      if (this.stepIndex > 0) {
        soundManager.playSfx('tap');
        this.stepIndex -= 1;
        this.render();
      }
    });

    this.nextBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      if (this.stepIndex < TUTORIAL_STEPS.length - 1) {
        this.stepIndex += 1;
        this.render();
      } else {
        this.close();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (this.isOpen && e.key === 'Escape') {
        e.preventDefault();
        this.close();
      }
    });
  }

  open(onClose = null) {
    this.init();
    this.stepIndex = 0;
    this.onClose = onClose;
    this.isOpen = true;
    this.backdrop.classList.add('is-open');
    this.render();
  }

  render() {
    const step = TUTORIAL_STEPS[this.stepIndex];
    const items = step.bullets.map((b) => `<li>${b}</li>`).join('');
    this.cardEl.innerHTML = `
      <div class="tut-badge">${step.badge}</div>
      <div class="tut-heading">${step.heading}</div>
      <ul class="tut-list">${items}</ul>
    `;
    this.dotsEl.innerHTML = TUTORIAL_STEPS.map(
      (_, i) => `<span class="tut-step-dot ${i === this.stepIndex ? 'is-active' : ''}"></span>`
    ).join('');
    this.prevBtn.disabled = this.stepIndex === 0;
    this.nextBtn.textContent =
      this.stepIndex === TUTORIAL_STEPS.length - 1 ? 'START PLAYING!' : 'NEXT ->';
  }

  close() {
    this.isOpen = false;
    this.backdrop?.classList.remove('is-open');
    const cb = this.onClose;
    this.onClose = null;
    if (typeof cb === 'function') cb();
  }
}

export const tutorialOverlay = new TutorialOverlay();
