// Catalog #22: LOG SWEEPER (Cyber Minesweeper - Reveal Safe Nodes & Flag Hidden Logic Bombs!)
import { soundManager } from '../../systems/SoundManager.js';

const GRID = 7;
const BOMBS = 8;

const NUM_COLORS = {
  1: '#38bdf8',
  2: '#4ade80',
  3: '#facc15',
  4: '#fb923c',
  5: '#f87171',
  6: '#e879f9'
};

export class LogSweeperGame {
  constructor() {
    this.reset();
  }

  reset() {
    this.cells = Array.from({ length: GRID * GRID }, () => ({
      bomb: false,
      open: false,
      flag: false,
      adj: 0
    }));
    this.placed = false;
    this.flagMode = false;
    this.over = false;
    this.won = false;
  }

  placeBombs(safeIdx) {
    const forbidden = new Set([safeIdx]);
    const sr = Math.floor(safeIdx / GRID);
    const sc = safeIdx % GRID;
    // Guarantee the first tap and its immediate neighbors are safe for an instant smooth opening!
    for (let dr = -1; dr <= 1; dr += 1) {
      for (let dc = -1; dc <= 1; dc += 1) {
        const nr = sr + dr;
        const nc = sc + dc;
        if (nr >= 0 && nr < GRID && nc >= 0 && nc < GRID) {
          forbidden.add(nr * GRID + nc);
        }
      }
    }

    let left = BOMBS;
    while (left > 0) {
      const idx = Math.floor(Math.random() * this.cells.length);
      if (forbidden.has(idx) || this.cells[idx].bomb) continue;
      this.cells[idx].bomb = true;
      left -= 1;
    }

    for (let r = 0; r < GRID; r += 1) {
      for (let c = 0; c < GRID; c += 1) {
        const i = r * GRID + c;
        let count = 0;
        for (let dr = -1; dr <= 1; dr += 1) {
          for (let dc = -1; dc <= 1; dc += 1) {
            if (!dr && !dc) continue;
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < GRID && nc >= 0 && nc < GRID && this.cells[nr * GRID + nc].bomb) {
              count += 1;
            }
          }
        }
        this.cells[i].adj = count;
      }
    }
    this.placed = true;
  }

  reveal(idx) {
    const cell = this.cells[idx];
    if (!cell || cell.open || cell.flag) return;
    cell.open = true;
    if (cell.adj === 0 && !cell.bomb) {
      const r = Math.floor(idx / GRID);
      const c = idx % GRID;
      for (let dr = -1; dr <= 1; dr += 1) {
        for (let dc = -1; dc <= 1; dc += 1) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < GRID && nc >= 0 && nc < GRID) {
            const ni = nr * GRID + nc;
            if (!this.cells[ni].open && !this.cells[ni].bomb) {
              this.reveal(ni);
            }
          }
        }
      }
    }
  }

  render(host) {
    const flagsUsed = this.cells.filter((c) => c.flag).length;
    const wins = host.readScores().sweeper || 0;

    let gridHtml = '';
    for (let i = 0; i < this.cells.length; i += 1) {
      const c = this.cells[i];
      let cls = 'swp-cell';
      let content = '';
      let style = '';
      if (c.open) {
        if (c.bomb) {
          cls += ' is-bomb';
          content = '!';
        } else {
          cls += ' is-open';
          content = c.adj > 0 ? String(c.adj) : '';
          if (c.adj > 0) style = `color:${NUM_COLORS[c.adj] || '#f8fafc'};`;
        }
      } else if (c.flag) {
        cls += ' is-flag';
        content = 'F';
      }
      gridHtml += `<button type="button" class="${cls}" style="${style}" data-i="${i}">${content}</button>`;
    }

    host.bodyEl.innerHTML = `
      <div class="arc-hud-row">
        <span>LOG SWEEPER // BOMBS: ${Math.max(0, BOMBS - flagsUsed)}</span>
        <span>CLEARS: ${wins}</span>
      </div>
      <div class="swp-grid">${gridHtml}</div>
    `;

    host.footerEl.innerHTML = `
      <button type="button" class="arc-action-btn is-ghost js-back">CABINETS</button>
      <button type="button" class="arc-action-btn ${this.flagMode ? 'is-warn' : ''} js-mode">
        MODE: ${this.flagMode ? 'FLAG [F]' : 'SCAN [SAFE]'}
      </button>
      <button type="button" class="arc-action-btn is-primary js-reset">NEW GRID</button>
    `;

    const tapCell = (idx, forceFlag = false) => {
      if (this.over) return;
      const cell = this.cells[idx];
      if (!cell || cell.open) return;

      const useFlag = forceFlag || this.flagMode;
      if (useFlag) {
        soundManager.playSfx('tap');
        cell.flag = !cell.flag;
        host.render();
        return;
      }

      if (cell.flag) return;
      if (!this.placed) this.placeBombs(idx);

      if (cell.bomb) {
        this.over = true;
        this.cells.forEach((x) => {
          if (x.bomb) x.open = true;
        });
        soundManager.playSfx('error');
        host.setNotice(
          'BOOM! Triggered a hidden Logic Bomb! Numbers show how many bombs touch that server tile - toggle FLAG mode to mark suspects!',
          false
        );
        host.render();
        return;
      }

      soundManager.playSfx('tap');
      this.reveal(idx);

      const safeLeft = this.cells.filter((x) => !x.bomb && !x.open).length;
      if (safeLeft === 0) {
        this.over = true;
        this.won = true;
        this.cells.forEach((x) => {
          if (x.bomb) x.flag = true;
        });
        soundManager.playSfx('save');
        host.saveScore('sweeper', (host.readScores().sweeper || 0) + 1);
        host.setNotice(
          'SERVER GRID CLEAN! All 8 Logic Bombs isolated without detonating a single node! Tap NEW GRID for another round!',
          true
        );
      }
      host.render();
    };

    host.bodyEl.querySelectorAll('.swp-cell').forEach((btn) => {
      const idx = Number(btn.dataset.i);
      btn.addEventListener('click', () => tapCell(idx, false));
      btn.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        tapCell(idx, true);
      });
    });

    host.footerEl.querySelector('.js-back').addEventListener('click', () => host.selectGame('lobby'));
    host.footerEl.querySelector('.js-mode').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.flagMode = !this.flagMode;
      host.render();
    });
    host.footerEl.querySelector('.js-reset').addEventListener('click', () => {
      soundManager.playSfx('interact');
      this.reset();
      host.setNotice('Fresh 7x7 server grid armed with 8 Logic Bombs. Your first SCAN tap is always safe!', true);
      host.render();
    });
  }
}
