// Crisp High-DPI Native DOM RPG Dialogue Box (replaces low-res 320x192 canvas text)
// Pairs pixel display speaker badges with razor-sharp readable body copy on mobile & desktop
import { SPEAKER_COLORS } from '../data/dialogues/prologue.js';
import { soundManager } from './SoundManager.js';

const CHAR_DELAY_MS = 22;

const DIALOGUE_CSS = `
.dlg-root,
.dlg-root * {
  box-sizing: border-box;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.dlg-root {
  position: fixed;
  left: 50%;
  bottom: max(12px, env(safe-area-inset-bottom));
  transform: translateX(-50%);
  width: min(680px, calc(100vw - 24px));
  z-index: 49;
  display: none;
  pointer-events: auto;
}
.dlg-root.is-open {
  display: block;
}
.dlg-root.has-touch-pad {
  left: max(12px, env(safe-area-inset-left));
  right: max(94px, calc(env(safe-area-inset-right) + 88px));
  transform: none;
  width: auto;
  max-width: 680px;
}
.dlg-frame {
  position: relative;
  background: rgba(6, 13, 25, 0.96);
  border: 2px solid var(--dlg-accent, #38bdf8);
  border-radius: 10px;
  padding: 16px 16px 11px;
  box-shadow:
    0 0 0 3px rgba(30, 41, 59, 0.94),
    0 12px 28px rgba(0, 0, 0, 0.84);
  cursor: pointer;
}
.dlg-speaker {
  position: absolute;
  top: -12px;
  left: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #0f172a;
  border: 1.5px solid var(--dlg-accent, #38bdf8);
  border-radius: 5px;
  padding: 3px 10px;
  font-family: var(--font-pixel-head);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: var(--dlg-accent, #38bdf8);
  line-height: 1.1;
}
.dlg-dot {
  width: 6px;
  height: 6px;
  background: var(--dlg-accent, #38bdf8);
  flex-shrink: 0;
}
.dlg-body {
  min-height: 46px;
  font-family: var(--font-pixel);
  font-size: clamp(16px, 2.5vw, 19px);
  font-weight: 500;
  line-height: 1.42;
  letter-spacing: 0.35px;
  color: #ffffff;
  text-shadow: 1.5px 1.5px 0 rgba(2, 6, 23, 0.92);
  white-space: pre-wrap;
  word-break: break-word;
}
.dlg-foot {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 6px;
  min-height: 16px;
}
.dlg-page {
  font-family: var(--font-pixel-head);
  font-size: 9.5px;
  font-weight: 700;
  color: #cbd5e1;
  letter-spacing: 0.4px;
}
.dlg-next {
  font-family: var(--font-pixel-head);
  font-size: 10px;
  font-weight: 700;
  color: #facc15;
  letter-spacing: 0.4px;
  visibility: hidden;
}
.dlg-next.is-visible {
  visibility: visible;
  animation: dlgBlink 0.72s ease-in-out infinite;
}
.dlg-choices {
  display: none;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 10px;
}
.dlg-choices.is-visible {
  display: flex;
}
.dlg-choice-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-height: 36px;
  padding: 6px 13px;
  border: 2px solid #64748b;
  border-radius: 6px;
  background: #0f172a;
  color: #e2e8f0;
  font-family: var(--font-pixel-head);
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.4px;
  line-height: 1.15;
  cursor: pointer;
  transition: transform 0.08s ease, filter 0.08s ease, box-shadow 0.08s ease;
}
.dlg-choice-btn.is-accept {
  border-color: #34d399;
  background: #064e3b;
  color: #ecfdf5;
}
.dlg-choice-btn.is-decline {
  border-color: #94a3b8;
  background: #1e293b;
  color: #cbd5e1;
}
.dlg-choice-btn.is-selected {
  transform: translateY(-1px);
  box-shadow: 0 0 0 2px rgba(250, 204, 21, 0.85), 0 4px 12px rgba(0, 0, 0, 0.5);
  filter: brightness(1.1);
}
.dlg-choice-btn:hover {
  filter: brightness(1.12);
}
.dlg-choice-btn:active {
  transform: translateY(1px);
}
@keyframes dlgBlink {
  0%, 100% { opacity: 1; transform: translateY(0); }
  50% { opacity: 0.28; transform: translateY(1.5px); }
}
@media (max-height: 460px) {
  .dlg-root {
    bottom: max(8px, env(safe-area-inset-bottom));
  }
  .dlg-frame {
    padding: 13px 13px 8px;
  }
  .dlg-body {
    min-height: 36px;
    font-size: 13.5px;
    line-height: 1.42;
  }
  .dlg-choices {
    margin-top: 7px;
    gap: 6px;
  }
  .dlg-choice-btn {
    min-height: 32px;
    padding: 4px 10px;
    font-size: 8.8px;
  }
}
`;

