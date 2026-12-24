// Catalog #1: PACKET CHASER (Cyber Pac-Man - Eat ACK Dots & Grab MFA Orbs to Quarantine Info-Stealer Ghosts!)
import { soundManager } from '../../systems/SoundManager.js';

// 13x9 compact LAN maze (# = firewall wall, . = ACK dot, O = Golden MFA Orb, ' ' = open)
const MAZE_TEMPLATE = [
  '#############',
  '#O....#....O#',
  '#.##..#..##.#',
  '#...........#',
  '#.##.#.#.##.#',
  '#...........#',
  '#.##..#..##.#',
  '#O....#....O#',
  '#############'
];

const COLS = 13;
const ROWS = 9;
const TILE = 20;
const OFF_X = 60;
const OFF_Y = 8;

const DIRS = {
  left: { dx: -1, dy: 0 },
  right: { dx: 1, dy: 0 },
  up: { dx: 0, dy: -1 },
  down: { dx: 0, dy: 1 }
};

export class PacketChaserGame {
  constructor() {
    this.reset();
  }

  reset() {
    this.state = 'play';
    this.level = 1;
    this.score = 0;
    this.mfaTimer = 0;
    this.stepTimer = 0;
    this.ghostTimer = 0;
    this.loadLevel();
  }

  loadLevel() {
    this.grid = MAZE_TEMPLATE.map((row) => row.split(''));
    this.player = { c: 6, r: 5, dir: 'right', wantDir: 'right' };
    this.grid[5][6] = ' ';
    this.ghosts = [
      { c: 1, r: 3, dir: 'right', color: '#f43f5e', homeC: 1, homeR: 3 },
      { c: 11, r: 3, dir: 'left', color: '#a78bfa', homeC: 11, homeR: 3 }
    ];
    this.mfaTimer = 0;
  }

  isWall(c, r) {
    if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return true;
    return this.grid[r][c] === '#';
  }

  countDotsLeft() {
    let n = 0;
    for (let r = 0; r < ROWS; r += 1) {
      for (let c = 0; c < COLS; c += 1) {
        if (this.grid[r][c] === '.' || this.grid[r][c] === 'O') n += 1;
      }
    }
    return n;
  }

