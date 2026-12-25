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
    this.pageEl = this.rootEl.querySelector('.js-dlg-page');
    this.nextEl = this.rootEl.querySelector('.js-dlg-next');

    this.frameEl.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      if (this.isOpen) this.advance();
    });
  }

  layout() {
    if (!this.rootEl || typeof document === 'undefined') return;
    const touchPadVisible = Boolean(document.querySelector('.touch-controls.is-visible'));
    this.rootEl.classList.toggle('has-touch-pad', touchPadVisible);
  }

  open(pages, onComplete = null) {
    if (!Array.isArray(pages) || pages.length === 0) return;

    this.layout();
    this.pages = pages;
    this.pageIndex = 0;
    this.onComplete = onComplete;
    this.isOpen = true;

    this.rootEl?.classList.add('is-open');
    this.showPage(0);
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
    if (this.nextEl) {
      this.nextEl.textContent = isLast ? 'OK' : 'v';
      this.nextEl.classList.add('is-visible');
    }
  }

  advance() {
    if (!this.isOpen) return;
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

    this.close();
  }

  close() {
    if (this.typeTimer) {
      this.typeTimer.remove(false);
      this.typeTimer = null;
    }
    this.isOpen = false;
    this.isTyping = false;
    this.nextEl?.classList.remove('is-visible');
    this.rootEl?.classList.remove('is-open');

    const cb = this.onComplete;
    this.onComplete = null;
    if (typeof cb === 'function') cb();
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