export class DialogueBox {
  constructor(scene, baseDepth = 2010) {
    this.scene = scene;
    this.baseDepth = baseDepth;
    this.isOpen = false;
    this.isTyping = false;
    this.pages = [];
    this.pageIndex = 0;
    this.fullText = '';
    this.visibleChars = 0;
    this.typeTimer = null;
    this.onComplete = null;
    this.choices = null;
    this.choiceIndex = 0;
    this.showingChoices = false;
    this.rootEl = null;

    this.mountDom();
    this.layout();
  }

  mountDom() {
    if (typeof document === 'undefined') return;

    let styleEl = document.getElementById('world-dialogue-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'world-dialogue-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = DIALOGUE_CSS;

    const existing = document.getElementById('world-dialogue-root');
    if (existing) existing.remove();

    this.rootEl = document.createElement('div');
    this.rootEl.id = 'world-dialogue-root';
    this.rootEl.className = 'dlg-root';
    this.rootEl.setAttribute('role', 'dialog');
    this.rootEl.setAttribute('aria-live', 'polite');
    this.rootEl.innerHTML = `
      <div class="dlg-frame js-dlg-frame">
        <div class="dlg-speaker js-dlg-speaker">
          <span class="dlg-dot"></span>
          <span class="js-dlg-name">SYSTEM</span>
        </div>
        <div class="dlg-body js-dlg-body"></div>
        <div class="dlg-choices js-dlg-choices" role="group"></div>
        <div class="dlg-foot">
          <span class="dlg-page js-dlg-page"></span>
          <span class="dlg-next js-dlg-next">v</span>
        </div>
      </div>
    `;
    document.body.appendChild(this.rootEl);

    this.frameEl = this.rootEl.querySelector('.js-dlg-frame');
    this.speakerNameEl = this.rootEl.querySelector('.js-dlg-name');
    this.bodyEl = this.rootEl.querySelector('.js-dlg-body');
    this.choicesEl = this.rootEl.querySelector('.js-dlg-choices');
    this.pageEl = this.rootEl.querySelector('.js-dlg-page');
    this.nextEl = this.rootEl.querySelector('.js-dlg-next');

    this.frameEl.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.dlg-choice-btn')) return;
      e.stopPropagation();
      if (this.isOpen && !this.isShowingChoices()) this.advance();
    });
  }

  layout() {
    if (!this.rootEl || typeof document === 'undefined') return;
    const touchPadVisible = Boolean(document.querySelector('.touch-controls.is-visible'));
    this.rootEl.classList.toggle('has-touch-pad', touchPadVisible);
  }

  open(pages, onComplete = null, choices = null) {
    if (!Array.isArray(pages) || pages.length === 0) return;

    this.layout();
    this.pages = pages;
    this.pageIndex = 0;
    this.onComplete = onComplete;
    this.choices = Array.isArray(choices) && choices.length > 0 ? choices : null;
    this.choiceIndex = 0;
    this.showingChoices = false;
    this.hideChoices();
    this.isOpen = true;

    this.rootEl?.classList.add('is-open');
    this.showPage(0);
  }

  hideChoices() {
    if (!this.choicesEl) return;
    this.choicesEl.classList.remove('is-visible');
    this.choicesEl.innerHTML = '';
  }

  renderChoices() {
    if (!this.choicesEl || !this.choices || this.choices.length === 0) return;
    this.choicesEl.innerHTML = '';
    this.choices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const variantCls = choice.cls ? ` ${choice.cls}` : '';
      const selCls = idx === this.choiceIndex ? ' is-selected' : '';
      btn.className = `dlg-choice-btn${variantCls}${selCls}`;
      btn.textContent = idx === this.choiceIndex ? `> ${choice.label}` : choice.label;
      btn.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        e.preventDefault();
        soundManager.playSfx('tap');
        this.selectChoice(idx);
      });
      this.choicesEl.appendChild(btn);
    });
    this.choicesEl.classList.add('is-visible');
  }

  isShowingChoices() {
    return Boolean(this.isOpen && this.showingChoices && this.choices && this.choices.length > 0);
  }

  moveChoice(delta) {
    if (!this.isShowingChoices()) return;
    const len = this.choices.length;
    this.choiceIndex = (this.choiceIndex + delta + len) % len;
    soundManager.playSfx('blip');
    const buttons = this.choicesEl?.querySelectorAll('.dlg-choice-btn') || [];
    buttons.forEach((btn, idx) => {
      const isSel = idx === this.choiceIndex;
      btn.classList.toggle('is-selected', isSel);
      btn.textContent = isSel ? `> ${this.choices[idx].label}` : this.choices[idx].label;
    });
  }

  confirmChoice() {
    if (!this.isShowingChoices()) return;
    soundManager.playSfx('tap');
    this.selectChoice(this.choiceIndex);
  }

  cancelChoice() {
    if (!this.isShowingChoices()) return;
    soundManager.playSfx('tap');
    const declineIdx = this.choices.findIndex((c) => c.value === 'decline');
    this.selectChoice(declineIdx >= 0 ? declineIdx : this.choices.length - 1);
  }

  selectChoice(idx) {
    if (!this.isOpen) return;
    const picked = this.choices?.[idx]?.value ?? null;
    this.close(picked);
  }

  showPage(index) {
    const page = this.pages[index];
    const speaker = (page.speaker || 'SYSTEM').toUpperCase();
    const accentHex = SPEAKER_COLORS[speaker] || '#38bdf8';

    this.rootEl?.style.setProperty('--dlg-accent', accentHex);
    if (this.speakerNameEl) this.speakerNameEl.textContent = speaker;
    if (this.pageEl) {
      this.pageEl.textContent = this.pages.length > 1 ? `${index + 1}/${this.pages.length}` : '';
    }

    this.fullText = page.text || '';
    this.visibleChars = 0;
    this.isTyping = true;
    this.showingChoices = false;
    this.hideChoices();
    if (this.bodyEl) this.bodyEl.textContent = '';
    this.nextEl?.classList.remove('is-visible');

    if (this.typeTimer) {
      this.typeTimer.remove(false);
      this.typeTimer = null;
    }

    if (this.fullText.length === 0) {
      this.finishTyping();
      return;
    }

    this.typeTimer = this.scene.time.addEvent({
      delay: CHAR_DELAY_MS,
      repeat: Math.max(0, this.fullText.length - 1),
      callback: () => {
        this.visibleChars += 1;
        if (this.bodyEl) {
          this.bodyEl.textContent = this.fullText.slice(0, this.visibleChars);
        }
        const ch = this.fullText[this.visibleChars - 1];
        if (ch && ch !== ' ') soundManager.playSfx('blip');
        if (this.visibleChars >= this.fullText.length) {
          this.finishTyping();
        }
      }
    });
  }

  finishTyping() {
    if (this.typeTimer) {
      this.typeTimer.remove(false);
      this.typeTimer = null;
    }
    this.isTyping = false;
    this.visibleChars = this.fullText.length;
    if (this.bodyEl) this.bodyEl.textContent = this.fullText;

    const isLast = this.pageIndex >= this.pages.length - 1;
    if (isLast && this.choices && this.choices.length > 0) {
      this.showingChoices = true;
      this.nextEl?.classList.remove('is-visible');
      this.renderChoices();
      return;
    }
    if (this.nextEl) {
      this.nextEl.textContent = isLast ? 'OK' : 'v';
      this.nextEl.classList.add('is-visible');
    }
  }

  advance() {
    if (!this.isOpen) return;
    if (this.isShowingChoices()) return;
    soundManager.playSfx('tap');

    if (this.isTyping) {
      this.finishTyping();
      return;
    }

    if (this.pageIndex < this.pages.length - 1) {
      this.pageIndex += 1;
      this.showPage(this.pageIndex);
      return;
    }

    this.close(null);
  }

  close(choiceValue = null) {
    if (this.typeTimer) {
      this.typeTimer.remove(false);
      this.typeTimer = null;
    }
    this.isOpen = false;
    this.isTyping = false;
    this.showingChoices = false;
    this.choices = null;
    this.choiceIndex = 0;
    this.hideChoices();
    this.nextEl?.classList.remove('is-visible');
    this.rootEl?.classList.remove('is-open');

    const cb = this.onComplete;
    this.onComplete = null;
    if (typeof cb === 'function') cb(choiceValue);
  }

  destroy() {
    if (this.typeTimer) {
      this.typeTimer.remove(false);
      this.typeTimer = null;
    }
    this.isOpen = false;
    this.isTyping = false;
    this.rootEl?.remove();
    this.rootEl = null;
  }
}