  render(host) {
    const best = Math.max(host.readScores().chaser || 0, this.score);
    host.bodyEl.innerHTML = `
      <div class="arc-hud-row">
        <span class="js-pac-lvl">PACKET CHASER // LAN LVL ${this.level}</span>
        <span class="js-pac-score">SCORE: ${this.score} | BEST: ${best}</span>
      </div>
      <canvas class="arc-stage-canvas js-pac-cv" width="380" height="196"></canvas>
    `;
    host.footerEl.innerHTML = `
      <button type="button" class="arc-action-btn is-ghost js-back">CABINETS</button>
      <button type="button" class="arc-action-btn js-dir" data-d="left">&lt;</button>
      <button type="button" class="arc-action-btn js-dir" data-d="up">^</button>
      <button type="button" class="arc-action-btn js-dir" data-d="down">v</button>
      <button type="button" class="arc-action-btn js-dir" data-d="right">&gt;</button>
      <button type="button" class="arc-action-btn is-primary js-reset">RESET</button>
    `;

    const canvas = host.bodyEl.querySelector('.js-pac-cv');
    const ctx = canvas.getContext('2d');
    const lvlEl = host.bodyEl.querySelector('.js-pac-lvl');
    const scoreEl = host.bodyEl.querySelector('.js-pac-score');

    const setDir = (d) => {
      if (this.state === 'over') {
        this.reset();
        host.setNotice(null);
      }
      this.player.wantDir = d;
    };

    host.footerEl.querySelector('.js-back').addEventListener('click', () => host.selectGame('lobby'));
    host.footerEl.querySelector('.js-reset').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.reset();
      host.setNotice('Eat all cyan ACK dots! Grab Golden MFA Orbs in the corners to quarantine Info-Stealer ghosts!', true);
    });
    host.footerEl.querySelectorAll('.js-dir').forEach((btn) => {
      btn.addEventListener('click', () => setDir(btn.dataset.d));
    });

    // Swipe support on mobile canvas!
    let sx = 0;
    let sy = 0;
    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      sx = e.clientX;
      sy = e.clientY;
    });
    canvas.addEventListener('pointerup', (e) => {
      const dx = e.clientX - sx;
      const dy = e.clientY - sy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 16) return;
      if (Math.abs(dx) > Math.abs(dy)) setDir(dx > 0 ? 'right' : 'left');
      else setDir(dy > 0 ? 'down' : 'up');
    });

    const onKey = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); setDir('left'); }
      else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); setDir('right'); }
      else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { e.preventDefault(); setDir('up'); }
      else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') { e.preventDefault(); setDir('down'); }
    };
    window.addEventListener('keydown', onKey);
    host.registerCleanup(() => window.removeEventListener('keydown', onKey));

    const checkCollisions = () => {
      for (const g of this.ghosts) {
        if (g.c === this.player.c && g.r === this.player.r) {
          if (this.mfaTimer > 0) {
            soundManager.playSfx('save');
            this.score += 50;
            g.c = g.homeC;
            g.r = g.homeR;
            if (this.score > (host.readScores().chaser || 0)) host.saveScore('chaser', this.score);
            host.setNotice('MFA ORB QUARANTINE (+50)! Info-Stealer ghost bounced back to sandbox!', true);
          } else {
            this.state = 'over';
            soundManager.playSfx('error');
            host.setNotice(
              `Caught by an Info-Stealer Ghost! Final Score: ${this.score}. Tap RESET or swipe to try again!`,
              false
            );
          }
        }
      }
    };

    let lastTs = performance.now();
    const loop = (ts) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      if (this.state === 'play') {
        if (this.mfaTimer > 0) this.mfaTimer = Math.max(0, this.mfaTimer - dt);

        // Move player on crisp retro grid steps
        this.stepTimer += dt;
        const pInterval = 0.175;
        if (this.stepTimer >= pInterval) {
          this.stepTimer -= pInterval;
          const wd = DIRS[this.player.wantDir];
          if (wd && !this.isWall(this.player.c + wd.dx, this.player.r + wd.dy)) {
            this.player.dir = this.player.wantDir;
          }
          const d = DIRS[this.player.dir];
          if (d && !this.isWall(this.player.c + d.dx, this.player.r + d.dy)) {
            this.player.c += d.dx;
            this.player.r += d.dy;
            const cell = this.grid[this.player.r][this.player.c];
            if (cell === '.') {
              this.grid[this.player.r][this.player.c] = ' ';
              this.score += 5;
              soundManager.playSfx('blip');
            } else if (cell === 'O') {
              this.grid[this.player.r][this.player.c] = ' ';
              this.score += 25;
              this.mfaTimer = 5.5;
              soundManager.playSfx('interact');
              host.setNotice('MFA ORB ACTIVE (5s)! Chase the blue Info-Stealer ghosts to quarantine them!', true);
            }
            if (this.score > (host.readScores().chaser || 0)) host.saveScore('chaser', this.score);
          }
          checkCollisions();

          if (this.state === 'play' && this.countDotsLeft() === 0) {
            this.level += 1;
            this.score += 100;
            if (this.score > (host.readScores().chaser || 0)) host.saveScore('chaser', this.score);
            soundManager.playSfx('seal');
            host.setNotice(`LAN MAZE CLEARED (+100)! Advancing to Level ${this.level}!`, true);
            this.loadLevel();
          }
        }

        // Move Info-Stealer ghosts smoothly (slightly slower when scared by MFA Orb!)
        this.ghostTimer += dt;
        const gInterval = this.mfaTimer > 0 ? 0.34 : Math.max(0.18, 0.27 - (this.level - 1) * 0.02);
        if (this.ghostTimer >= gInterval) {
          this.ghostTimer -= gInterval;
          const dirKeys = ['left', 'right', 'up', 'down'];
          const opp = { left: 'right', right: 'left', up: 'down', down: 'up' };
          for (const g of this.ghosts) {
            const valid = dirKeys.filter((k) => {
              const dv = DIRS[k];
              return !this.isWall(g.c + dv.dx, g.r + dv.dy);
            });
            const nonBack = valid.filter((k) => k !== opp[g.dir]);
            const choices = nonBack.length ? nonBack : valid;
            if (choices.length) {
              // Mild chase toward player (or flee when MFA Orb active!)
              choices.sort((a, b) => {
                const da = Math.hypot(g.c + DIRS[a].dx - this.player.c, g.r + DIRS[a].dy - this.player.r);
                const db = Math.hypot(g.c + DIRS[b].dx - this.player.c, g.r + DIRS[b].dy - this.player.r);
                return this.mfaTimer > 0 ? db - da : da - db;
              });
              const pick = Math.random() < 0.65 ? choices[0] : choices[Math.floor(Math.random() * choices.length)];
              g.dir = pick;
              g.c += DIRS[pick].dx;
              g.r += DIRS[pick].dy;
            }
          }
          checkCollisions();
        }
      }

      const curBest = Math.max(host.readScores().chaser || 0, this.score);
      lvlEl.textContent =
        this.mfaTimer > 0
          ? `PACKET CHASER // MFA SHIELD: ${this.mfaTimer.toFixed(1)}s!`
          : `PACKET CHASER // LAN LVL ${this.level}`;
      scoreEl.textContent = `SCORE: ${this.score} | BEST: ${curBest}`;

      // Draw pixel LAN Maze
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = '#050c19';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let r = 0; r < ROWS; r += 1) {
        for (let c = 0; c < COLS; c += 1) {
          const x = OFF_X + c * TILE;
          const y = OFF_Y + r * TILE;
          const ch = this.grid[r][c];
          if (ch === '#') {
            ctx.fillStyle = '#13223b';
            ctx.fillRect(x + 1, y + 1, TILE - 2, TILE - 2);
            ctx.strokeStyle = '#2b4c7e';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(x + 1.5, y + 1.5, TILE - 3, TILE - 3);
          } else if (ch === '.') {
            ctx.fillStyle = '#38bdf8';
            ctx.fillRect(x + 8, y + 8, 4, 4);
          } else if (ch === 'O') {
            const pulse = Math.floor(performance.now() / 220) % 2 === 0;
            ctx.fillStyle = pulse ? '#facc15' : '#4ade80';
            ctx.fillRect(x + 5, y + 5, 10, 10);
            ctx.fillStyle = '#060d19';
            ctx.fillRect(x + 8, y + 8, 4, 4);
          }
        }
      }

      // Draw Cadet Packet Pac-Man
      const px = OFF_X + this.player.c * TILE + 10;
      const py = OFF_Y + this.player.r * TILE + 10;
      ctx.fillStyle = this.mfaTimer > 0 ? '#4ade80' : '#facc15';
      ctx.beginPath();
      const chomp = Math.floor(performance.now() / 130) % 2 === 0 ? 0.22 : 0.06;
      const rot = { right: 0, down: Math.PI / 2, left: Math.PI, up: -Math.PI / 2 }[this.player.dir] || 0;
      ctx.moveTo(px, py);
      ctx.arc(px, py, 8, rot + chomp * Math.PI, rot + (2 - chomp) * Math.PI);
      ctx.closePath();
      ctx.fill();

      // Draw Info-Stealer Ghosts
      for (const g of this.ghosts) {
        const gx = OFF_X + g.c * TILE + 2;
        const gy = OFF_Y + g.r * TILE + 2;
        ctx.fillStyle = this.mfaTimer > 0 ? '#38bdf8' : g.color;
        ctx.fillRect(gx + 2, gy + 2, 12, 13);
        ctx.fillRect(gx + 1, gy + 5, 14, 10);
        // White pixel eyes
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(gx + 4, gy + 5, 3, 4);
        ctx.fillRect(gx + 9, gy + 5, 3, 4);
        ctx.fillStyle = '#060d19';
        ctx.fillRect(gx + 5, gy + 6, 2, 2);
        ctx.fillRect(gx + 10, gy + 6, 2, 2);
      }

      host.rafId = requestAnimationFrame(loop);
    };
    host.rafId = requestAnimationFrame(loop);
  }
}
