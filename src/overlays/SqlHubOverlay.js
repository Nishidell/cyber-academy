// Metro Archives Library SQL Desk + Global Completed SQL Replay Archive
// Clean light/white studio palette, zero border-left CSS, unified pixel fonts, one fixed mobile screen!
import {
  LIBRARY_SQL_QUESTS,
  WORLD_SQL_SIDE_QUESTS,
  ALL_SQL_QUESTS
} from '../data/chapters/sqlHelperQuests.js';
import { ENABLE_QA_QUICK_JUMP } from '../systems/QuestManager.js';
import { soundManager } from '../systems/SoundManager.js';

const HUB_CSS = `
.sqlhub-backdrop,
.sqlhub-backdrop * {
  box-sizing: border-box;
}
.sqlhub-backdrop {
  position: fixed;
  inset: 0;
  z-index: 128;
  background: rgba(15, 23, 42, 0.72);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 10px 12px;
  font-family: var(--font-pixel);
  color: #0f172a;
}
.sqlhub-backdrop.is-open {
  display: flex;
}
.sqlhub-panel {
  width: min(640px, 96vw);
  max-height: 92vh;
  background: #ffffff;
  border: 2px solid #0284c7;
  border-radius: 12px;
  box-shadow: 0 20px 44px rgba(15, 23, 42, 0.45);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.sqlhub-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 12px;
  background: #f1f5f9;
  border-bottom: 1px solid #cbd5e1;
}
.sqlhub-title {
  font-family: var(--font-pixel-head);
  font-size: 11px;
  font-weight: 900;
  color: #0369a1;
  letter-spacing: 0.5px;
}
.sqlhub-head-right {
  display: flex;
  align-items: center;
  gap: 6px;
}
.sqlhub-qa-btn {
  height: 25px;
  font-family: var(--font-pixel);
  font-size: 9.5px;
  font-weight: 800;
  color: #92400e;
  background: #fef3c7;
  border: 1px solid #d97706;
  border-radius: 5px;
  padding: 0 7px;
  cursor: pointer;
}
.sqlhub-qa-btn.is-on {
  color: #0f172a;
  background: #facc15;
  border-color: #ca8a04;
}
.sqlhub-close-btn {
  height: 25px;
  font-family: var(--font-pixel);
  font-size: 10px;
  font-weight: 900;
  color: #b91c1c;
  background: #ffffff;
  border: 1px solid #ef4444;
  border-radius: 5px;
  padding: 0 9px;
  cursor: pointer;
}
.sqlhub-close-btn:hover {
  background: #ef4444;
  color: #ffffff;
}
.sqlhub-sub {
  padding: 7px 12px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  font-size: 10.5px;
  color: #1e293b;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.sqlhub-count {
  font-weight: 900;
  color: #15803d;
  flex-shrink: 0;
}
.sqlhub-list {
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  overflow-y: auto;
  background: #ffffff;
}
.sqlhub-sec-label {
  font-size: 9.5px;
  font-weight: 900;
  color: #0369a1;
  letter-spacing: 0.5px;
  padding-top: 2px;
}
.sqlhub-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background: #f8fafc;
  border: 2px solid #cbd5e1;
  border-radius: 8px;
  padding: 9px 11px;
  text-align: left;
  width: 100%;
  font-family: var(--font-pixel);
  color: #0f172a;
  cursor: pointer;
}
.sqlhub-card:hover:not(:disabled) {
  border-color: #0284c7;
  background: #f0f9ff;
}
.sqlhub-card.is-cleared {
  border-color: #16a34a;
  background: #f0fdf4;
}
.sqlhub-card.is-locked {
  border-color: #e2e8f0;
  background: #f1f5f9;
  opacity: 0.78;
  cursor: not-allowed;
}
.sqlhub-card-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.sqlhub-badge-row {
  display: flex;
  align-items: center;
  gap: 6px;
}
.sqlhub-badge {
  font-size: 8.5px;
  font-weight: 900;
  padding: 1px 6px;
  border-radius: 4px;
  background: #e0f2fe;
  color: #0369a1;
  border: 1px solid #0284c7;
}
.sqlhub-card.is-cleared .sqlhub-badge {
  background: #dcfce7;
  color: #166534;
  border-color: #16a34a;
}
.sqlhub-card.is-locked .sqlhub-badge {
  background: #e2e8f0;
  color: #475569;
  border-color: #94a3b8;
}
.sqlhub-stars {
  font-size: 11px;
  color: #d97706;
  letter-spacing: 1px;
}
.sqlhub-card-title {
  font-size: 12px;
  font-weight: 900;
  color: #0f172a;
}
.sqlhub-card-sub {
  font-size: 10px;
  color: #334155;
}
.sqlhub-cta {
  flex-shrink: 0;
  font-size: 10px;
  font-weight: 900;
  padding: 6px 10px;
  border-radius: 6px;
  border: 1px solid #0284c7;
  background: #0284c7;
  color: #ffffff;
}
.sqlhub-card.is-cleared .sqlhub-cta {
  border-color: #16a34a;
  background: #16a34a;
  color: #ffffff;
}
.sqlhub-card.is-locked .sqlhub-cta {
  border-color: #cbd5e1;
  background: #e2e8f0;
  color: #475569;
}
.sqlhub-discover-note {
  background: #f0f9ff;
  border: 1px solid #bae6fd;
  border-radius: 8px;
  padding: 9px 11px;
  font-size: 10.5px;
  color: #0f172a;
  line-height: 1.4;
}
`;

