// Route 44 Coastal Bus Stop Transit Selector Overlay
// Color-matched directly to the West Street Teal & Ocean-Blue Campus Express Bus (veh_bus_left_drive.png)
import { soundManager } from '../systems/SoundManager.js';

export const BUS_STOPS = [
  {
    id: 'west_street',
    code: 'STOP 01',
    name: 'UNIVERSITY WEST STREET',
    subtitle: 'Campus Transit Hub | Metro Archives, Cyber Expo & Byte Mart 24H',
    mapKey: 'west_street',
    spawnName: 'from_bus'
  },
  {
    id: 'harbor_side',
    code: 'STOP 02',
    name: 'HARBOR SIDE & BEACH PROMENADE',
    subtitle: 'Coastal Town | Post Office, Police Precinct, West Pier & Lighthouse',
    mapKey: 'harbor_side',
    spawnName: 'from_bus'
  }
];

const BUS_OVERLAY_CSS = `
.bus-backdrop,
.bus-backdrop * {
  box-sizing: border-box;
}
.bus-backdrop {
  position: fixed;
  inset: 0;
  z-index: 126;
  background: rgba(12, 22, 34, 0.78);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 12px;
  font-family: var(--font-pixel);
  color: #f0f9ff;
}
.bus-backdrop.is-open {
  display: flex;
}
/* Bus Chassis Shell matching veh_bus_left_drive.png:
   Roof: #6cc2c7 (seafoam teal), Body: #4882a6 / #3b6f93 (ocean slate blue),
   Stripe: #e8f4fa (crisp white), Trim/Outline: #1e2f46 (deep steel navy) */
.bus-shell {
  width: min(540px, 95vw);
  max-height: 90vh;
  background: #3b6f93;
  border: 4px solid #1e2f46;
  border-radius: 14px;
  box-shadow:
    inset 0 2px 0 #7dd3d8,
    0 16px 34px rgba(5, 12, 22, 0.85);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.bus-roof {
  background: #6cc2c7;
  border-bottom: 3px solid #1e2f46;
  padding: 9px 13px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.bus-roof-left {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
}
.bus-route-badge {
  background: #1e2f46;
  color: #7dd3d8;
  border: 2px solid #e8f4fa;
  border-radius: 6px;
  padding: 2px 8px;
  font-family: var(--font-pixel-head);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.5px;
  white-space: nowrap;
}
.bus-title {
  font-family: var(--font-pixel-head);
  font-size: 11.5px;
  font-weight: 700;
  color: #102438;
  letter-spacing: 0.4px;
  text-shadow: 0 1px 0 rgba(232, 244, 250, 0.75);
}
.bus-close-btn {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 2px solid #1e2f46;
  background: #e8f4fa;
  color: #1e2f46;
  font-family: var(--font-pixel-head);
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.bus-close-btn:hover {
  background: #ffffff;
}
.bus-close-btn:active {
  transform: translateY(1px);
}
/* Signature Crisp White Horizontal Racing Stripe from the Bus Sprite */
.bus-stripe {
  height: 6px;
  background: #e8f4fa;
  border-bottom: 2px solid #264863;
  flex-shrink: 0;
}
.bus-body {
  background: linear-gradient(180deg, #4882a6 0%, #356485 100%);
  padding: 12px 13px;
  display: flex;
  flex-direction: column;
  gap: 9px;
  overflow-y: auto;
}
.bus-intro {
  background: #23435c;
  border: 2px solid #1e2f46;
  border-radius: 8px;
  padding: 8px 10px;
  font-size: 10.5px;
  line-height: 1.38;
  color: #e8f4fa;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.bus-intro-pill {
  font-family: var(--font-code);
  font-size: 8.5px;
  font-weight: 800;
  color: #102438;
  background: #7dd3d8;
  border-radius: 4px;
  padding: 2px 7px;
  white-space: nowrap;
  flex-shrink: 0;
}
/* Window-Pane Destination Cards */
.bus-stops {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.bus-stop-card {
  background: #dceef8;
  border: 3px solid #1e2f46;
  border-radius: 9px;
  padding: 9px 11px;
  color: #102438;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  box-shadow: inset 0 2px 0 #ffffff;
}
.bus-stop-card.is-here {
  background: #b8dce8;
  border-color: #1e2f46;
}
.bus-stop-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
}
.bus-stop-code {
  font-family: var(--font-code);
  font-size: 8.5px;
  font-weight: 800;
  color: #2b5a7a;
  letter-spacing: 0.4px;
}
.bus-stop-name {
  font-family: var(--font-pixel-head);
  font-size: 10.5px;
  font-weight: 700;
  color: #102438;
  line-height: 1.25;
}
.bus-stop-sub {
  font-size: 10px;
  font-weight: 600;
  color: #23435c;
  line-height: 1.3;
}
.bus-go-btn {
  flex-shrink: 0;
  font-family: var(--font-pixel-head);
  font-size: 9px;
  font-weight: 700;
  padding: 7px 12px;
  border-radius: 7px;
  border: 2px solid #102438;
  background: #6cc2c7;
  color: #0b2233;
  box-shadow: 0 3px 0 #1e2f46;
  cursor: pointer;
  white-space: nowrap;
}
.bus-go-btn:hover {
  background: #84d6db;
}
.bus-go-btn:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 #1e2f46;
}
.bus-here-tag {
  flex-shrink: 0;
  font-family: var(--font-pixel-head);
  font-size: 8.2px;
  font-weight: 700;
  padding: 5px 9px;
  border-radius: 6px;
  border: 2px solid #2b5a7a;
  background: #e8f4fa;
  color: #23435c;
  white-space: nowrap;
}
.bus-soon-tag {
  flex-shrink: 0;
  font-family: var(--font-pixel-head);
  font-size: 8.2px;
  font-weight: 700;
  padding: 5px 9px;
  border-radius: 6px;
  border: 2px solid #1e2f46;
  background: #23435c;
  color: #7dd3d8;
  white-space: nowrap;
}
/* Bottom Dark Bumper Strip */
.bus-footer {
  background: #1e2f46;
  border-top: 2px solid #6cc2c7;
  padding: 8px 13px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.bus-foot-note {
  font-size: 9.5px;
  color: #b8dce8;
}
.bus-cancel-btn {
  font-family: var(--font-pixel-head);
  font-size: 9px;
  font-weight: 700;
  padding: 5px 12px;
  border-radius: 6px;
  border: 2px solid #6cc2c7;
  background: #2b506e;
  color: #e8f4fa;
  cursor: pointer;
}
.bus-cancel-btn:hover {
  background: #386588;
}
@media (max-height: 520px) {
  .bus-shell { width: min(580px, 96vw); }
  .bus-roof { padding: 6px 10px; }
  .bus-body { padding: 8px 10px; gap: 6px; }
  .bus-intro { padding: 6px 8px; font-size: 9.5px; }
  .bus-stop-card { padding: 7px 9px; }
  .bus-stop-name { font-size: 9.5px; }
  .bus-stop-sub { font-size: 9px; }
  .bus-footer { padding: 6px 10px; }
}
`;

