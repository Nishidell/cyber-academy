// Interactive Pixel-Art Spotlight Walkthrough Engine (inspired by Ditto Engine's guided tour!)
// Highlights live UI elements with a pulsing dashed cutout frame + smart auto-positioned callout card.
// 100% offline, zero external dependencies, mobile-landscape safe.
import { soundManager } from '../systems/SoundManager.js';

const SPOTLIGHT_CSS = `
.spt-root,
.spt-root * {
  box-sizing: border-box;
}
.spt-root {
  position: fixed;
  inset: 0;
  z-index: 170;
  display: none;
  pointer-events: auto;
  font-family: var(--font-pixel);
}
.spt-root.is-open {
  display: block;
}
/* Full-screen click catcher behind card so player advances deliberately through the tour */
.spt-catcher {
  position: fixed;
  inset: 0;
  background: transparent;
}
@keyframes sptDashPulse {
  0%, 100% {
    border-color: #4ade80;
    box-shadow:
      0 0 0 9999px rgba(2, 6, 23, 0.8),
      0 0 0 2px #040b18,
      0 0 16px rgba(74, 222, 128, 0.65);
  }
  50% {
    border-color: #facc15;
    box-shadow:
      0 0 0 9999px rgba(2, 6, 23, 0.8),
      0 0 0 2px #040b18,
      0 0 22px rgba(250, 204, 21, 0.85);
  }
}
.spt-ring {
  position: fixed;
  pointer-events: none;
  border: 3px dashed #4ade80;
  border-radius: 6px;
  background: rgba(74, 222, 128, 0.06);
  animation: sptDashPulse 1.3s ease-in-out infinite;
  transition: top 180ms ease, left 180ms ease, width 180ms ease, height 180ms ease;
}
.spt-ring.is-center-fallback {
  top: 50% !important;
  left: 50% !important;
  width: 0 !important;
  height: 0 !important;
  border: none !important;
  box-shadow: 0 0 0 9999px rgba(2, 6, 23, 0.82) !important;
  animation: none !important;
}
.spt-card {
  position: fixed;
  width: min(318px, calc(100vw - 18px));
  background: #081326;
  border: 2px solid #4ade80;
  border-radius: 6px;
  box-shadow:
    0 0 0 3px #040b18,
    0 14px 32px rgba(0, 0, 0, 0.92);
  padding: 10px 12px 9px;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 7px;
  z-index: 2;
  transition: top 180ms ease, left 180ms ease;
}
.spt-arrow {
  position: absolute;
  width: 12px;
  height: 12px;
  background: #081326;
  border-style: solid;
  border-color: #4ade80;
  border-width: 0;
  transform: rotate(45deg);
  pointer-events: none;
}
.spt-arrow.is-top {
  top: -7px;
  border-width: 2px 0 0 2px;
}
.spt-arrow.is-bottom {
  bottom: -7px;
  border-width: 0 2px 2px 0;
}
.spt-arrow.is-left {
  left: -7px;
  border-width: 0 0 2px 2px;
}
.spt-arrow.is-right {
  right: -7px;
  border-width: 2px 2px 0 0;
}
.spt-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.spt-title {
  font-family: var(--font-pixel-head);
  font-size: 10px;
  font-weight: 700;
  color: #facc15;
  letter-spacing: 0.4px;
  line-height: 1.3;
}
.spt-skip {
  font-family: var(--font-pixel);
  font-size: 9.5px;
  font-weight: 700;
  color: #e2e8f0;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 4px;
  padding: 2px 6px;
  cursor: pointer;
  flex-shrink: 0;
}
.spt-skip:hover {
  border-color: #f87171;
  color: #fecaca;
}
.spt-text {
  font-size: 12px;
  line-height: 1.45;
  color: #ffffff;
}
.spt-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 2px;
}
.spt-count {
  font-family: var(--font-pixel-head);
  font-size: 9px;
  color: #7dd3fc;
}
.spt-btns {
  display: flex;
  gap: 6px;
}
.spt-btn {
  font-family: var(--font-pixel);
  font-size: 11px;
  font-weight: 700;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
  border: 2px solid #040b18;
  box-shadow: 0 2px 0 0 #040b18;
}
.spt-btn:active:not(:disabled) {
  transform: translateY(1px);
  box-shadow: none;
}
.spt-btn.is-prev {
  background: #13223b;
  border-color: #38bdf8;
  color: #ffffff;
}
.spt-btn.is-prev:disabled {
  opacity: 0.4;
  cursor: default;
}
.spt-btn.is-next {
  background: #4ade80;
  border-color: #040b18;
  color: #052e16;
}
@media (max-height: 460px) {
  .spt-card {
    width: min(290px, calc(100vw - 16px));
    padding: 8px 10px 7px;
    gap: 5px;
  }
  .spt-title { font-size: 9px; }
  .spt-text { font-size: 11px; line-height: 1.38; }
  .spt-btn { padding: 4px 8px; font-size: 10px; }
}
`;

