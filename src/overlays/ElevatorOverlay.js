// Pokemon-Style University Elevator Floor Picker Overlay (1F / 2F / 3F)
// Uniform steel-and-navy console styling (zero left-border stripes) + mobile ghost-click guard
import { soundManager } from '../systems/SoundManager.js';

const ELEVATOR_CSS = `
.elv-backdrop,
.elv-backdrop * {
  box-sizing: border-box;
}
.elv-backdrop {
  position: fixed;
  inset: 0;
  z-index: 132;
  background: rgba(4, 8, 16, 0.88);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 12px;
  font-family: var(--font-pixel);
  color: #ffffff;
}
.elv-backdrop.is-open {
  display: flex;
}
.elv-panel {
  width: min(350px, 94vw);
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
.elv-screen {
  background: #060d19;
  border: 2px solid #2b4c7e;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.elv-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 10px;
  background: #0f172a;
  border-bottom: 1px solid #2b4c7e;
}
.elv-title {
  font-size: 10.5px;
  font-weight: 900;
  color: #38bdf8;
  letter-spacing: 0.6px;
}
.elv-close {
  height: 24px;
  font-family: var(--font-pixel);
  font-size: 9.5px;
  font-weight: 900;
  color: #f8fafc;
  background: #060d19;
  border: 1px solid #ef4444;
  border-radius: 5px;
  padding: 0 8px;
  cursor: pointer;
}
.elv-close:hover {
  background: #ef4444;
  color: #060d19;
}
.elv-inner {
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.elv-led-screen {
  background: #0b1426;
  border: 1px solid #2b4c7e;
  border-radius: 7px;
  padding: 8px 11px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.elv-led-lbl {
  font-size: 9px;
  color: #f1f5f9;
  font-weight: 900;
}
.elv-led-num {
  font-size: 18px;
  font-weight: 900;
  color: #4ade80;
  letter-spacing: 1.5px;
  text-shadow: 0 0 8px rgba(74, 222, 128, 0.55);
}
.elv-floors {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.elv-floor-btn {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  text-align: left;
  font-family: var(--font-pixel);
  background: #13223b;
  border: 1px solid #2b4c7e;
  border-radius: 8px;
  padding: 9px 10px;
  cursor: pointer;
  color: #f8fafc;
}
.elv-floor-btn:hover:not(:disabled) {
  background: #1a3052;
  border-color: #38bdf8;
}
.elv-floor-btn.is-current {
  background: rgba(6, 78, 59, 0.42);
  border: 2px solid #4ade80;
  cursor: default;
}
.elv-circle {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #0f172a;
  border: 2px solid #38bdf8;
  color: #e0f2fe;
  font-size: 11px;
  font-weight: 900;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.elv-floor-btn.is-current .elv-circle {
  background: #16a34a;
  border-color: #86efac;
  color: #ffffff;
}
.elv-f-name {
  font-size: 11px;
  font-weight: 900;
  color: #f8fafc;
}
.elv-f-desc {
  font-size: 9px;
  color: #f1f5f9;
  margin-top: 2px;
}
.elv-here-tag {
  margin-left: auto;
  font-size: 8.5px;
  font-weight: 900;
  color: #4ade80;
  flex-shrink: 0;
}
.elv-chin {
  display: flex;
  justify-content: space-between;
  padding: 5px 6px 0;
  font-size: 8.5px;
  font-weight: 700;
  color: #f1f5f9;
  letter-spacing: 0.8px;
}
`;

export const ACADEMIC_FLOORS = [
  {
    code: '3F',
    mapKey: 'academic_3f',
    name: "Dean's Command & Trophies",
    desc: 'Blue Shield Hall of Fame, Network Radar & Quad View'
  },
  {
    code: '2F',
    mapKey: 'academic_2f',
    name: 'Cyber Lab & Student Office',
    desc: 'Office Server Side-Quest, Tech Club & Study Desks'
  },
  {
    code: '1F',
    mapKey: 'orientation_hall',
    name: 'Orientation Hall (Dept 1)',
    desc: 'Lobby, Event Viewer Terminal & Exit to Campus Quad'
  }
];

class ElevatorOverlay {
  constructor() {
    this.isOpen = false;
    this.initialized = false;
    this.openedAt = 0;
    this.backdropDown = false;
    this.currentMap = 'orientation_hall';
    this.floors = ACADEMIC_FLOORS;
    this.buildingTitle = 'MAIN ACADEMIC HALL';
    this.onSelectFloor = null;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('elevator-overlay-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'elevator-overlay-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = ELEVATOR_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'elv-backdrop';
    this.backdrop.innerHTML = `
      <div class="elv-panel" role="dialog" aria-modal="true" aria-label="Elevator Floor Selector">
        <div class="elv-screen">
          <div class="elv-head">
            <span class="elv-title js-elv-title">MAIN ACADEMIC HALL // ELEVATOR</span>
            <button type="button" class="elv-close">EXIT [X]</button>
          </div>
          <div class="elv-inner">
            <div class="elv-led-screen">
              <span class="elv-led-lbl">CURRENT FLOOR</span>
              <span class="elv-led-num js-elv-led">1F</span>
            </div>
            <div class="elv-floors js-elv-floors"></div>
          </div>
        </div>
        <div class="elv-chin">
          <span>CAMPUS LIFT // ACCESS VERIFIED</span>
          <span style="color:#4ade80;">READY</span>
        </div>
      </div>
    `;
    document.body.appendChild(this.backdrop);

    this.titleEl = this.backdrop.querySelector('.js-elv-title');
    this.ledEl = this.backdrop.querySelector('.js-elv-led');
    this.floorsEl = this.backdrop.querySelector('.js-elv-floors');

    this.backdrop.querySelector('.elv-close').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
    });
    this.backdrop.addEventListener('pointerdown', (e) => {
      this.backdropDown = e.target === this.backdrop;
    });
    this.backdrop.addEventListener('click', (e) => {
      if (
        this.backdropDown &&
        e.target === this.backdrop &&
        performance.now() - this.openedAt > 380
      ) {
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

  open({ buildingTitle = 'MAIN ACADEMIC HALL', currentMap, floors = ACADEMIC_FLOORS, onSelectFloor }) {
    this.init();
    this.buildingTitle = buildingTitle;
    this.currentMap = currentMap;
    this.floors = floors;
    this.onSelectFloor = onSelectFloor;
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
    this.titleEl.textContent = `${this.buildingTitle} // ELEVATOR`;
    const active = this.floors.find((f) => f.mapKey === this.currentMap) || this.floors[this.floors.length - 1];
    this.ledEl.textContent = active.code;

    this.floorsEl.innerHTML = '';
    for (const fl of this.floors) {
      const isCurrent = fl.mapKey === this.currentMap;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `elv-floor-btn ${isCurrent ? 'is-current' : ''}`;
      btn.disabled = isCurrent;
      btn.innerHTML = `
        <span class="elv-circle">${fl.code}</span>
        <div>
          <div class="elv-f-name">${fl.name}</div>
          <div class="elv-f-desc">${fl.desc}</div>
        </div>
        ${isCurrent ? '<span class="elv-here-tag">HERE</span>' : ''}
      `;
      if (!isCurrent) {
        btn.addEventListener('click', () => {
          soundManager.playSfx('chime');
          this.close();
          if (typeof this.onSelectFloor === 'function') {
            this.onSelectFloor(fl.mapKey, 'from_elevator');
          }
        });
      }
      this.floorsEl.appendChild(btn);
    }
  }
}

export const elevatorOverlay = new ElevatorOverlay();
