// Crisp Native High-DPI DOM Overworld HUD
// Top-left: Frameless khaki current location + save toast
// Center-left: Square khaki & brown pixel-art RPG Quest Banner with minimize toggle, "See more..." expand, & "VIEW" button
// Top-center / Bottom-center: Frameless outlined zone banner & interact prompt

import { soundManager } from './SoundManager.js';

const UI_DIR = 'assets/ui_folder/rpg_ui';
const QUEST_MIN_KEY = 'cyber_academy_quest_min_v1';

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
  z-index: auto;
  display: none;
}
.whud-layer.is-visible {
  display: block;
}
.whud-top-left {
  position: fixed;
  top: max(8px, env(safe-area-inset-top));
  left: max(10px, env(safe-area-inset-left));
  z-index: 44;
  max-width: calc(100vw - 140px);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
}
.whud-loc {
  display: inline-flex;
  align-items: center;
  background: transparent;
  border: none;
  padding: 0;
  font-family: var(--font-pixel);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.35px;
  color: #f5deb3;
  line-height: 1.2;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-shadow:
    -1.5px 0 0 #241207,
     1.5px 0 0 #241207,
     0 -1.5px 0 #241207,
     0  1.5px 0 #241207,
    -1px -1px 0 #241207,
     1px -1px 0 #241207,
    -1px  1px 0 #241207,
     1px  1px 0 #241207,
     0  2px 4px rgba(15, 8, 3, 0.8);
}
.whud-save {
  display: none;
  background: transparent;
  color: #4ade80;
  border: none;
  padding: 0;
  font-family: var(--font-pixel-head);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-shadow:
    -1.5px 0 0 #060d19,
     1.5px 0 0 #060d19,
     0 -1.5px 0 #060d19,
     0  1.5px 0 #060d19;
}
.whud-save.is-visible {
  display: inline-block;
}
/* Square Khaki & Brown 9-Slice Pixel RPG Quest Banner (Left-Side Center) */
.whud-quest-dock {
  position: fixed;
  top: clamp(64px, 24vh, 175px);
  left: max(10px, env(safe-area-inset-left));
  z-index: 54;
  width: min(226px, 56vw);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
.whud-layer.is-dialogue-open .whud-quest-dock {
  display: none;
}
.whud-quest-card {
  pointer-events: auto;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 6px 9px 10px;
  border-style: solid;
  border-width: 8px 8px 11px 8px;
  border-image-source: url('${UI_DIR}/panel_khaki_3d.png');
  border-image-slice: 7 7 10 7 fill;
  border-image-width: 10px 10px 14px 10px;
  border-image-repeat: stretch;
  image-rendering: pixelated;
  filter: drop-shadow(0 4px 8px rgba(2, 6, 23, 0.55));
  font-family: var(--font-pixel);
  color: #3a1e0c;
}
.whud-quest-card.is-empty,
.whud-quest-card.is-minimized {
  display: none;
}
.whud-quest-card.is-complete-only {
  position: relative;
  gap: 5px;
}
.whud-quest-card.is-complete-only .whud-quest-head {
  position: absolute;
  top: 5px;
  right: 6px;
}
.whud-quest-card.is-complete-only .whud-quest-kicker {
  display: none;
}
.whud-quest-card.is-complete-only .whud-quest-title {
  padding-right: 22px;
}
.whud-quest-card.is-complete-only .whud-quest-actions {
  justify-content: flex-end;
}
.whud-quest-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.whud-quest-kicker {
  font-family: var(--font-pixel-head);
  font-size: 8.5px;
  font-weight: 700;
  color: #7c431b;
  letter-spacing: 0.5px;
}
.whud-quest-min-btn {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  background: transparent;
  border: none;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.1s ease;
}
.whud-quest-min-btn:hover {
  transform: scale(1.12);
}
.whud-quest-min-btn:active {
  transform: translateX(-1px) scale(0.94);
}
.whud-quest-min-btn img {
  width: 15px;
  height: 15px;
  display: block;
  image-rendering: pixelated;
}
/* Minimized Compact Left-Side Restore Tab */
.whud-quest-mini {
  pointer-events: auto;
  display: none;
  align-items: center;
  gap: 4px;
  padding: 5px 7px 8px;
  border-style: solid;
  border-width: 6px 6px 9px 6px;
  border-image-source: url('${UI_DIR}/panel_khaki_3d.png');
  border-image-slice: 7 7 10 7 fill;
  border-image-width: 8px 8px 11px 8px;
  border-image-repeat: stretch;
  background: transparent;
  image-rendering: pixelated;
  filter: drop-shadow(0 4px 8px rgba(2, 6, 23, 0.55));
  cursor: pointer;
  transition: transform 0.1s ease;
}
.whud-quest-mini.is-visible {
  display: inline-flex;
}
.whud-quest-mini:hover {
  transform: translateX(2px);
}
.whud-quest-mini img {
  width: 16px;
  height: 16px;
  display: block;
  image-rendering: pixelated;
}
.whud-quest-title {
  font-size: 12px;
  font-weight: 900;
  color: #2c1406;
  line-height: 1.2;
}
.whud-quest-desc {
  font-size: 10.5px;
  font-weight: 600;
  color: #5b3419;
  line-height: 1.28;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}
.whud-quest-card.is-expanded .whud-quest-desc {
  display: block;
  -webkit-line-clamp: unset;
  max-height: 110px;
  overflow-y: auto;
  pointer-events: auto;
  touch-action: pan-y;
}
.whud-quest-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 5px;
  margin-top: 2px;
}
.whud-quest-btns {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}
.whud-quest-more {
  pointer-events: auto;
  background: transparent;
  border: none;
  padding: 4px 2px;
  min-height: 24px;
  font-family: var(--font-pixel);
  font-size: 10px;
  font-weight: 800;
  color: #8b4a1b;
  text-decoration: underline;
  cursor: pointer;
  touch-action: manipulation;
}
.whud-quest-more:hover {
  color: #4f2508;
}
.whud-quest-more.is-hidden {
  visibility: hidden;
  pointer-events: none;
}
.whud-quest-more.is-removed {
  display: none;
}
.whud-quest-go,
.whud-quest-view {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 24px;
  padding: 2px 9px 3px;
  border-style: solid;
  border-width: 4px;
  border-image-source: url('${UI_DIR}/btn_pill_tan.png');
  border-image-slice: 5 fill;
  border-image-width: 6px;
  border-image-repeat: stretch;
  background: transparent;
  image-rendering: pixelated;
  font-family: var(--font-pixel-head);
  font-size: 8.5px;
  font-weight: 700;
  color: #3a1e0c;
  letter-spacing: 0.4px;
  cursor: pointer;
  touch-action: manipulation;
}
.whud-quest-go {
  color: #14532d;
}
.whud-quest-go.is-active {
  color: #991b1b;
  filter: sepia(0.25) saturate(1.4);
}
.whud-quest-go.is-hidden {
  display: none;
}
.whud-quest-go:hover,
.whud-quest-view:hover {
  filter: brightness(1.06);
}
.whud-quest-go:active,
.whud-quest-view:active {
  transform: translateY(1px);
}
.whud-quest-nav-hint {
  display: none;
  font-family: var(--font-code);
  font-size: 8.5px;
  font-weight: 800;
  color: #9a3412;
  line-height: 1.25;
}
.whud-quest-nav-hint.is-visible {
  display: block;
}
.whud-zone {
  position: fixed;
  top: max(10px, env(safe-area-inset-top));
  left: 50%;
  transform: translateX(-50%);
  z-index: 44;
  display: none;
  background: transparent;
  border: none;
  padding: 0;
  font-family: var(--font-pixel);
  font-size: 14px;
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
.whud-zone.is-visible {
  display: inline-block;
}
.whud-near {
  position: fixed;
  bottom: max(14px, env(safe-area-inset-bottom));
  left: 50%;
  transform: translateX(-50%);
  z-index: 44;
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
@media (max-height: 520px) {
  .whud-top-left {
    top: max(5px, env(safe-area-inset-top));
    left: max(8px, env(safe-area-inset-left));
    gap: 2px;
  }
  .whud-loc {
    font-size: 11.5px;
  }
  .whud-quest-dock {
    top: max(27px, calc(env(safe-area-inset-top) + 21px));
    left: max(8px, env(safe-area-inset-left));
    width: min(204px, 44vw);
  }
  .whud-quest-dock.is-expanded {
    width: min(320px, 58vw);
  }
  .whud-quest-card {
    padding: 4px 8px 7px;
    border-width: 6px 6px 9px 6px;
    border-image-width: 8px 8px 11px 8px;
    gap: 2px;
  }
  .whud-quest-kicker { font-size: 7.5px; }
  .whud-quest-title { font-size: 10.5px; }
  .whud-quest-desc {
    font-size: 9.5px;
    -webkit-line-clamp: 1;
  }
  .whud-quest-card.is-expanded .whud-quest-desc {
    max-height: 74px;
  }
  .whud-quest-more { font-size: 9px; padding: 3px 2px; min-height: 22px; }
  .whud-quest-go,
  .whud-quest-view { font-size: 7.8px; padding: 1px 7px 2px; min-height: 22px; }
  .whud-quest-nav-hint { font-size: 7.8px; }
  .whud-zone {
    top: max(8px, env(safe-area-inset-top));
    font-size: 12.5px;
  }
  .whud-near {
    bottom: max(10px, env(safe-area-inset-bottom));
    font-size: 14px;
  }
}
`;

export class WorldHud {
  constructor() {
    this.rootEl = null;
    this.locEl = null;
    this.questDockEl = null;
    this.questCardEl = null;
    this.questKickerEl = null;
    this.questMiniBtn = null;
    this.questTitleEl = null;
    this.questDescEl = null;
    this.questNavHintEl = null;
    this.questMoreBtn = null;
    this.questGoBtn = null;
    this.questViewBtn = null;
    this.questMinBtn = null;
    this.saveEl = null;
    this.zoneEl = null;
    this.nearEl = null;
    this.onQuestClick = null;
    this.onNavigateClick = null;
    this.questExpanded = false;
    this.hasQuest = false;
    this.questMinimized = false;
    this.lastQuestKey = '';
    this.baseQuest = { title: '', detail: '', isCompleted: false };
    this.navState = null;
    try {
      this.questMinimized = window.localStorage.getItem(QUEST_MIN_KEY) === '1';
    } catch {
      this.questMinimized = false;
    }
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
        <div class="whud-save js-whud-save">SAVED</div>
      </div>
      <div class="whud-quest-dock js-whud-quest-dock">
        <div class="whud-quest-card js-whud-quest-card is-empty" role="region" aria-label="Active Quest">
          <div class="whud-quest-head">
            <span class="whud-quest-kicker js-whud-quest-kicker">ACTIVE QUEST</span>
            <button type="button" class="whud-quest-min-btn js-whud-min" title="Minimize Quest Banner" aria-label="Minimize Quest Banner">
              <img src="${UI_DIR}/icon_arrow_left.png" alt="Minimize" draggable="false" />
            </button>
          </div>
          <div class="whud-quest-title js-whud-quest-title"></div>
          <div class="whud-quest-desc js-whud-quest-desc"></div>
          <div class="whud-quest-nav-hint js-whud-nav-hint"></div>
          <div class="whud-quest-actions">
            <button type="button" class="whud-quest-more js-whud-more">See more...</button>
            <div class="whud-quest-btns">
              <button type="button" class="whud-quest-go js-whud-go" title="Show direction arrow to this quest">GO</button>
              <button type="button" class="whud-quest-view js-whud-view">VIEW</button>
            </div>
          </div>
        </div>
        <button type="button" class="whud-quest-mini js-whud-mini" title="Show Quest Banner" aria-label="Show Quest Banner">
          <img src="${UI_DIR}/icon_book.png" alt="" draggable="false" />
          <img src="${UI_DIR}/icon_arrow_right.png" alt="Expand" draggable="false" />
        </button>
      </div>
      <div class="whud-zone js-whud-zone"></div>
      <div class="whud-near js-whud-near"></div>
    `;
    document.body.appendChild(this.rootEl);

    this.locEl = this.rootEl.querySelector('.js-whud-loc');
    this.questDockEl = this.rootEl.querySelector('.js-whud-quest-dock');
    this.questCardEl = this.rootEl.querySelector('.js-whud-quest-card');
    this.questKickerEl = this.rootEl.querySelector('.js-whud-quest-kicker');
    this.questMiniBtn = this.rootEl.querySelector('.js-whud-mini');
    this.questTitleEl = this.rootEl.querySelector('.js-whud-quest-title');
    this.questDescEl = this.rootEl.querySelector('.js-whud-quest-desc');
    this.questNavHintEl = this.rootEl.querySelector('.js-whud-nav-hint');
    this.questMoreBtn = this.rootEl.querySelector('.js-whud-more');
    this.questGoBtn = this.rootEl.querySelector('.js-whud-go');
    this.questViewBtn = this.rootEl.querySelector('.js-whud-view');
    this.questMinBtn = this.rootEl.querySelector('.js-whud-min');
    this.saveEl = this.rootEl.querySelector('.js-whud-save');
    this.zoneEl = this.rootEl.querySelector('.js-whud-zone');
    this.nearEl = this.rootEl.querySelector('.js-whud-near');

    const stopLeak = (e) => e.stopPropagation();
    this.questCardEl.addEventListener('pointerdown', stopLeak);
    this.questMiniBtn.addEventListener('pointerdown', stopLeak);

    this.questMoreBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      soundManager.playSfx('tap');
      this.questExpanded = !this.questExpanded;
      this.syncQuestExpand();
    });

    this.questGoBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (typeof this.onNavigateClick === 'function') this.onNavigateClick();
    });

    this.questViewBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (typeof this.onQuestClick === 'function') this.onQuestClick();
    });

    this.questMinBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      soundManager.playSfx('tap');
      this.setQuestMinimized(true);
    });

    this.questMiniBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      soundManager.playSfx('tap');
      this.setQuestMinimized(false);
    });
  }

  setQuestMinimized(minimized) {
    this.questMinimized = Boolean(minimized);
    try {
      window.localStorage.setItem(QUEST_MIN_KEY, this.questMinimized ? '1' : '0');
    } catch {
      // Ignore storage errors
    }
    this.syncQuestVisibility();
  }

  syncQuestVisibility() {
    if (!this.questCardEl || !this.questMiniBtn) return;
    this.questCardEl.classList.toggle('is-empty', !this.hasQuest);
    this.questCardEl.classList.toggle('is-minimized', this.hasQuest && this.questMinimized);
    this.questMiniBtn.classList.toggle('is-visible', this.hasQuest && this.questMinimized);
  }

  syncQuestExpand() {
    if (!this.questCardEl || !this.questMoreBtn) return;
    this.questCardEl.classList.toggle('is-expanded', this.questExpanded);
    this.questDockEl?.classList.toggle('is-expanded', this.questExpanded);
    this.questMoreBtn.textContent = this.questExpanded ? 'See less' : 'See more...';
  }

  setDialogueMode(isOpen) {
    this.rootEl?.classList.toggle('is-dialogue-open', Boolean(isOpen));
  }

  setQuestClickHandler(fn) {
    this.onQuestClick = fn;
  }

  setNavigateClickHandler(fn) {
    this.onNavigateClick = fn;
  }

  setLocation(text) {
    if (this.locEl) this.locEl.textContent = text || '';
  }

  setQuest(title, detail = '', options = {}) {
    this.baseQuest = {
      title: String(title || '').replace(/^QUEST:\s*/i, '').trim(),
      detail: String(detail || '').trim(),
      isCompleted: Boolean(options?.isCompleted)
    };
    this.renderQuestCard();
  }

  setNavigationState(navState) {
    this.navState = navState || null;
    this.renderQuestCard();
  }

  renderQuestCard() {
    const nav = this.navState;
    const isSideNav = Boolean(nav && nav.kind === 'side');
    const cleanTitle = isSideNav ? nav.title : this.baseQuest.title;
    const cleanDetail = isSideNav ? nav.desc || '' : this.baseQuest.detail;
    const isCompleted = !isSideNav && this.baseQuest.isCompleted;
    const isNavigating = Boolean(nav);

    this.hasQuest = Boolean(cleanTitle);
    const key = `${cleanTitle}|${cleanDetail}|${isCompleted}|${isSideNav}`;
    if (key !== this.lastQuestKey) {
      this.lastQuestKey = key;
      this.questExpanded = false;
    }

    if (this.questCardEl) {
      this.questCardEl.classList.toggle('is-complete-only', isCompleted);
    }
    if (this.questKickerEl) {
      if (isSideNav) this.questKickerEl.textContent = 'NAVIGATING SIDE QUEST';
      else if (isNavigating) this.questKickerEl.textContent = 'NAVIGATING QUEST';
      else this.questKickerEl.textContent = isCompleted ? '' : 'ACTIVE QUEST';
    }
    if (this.questTitleEl) this.questTitleEl.textContent = cleanTitle;
    if (this.questDescEl) {
      const shownDetail = isCompleted ? '' : cleanDetail;
      this.questDescEl.textContent = shownDetail;
      this.questDescEl.style.display = shownDetail ? '' : 'none';
    }
    if (this.questNavHintEl) {
      const hint = nav?.routeHint || '';
      this.questNavHintEl.textContent = hint ? `> ${hint}` : '';
      this.questNavHintEl.classList.toggle('is-visible', Boolean(hint));
    }
    if (this.questMoreBtn) {
      const hasLongDesc = !isCompleted && cleanDetail.length > 34;
      this.questMoreBtn.classList.toggle('is-removed', isCompleted);
      this.questMoreBtn.classList.toggle('is-hidden', !isCompleted && !hasLongDesc);
    }
    if (this.questGoBtn) {
      const canNavigate = isNavigating || !isCompleted;
      this.questGoBtn.classList.toggle('is-hidden', !canNavigate);
      this.questGoBtn.classList.toggle('is-active', isNavigating);
      this.questGoBtn.textContent = isNavigating ? 'STOP' : 'GO';
      this.questGoBtn.title = isNavigating
        ? 'Stop quest navigation arrow'
        : 'Follow arrow to this quest';
    }
    this.syncQuestVisibility();
    this.syncQuestExpand();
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
