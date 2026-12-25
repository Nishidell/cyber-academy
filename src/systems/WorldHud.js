// Crisp Native High-DPI DOM Overworld HUD (Location Badge, Quest Pill, Zone Banner, Interact Hint, Save Toast)
// Replaces blurry 6.5px-9px Phaser canvas text on mobile retina displays while keeping zero pointer obstruction

const WORLD_HUD_CSS = `
.whud-layer,
.whud-layer * {
  box-sizing: border-box;
  pointer-events: none;
  -webkit-user-select: none;
  user-select: none;
}
.whud-layer {
  position: fixed;
  inset: 0;
  z-index: 44;
  display: none;
}
.whud-layer.is-visible {
  display: block;
}
.whud-top-left {
  position: fixed;
  top: max(8px, env(safe-area-inset-top));
  left: max(10px, env(safe-area-inset-left));
  max-width: calc(100vw - 196px);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}
.whud-loc {
  display: inline-flex;
  align-items: center;
  background: rgba(6, 13, 25, 0.88);
  border: 1px solid #2b4c7e;
  border-radius: 2px;
  padding: 2px 8px;
  font-family: var(--font-pixel);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.35px;
  color: #7dd3fc;
  line-height: 1.2;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.whud-quest {
  display: inline-flex;
  align-items: center;
  background: rgba(15, 23, 42, 0.88);
  border: 1px solid #2b4c7e;
  border-radius: 2px;
  padding: 2px 8px;
  font-family: var(--font-pixel);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.25px;
  color: #fef08a;
  line-height: 1.2;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.whud-save {
  display: none;
  background: #4ade80;
  color: #052e16;
  border: 1px solid #86efac;
  border-radius: 5px;
  padding: 2px 8px;
  font-family: var(--font-pixel-head);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.5px;
}
.whud-save.is-visible {
  display: inline-block;
}
.whud-zone {
  position: fixed;
  top: max(10px, env(safe-area-inset-top));
  left: 50%;
  transform: translateX(-50%);
  display: none;
  background: rgba(6, 13, 25, 0.94);
  border: 1px solid #38bdf8;
  border-radius: 2px;
  padding: 3px 12px;
  font-family: var(--font-pixel);
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 0.4px;
  white-space: nowrap;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.5);
}
.whud-zone.is-visible {
  display: inline-block;
}
.whud-near {
  position: fixed;
  bottom: max(14px, env(safe-area-inset-bottom));
  left: 50%;
  transform: translateX(-50%);
  display: none;
  background: transparent;
  border: none;
  padding: 0;
  font-family: var(--font-pixel);
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 0.4px;
  white-space: nowrap;
  text-shadow:
    -2px 0 0 #060d19,
     2px 0 0 #060d19,
     0 -2px 0 #060d19,
     0  2px 0 #060d19,
    -1.5px -1.5px 0 #060d19,
     1.5px -1.5px 0 #060d19,
    -1.5px  1.5px 0 #060d19,
     1.5px  1.5px 0 #060d19;
}
.whud-near.is-visible {
  display: inline-block;
}
@media (max-height: 460px) {
  .whud-top-left {
    top: max(6px, env(safe-area-inset-top));
    left: max(8px, env(safe-area-inset-left));
    gap: 3px;
  }
  .whud-loc {
    font-size: 11px;
    padding: 2px 7px;
  }
  .whud-quest {
    font-size: 11px;
    padding: 2px 7px;
  }
  .whud-zone {
    top: max(8px, env(safe-area-inset-top));
    font-size: 12px;
    padding: 2px 10px;
  }
  .whud-near {
    bottom: max(10px, env(safe-area-inset-bottom));
    font-size: 14px;
    padding: 0;
  }
}
`;

export class WorldHud {
  constructor() {
    this.rootEl = null;
    this.locEl = null;
    this.questEl = null;
    this.saveEl = null;
    this.zoneEl = null;
    this.nearEl = null;
    this.mount();
  }

  mount() {
    if (typeof document === 'undefined') return;

    let styleEl = document.getElementById('world-hud-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'world-hud-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = WORLD_HUD_CSS;

    const existing = document.getElementById('world-hud-root');
    if (existing) existing.remove();

    this.rootEl = document.createElement('div');
    this.rootEl.id = 'world-hud-root';
    this.rootEl.className = 'whud-layer is-visible';
    this.rootEl.innerHTML = `
      <div class="whud-top-left">
        <div class="whud-loc js-whud-loc"></div>
        <div class="whud-quest js-whud-quest"></div>
        <div class="whud-save js-whud-save">SAVED</div>
      </div>
      <div class="whud-zone js-whud-zone"></div>
      <div class="whud-near js-whud-near"></div>
    `;
    document.body.appendChild(this.rootEl);

    this.locEl = this.rootEl.querySelector('.js-whud-loc');
    this.questEl = this.rootEl.querySelector('.js-whud-quest');
    this.saveEl = this.rootEl.querySelector('.js-whud-save');
    this.zoneEl = this.rootEl.querySelector('.js-whud-zone');
    this.nearEl = this.rootEl.querySelector('.js-whud-near');
  }

  setLocation(text) {
    if (this.locEl) this.locEl.textContent = text || '';
  }

  setQuest(text) {
    if (this.questEl) this.questEl.textContent = text || '';
  }

  setZoneBanner(text) {
    if (!this.zoneEl) return;
    if (text) {
      this.zoneEl.textContent = text;
      this.zoneEl.classList.add('is-visible');
    } else {
      this.zoneEl.classList.remove('is-visible');
    }
  }

  setNearHint(text) {
    if (!this.nearEl) return;
    if (text) {
      this.nearEl.textContent = text;
      this.nearEl.classList.add('is-visible');
    } else {
      this.nearEl.classList.remove('is-visible');
    }
  }

  setSaveToastVisible(visible) {
    this.saveEl?.classList.toggle('is-visible', Boolean(visible));
  }

  destroy() {
    this.rootEl?.remove();
    this.rootEl = null;
  }
}