class SpotlightTour {
  constructor() {
    this.initialized = false;
    this.isOpen = false;
    this.steps = [];
    this.stepIdx = 0;
    this.scopeEl = null;
    this.onDone = null;
    this.handleResize = () => {
      if (this.isOpen) this.positionCurrent();
    };
    this.handleKey = (e) => {
      if (!this.isOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        soundManager.playSfx('tap');
        this.close();
      } else if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        this.next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        this.prev();
      }
    };
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('spotlight-tour-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'spotlight-tour-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = SPOTLIGHT_CSS;

    this.root = document.createElement('div');
    this.root.className = 'spt-root';
    this.root.setAttribute('role', 'dialog');
    this.root.setAttribute('aria-modal', 'true');
    this.root.setAttribute('aria-label', 'Interactive How to Play Walkthrough');
    this.root.innerHTML = `
      <div class="spt-catcher"></div>
      <div class="spt-ring js-ring"></div>
      <div class="spt-card js-card">
        <div class="spt-arrow js-arrow"></div>
        <div class="spt-head">
          <div class="spt-title js-title"></div>
          <button type="button" class="spt-skip js-skip">SKIP</button>
        </div>
        <div class="spt-text js-text"></div>
        <div class="spt-foot">
          <span class="spt-count js-count"></span>
          <div class="spt-btns">
            <button type="button" class="spt-btn is-prev js-prev">&lt;- Prev</button>
            <button type="button" class="spt-btn is-next js-next">Next -&gt;</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(this.root);

    this.ringEl = this.root.querySelector('.js-ring');
    this.cardEl = this.root.querySelector('.js-card');
    this.arrowEl = this.root.querySelector('.js-arrow');
    this.titleEl = this.root.querySelector('.js-title');
    this.textEl = this.root.querySelector('.js-text');
    this.countEl = this.root.querySelector('.js-count');
    this.prevBtn = this.root.querySelector('.js-prev');
    this.nextBtn = this.root.querySelector('.js-next');

    this.root.querySelector('.js-skip').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
    });
    this.prevBtn.addEventListener('click', () => this.prev());
    this.nextBtn.addEventListener('click', () => this.next());

    window.addEventListener('resize', this.handleResize);
    window.addEventListener('keydown', this.handleKey, true);
  }

  resolveTarget(selector) {
    if (!selector) return null;
    const roots = this.scopeEl ? [this.scopeEl, document] : [document];
    const parts = String(selector).split(',').map((s) => s.trim()).filter(Boolean);
    for (const root of roots) {
      for (const sel of parts) {
        const el = root.querySelector(sel);
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.width > 4 && r.height > 4) return el;
        }
      }
    }
    return null;
  }

  start({ steps = [], scopeEl = null, onDone = null }) {
    this.init();
    this.scopeEl = scopeEl;
    this.onDone = onDone;

    // Keep only steps whose target exists (or explicit center-only steps with selector: null)
    const active = steps.filter((s) => !s.selector || Boolean(this.resolveTarget(s.selector)));
    if (active.length === 0) {
      if (typeof onDone === 'function') onDone();
      return false;
    }

    this.steps = active;
    this.stepIdx = 0;
    this.isOpen = true;
    this.root.classList.add('is-open');
    this.renderStep();
    return true;
  }

  prev() {
    if (this.stepIdx <= 0) return;
    soundManager.playSfx('tap');
    this.stepIdx -= 1;
    this.renderStep();
  }

  next() {
    if (this.stepIdx < this.steps.length - 1) {
      soundManager.playSfx('tap');
      this.stepIdx += 1;
      this.renderStep();
    } else {
      soundManager.playSfx('interact');
      this.close();
    }
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.root?.classList.remove('is-open');
    const cb = this.onDone;
    this.onDone = null;
    if (typeof cb === 'function') cb();
  }

  renderStep() {
    const step = this.steps[this.stepIdx];
    if (!step) {
      this.close();
      return;
    }
    const isFirst = this.stepIdx === 0;
    const isLast = this.stepIdx >= this.steps.length - 1;

    this.titleEl.textContent = step.title;
    this.textEl.textContent = step.text;
    this.countEl.textContent = `${this.stepIdx + 1} of ${this.steps.length}`;
    this.prevBtn.disabled = isFirst;
    this.nextBtn.textContent = isLast ? 'Start!' : 'Next ->';

    requestAnimationFrame(() => this.positionCurrent());
  }

  positionCurrent() {
    if (!this.isOpen) return;
    const step = this.steps[this.stepIdx];
    if (!step) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 10;
    const pad = 4;

    const target = this.resolveTarget(step.selector);
    const cardRect = this.cardEl.getBoundingClientRect();
    const cw = cardRect.width || Math.min(300, vw - 20);
    const ch = cardRect.height || 120;

    if (!target) {
      this.ringEl.classList.add('is-center-fallback');
      this.arrowEl.style.display = 'none';
      this.cardEl.style.left = `${Math.round((vw - cw) / 2)}px`;
      this.cardEl.style.top = `${Math.round((vh - ch) / 2)}px`;
      return;
    }

    this.ringEl.classList.remove('is-center-fallback');
    const tr = target.getBoundingClientRect();
    const rx = Math.max(4, tr.left - pad);
    const ry = Math.max(4, tr.top - pad);
    const rw = Math.min(vw - rx - 4, tr.width + pad * 2);
    const rh = Math.min(vh - ry - 4, tr.height + pad * 2);

    this.ringEl.style.left = `${Math.round(rx)}px`;
    this.ringEl.style.top = `${Math.round(ry)}px`;
    this.ringEl.style.width = `${Math.round(rw)}px`;
    this.ringEl.style.height = `${Math.round(rh)}px`;

    const gap = 12;
    const spaces = {
      right: vw - (rx + rw) - gap - margin,
      left: rx - gap - margin,
      bottom: vh - (ry + rh) - gap - margin,
      top: ry - gap - margin
    };

    const fits = {
      right: spaces.right >= cw,
      left: spaces.left >= cw,
      bottom: spaces.bottom >= ch,
      top: spaces.top >= ch
    };

    const order = [];
    if (step.prefer && ['right', 'left', 'bottom', 'top'].includes(step.prefer)) {
      order.push(step.prefer);
    }
    ['right', 'left', 'bottom', 'top'].forEach((s) => {
      if (!order.includes(s)) order.push(s);
    });

    let side = order.find((s) => fits[s]);
    if (!side) {
      // Pick the side with the largest clearance relative to card size
      side = ['bottom', 'top', 'right', 'left'].sort((a, b) => {
        const ra = spaces[a] / (a === 'left' || a === 'right' ? cw : ch);
        const rb = spaces[b] / (b === 'left' || b === 'right' ? cw : ch);
        return rb - ra;
      })[0];
    }

    const rcx = rx + rw / 2;
    const rcy = ry + rh / 2;
    let cx = margin;
    let cy = margin;

    if (side === 'right') {
      cx = rx + rw + gap;
      cy = rcy - ch / 2;
    } else if (side === 'left') {
      cx = rx - cw - gap;
      cy = rcy - ch / 2;
    } else if (side === 'bottom') {
      cx = rcx - cw / 2;
      cy = ry + rh + gap;
    } else {
      cx = rcx - cw / 2;
      cy = ry - ch - gap;
    }

    // Clamp cleanly inside screen bounds so mobile landscape NEVER clips!
    cx = Math.max(margin, Math.min(vw - cw - margin, cx));
    cy = Math.max(margin, Math.min(vh - ch - margin, cy));

    this.cardEl.style.left = `${Math.round(cx)}px`;
    this.cardEl.style.top = `${Math.round(cy)}px`;

    // Position the crisp pixel pointer arrow toward the spotlight center!
    this.arrowEl.style.display = 'block';
    this.arrowEl.className = 'spt-arrow js-arrow';
    this.arrowEl.style.top = '';
    this.arrowEl.style.bottom = '';
    this.arrowEl.style.left = '';
    this.arrowEl.style.right = '';

    if (side === 'bottom') {
      this.arrowEl.classList.add('is-top');
      this.arrowEl.style.left = `${Math.round(Math.max(14, Math.min(cw - 26, rcx - cx - 6)))}px`;
    } else if (side === 'top') {
      this.arrowEl.classList.add('is-bottom');
      this.arrowEl.style.left = `${Math.round(Math.max(14, Math.min(cw - 26, rcx - cx - 6)))}px`;
    } else if (side === 'right') {
      this.arrowEl.classList.add('is-left');
      this.arrowEl.style.top = `${Math.round(Math.max(14, Math.min(ch - 26, rcy - cy - 6)))}px`;
    } else {
      this.arrowEl.classList.add('is-right');
      this.arrowEl.style.top = `${Math.round(Math.max(14, Math.min(ch - 26, rcy - cy - 6)))}px`;
    }
  }
}

export const spotlightTour = new SpotlightTour();