class SqlHubOverlay {
  constructor() {
    this.initialized = false;
    this.isOpen = false;
    this.qaUnlockAll = false;
    this.backdrop = null;
    this.getState = null;
    this.onLaunchQuest = null;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('sql-hub-overlay-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'sql-hub-overlay-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = HUB_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'sqlhub-backdrop';
    document.body.appendChild(this.backdrop);

    window.addEventListener('keydown', (e) => {
      if (this.isOpen && e.key === 'Escape') {
        e.preventDefault();
        soundManager.playSfx('tap');
        this.close();
      }
    });
  }

  open({ getState, onLaunchQuest }) {
    this.init();
    this.getState = getState;
    this.onLaunchQuest = onLaunchQuest;
    this.isOpen = true;
    this.backdrop.classList.add('is-open');
    this.render();
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.backdrop?.classList.remove('is-open');
  }

  renderCard(id, flags, starsMap, { forceReplayOnly = false } = {}) {
    const q = ALL_SQL_QUESTS[id];
    const cleared = Boolean(flags[q.flagKey]);
    const prereqMet = forceReplayOnly
      ? cleared || this.qaUnlockAll
      : !q.prereqFlag || Boolean(flags[q.prereqFlag]) || this.qaUnlockAll;
    const stars = cleared ? Math.max(1, Math.min(3, starsMap[q.starKey] || 3)) : 0;
    const starStr = cleared ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '';
    const cls = cleared ? 'is-cleared' : prereqMet ? '' : 'is-locked';
    const ctaText = cleared ? 'REPLAY' : prereqMet ? 'START ->' : 'VISIT SITE';
    const subText = cleared
      ? `${q.locationLabel} | ${q.subtitle}`
      : prereqMet
        ? q.subtitle
        : forceReplayOnly
          ? `Discover & complete inside ${q.locationLabel} to unlock replay here!`
          : `LOCKED: ${q.prereqLabel} first!`;

    return `
      <button type="button" class="sqlhub-card ${cls} js-hub-quest" data-qid="${id}" ${
        prereqMet ? '' : 'disabled'
      }>
        <div class="sqlhub-card-info">
          <div class="sqlhub-badge-row">
            <span class="sqlhub-badge">${q.badge}</span>
            ${starStr ? `<span class="sqlhub-stars">${starStr}</span>` : ''}
          </div>
          <div class="sqlhub-card-title">${q.shortTitle}</div>
          <div class="sqlhub-card-sub">${subText}</div>
        </div>
        <span class="sqlhub-cta">${ctaText}</span>
      </button>
    `;
  }

  render() {
    const state = this.getState ? this.getState() : { storyFlags: {}, masteryStars: {} };
    const flags = state.storyFlags || {};
    const starsMap = state.masteryStars || {};

    const allActiveIds = [...LIBRARY_SQL_QUESTS, ...WORLD_SQL_SIDE_QUESTS];
    const clearedCount = allActiveIds.filter((id) => Boolean(flags[ALL_SQL_QUESTS[id].flagKey])).length;

    const libHtml = LIBRARY_SQL_QUESTS.map((id) => this.renderCard(id, flags, starsMap)).join('');

    const clearedWorldIds = WORLD_SQL_SIDE_QUESTS.filter(
      (id) => Boolean(flags[ALL_SQL_QUESTS[id].flagKey]) || this.qaUnlockAll
    );

    const replayHtml =
      clearedWorldIds.length > 0
        ? clearedWorldIds
            .map((id) => this.renderCard(id, flags, starsMap, { forceReplayOnly: true }))
            .join('')
        : `
          <div class="sqlhub-discover-note">
            <strong>No completed off-site SQL errands archived yet!</strong><br/>
            After clearing SQL 101, visit <strong>Byte Mart 24H</strong> (West Street) or ride the Route 44 Bus to <strong>Harbor Side Post Office</strong>. Every neighborhood SQL quest you finish across the world unlocks right here for 1-tap replay!
          </div>
        `;

    this.backdrop.innerHTML = `
      <div class="sqlhub-panel" role="dialog" aria-modal="true" aria-label="Metro Archives Library SQL PC">
        <div class="sqlhub-head">
          <div class="sqlhub-title">METRO ARCHIVES // LIBRARY SQL &amp; REPLAY ARCHIVE</div>
          <div class="sqlhub-head-right">
            ${
              ENABLE_QA_QUICK_JUMP
                ? `<button type="button" class="sqlhub-qa-btn ${
                    this.qaUnlockAll ? 'is-on' : ''
                  } js-hub-qa">${this.qaUnlockAll ? 'QA: ALL OPEN' : 'QA: UNLOCK'}</button>`
                : ''
            }
            <button type="button" class="sqlhub-close-btn js-hub-close">EXIT [X]</button>
          </div>
        </div>
        <div class="sqlhub-sub">
          <span>Complete Library SQL quests here, and replay any finished neighborhood SQL errand from across the world!</span>
          <span class="sqlhub-count">${clearedCount} / ${allActiveIds.length} DONE</span>
        </div>
        <div class="sqlhub-list">
          <div class="sqlhub-sec-label">THIS BUILDING // METRO ARCHIVES LIBRARY QUESTS</div>
          ${libHtml}
          <div class="sqlhub-sec-label">WORLD SQL REPLAY ARCHIVE // COMPLETED NEIGHBORHOOD ERRANDS</div>
          ${replayHtml}
        </div>
      </div>
    `;

    this.backdrop.querySelector('.js-hub-close').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
    });

    const qaBtn = this.backdrop.querySelector('.js-hub-qa');
    if (qaBtn) {
      qaBtn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.qaUnlockAll = !this.qaUnlockAll;
        this.render();
      });
    }

    this.backdrop.querySelectorAll('.js-hub-quest').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        soundManager.playSfx('interact');
        this.close();
        if (typeof this.onLaunchQuest === 'function') {
          this.onLaunchQuest(qid);
        }
      });
    });
  }
}

export const sqlHubOverlay = new SqlHubOverlay();
