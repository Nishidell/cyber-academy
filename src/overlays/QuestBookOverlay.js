// RPG Cadet Quest Book Overlay (Main Quests | Side Quests | Completed Archive)
// Built with authentic 9-sliced Khaki & Warm Brown Pixel-Art RPG UI Banners!
import { soundManager } from '../systems/SoundManager.js';
import { getCrushProfile } from '../systems/PlayerProfile.js';
import { resolveMainQuestDestination } from '../systems/QuestNavigator.js';
import { GYM_TRACK_ORDER, GYM_TRACKS } from '../data/drills/gymTracks.js';
import { ALL_SQL_QUESTS, LIBRARY_SQL_QUESTS, WORLD_SQL_SIDE_QUESTS } from '../data/chapters/sqlHelperQuests.js';
import { countHarborStamps } from '../data/chapters/harborSideQuests.js';
import { CYBER_SIDE_QUESTS, CYBER_SIDE_QUEST_ORDER, CYBER_DOMAINS } from '../data/chapters/cyberSideQuests.js';

const UI_DIR = 'assets/ui_folder/rpg_ui';

const QUEST_BOOK_CSS = `
.qb-backdrop,
.qb-backdrop * {
  box-sizing: border-box;
}
.qb-backdrop {
  position: fixed;
  inset: 0;
  z-index: 124;
  background: rgba(14, 9, 5, 0.78);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 10px 12px;
  font-family: var(--font-pixel);
  color: #3a1e0c;
}
.qb-backdrop.is-open {
  display: flex;
}
/* Outer Rustic Brown Wooden RPG Frame (3/1.png 9-sliced) */
.qb-tome {
  width: min(650px, 96vw);
  max-height: 92vh;
  padding: 6px 8px 8px;
  border-style: solid;
  border-width: 14px;
  border-image-source: url('${UI_DIR}/panel_brown_frame.png');
  border-image-slice: 8 fill;
  border-image-width: 16px;
  border-image-repeat: stretch;
  image-rendering: pixelated;
  filter: drop-shadow(0 16px 32px rgba(2, 6, 23, 0.85));
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.qb-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 4px;
  flex-shrink: 0;
}
.qb-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.qb-title {
  font-family: var(--font-pixel-head);
  font-size: 12px;
  font-weight: 700;
  color: #fef3c7;
  letter-spacing: 0.5px;
  text-shadow:
    -1.5px 0 0 #2b1507,
     1.5px 0 0 #2b1507,
     0 -1.5px 0 #2b1507,
     0  1.5px 0 #2b1507;
}
.qb-summary-pill {
  padding: 2px 9px 3px;
  border-style: solid;
  border-width: 4px;
  border-image-source: url('${UI_DIR}/btn_pill_tan.png');
  border-image-slice: 5 fill;
  border-image-width: 6px;
  border-image-repeat: stretch;
  font-family: var(--font-code);
  font-size: 9px;
  font-weight: 800;
  color: #3a1e0c;
  white-space: nowrap;
}
.qb-close-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  padding: 0;
  background: transparent;
  border: none;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.1s ease;
}
.qb-close-btn:hover {
  transform: scale(1.1);
}
.qb-close-btn:active {
  transform: translateY(1px) scale(0.95);
}
.qb-close-btn img {
  width: 24px;
  height: 24px;
  image-rendering: pixelated;
  filter: drop-shadow(0 2px 0 #2b1507);
}
/* Real 9-Sliced Pixel Tab Buttons (3 Tabs: Main, Side, Completed) */
.qb-tabs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 7px;
  flex-shrink: 0;
}
.qb-tab {
  font-family: var(--font-pixel-head);
  font-size: 9.2px;
  font-weight: 700;
  color: #4f2a10;
  background: transparent;
  padding: 5px 5px 6px;
  border-style: solid;
  border-width: 6px 7px 8px 7px;
  border-image-source: url('${UI_DIR}/btn_tan_flat.png');
  border-image-slice: 6 7 8 7 fill;
  border-image-width: 8px 9px 10px 9px;
  border-image-repeat: stretch;
  cursor: pointer;
  letter-spacing: 0.3px;
  opacity: 0.88;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: transform 0.1s ease, filter 0.12s ease;
}
.qb-tab:hover {
  opacity: 1;
  filter: brightness(1.04);
}
.qb-tab.is-active {
  opacity: 1;
  color: #2b1405;
  padding: 4px 5px 7px;
  border-image-source: url('${UI_DIR}/btn_khaki_3d.png');
  border-image-slice: 6 7 10 7 fill;
  border-image-width: 8px 9px 13px 9px;
}
/* Inner Warm Khaki Parchment Scroll Surface (1/1.png 9-sliced) */
.qb-body {
  padding: 9px 10px;
  border-style: solid;
  border-width: 8px;
  border-image-source: url('${UI_DIR}/panel_khaki_flat.png');
  border-image-slice: 6 fill;
  border-image-width: 10px;
  border-image-repeat: stretch;
  overflow-y: auto;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  scrollbar-width: thin;
  scrollbar-color: #8b5428 #f7dfc2;
}
/* Elevated 3D Khaki Parchment Active Quest Spotlight (1/2.png 9-sliced) */
.qb-active-hero {
  padding: 7px 10px 10px;
  border-style: solid;
  border-width: 7px 7px 10px 7px;
  border-image-source: url('${UI_DIR}/panel_khaki_3d.png');
  border-image-slice: 7 7 10 7 fill;
  border-image-width: 9px 9px 13px 9px;
  border-image-repeat: stretch;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.qb-hero-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.qb-hero-top-left {
  display: flex;
  align-items: center;
  gap: 6px;
}
.qb-nav-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 2px 10px 3px;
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
  color: #14532d;
  letter-spacing: 0.4px;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
}
.qb-nav-btn:hover {
  filter: brightness(1.06);
}
.qb-nav-btn:active {
  transform: translateY(1px);
}
.qb-nav-btn.is-tracking {
  color: #991b1b;
  filter: sepia(0.25) saturate(1.4);
}
.qb-hero-arrow {
  width: 13px;
  height: 13px;
  image-rendering: pixelated;
}
.qb-hero-tag {
  font-family: var(--font-pixel-head);
  font-size: 8.5px;
  font-weight: 700;
  color: #8c4412;
  letter-spacing: 0.5px;
}
.qb-hero-title {
  font-size: 13.5px;
  font-weight: 900;
  color: #2b1405;
  line-height: 1.22;
}
.qb-hero-desc {
  font-size: 11px;
  font-weight: 600;
  color: #593216;
  line-height: 1.36;
}
.qb-sec-label {
  font-family: var(--font-pixel-head);
  font-size: 9px;
  font-weight: 700;
  color: #6b3814;
  letter-spacing: 0.6px;
  padding-top: 2px;
  border-bottom: 2px dashed rgba(139, 84, 40, 0.35);
  padding-bottom: 2px;
}
.qb-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.qb-empty {
  padding: 14px 12px;
  text-align: center;
  font-size: 11px;
  font-weight: 700;
  color: #593216;
  border-style: solid;
  border-width: 6px;
  border-image-source: url('${UI_DIR}/panel_tan_flat.png');
  border-image-slice: 6 fill;
  border-image-width: 8px;
  border-image-repeat: stretch;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}
.qb-empty-title {
  font-size: 13px;
  font-weight: 900;
  color: #16532a;
}
.qb-empty-sub {
  font-size: 10.5px;
  font-weight: 600;
  color: #4a2912;
  line-height: 1.38;
}
.qb-side-callout {
  padding: 8px 11px 11px;
  border-style: solid;
  border-width: 7px 7px 10px 7px;
  border-image-source: url('${UI_DIR}/panel_khaki_3d.png');
  border-image-slice: 7 7 10 7 fill;
  border-image-width: 9px 9px 13px 9px;
  border-image-repeat: stretch;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.qb-side-callout-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.qb-side-callout-title {
  font-size: 12.5px;
  font-weight: 900;
  color: #2b1405;
}
.qb-side-callout-sub {
  font-size: 10.5px;
  font-weight: 600;
  color: #4a2912;
  line-height: 1.38;
}
.qb-side-callout-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.qb-side-jump-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 3px 12px 6px;
  border-style: solid;
  border-width: 5px 6px 8px 6px;
  border-image-source: url('${UI_DIR}/btn_khaki_3d.png');
  border-image-slice: 6 7 10 7 fill;
  border-image-width: 7px 8px 11px 8px;
  border-image-repeat: stretch;
  background: transparent;
  image-rendering: pixelated;
  font-family: var(--font-pixel-head);
  font-size: 8.8px;
  font-weight: 700;
  color: #14532d;
  cursor: pointer;
}
.qb-side-jump-btn:hover {
  filter: brightness(1.06);
}
.qb-side-jump-btn:active {
  transform: translateY(1px);
}
/* Quest Item Cards: Light Khaki for Available Side Quests, Darker Tan for Completed Archive */
.qb-card {
  padding: 6px 9px;
  border-style: solid;
  border-width: 6px;
  border-image-source: url('${UI_DIR}/panel_khaki_flat.png');
  border-image-slice: 6 fill;
  border-image-width: 8px;
  border-image-repeat: stretch;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.qb-card.is-active {
  padding: 6px 9px 9px;
  border-width: 7px 7px 10px 7px;
  border-image-source: url('${UI_DIR}/panel_khaki_3d.png');
  border-image-slice: 7 7 10 7 fill;
  border-image-width: 9px 9px 13px 9px;
}
.qb-card.is-done {
  border-image-source: url('${UI_DIR}/panel_tan_flat.png');
}
.qb-card.is-locked {
  border-image-source: url('${UI_DIR}/panel_tan_flat.png');
  opacity: 0.64;
  filter: saturate(0.7);
}
.qb-card-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
}
.qb-card-title {
  font-size: 11.5px;
  font-weight: 900;
  color: #2b1405;
  line-height: 1.24;
}
.qb-card.is-done .qb-card-title {
  color: #16532a;
}
.qb-card-loc {
  font-family: var(--font-code);
  font-size: 8.8px;
  font-weight: 700;
  color: #6b3814;
}
.qb-card-desc {
  font-size: 10.2px;
  font-weight: 600;
  color: #4a2912;
  line-height: 1.3;
}
.qb-card-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
  flex-shrink: 0;
}
.qb-status-row {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.qb-check-ic {
  width: 18px;
  height: 18px;
  image-rendering: pixelated;
}
.qb-badge {
  font-family: var(--font-code);
  font-size: 8.5px;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 4px;
  border: 1.5px solid #7c4a26;
  background: #e6c9a2;
  color: #4f2a10;
  white-space: nowrap;
}
.qb-badge.is-active {
  background: #fef08a;
  border-color: #b45309;
  color: #451a03;
}
.qb-badge.is-available {
  background: #e0f2fe;
  border-color: #0284c7;
  color: #0c4a6e;
}
.qb-stars {
  font-size: 11px;
  color: #b45309;
  letter-spacing: 1px;
  text-shadow: 0 1px 0 #fef08a;
}
.qb-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 0 4px;
  flex-shrink: 0;
}
.qb-foot-hint {
  font-size: 9.5px;
  font-weight: 700;
  color: #fef3c7;
  text-shadow: 1px 1px 0 #2b1507;
}
.qb-foot-btn {
  font-family: var(--font-pixel-head);
  font-size: 9.5px;
  font-weight: 700;
  color: #2b1405;
  background: transparent;
  padding: 4px 14px 7px;
  border-style: solid;
  border-width: 6px 7px 9px 7px;
  border-image-source: url('${UI_DIR}/btn_khaki_3d.png');
  border-image-slice: 6 7 10 7 fill;
  border-image-width: 8px 9px 12px 9px;
  border-image-repeat: stretch;
  cursor: pointer;
}
.qb-foot-btn:hover {
  filter: brightness(1.06);
}
.qb-foot-btn:active {
  transform: translateY(1px);
}
.qb-cat-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 2px;
}
.qb-cat-pill {
  font-family: var(--font-pixel-head);
  font-size: 8.5px;
  font-weight: 700;
  color: #4a2810;
  background: #e6d1ae;
  border: 1.5px solid #8c5a32;
  border-radius: 99px;
  padding: 3px 9px;
  cursor: pointer;
}
.qb-cat-pill:hover {
  filter: brightness(1.04);
}
.qb-cat-pill.is-active {
  color: #fef3c7;
  background: #5c3317;
  border-color: #2b1405;
}
.qb-cat-tag {
  display: inline-block;
  font-family: var(--font-pixel-head);
  font-size: 7.5px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 3px;
  margin-bottom: 2px;
  letter-spacing: 0.3px;
}
.qb-cat-tag.is-cyber {
  color: #e0f2fe;
  background: #0f4c5c;
  border: 1px solid #082f49;
}
.qb-cat-tag.is-sql {
  color: #ede9fe;
  background: #4338ca;
  border: 1px solid #312e81;
}
.qb-cat-tag.is-fun {
  color: #fef3c7;
  background: #b45309;
  border: 1px solid #78350f;
}
.qb-cat-tag.is-dom-iam {
  color: #e0f2fe;
  background: #0369a1;
  border: 1px solid #0c4a6e;
}
.qb-cat-tag.is-dom-forensics {
  color: #f3e8ff;
  background: #6d28d9;
  border: 1px solid #4c1d95;
}
.qb-cat-tag.is-dom-network {
  color: #d1fae5;
  background: #047857;
  border: 1px solid #064e3b;
}
.qb-cat-tag.is-dom-web {
  color: #ffedd5;
  background: #c2410c;
  border: 1px solid #7c2d12;
}
.qb-cat-tag.is-dom-soc {
  color: #ffe4e6;
  background: #be123c;
  border: 1px solid #881337;
}
.qb-subcat-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 4px;
  padding: 4px 6px;
  background: rgba(92, 51, 23, 0.08);
  border: 1px solid rgba(140, 90, 50, 0.45);
  border-radius: 6px;
}
.qb-subcat-pill {
  font-family: var(--font-pixel-head);
  font-size: 7.5px;
  font-weight: 700;
  color: #4a2810;
  background: #f5e6cc;
  border: 1px solid #8c5a32;
  border-radius: 99px;
  padding: 2px 7px;
  cursor: pointer;
}
.qb-subcat-pill:hover {
  filter: brightness(1.04);
}
.qb-subcat-pill.is-active {
  color: #f0f9ff;
  background: #0f4c5c;
  border-color: #082f49;
}
@media (max-height: 540px) {
  .qb-backdrop { padding: 4px 6px; }
  .qb-tome {
    width: min(740px, 98vw);
    height: calc(100dvh - 8px);
    max-height: calc(100dvh - 8px);
    border-width: 10px;
    border-image-width: 12px;
    padding: 3px 6px 5px;
    gap: 4px;
  }
  .qb-title { font-size: 10px; }
  .qb-close-btn { width: 24px; height: 24px; }
  .qb-close-btn img { width: 20px; height: 20px; }
  .qb-tabs { gap: 5px; }
  .qb-tab { font-size: 8.2px; padding: 3px 4px 5px; }
  .qb-tab.is-active { padding: 2px 4px 6px; }
  .qb-body { padding: 6px 7px; gap: 5px; }
  .qb-active-hero { padding: 5px 8px 7px; }
  .qb-hero-title { font-size: 11.5px; }
  .qb-hero-desc { font-size: 9.5px; }
  .qb-card { padding: 4px 7px; }
  .qb-card-title { font-size: 10.5px; }
  .qb-card-desc { font-size: 9.2px; }
  .qb-foot-hint { font-size: 8.5px; }
  .qb-foot-btn { padding: 2px 10px 5px; font-size: 8.5px; }
}
`;

