// Interactive 3-Step "How to Play" Tutorial Overlay styled with uploaded UI banners
import { soundManager } from '../systems/SoundManager.js';

const UI_BASE = 'assets/ui_folder/UI%20banners';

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
      'Tap PHONE at the top-right anytime to check your 6 Department Seals, Messages, and Dorm Journal.',
      'Every cleared wing unlocks an Analyst Field Guide card for quick offline active-recall review.',
      'Your progress auto-saves offline with an integrity checksum, or save manually in PHONE -> SAVE.'
    ]
  }
];

const TUTORIAL_CSS = `
.tut-backdrop {
  position: fixed;
  inset: 0;
  z-index: 160;
  background: rgba(10, 14, 24, 0.84);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 14px;
  font-family: monospace;
  color: #1f2937;
}
.tut-backdrop.is-open {
  display: flex;
}
.tut-panel {
  position: relative;
  width: min(540px, 95vw);
  max-height: 90vh;
  background-image: url('${UI_BASE}/Backgrounds/BackgroundTabsMenu.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  padding: 20px 24px 22px;
  display: flex;
  flex-direction: column;
  filter: drop-shadow(0 14px 26px rgba(0, 0, 0, 0.65));
}
.tut-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}
.tut-title-ribbon {
  flex: 1;
  padding: 8px 18px 10px;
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
.tut-close-btn {
  width: 40px;
  height: 36px;
  border: none;
  background-color: transparent;
  background-image: url('${UI_BASE}/Buttons/ButtonClose.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  color: #ffffff;
  font-family: monospace;
  font-size: 15px;
  font-weight: 900;
  cursor: pointer;
  flex-shrink: 0;
}
.tut-close-btn:active {
  background-image: url('${UI_BASE}/Buttons/ButtonCloseActive.png');
  transform: translateY(2px);
}
.tut-card {
  background: rgba(255, 255, 255, 0.72);
  border: 2px solid #2c241d;
  border-radius: 6px;
  padding: 12px 14px;
  margin-bottom: 12px;
  overflow-y: auto;
}
.tut-badge {
  display: inline-block;
  font-size: 10px;
  font-weight: 900;
  color: #ffffff;
  background: #2563eb;
  padding: 2px 8px;
  border-radius: 4px;
  margin-bottom: 6px;
}
.tut-heading {
  font-size: 13px;
  font-weight: 900;
  color: #111827;
  margin-bottom: 8px;
}
.tut-list {
  padding-left: 16px;
  font-size: 11px;
  line-height: 1.5;
  color: #1f2937;
}
.tut-list li {
  margin-bottom: 6px;
}
.tut-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}
.tut-nav-btn {
  min-width: 112px;
  height: 40px;
  padding: 4px 14px 7px;
  border: none;
  background-color: transparent;
  background-image: url('${UI_BASE}/Buttons/MediumButtons/ButtonMediumWhite.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  font-family: monospace;
  font-size: 11px;
  font-weight: 900;
  color: #1f2937;
  cursor: pointer;
}
.tut-nav-btn.is-primary {
  background-image: url('${UI_BASE}/Buttons/MediumButtons/ButtonMediumGreen.png');
  color: #ffffff;
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.45);
}
.tut-nav-btn:disabled {
  opacity: 0.42;
  cursor: default;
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
        <div class="tut-header">
          <div class="tut-title-ribbon">HOW TO PLAY</div>
          <button type="button" class="tut-close-btn" aria-label="Close">X</button>
        </div>
        <div class="tut-card"></div>
        <div class="tut-footer">
          <button type="button" class="tut-nav-btn tut-prev">BACK</button>
          <button type="button" class="tut-nav-btn is-primary tut-next">NEXT</button>
        </div>
      </div>
    `;
    document.body.appendChild(this.backdrop);

    this.cardEl = this.backdrop.querySelector('.tut-card');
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
    this.prevBtn.disabled = this.stepIndex === 0;
    this.nextBtn.textContent =
      this.stepIndex === TUTORIAL_STEPS.length - 1 ? 'START PLAYING!' : 'NEXT';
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