class BusStopOverlay {
  constructor() {
    this.isOpen = false;
    this.initialized = false;
    this.openedAt = 0;
    this.backdropDown = false;
    this.currentMap = 'west_street';
    this.onBoard = null;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('bus-stop-overlay-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'bus-stop-overlay-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = BUS_OVERLAY_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'bus-backdrop';
    this.backdrop.innerHTML = `
      <div class="bus-shell" role="dialog" aria-modal="true" aria-label="Route 44 Bus Transit">
        <div class="bus-roof">
          <div class="bus-roof-left">
            <span class="bus-route-badge">ROUTE 44</span>
            <span class="bus-title">COASTAL EXPRESS BUS</span>
          </div>
          <button type="button" class="bus-close-btn js-bus-close" aria-label="Close Bus Schedule">X</button>
        </div>
        <div class="bus-stripe" aria-hidden="true"></div>
        <div class="bus-body js-bus-body"></div>
        <div class="bus-footer">
          <span class="bus-foot-note">Free Cadet Pass | Tap a stop to board</span>
          <button type="button" class="bus-cancel-btn js-bus-cancel">STEP BACK</button>
        </div>
      </div>
    `;
    document.body.appendChild(this.backdrop);

    this.bodyEl = this.backdrop.querySelector('.js-bus-body');

    const closePanel = () => {
      soundManager.playSfx('tap');
      this.close();
    };
    this.backdrop.querySelector('.js-bus-close').addEventListener('click', closePanel);
    this.backdrop.querySelector('.js-bus-cancel').addEventListener('click', closePanel);

    this.backdrop.addEventListener('pointerdown', (e) => {
      this.backdropDown = e.target === this.backdrop;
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
        closePanel();
      }
    });
  }

  open({ currentMap = 'west_street', onBoard = null } = {}) {
    this.init();
    this.currentMap = currentMap;
    this.onBoard = onBoard;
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

  render() {
    const cardsHtml = BUS_STOPS.map((stop) => {
      const isHere = stop.mapKey === this.currentMap;
      return `
        <div class="bus-stop-card ${isHere ? 'is-here' : ''}">
          <div class="bus-stop-info">
            <span class="bus-stop-code">${stop.code}</span>
            <div class="bus-stop-name">${stop.name}</div>
            <div class="bus-stop-sub">${stop.subtitle}</div>
          </div>
          ${
            isHere
              ? '<span class="bus-here-tag">YOU ARE HERE</span>'
              : stop.comingSoon
                ? '<span class="bus-soon-tag">COMING SOON</span>'
                : `<button type="button" class="bus-go-btn js-bus-go" data-map="${stop.mapKey}" data-spawn="${stop.spawnName}">BOARD BUS -&gt;</button>`
          }
        </div>
      `;
    }).join('');

    this.bodyEl.innerHTML = `
      <div class="bus-intro">
        <span>Where would you like Route 44 Coastal Express to take you?</span>
        <span class="bus-intro-pill">BUS ONLY</span>
      </div>
      <div class="bus-stops">${cardsHtml}</div>
    `;

    this.bodyEl.querySelectorAll('.js-bus-go').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetMap = btn.dataset.map;
        const targetSpawn = btn.dataset.spawn || 'from_bus';
        soundManager.playSfx('door');
        const cb = this.onBoard;
        this.close();
        if (typeof cb === 'function') cb(targetMap, targetSpawn);
      });
    });
  }
}

export const busStopOverlay = new BusStopOverlay();