function renderStars(count) {
  if (!count) return '';
  const c = Math.max(1, Math.min(3, count));
  return `${'★'.repeat(c)}${'☆'.repeat(3 - c)}`;
}

class QuestBookOverlay {
  constructor() {
    this.isOpen = false;
    this.initialized = false;
    this.activeTab = 'main'; // 'main' | 'side' | 'completed'
    this.sideCategoryFilter = 'all'; // 'all' | 'cyber_case' | 'sql_lab' | 'coastal_fun'
    this.cyberDomainFilter = 'all'; // 'all' | 'iam' | 'forensics' | 'network' | 'web_ai' | 'soc_gov'
    this.getState = null;
    this.onNavigate = null;
    this.onStopNavigate = null;
    this.navLookup = new Map();
    this.openedAt = 0;
    this.backdropDown = false;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('quest-book-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'quest-book-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = QUEST_BOOK_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'qb-backdrop';
    this.backdrop.innerHTML = `
      <div class="qb-tome" role="dialog" aria-modal="true" aria-label="Cadet Quest Book">
        <div class="qb-header">
          <div class="qb-title-wrap">
            <span class="qb-title">CADET QUEST BOOK</span>
            <span class="qb-summary-pill js-qb-summary">0/6 SEALS</span>
          </div>
          <button type="button" class="qb-close-btn js-qb-close" title="Close Quest Book" aria-label="Close Quest Book">
            <img src="${UI_DIR}/icon_close.png" alt="Close" draggable="false" />
          </button>
        </div>
        <div class="qb-tabs">
          <button type="button" class="qb-tab js-tab-main">MAIN QUESTS</button>
          <button type="button" class="qb-tab js-tab-side">SIDE QUESTS</button>
          <button type="button" class="qb-tab js-tab-done">COMPLETED (0)</button>
        </div>
        <div class="qb-body js-qb-body"></div>
        <div class="qb-footer">
          <span class="qb-foot-hint">Finished quests automatically move to Completed</span>
          <button type="button" class="qb-foot-btn js-qb-done">CLOSE BOOK</button>
        </div>
      </div>
    `;
    document.body.appendChild(this.backdrop);

    this.summaryEl = this.backdrop.querySelector('.js-qb-summary');
    this.tabMainEl = this.backdrop.querySelector('.js-tab-main');
    this.tabSideEl = this.backdrop.querySelector('.js-tab-side');
    this.tabDoneEl = this.backdrop.querySelector('.js-tab-done');
    this.bodyEl = this.backdrop.querySelector('.js-qb-body');

    const switchTab = (tab) => {
      soundManager.playSfx('page');
      this.activeTab = tab;
      this.bodyEl.scrollTop = 0;
      this.render();
    };
    this.tabMainEl.addEventListener('click', () => switchTab('main'));
    this.tabSideEl.addEventListener('click', () => switchTab('side'));
    this.tabDoneEl.addEventListener('click', () => switchTab('completed'));

    const closeAll = () => {
      soundManager.playSfx('tap');
      this.close();
    };
    this.backdrop.querySelector('.js-qb-close').addEventListener('click', closeAll);
    this.backdrop.querySelector('.js-qb-done').addEventListener('click', closeAll);

    this.backdrop.addEventListener('pointerdown', (e) => {
      this.backdropDown = e.target === this.backdrop;
    });
    this.bodyEl.addEventListener('click', (e) => {
      const catBtn = e.target.closest?.('.js-qb-cat');
      if (catBtn) {
        e.stopPropagation();
        soundManager.playSfx('tap');
        const nextCat = catBtn.dataset.cat || 'all';
        this.sideCategoryFilter = nextCat;
        if (nextCat !== 'cyber_case') this.cyberDomainFilter = 'all';
        this.bodyEl.scrollTop = 0;
        this.render();
        return;
      }
      const domBtn = e.target.closest?.('.js-qb-dom');
      if (domBtn) {
        e.stopPropagation();
        soundManager.playSfx('tap');
        this.cyberDomainFilter = domBtn.dataset.dom || 'all';
        this.bodyEl.scrollTop = 0;
        this.render();
        return;
      }
      const sideJumpBtn = e.target.closest?.('.js-qb-goto-side');
      if (sideJumpBtn) {
        e.stopPropagation();
        soundManager.playSfx('page');
        this.activeTab = 'side';
        this.bodyEl.scrollTop = 0;
        this.render();
        return;
      }
      const btn = e.target.closest?.('.js-qb-nav');
      if (!btn) return;
      e.stopPropagation();
      const navId = btn.dataset.navId;
      const spec = this.navLookup.get(navId);
      if (!spec) return;
      const isStopping = btn.dataset.tracking === '1';
      if (isStopping) {
        soundManager.playSfx('tap');
        if (typeof this.onStopNavigate === 'function') this.onStopNavigate();
        this.render();
      } else {
        soundManager.playSfx('interact');
        if (typeof this.onNavigate === 'function') this.onNavigate(spec);
        this.close();
      }
    });
    this.backdrop.addEventListener('click', (e) => {
      if (this.backdropDown && e.target === this.backdrop && performance.now() - this.openedAt > 300) {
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

  open({ getState, initialTab = 'main', onNavigate = null, onStopNavigate = null } = {}) {
    this.init();
    this.getState = getState;
    this.onNavigate = onNavigate;
    this.onStopNavigate = onStopNavigate;
    this.activeTab = initialTab;
    this.openedAt = performance.now();
    this.backdropDown = false;
    this.isOpen = true;
    this.backdrop.classList.add('is-open');
    this.render();
  }

  close() {
    this.isOpen = false;
    this.backdrop?.classList.remove('is-open');
  }

  buildQuestCatalog(state) {
    const flags = state.storyFlags || {};
    const seals = state.earnedSeals || [];
    const stars = state.masteryStars || {};
    const completedPuzzles = state.completedPuzzles || [];
    const crush = getCrushProfile(state.playerGender || 'male');

    const bootcampDone = Boolean(
      flags.skippedBootcamp ||
        (flags.cleared101A && flags.cleared101B && flags.cleared101C && flags.cleared101D) ||
        seals.length > 0
    );

    const hasId = seals.includes('identity_seal');
    const hasSh = seals.includes('shell_seal');
    const hasWb = seals.includes('web_seal');
    const hasGd = seals.includes('guardrail_seal');
    const hasFn = seals.includes('forensics_seal');
    const hasSoc = seals.includes('soc_seal');

    const mainQuests = [
      {
        act: 'ACT 1: FRESHMAN BOOTCAMP',
        title: 'Prologue: Dorm Check-In & Dean Vera',
        loc: 'Cadet Dorm #04 -> Campus Quad',
        desc: `Read ${crush.name}'s message on your Desk PC and meet Dean Vera in the Quad.`,
        done: Boolean(flags.readRejectionText && flags.metDeanVera),
        active: !flags.readRejectionText || !flags.metDeanVera
      },
      {
        act: 'ACT 1: FRESHMAN BOOTCAMP',
        title: 'Cyber 101-1: Ethics, Devices, CIA Triad & Scams',
        loc: 'Academic Hall 2F (Cyber 101 Classroom)',
        desc: 'Learn the Academy Charter, Devices/IoT, the 3 CIA shields, and everyday scam & Wi-Fi traps.',
        done: Boolean(flags.cleared101B || flags.skippedBootcamp || seals.length > 0),
        active: Boolean(flags.metDeanVera && !bootcampDone && !flags.cleared101B)
      },
      {
        act: 'ACT 1: FRESHMAN BOOTCAMP',
        title: 'Cyber 101-2: 4 IAM Pillars, Passwords & MFA',
        loc: 'Academic Hall 2F (Cyber 101 Classroom)',
        desc: 'Sort the 4 IAM pillars, build a strong passphrase + 2FA, and assign RBAC Least Privilege.',
        done: Boolean(flags.cleared101A || flags.skippedBootcamp || seals.length > 0),
        active: Boolean(flags.metDeanVera && !bootcampDone && flags.cleared101B && !flags.cleared101A)
      },
      {
        act: 'ACT 1: FRESHMAN BOOTCAMP',
        title: 'Cyber 101-3: Internet Map, 4-Layer Stack & Ports',
        loc: 'Academic Hall 2F (Cyber 101 Classroom)',
        desc: 'Match IP/MAC/DNS/HTTPS, Private LAN IPs, TCP/UDP, Firewalls, and Ports 22, 53, 80, and 443.',
        done: Boolean(flags.cleared101C || flags.skippedBootcamp || seals.length > 0),
        active: Boolean(flags.metDeanVera && !bootcampDone && flags.cleared101A && !flags.cleared101C)
      },
      {
        act: 'ACT 1: FRESHMAN BOOTCAMP',
        title: 'Cyber 101-4: Malware Zoo, Recovery & Decoder',
        loc: 'Academic Hall 2F (Cyber 101 Classroom)',
        desc: 'Classify 5 malware specimens, offline backups, and Encoding (Base64/32) vs. Hashing vs. Encryption.',
        done: Boolean(flags.cleared101D || flags.skippedBootcamp || seals.length > 0),
        active: Boolean(flags.metDeanVera && !bootcampDone && flags.cleared101C && !flags.cleared101D)
      },
      {
        act: 'ACT 2: THE BADGE TRIAL',
        title: 'Ch 1: Dept 1 - Identity Seal',
        loc: 'Orientation Hall (Campus Quad)',
        desc: 'Sort falling security logs (4720/4732), revoke phantom_guest, and rotate default passwords.',
        done: hasId && Boolean(flags.reportedDept1Complete),
        active: bootcampDone && (!hasId || !flags.reportedDept1Complete),
        stars: hasId ? stars.identity_seal || 3 : 0
      },
      {
        act: 'ACT 2: THE BADGE TRIAL',
        title: 'Ch 2: Dept 2 - Shell Seal',
        loc: 'Campus Cafe & Linux Lab (East Wing)',
        desc: 'Inspect Kai\'s phishing portal, audit /opt/cafe-kiosk with Linux CLI, and lock chmod.',
        done: hasSh && Boolean(flags.reportedDept2Complete),
        active: hasId && Boolean(flags.reportedDept1Complete) && (!hasSh || !flags.reportedDept2Complete),
        stars: hasSh ? stars.shell_seal || 3 : 0
      },
      {
        act: 'ACT 2: THE BADGE TRIAL',
        title: 'Ch 3: Dept 3 - Web Seal',
        loc: 'Arcade & Merch Wing (South Plaza)',
        desc: 'Uncover /robots.txt, capture IDOR proof, and slam the Atomic DB Lock on duplicate hits.',
        done: hasWb && Boolean(flags.reportedDept3Complete),
        active: hasSh && Boolean(flags.reportedDept2Complete) && (!hasWb || !flags.reportedDept3Complete),
        stars: hasWb ? stars.web_seal || 3 : 0
      },
      {
        act: 'ACT 2: THE BADGE TRIAL',
        title: 'Ch 4: Dept 4 - Guardrail Seal',
        loc: 'AI & Robotics Studio (South Plaza)',
        desc: 'UV-scan indirect prompt injections, parry AI attacks, and harden A.D.A.\'s guardrails.',
        done: hasGd && Boolean(flags.reportedDept4Complete),
        active: hasWb && Boolean(flags.reportedDept3Complete) && (!hasGd || !flags.reportedDept4Complete),
        stars: hasGd ? stars.guardrail_seal || 3 : 0
      },
      {
        act: 'ACT 2: THE BADGE TRIAL',
        title: 'Ch 5: Dept 5 - Forensics Seal',
        loc: 'Forensics & Signals Tower (South Plaza)',
        desc: 'Repair PNG magic bytes, carve polyglot data past IEND, catch DNS exfil, and decode Base64.',
        done: hasFn && Boolean(flags.reportedDept5Complete),
        active: hasGd && Boolean(flags.reportedDept4Complete) && (!hasFn || !flags.reportedDept5Complete),
        stars: hasFn ? stars.forensics_seal || 3 : 0
      },
      {
        act: 'ACT 2: THE BADGE TRIAL',
        title: 'Ch 6 Finale: Dept 6 - SOC Seal & Ceremony',
        loc: 'SOC Command HQ (South Plaza)',
        desc: 'Triage SIEM alerts, correlate evidence on the board, unmask Phantom Packet, and earn your Blue Shield!',
        done: hasSoc && Boolean(flags.completedBlueShieldCeremony),
        active: hasFn && Boolean(flags.reportedDept5Complete) && (!hasSoc || !flags.completedBlueShieldCeremony),
        stars: hasSoc ? stars.soc_seal || 3 : 0
      },
      {
        act: 'ACT 3: THE CRUCIBLE',
        title: 'Act 3 Intro: Meet Prof. Vance (3F)',
        loc: 'Academic Hall 3F (Senior Office)',
        desc: 'Report to the academy\'s strictest defense instructor on Academic Hall 3F to begin The Crucible.',
        done: Boolean(flags.startedAct3Crucible),
        active: hasSoc && Boolean(flags.completedBlueShieldCeremony) && !flags.startedAct3Crucible
      },
      {
        act: 'ACT 3: THE CRUCIBLE',
        title: 'Act 3 Trial 1: OSI 7-Layer Signal Tower',
        loc: 'Dept 2: Campus Cafe 2F (Wi-Fi Router)',
        desc: 'Wrap all 7 OSI layers (#102 Encap Onion), hunt a Layer 1 fiber bend-tap (#104 Light Meter), and diagnose 4 campus outages.',
        done: Boolean(flags.clearedAct3Osi && flags.reportedAct3Osi),
        active: Boolean(flags.startedAct3Crucible && (!flags.clearedAct3Osi || !flags.reportedAct3Osi)),
        stars: flags.clearedAct3Osi ? stars.act3_osi_tower || 3 : 0
      },
      {
        act: 'ACT 3: THE CRUCIBLE',
        title: 'Act 3 Trial 2: Firewall Gatekeeper & Rule Order',
        loc: 'Dept 6: SOC Command 2F (Firewall Console)',
        desc: 'Route LAN/DMZ/DROP packets (#44 Conveyor), fix First-Match shadowed rules, and deflect probes (#108 Air Hockey Filter).',
        done: Boolean(flags.clearedAct3Firewall && flags.reportedAct3Firewall),
        active: Boolean(flags.reportedAct3Osi && (!flags.clearedAct3Firewall || !flags.reportedAct3Firewall)),
        stars: flags.clearedAct3Firewall ? stars.act3_firewall_gate || 3 : 0
      },
      {
        act: 'ACT 3: THE CRUCIBLE',
        title: 'Act 3 Finale: Encryption Vault & Commendation',
        loc: 'Dept 5: Forensics 2F -> Academic Hall 3F',
        desc: 'Crack Caesar (#84) & XOR (#87), defeat a Wi-Fi spy with Public/Private & Hybrid TLS padlocks, and earn Vance\'s Commendation!',
        done: Boolean(flags.clearedAct3Crypto && flags.completedAct3Crucible),
        active: Boolean(flags.reportedAct3Firewall && (!flags.clearedAct3Crypto || !flags.completedAct3Crucible)),
        stars: flags.clearedAct3Crypto ? stars.act3_crypto_vault || 3 : 0
      }
    ];

    const sideQuests = [];
    for (const id of CYBER_SIDE_QUEST_ORDER) {
      const q = CYBER_SIDE_QUESTS[id];
      if (!q) continue;
      let done = Boolean(flags[q.flagKey]);
      const unlocked =
        q.prereqType === 'seal'
          ? seals.includes(q.prereqValue)
          : q.prereqType === 'flag'
            ? Boolean(flags[q.prereqValue])
            : q.prereqType === 'bootcamp'
              ? bootcampDone
              : true;
      let statusLabel = unlocked ? 'AVAILABLE' : 'LOCKED';
      let desc = q.subtitle;
      let destMap = q.destMap;
      let destTarget = q.destTarget;

      // Dynamic multi-step RPG errand tracking (backward compatible with pre-errand saves)
      if (id === 'side_dorm_atbash') {
        done = Boolean(
          flags.clearedSideDormAtbash &&
            (!flags.startedErrandDormAtbash || flags.reportedErrandDormAtbash)
        );
        if (!done && unlocked) {
          if (flags.clearedSideDormAtbash) {
            statusLabel = 'REPORT TO TOBY';
            desc = "Note decoded! Report back to Toby in Dorm 1F to wrap up his fridge errand.";
            destMap = 'dorm_hallway';
            destTarget = 'npc_dorm_toby';
          } else if (flags.startedErrandDormAtbash) {
            statusLabel = 'IN PROGRESS';
            desc = "Inspect the Shared Kitchenette Snack Fridge in Dorm 1F to decode Toby's mirrored note (#85).";
            destMap = 'dorm_hallway';
            destTarget = 'snack_fridge';
          }
        }
      } else if (id === 'side_cafe_extension_lens') {
        done = Boolean(flags.clearedSideExtensionLens);
        if (!done && unlocked) {
          if (flags.foundBenExtChecklist) {
            statusLabel = 'RETURN TO BEN';
            desc = "Checklist grabbed! Return to Ben's desk in Cafe 2F to run Extension Lens (#55).";
            destMap = 'cafe_2f';
            destTarget = 'npc_cafe_2f_ben';
          } else if (flags.startedErrandCafeExt) {
            statusLabel = 'IN PROGRESS';
            desc = "Grab Ben's printed extension list from the Study Notes table across Cafe 2F.";
            destMap = 'cafe_2f';
            destTarget = 'cafe_2f_study_notes';
          }
        }
      } else if (id === 'side_west_quishing') {
        done = Boolean(
          flags.clearedSideWestQuishing &&
            (!flags.startedErrandWestQuishing || flags.reportedErrandWestQuishing)
        );
        if (!done && unlocked) {
          if (flags.clearedSideWestQuishing) {
            statusLabel = 'REPORT TO JULES';
            desc = 'QR sweep cleared! Report back to Jules at the Route 44 Bus Stop.';
            destMap = 'west_street';
            destTarget = 'npc_west_commuter';
          } else if (flags.checkedWestQrPhone && flags.checkedWestQrVending) {
            statusLabel = 'READY TO AUDIT';
            desc = 'Both stickers logged! Audit them in Quishing Check (#96) with Jules.';
            destMap = 'west_street';
            destTarget = 'npc_west_commuter';
          } else if (flags.startedErrandWestQuishing) {
            statusLabel = 'IN PROGRESS';
            if (!flags.checkedWestQrPhone) {
              desc = 'Inspect the Classic Red Payphone along West Street for a tampered QR sticker.';
              destMap = 'west_street';
              destTarget = 'west_phone_booth';
            } else {
              desc = 'Inspect the Street Vending Machine along West Street for the second QR sticker.';
              destMap = 'west_street';
              destTarget = 'west_vending';
            }
          }
        }
      } else if (id === 'side_harbor_fido2_check') {
        done = Boolean(
          flags.clearedSideFido2Check &&
            (!flags.startedErrandHarborFido2 || flags.reportedErrandHarborFido2)
        );
        if (!done && unlocked) {
          if (flags.clearedSideFido2Check) {
            statusLabel = 'REPORT TO LIN';
            desc = 'FIDO2 check passed! Report back to Officer Lin inside Harbor Police Precinct.';
            destMap = 'harbor_police_station';
            destTarget = 'npc_officer_lin';
          } else if (flags.capturedBeachPortalSample) {
            statusLabel = 'TEST AT KIOSK';
            desc = 'Sample captured! Test it at the Coastal Safety Kiosk inside Harbor Police Precinct.';
            destMap = 'harbor_police_station';
            destTarget = 'police_kiosk_interact';
          } else if (flags.startedErrandHarborFido2) {
            statusLabel = 'IN PROGRESS';
            desc = 'Walk to Shark Cove Beach Bar on Harbor Side and capture the spoofed Wi-Fi portal sample.';
            destMap = 'harbor_side';
            destTarget = 'harbor_beach_bar';
          }
        }
      } else {
        const ERRAND_TRACKERS = {
          side_iam_triage: {
            started: 'startedErrandIamTriage',
            checked: 'checkedIamTicketDesk',
            clueMap: 'academic_2f',
            clueTarget: 'study_desk_2f',
            clueDesc: "Grab Saki's failed-login ticket printout from the Study Desk on Academic Hall 2F.",
            readyDesc: "Ticket printout grabbed! Return to Saki in Academic Hall 2F to solve the IAM Matrix (#112)."
          },
          side_auth_burst: {
            started: 'startedErrandAuthBurst',
            checked: 'checkedAuthBadgeLog',
            clueMap: 'orientation_hall',
            clueTarget: 'osint_board',
            clueDesc: 'Inspect the OSINT Notice Board in Orientation Hall 1F for flagged bot IP ranges.',
            readyDesc: 'Bot IPs loaded! Return to the Cadet PC in Orientation Hall 1F to run Brute-Force Whack (#11).'
          },
          side_drone_dual_use: {
            started: 'startedErrandDroneDualUse',
            checked: 'checkedDroneFlightBench',
            clueMap: 'ai_studio_2f',
            clueTarget: 'ai_2f_drone_bench',
            clueDesc: 'Head into AI Studio 2F and inspect the Drone Flight Bench for Dr. Solis.',
            readyDesc: 'Prompt deck collected! Return to Dr. Solis in South Campus Plaza (#98).'
          },
          side_vending_glitch: {
            started: 'startedErrandVendingGlitch',
            checked: 'checkedArcadeVoucherLog',
            clueMap: 'arcade_merch_wing',
            clueTarget: 'arcade_leaderboard',
            clueDesc: 'Inspect the Prize Rules Leaderboard in Arcade Wing for the duplicate voucher note.',
            readyDesc: 'Glitch note logged! Return to the Merch Display in Arcade Wing (#57).'
          },
          side_ctf_crypto_lab: {
            started: 'startedErrandCtfCrypto',
            checked: 'checkedForensicsSpectrum',
            clueMap: 'forensics_2f',
            clueTarget: 'for_2f_spectrum',
            clueDesc: 'Scan the 2F Spectrum Bench in Forensics Tower to capture DNS sequence tags.',
            readyDesc: 'Sequence tags captured! Return to Mara in Forensics Tower 2F (#90).'
          },
          side_soc_ransomware: {
            started: 'startedErrandSocRansom',
            checked: 'checkedSocTabletopWall',
            clueMap: 'soc_command',
            clueTarget: 'soc_case_wall',
            clueDesc: 'Go downstairs to SOC Command 1F and inspect the Case Wall timeline for Chloe.',
            readyDesc: 'IR timeline checked! Return to Chloe in SOC Command 2F (#62).'
          },
          side_precinct_antifraud: {
            started: 'startedErrandPrecinctFraud',
            checked: 'checkedHarborFraudBooth',
            clueMap: 'harbor_side',
            clueTarget: 'harbor_phone_booth',
            clueDesc: 'Inspect Coastal Payphone #44 outside on Harbor Side for the fake fine sticker.',
            readyDesc: 'Scam flyer logged! Return to the Evidence Locker in Harbor Police Precinct (#115).'
          },
          side_pier_fiber_meter: {
            started: 'startedErrandPierFiber',
            checked: 'checkedHarborCableSpec',
            clueMap: 'harbor_side',
            clueTarget: 'harbor_notice_board',
            clueDesc: 'Read the optical baseline spec on the Harbor Side Community Notice Board.',
            readyDesc: 'Baseline spec logged! Return to the West Freight Pier Relay Cache (#104).'
          },
          side_archives_token_hash: {
            started: 'startedErrandArchivesHash',
            checked: 'checkedArchivesKeyIndex',
            clueMap: 'west_archives',
            clueTarget: 'archives_stacks',
            clueDesc: 'Check the 1F Archives Stacks for the legacy reset-token index slip.',
            readyDesc: 'Token index found! Return to the 2F Rare Cyber Stacks (#89).'
          },
          side_annex_nat_pat: {
            started: 'startedErrandAnnexNat',
            checked: 'checkedAnnexNatBoard',
            clueMap: 'west_annex',
            clueTarget: 'annex_rules_board',
            clueDesc: 'Inspect the Annex Rules Board subnet diagram for TA Marcus.',
            readyDesc: 'Subnet notes ready! Return to TA Marcus in West Street Defense Annex (#101).'
          },
          side_annex_ipsec: {
            started: 'startedErrandAnnexIpsec',
            checked: 'checkedAnnexIpsecNote',
            clueMap: 'west_annex',
            clueTarget: 'annex_coffee_station',
            clueDesc: 'Grab the misplaced CVE patch memo at the Annex Coffee Station.',
            readyDesc: 'CVE memo grabbed! Return to the Annex Crucible Terminal (#21/#103).'
          },
          side_expo_cloud_resp: {
            started: 'startedErrandExpoCloud',
            checked: 'checkedExpoCloudBoard',
            clueMap: 'west_gymnasium',
            clueTarget: 'gym_expo_board',
            clueDesc: 'Check the Gym Expo Board diagram for the Cloud Shared Responsibility split.',
            readyDesc: 'Cloud chart noted! Return to Devon in the Cyber Expo Hall (#118).'
          },
          side_expo_ethics_law: {
            started: 'startedErrandExpoEthics',
            checked: 'checkedExpoEthicsPodium',
            clueMap: 'west_gymnasium',
            clueTarget: 'expo_checkin_podium',
            clueDesc: "Grab Mina's consent binder from the Expo Check-In Podium.",
            readyDesc: 'Binder collected! Return to Mina in the Cyber Expo Hall (#117).'
          },
          side_expo_deterrence: {
            started: 'startedErrandExpoDeterrence',
            checked: 'checkedExpoBlindSpot',
            clueMap: 'west_gymnasium',
            clueTarget: 'expo_vending',
            clueDesc: 'Inspect the unmonitored Expo Vending corner note for Toby.',
            readyDesc: 'Corner note logged! Return to Toby in the Cyber Expo Hall (#113).'
          }
        };
        const tr = ERRAND_TRACKERS[id];
        if (tr && !done && unlocked) {
          if (flags[tr.checked]) {
            statusLabel = 'READY TO SOLVE';
            desc = tr.readyDesc;
            destMap = q.destMap;
            destTarget = q.destTarget;
          } else if (flags[tr.started]) {
            statusLabel = 'IN PROGRESS';
            desc = tr.clueDesc;
            destMap = tr.clueMap;
            destTarget = tr.clueTarget;
          }
        }
      }

      sideQuests.push({
        navId: `side_${id}`,
        category: q.category || 'cyber_case',
        cyberDomain: q.cyberDomain || '',
        cyberDomainLabel: q.cyberDomainLabel || '',
        group: 'CYBERSECURITY SIDE CASES & ERRANDS',
        title: q.shortTitle,
        loc: `${q.locationLabel} | ${q.prereqLabel}`,
        desc,
        done,
        available: unlocked && !done,
        statusLabel,
        stars: done ? stars[q.starKey] || 3 : 0,
        navSpec:
          unlocked && !done
            ? {
                kind: 'side',
                id: `side_${id}`,
                title: q.shortTitle,
                desc,
                destMap,
                destTarget
              }
            : null
      });
    }

    const sqlIds = [...LIBRARY_SQL_QUESTS, ...WORLD_SQL_SIDE_QUESTS];
    for (const id of sqlIds) {
      const q = ALL_SQL_QUESTS[id];
      if (!q) continue;
      const done = Boolean(flags[q.flagKey]);
      const unlocked = !q.prereqFlag || Boolean(flags[q.prereqFlag]);
      const isStore = id === 'sql_quest_store';
      const isPost = id === 'sql_quest_post';
      const isPostRoute = id === 'sql_quest_post_route';
      const isHarborSql = isPost || isPostRoute;
      sideQuests.push({
        navId: `side_${id}`,
        category: 'sql_lab',
        group: isHarborSql ? 'HARBOR SIDE COASTAL QUESTS' : 'WEST STREET COZY SQL SIDE QUESTS',
        title: q.shortTitle,
        loc: `${q.locationLabel} | ${q.prereqLabel}`,
        desc: q.subtitle,
        done,
        available: unlocked && !done,
        statusLabel: unlocked ? 'AVAILABLE' : 'LOCKED',
        stars: done ? stars[q.starKey] || 3 : 0,
        navSpec:
          unlocked && !done
            ? {
                kind: 'side',
                id: `side_${id}`,
                title: q.shortTitle,
                desc: q.subtitle,
                destMap: isPost
                  ? 'harbor_post_office'
                  : isPostRoute
                    ? 'harbor_side'
                    : isStore
                      ? 'west_konbini'
                      : 'west_archives',
                destTarget: isPost
                  ? 'post_parcel_terminal'
                  : isPostRoute
                    ? 'npc_carrier_ben'
                    : isStore
                      ? 'konbini_pos_pc'
                      : 'sql_detective_terminal'
              }
            : null
      });
    }

    const pierDone = Boolean(flags.solvedHarborPierPuzzle);
    sideQuests.push({
      navId: 'side_harbor_pier_puzzle',
      category: 'coastal_fun',
      group: 'HARBOR SIDE COASTAL QUESTS',
      title: 'Harbor Pier Cargo Shift (Overworld Puzzle)',
      loc: 'Harbor Side -> West Freight Pier (Route 44 Bus)',
      desc: 'Push 2 wooden cargo crates onto the yellow loading pads to lower the dock bollards and open the Pier Tip Overlook.',
      done: pierDone,
      available: !pierDone,
      statusLabel: 'AVAILABLE',
      navSpec: !pierDone
        ? {
            kind: 'side',
            id: 'side_harbor_pier_puzzle',
            title: 'Harbor Pier Cargo Shift',
            desc: 'Ride Route 44 Bus to Harbor Side and head down to the West Freight Pier.',
            destMap: 'harbor_side',
            destTarget: 'npc_harbor_fisherman'
          }
        : null
    });

    const lighthouseDone = Boolean(flags.clearedLighthouseBeacon);
    sideQuests.push({
      navId: 'side_harbor_lighthouse',
      category: 'cyber_case',
      cyberDomain: 'forensics',
      cyberDomainLabel: 'CRYPTO & FORENSICS',
      group: 'HARBOR SIDE COASTAL QUESTS',
      title: 'Harbor Point Lighthouse Signal Decoder',
      loc: 'Harbor Side -> South-East Grassy Headland',
      desc: 'Decode Harbor Point\'s flashing Morse ferry signals and fix the Even-Parity check bit on the headland relay.',
      done: lighthouseDone,
      available: !lighthouseDone,
      statusLabel: 'AVAILABLE',
      stars: lighthouseDone ? stars.harbor_lighthouse_beacon || 3 : 0,
      navSpec: !lighthouseDone
        ? {
            kind: 'side',
            id: 'side_harbor_lighthouse',
            title: 'Lighthouse Signal Decoder',
            desc: 'Follow the grassy headland trail to the Harbor Point Lighthouse Plaque.',
            destMap: 'harbor_side',
            destTarget: 'harbor_lighthouse_plaque'
          }
        : null
    });

    const stamps = countHarborStamps(flags);
    const scavengerDone = Boolean(flags.completedHarborScavenger);
    const nextStampTarget =
      stamps.count >= 4
        ? 'npc_lighthouse_hiker'
        : !flags.startedHarborScavenger
          ? 'npc_lighthouse_hiker'
          : !stamps.truck
            ? 'npc_vendor_milo'
            : !stamps.bar
              ? 'npc_beach_bartender'
              : !stamps.lighthouse
                ? 'harbor_lighthouse_plaque'
                : 'npc_harbor_fisherman';
    sideQuests.push({
      navId: 'side_harbor_scavenger',
      category: 'coastal_fun',
      group: 'HARBOR SIDE COASTAL QUESTS',
      title: 'Harbor Sunset Photo Album (Photographer Ren)',
      loc: 'Harbor Side -> 4 Coastal Postcard Spots',
      desc:
        stamps.count >= 4 && !scavengerDone
          ? 'All 4/4 Polaroids snapped! Return to Photographer Ren on the Lighthouse Trail to print the Sunset Album!'
          : `Use Ren's Retro Camera to snap 4 coastal Polaroids (Ice Cream Truck, Shark Cove Bar, West Pier, Lighthouse: ${stamps.count}/4 snapped) with EXIF GPS scrubbed.`,
      done: scavengerDone,
      available: !scavengerDone,
      statusLabel:
        stamps.count >= 4
          ? 'REPORT TO REN'
          : stamps.count > 0
            ? `${stamps.count}/4 PHOTOS`
            : 'AVAILABLE',
      navSpec: !scavengerDone
        ? {
            kind: 'side',
            id: 'side_harbor_scavenger',
            title: 'Coastal Photo Stamp Walk',
            desc:
              stamps.count >= 4
                ? 'Return to Photographer Ren on the Lighthouse Headland trail!'
                : `Next coastal photo spot (${stamps.count}/4 logged).`,
            destMap: 'harbor_side',
            destTarget: nextStampTarget
          }
        : null
    });

    const scores = state.arcadeScores || {};
    const volleyBest = Number(scores.volleyball || 0);
    const volleyDone = Boolean(flags.clearedBeachVolleyball) || volleyBest >= 10;
    sideQuests.push({
      navId: 'side_harbor_volleyball',
      category: 'coastal_fun',
      group: 'HARBOR SIDE COASTAL QUESTS',
      title: 'Beach Volleyball Packet Rally (10+ Pts)',
      loc: 'Harbor Side -> Swimming Beach Cove',
      desc: 'Team up with Spiker Kia & Setter Devon for a one-tap TCP Packet Volley! Hit 10+ points in a rally.',
      done: volleyDone,
      available: !volleyDone,
      statusLabel: volleyBest > 0 ? `BEST ${volleyBest}/10` : 'AVAILABLE',
      navSpec: !volleyDone
        ? {
            kind: 'side',
            id: 'side_harbor_volleyball',
            title: 'Beach Volleyball Packet Rally',
            desc: 'Head down to the Swimming Beach Cove and talk to Spiker Kia or Setter Devon.',
            destMap: 'harbor_side',
            destTarget: 'npc_beach_volley_n'
          }
        : null
    });

    for (const tid of GYM_TRACK_ORDER) {
      const tr = GYM_TRACKS[tid];
      const clearedTiers = tr.tiers.filter((t) => completedPuzzles.includes(t.id)).length;
      const done = clearedTiers >= tr.tiers.length;
      sideQuests.push({
        navId: `side_gym_${tid}`,
        category: 'cyber_case',
        group: 'CYBER EXPO SPECIALIST TRACKS (GYMNASIUM)',
        title: tr.title,
        loc: `West Street Gymnasium (${tr.courtSpot})`,
        desc: tr.tagline,
        done,
        available: !done,
        statusLabel: clearedTiers > 0 ? `${clearedTiers}/${tr.tiers.length} TIERS` : 'AVAILABLE',
        navSpec: !done
          ? {
              kind: 'side',
              id: `side_gym_${tid}`,
              title: tr.title,
              desc: `${tr.courtSpot}: ${tr.tagline}`,
              destMap: 'west_gymnasium',
              destTarget: tr.mentorTarget
            }
          : null
      });
    }

    const miloDone = Boolean(flags.patchedLabServer2F);
    const miloTarget = !flags.talkedMilo2F
      ? 'npc_milo'
      : !flags.foundStickyTicket2F
        ? 'sticky_note_desk'
        : 'office_server_rack';
    sideQuests.push({
      navId: 'side_milo_2f',
      category: 'cyber_case',
      group: 'CAMPUS ERRANDS & ARCADE ACTIVITIES',
      title: 'Milo\'s 2F Lab Server Sticky-Note Fix',
      loc: 'Academic Hall 2F (East Desk & Server)',
      desc: 'Help Milo locate a lost troubleshooting ticket and patch the 2F lab server.',
      done: miloDone,
      available: !miloDone,
      statusLabel: 'AVAILABLE',
      navSpec: !miloDone
        ? {
            kind: 'side',
            id: 'side_milo_2f',
            title: 'Milo\'s 2F Lab Server Fix',
            desc: 'Help Milo locate the lost ticket and patch the 2F lab server.',
            destMap: 'academic_2f',
            destTarget: miloTarget
          }
        : null
    });

    const arcadeKeys = ['flappy', 'cipherle', 'entropy', 'sweeper', 'invaders', 'chaser'];
    const arcadePlayed = arcadeKeys.filter((k) => Number(scores[k] || 0) > 0).length;
    sideQuests.push({
      navId: 'side_arcade',
      category: 'coastal_fun',
      group: 'CAMPUS ERRANDS & ARCADE ACTIVITIES',
      title: 'Retro Cyber Arcade (6 Cabinets)',
      loc: 'Dept 3: Arcade & Merch Wing',
      desc: 'Play Botnet Invaders, Log Sweeper, Packet Chaser, Flappy Packet, Cipherle, & 2048.',
      done: arcadePlayed >= 6,
      available: arcadePlayed < 6,
      statusLabel: arcadePlayed > 0 ? `${arcadePlayed}/6 PLAYED` : 'AVAILABLE',
      navSpec:
        arcadePlayed < 6
          ? {
              kind: 'side',
              id: 'side_arcade',
              title: 'Retro Cyber Arcade',
              desc: 'Head to the Arcade Cabinets inside Dept 3: Arcade & Merch Wing.',
              destMap: 'arcade_merch_wing',
              destTarget: 'arcade_cabinets'
            }
          : null
    });

    const triviaBest = state.triviaBestScore || 0;
    sideQuests.push({
      navId: 'side_bitbot',
      category: 'coastal_fun',
      group: 'CAMPUS ERRANDS & ARCADE ACTIVITIES',
      title: 'BitBot Quick-Fire Cyber Trivia',
      loc: 'South Campus Plaza (Center Robot)',
      desc: `Test your active recall across all cybersecurity topics. Best Streak: ${state.triviaBestStreak || 0}.`,
      done: triviaBest >= 5,
      available: triviaBest < 5,
      statusLabel: triviaBest > 0 ? `BEST ${triviaBest}/5` : 'AVAILABLE',
      navSpec:
        triviaBest < 5
          ? {
              kind: 'side',
              id: 'side_bitbot',
              title: 'BitBot Cyber Trivia',
              desc: 'Talk to BitBot in South Campus Plaza for quick-fire recall drills.',
              destMap: 'south_campus',
              destTarget: 'npc_bitbot'
            }
          : null
    });

    return { mainQuests, sideQuests };
  }

  renderQuestCard(item, activeNav = null) {
    const domMeta = item.cyberDomain ? CYBER_DOMAINS[item.cyberDomain] : null;
    const catMeta =
      item.category === 'cyber_case'
        ? domMeta
          ? { cls: domMeta.cls, label: item.cyberDomainLabel || domMeta.label }
          : { cls: 'is-cyber', label: 'CYBER CASE' }
        : item.category === 'sql_lab'
          ? { cls: 'is-sql', label: 'SQL LAB' }
          : item.category === 'coastal_fun'
            ? { cls: 'is-fun', label: 'COASTAL & FUN' }
            : null;
    const catTagHtml = catMeta
      ? `<span class="qb-cat-tag ${catMeta.cls}">${catMeta.label}</span>`
      : '';

    if (item.done) {
      return `
        <div class="qb-card is-done">
          <div class="qb-card-main">
            ${catTagHtml}
            <div class="qb-card-title">${item.title}</div>
            <div class="qb-card-loc">${item.loc}</div>
            <div class="qb-card-desc">${item.desc}</div>
          </div>
          <div class="qb-card-right">
            <div class="qb-status-row">
              <img class="qb-check-ic" src="${UI_DIR}/icon_check.png" alt="Completed" title="Completed" draggable="false" />
            </div>
            ${item.stars ? `<span class="qb-stars">${renderStars(item.stars)}</span>` : ''}
          </div>
        </div>
      `;
    }

    const isAct = Boolean(item.active);
    const isAvail = Boolean(item.available);
    const stateCls = isAct ? 'is-active' : isAvail ? '' : 'is-locked';
    const badgeCls = isAct ? 'is-active' : isAvail ? 'is-available' : '';
    const badgeText = isAct ? 'ACTIVE' : item.statusLabel || 'LOCKED';
    const showBadge = Boolean(badgeText && badgeText !== 'AVAILABLE');

    let navBtnHtml = '';
    if (item.navSpec) {
      this.navLookup.set(item.navSpec.id, item.navSpec);
      const isTracking = Boolean(activeNav && activeNav.id === item.navSpec.id);
      navBtnHtml = `<button type="button" class="qb-nav-btn js-qb-nav ${isTracking ? 'is-tracking' : ''}" data-nav-id="${item.navSpec.id}" data-tracking="${isTracking ? '1' : '0'}">${isTracking ? 'STOP' : 'GO'}</button>`;
    }

    return `
      <div class="qb-card ${stateCls}">
        <div class="qb-card-main">
          ${catTagHtml}
          <div class="qb-card-title">${item.title}</div>
          <div class="qb-card-loc">${item.loc}</div>
          <div class="qb-card-desc">${item.desc}</div>
        </div>
        <div class="qb-card-right">
          ${
            showBadge
              ? `<div class="qb-status-row">
                   <span class="qb-badge ${badgeCls}">${badgeText}</span>
                 </div>`
              : ''
          }
          ${navBtnHtml}
        </div>
      </div>
    `;
  }

  render() {
    this.navLookup.clear();
    const state = this.getState
      ? this.getState()
      : {
          storyFlags: {},
          earnedSeals: [],
          masteryStars: {},
          completedPuzzles: [],
          arcadeScores: {},
          journalEntries: [],
          activeNav: null
        };
    const seals = state.earnedSeals || [];
    const activeNav = state.activeNav || null;
    const { mainQuests, sideQuests } = this.buildQuestCatalog(state);

    const active = state.activeQuest;
    const mainDest = resolveMainQuestDestination(active);
    const mainNavSpec =
      active && mainDest
        ? {
            kind: 'main',
            id: `main_${active.id}`,
            title: active.title,
            desc: active.detail,
            destMap: mainDest.destMap,
            destTarget: mainDest.destTarget
          }
        : null;
    if (mainNavSpec) {
      this.navLookup.set(mainNavSpec.id, mainNavSpec);
      for (const q of mainQuests) {
        if (q.active) q.navSpec = mainNavSpec;
      }
    }

    const completedMain = mainQuests.filter((q) => q.done);
    const completedSide = sideQuests.filter((q) => q.done);
    const remainingSideAll = sideQuests.filter((q) => !q.done);
    const availableSideNow = remainingSideAll.filter((q) => q.available);
    const totalDone = completedMain.length + completedSide.length;

    this.summaryEl.textContent = `${seals.length}/6 SEALS`;
    this.tabSideEl.textContent =
      remainingSideAll.length > 0 ? `SIDE QUESTS (${remainingSideAll.length})` : 'SIDE QUESTS';
    this.tabDoneEl.textContent = `COMPLETED (${totalDone})`;
    this.tabMainEl.classList.toggle('is-active', this.activeTab === 'main');
    this.tabSideEl.classList.toggle('is-active', this.activeTab === 'side');
    this.tabDoneEl.classList.toggle('is-active', this.activeTab === 'completed');

    if (this.activeTab === 'main') {
      const remainingMain = mainQuests
        .filter((q) => !q.done)
        .sort((a, b) => (b.active ? 1 : 0) - (a.active ? 1 : 0));
      const activeList = remainingMain.filter((q) => q.active);
      const upcomingList = remainingMain.filter((q) => !q.active);
      const showActiveHero = Boolean(active && !active.isCompleted && activeList.length > 0);
      const isMainTracked = Boolean(mainNavSpec && activeNav && activeNav.kind === 'main');

      if (!activeList.length && !upcomingList.length) {
        const sideCalloutHtml =
          remainingSideAll.length > 0
            ? `<div class="qb-side-callout">
                 <div class="qb-side-callout-head">
                   <span class="qb-hero-tag">KEEP EXPLORING CAMPUS</span>
                 </div>
                 <div class="qb-side-callout-title">Side Quests Are Still Available!</div>
                 <div class="qb-side-callout-sub">${availableSideNow.length} ready right now across Campus &amp; West Street: SQL quests at Byte Mart and Metro Archives, Cyber Expo specialist tracks, campus errands, Retro Arcade, and BitBot Trivia.</div>
                 <div class="qb-side-callout-foot">
                   <span class="qb-card-loc">Tip: Tap GO on any side quest to activate the path arrow.</span>
                   <button type="button" class="qb-side-jump-btn js-qb-goto-side">VIEW SIDE QUESTS -&gt;</button>
                 </div>
               </div>`
            : `<div class="qb-side-callout">
                 <div class="qb-side-callout-head">
                   <span class="qb-hero-tag">100% CLEAR</span>
                   <span class="qb-badge is-active">ALL QUESTS DONE</span>
                 </div>
                 <div class="qb-side-callout-title">Every Main &amp; Side Quest Complete!</div>
                 <div class="qb-side-callout-sub">You cleared every chapter, SQL quest, Cyber Expo track, and campus activity. Roam freely or replay your favorite minigames anytime.</div>
               </div>`;

        this.bodyEl.innerHTML = `
          <div class="qb-empty">
            <img class="qb-check-ic" src="${UI_DIR}/icon_check.png" alt="Completed" draggable="false" />
            <div class="qb-empty-title">All Main Story Quests Complete</div>
            <div class="qb-empty-sub">Every Act 1, Act 2, and Act 3 story chapter is cleared and safely archived in the COMPLETED tab.</div>
          </div>
          ${sideCalloutHtml}
        `;
        return;
      }

      this.bodyEl.innerHTML = `
        ${
          showActiveHero
            ? `<div class="qb-active-hero">
                <div class="qb-hero-top">
                  <div class="qb-hero-top-left">
                    <img class="qb-hero-arrow" src="${UI_DIR}/icon_arrow_right.png" alt="" draggable="false" />
                    <span class="qb-hero-tag">CURRENT ACTIVE QUEST</span>
                  </div>
                  ${
                    mainNavSpec
                      ? `<button type="button" class="qb-nav-btn js-qb-nav ${isMainTracked ? 'is-tracking' : ''}" data-nav-id="${mainNavSpec.id}" data-tracking="${isMainTracked ? '1' : '0'}">${isMainTracked ? 'STOP' : 'GO'}</button>`
                      : ''
                  }
                </div>
                <div class="qb-hero-title">${active.title}</div>
                <div class="qb-hero-desc">${active.detail}</div>
              </div>`
            : ''
        }
        ${
          activeList.length
            ? `<div class="qb-sec-label">ACTIVE MAIN QUEST</div>
               <div class="qb-list">${activeList.map((q) => this.renderQuestCard(q, activeNav)).join('')}</div>`
            : ''
        }
        ${
          upcomingList.length
            ? `<div class="qb-sec-label">UPCOMING STORY CHAPTERS</div>
               <div class="qb-list">${upcomingList.map((q) => this.renderQuestCard(q, activeNav)).join('')}</div>`
            : ''
        }
      `;
    } else if (this.activeTab === 'side') {
      const remainingSide = sideQuests
        .filter((q) => !q.done)
        .sort((a, b) => (b.available ? 1 : 0) - (a.available ? 1 : 0));

      if (!remainingSide.length) {
        this.bodyEl.innerHTML = `<div class="qb-empty">Every Side Quest is complete! Check the COMPLETED tab to see your full archive.</div>`;
        return;
      }

      const catDefs = [
        { id: 'all', label: `ALL (${remainingSide.length})` },
        {
          id: 'cyber_case',
          label: `CYBER CASES (${remainingSide.filter((q) => q.category === 'cyber_case').length})`
        },
        {
          id: 'sql_lab',
          label: `SQL LABS (${remainingSide.filter((q) => q.category === 'sql_lab').length})`
        },
        {
          id: 'coastal_fun',
          label: `COASTAL & FUN (${remainingSide.filter((q) => q.category === 'coastal_fun').length})`
        }
      ];
      const catBarHtml = `
        <div class="qb-cat-bar">
          ${catDefs
            .map(
              (c) =>
                `<button type="button" class="qb-cat-pill js-qb-cat ${
                  this.sideCategoryFilter === c.id ? 'is-active' : ''
                }" data-cat="${c.id}">${c.label}</button>`
            )
            .join('')}
        </div>
      `;

      const cyberRemaining = remainingSide.filter((q) => q.category === 'cyber_case');
      const domBarHtml =
        this.sideCategoryFilter === 'cyber_case' && cyberRemaining.length
          ? `<div class="qb-subcat-bar">
              <button type="button" class="qb-subcat-pill js-qb-dom ${
                this.cyberDomainFilter === 'all' ? 'is-active' : ''
              }" data-dom="all">ALL DOMAINS (${cyberRemaining.length})</button>
              ${Object.values(CYBER_DOMAINS)
                .map((d) => {
                  const cnt = cyberRemaining.filter((q) => q.cyberDomain === d.id).length;
                  return `<button type="button" class="qb-subcat-pill js-qb-dom ${
                    this.cyberDomainFilter === d.id ? 'is-active' : ''
                  }" data-dom="${d.id}">${d.short} (${cnt})</button>`;
                })
                .join('')}
            </div>`
          : '';

      const filteredSide =
        this.sideCategoryFilter === 'all'
          ? remainingSide
          : this.sideCategoryFilter === 'cyber_case' && this.cyberDomainFilter !== 'all'
            ? cyberRemaining.filter((q) => q.cyberDomain === this.cyberDomainFilter)
            : remainingSide.filter((q) => q.category === this.sideCategoryFilter);
      const availableSide = filteredSide.filter((q) => q.available);
      const lockedSide = filteredSide.filter((q) => !q.available);

      this.bodyEl.innerHTML = `
        ${catBarHtml}
        ${domBarHtml}
        ${
          !filteredSide.length
            ? `<div class="qb-empty">All quests in this category are completed! Check the COMPLETED tab.</div>`
            : ''
        }
        ${
          availableSide.length
            ? `<div class="qb-sec-label">AVAILABLE SIDE QUESTS</div>
               <div class="qb-list">${availableSide.map((q) => this.renderQuestCard(q, activeNav)).join('')}</div>`
            : ''
        }
        ${
          lockedSide.length
            ? `<div class="qb-sec-label">LOCKED (NEEDS PREREQUISITE)</div>
               <div class="qb-list">${lockedSide.map((q) => this.renderQuestCard(q, activeNav)).join('')}</div>`
            : ''
        }
      `;
    } else {
      if (!totalDone) {
        this.bodyEl.innerHTML = `<div class="qb-empty">No completed quests yet. Finish an active quest or campus errand to archive it here!</div>`;
        return;
      }

      this.bodyEl.innerHTML = `
        ${
          completedMain.length
            ? `<div class="qb-sec-label">COMPLETED MAIN QUESTS (${completedMain.length})</div>
               <div class="qb-list">${completedMain.map((q) => this.renderQuestCard(q, activeNav)).join('')}</div>`
            : ''
        }
        ${
          completedSide.length
            ? `<div class="qb-sec-label">COMPLETED SIDE QUESTS (${completedSide.length})</div>
               <div class="qb-list">${completedSide.map((q) => this.renderQuestCard(q, activeNav)).join('')}</div>`
            : ''
        }
      `;
    }
  }
}

export const questBookOverlay = new QuestBookOverlay();
