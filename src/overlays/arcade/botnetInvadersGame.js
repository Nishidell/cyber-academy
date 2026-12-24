// Catalog #2: BOTNET INVADERS (Cyber Space Invaders - Shoot SYN-Flood Waves Before Buffer Overflow!)
import { soundManager } from '../../systems/SoundManager.js';

export class BotnetInvadersGame {
  constructor() {
    this.reset();
  }

  reset() {
    this.state = 'play'; // 'play' | 'over'
    this.wave = 1;
    this.score = 0;
    this.lives = 3;
    this.turretX = 190;
    this.moveLeft = false;
    this.moveRight = false;
    this.fireCd = 0;
    this.enemyFireCd = 0.85;
    this.bullets = [];
    this.enemyShots = [];
    this.particles = [];
    this.dir = 1;
    this.spawnWave(1);
    this.lastTs = performance.now();
  }

  spawnWave(waveNum) {
    this.invaders = [];
    const rows = 3;
    const cols = 7;
    const labels = ['SYN', 'BOT', 'ACK'];
    const colors = ['#f43f5e', '#fb923c', '#a78bfa'];
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        this.invaders.push({
          x: 52 + c * 42,
          y: 26 + r * 24,
          w: 28,
          h: 15,
          label: labels[r],
          color: colors[r],
          alive: true
        });
      }
    }
    this.marchSpeed = 24 + (waveNum - 1) * 7;
    this.dir = 1;
  }

  burst(x, y, color) {
    for (let i = 0; i < 8; i += 1) {
      const a = (Math.PI * 2 * i) / 8;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * (35 + Math.random() * 45),
        vy: Math.sin(a) * (35 + Math.random() * 45),
        life: 0.32,
        color
      });
    }
  }

  render(host) {
    const best = Math.max(host.readScores().invaders || 0, this.score);
    host.bodyEl.innerHTML = `
      <div class="arc-hud-row">
        <span class="js-inv-wave">BOTNET INVADERS // WAVE ${this.wave} | SHIELD: ${this.lives}</span>
        <span class="js-inv-score">SCORE: ${this.score} | BEST: ${best}</span>
      </div>
      <canvas class="arc-stage-canvas js-inv-cv" width="380" height="196"></canvas>
    `;
    host.footerEl.innerHTML = `
      <button type="button" class="arc-action-btn is-ghost js-back">CABINETS</button>
      <button type="button" class="arc-action-btn js-left">&lt;-- LEFT</button>
      <button type="button" class="arc-action-btn is-primary js-fire">FIRE PATCH</button>
      <button type="button" class="arc-action-btn js-right">RIGHT --&gt;</button>
    `;

    const canvas = host.bodyEl.querySelector('.js-inv-cv');
    const ctx = canvas.getContext('2d');
    const waveEl = host.bodyEl.querySelector('.js-inv-wave');
    const scoreEl = host.bodyEl.querySelector('.js-inv-score');
    const fireBtn = host.footerEl.querySelector('.js-fire');

    const shoot = () => {
      if (this.state === 'over') {
        this.reset();
        host.setNotice(null);
        soundManager.playSfx('interact');
        return;
      }
      if (this.fireCd > 0) return;
      this.fireCd = 0.24;
      this.bullets.push({ x: this.turretX, y: 168 });
      soundManager.playSfx('tap');
    };

    const bindHold = (el, side) => {
      const setFlag = (v) => {
        if (side === 'left') this.moveLeft = v;
        else this.moveRight = v;
      };
      el.addEventListener('pointerdown', (e) => { e.preventDefault(); setFlag(true); });
      el.addEventListener('pointerup', () => setFlag(false));
      el.addEventListener('pointerleave', () => setFlag(false));
      el.addEventListener('pointercancel', () => setFlag(false));
    };
    bindHold(host.footerEl.querySelector('.js-left'), 'left');
    bindHold(host.footerEl.querySelector('.js-right'), 'right');
    fireBtn.addEventListener('click', shoot);
    host.footerEl.querySelector('.js-back').addEventListener('click', () => host.selectGame('lobby'));

    // Direct touch/drag aiming right on canvas!
    let dragging = false;
    const aimAt = (e) => {
      const rect = canvas.getBoundingClientRect();
      const rx = ((e.clientX - rect.left) / rect.width) * canvas.width;
      this.turretX = Math.max(22, Math.min(canvas.width - 22, rx));
    };
    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      dragging = true;
      aimAt(e);
      shoot();
    });
    canvas.addEventListener('pointermove', (e) => {
      if (dragging) aimAt(e);
    });
    canvas.addEventListener('pointerup', () => { dragging = false; });
    canvas.addEventListener('pointercancel', () => { dragging = false; });

    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); this.moveLeft = true; }
      else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); this.moveRight = true; }
      else if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { e.preventDefault(); shoot(); }
    };
    const onKeyUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') this.moveLeft = false;
      else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') this.moveRight = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    host.registerCleanup(() => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    });

    this.lastTs = performance.now();
    const loop = (ts) => {
      const dt = Math.min(0.04, (ts - this.lastTs) / 1000);
      this.lastTs = ts;
      const W = canvas.width;
      const H = canvas.height;

      if (this.state === 'play') {
        if (this.moveLeft) this.turretX = Math.max(22, this.turretX - 165 * dt);
        if (this.moveRight) this.turretX = Math.min(W - 22, this.turretX + 165 * dt);
        if (this.fireCd > 0) this.fireCd -= dt;

        // Auto-pulse while dragging on mobile for super snappy action!
        if (dragging && this.fireCd <= 0) shoot();

        // Move invaders horizontally & step down at edges
        let hitEdge = false;
        const aliveList = this.invaders.filter((v) => v.alive);
        for (const inv of aliveList) {
          inv.x += this.dir * this.marchSpeed * dt;
          if (inv.x < 18 || inv.x + inv.w > W - 18) hitEdge = true;
        }
        if (hitEdge) {
          this.dir *= -1;
          for (const inv of aliveList) {
            inv.y += 10;
            if (inv.y + inv.h >= 162) {
              this.state = 'over';
              soundManager.playSfx('error');
              host.setNotice(
                `SYN-Flood overran the server buffer! Final Score: ${this.score} (Wave ${this.wave}). Tap PLAY AGAIN!`,
                false
              );
            }
          }
        }

        // Invader SYN shots
        this.enemyFireCd -= dt;
        if (this.enemyFireCd <= 0 && aliveList.length) {
          const shooter = aliveList[Math.floor(Math.random() * aliveList.length)];
          this.enemyShots.push({ x: shooter.x + shooter.w / 2, y: shooter.y + shooter.h });
          this.enemyFireCd = Math.max(0.45, 1.05 - this.wave * 0.08);
        }

        // Update player patch bolts
        for (let i = this.bullets.length - 1; i >= 0; i -= 1) {
          const b = this.bullets[i];
          b.y -= 250 * dt;
          if (b.y < -8) { this.bullets.splice(i, 1); continue; }
          let hit = false;
          for (const inv of aliveList) {
            if (b.x >= inv.x && b.x <= inv.x + inv.w && b.y >= inv.y && b.y <= inv.y + inv.h) {
              inv.alive = false;
              hit = true;
              this.score += 10;
              soundManager.playSfx('interact');
              this.burst(inv.x + inv.w / 2, inv.y + inv.h / 2, inv.color);
              if (this.score > (host.readScores().invaders || 0)) {
                host.saveScore('invaders', this.score);
              }
              break;
            }
          }
          if (hit) this.bullets.splice(i, 1);
        }

        // Update enemy SYN shots
        for (let i = this.enemyShots.length - 1; i >= 0; i -= 1) {
          const s = this.enemyShots[i];
          s.y += 120 * dt;
          if (s.y > H + 8) { this.enemyShots.splice(i, 1); continue; }
          if (Math.abs(s.x - this.turretX) < 16 && Math.abs(s.y - 176) < 12) {
            this.enemyShots.splice(i, 1);
            this.lives -= 1;
            soundManager.playSfx('error');
            this.burst(this.turretX, 174, '#ef4444');
            if (this.lives <= 0) {
              this.state = 'over';
              host.setNotice(
                `Firewall shield offline! Final Score: ${this.score} (Wave ${this.wave}). Tap PLAY AGAIN!`,
                false
              );
            }
          }
        }

        // Wave cleared!
        if (this.invaders.every((v) => !v.alive)) {
          this.wave += 1;
          this.score += 50;
          if (this.score > (host.readScores().invaders || 0)) {
            host.saveScore('invaders', this.score);
          }
          soundManager.playSfx('save');
          host.setNotice(`WAVE ${this.wave - 1} DEFENDED (+50)! Rate-limiting next SYN-flood wave...`, true);
          this.spawnWave(this.wave);
        }
      }

      const curBest = Math.max(host.readScores().invaders || 0, this.score);
      waveEl.textContent = `BOTNET INVADERS // WAVE ${this.wave} | SHIELD: ${this.lives}`;
      scoreEl.textContent = `SCORE: ${this.score} | BEST: ${curBest}`;
      fireBtn.textContent = this.state === 'over' ? 'PLAY AGAIN' : 'FIRE PATCH';

      // Draw pixel arena
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = '#050c19';
      ctx.fillRect(0, 0, W, H);

      // Server horizon line
      ctx.fillStyle = '#1e3a5f';
      ctx.fillRect(0, 162, W, 1);

      // Draw Botnet Invader Drones
      for (const inv of this.invaders) {
        if (!inv.alive) continue;
        const ix = Math.round(inv.x);
        const iy = Math.round(inv.y);
        ctx.fillStyle = '#13223b';
        ctx.fillRect(ix, iy, inv.w, inv.h);
        ctx.strokeStyle = inv.color;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(ix, iy, inv.w, inv.h);
        // Little pixel antenna ears
        ctx.fillStyle = inv.color;
        ctx.fillRect(ix + 4, iy - 3, 3, 3);
        ctx.fillRect(ix + inv.w - 7, iy - 3, 3, 3);
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 8px "Pixelify Sans", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(inv.label, ix + inv.w / 2, iy + 11);
      }

      // Draw Firewall Turret
      const tx = Math.round(this.turretX);
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(tx - 14, 174, 28, 12);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(tx - 5, 166, 10, 9);
      ctx.fillStyle = '#4ade80';
      ctx.fillRect(tx - 2, 163, 4, 4);

      // Draw bullets
      ctx.fillStyle = '#4ade80';
      for (const b of this.bullets) ctx.fillRect(Math.round(b.x) - 2, Math.round(b.y) - 6, 4, 8);
      ctx.fillStyle = '#ef4444';
      for (const s of this.enemyShots) ctx.fillRect(Math.round(s.x) - 2, Math.round(s.y) - 4, 4, 8);

      // Particles
      for (let i = this.particles.length - 1; i >= 0; i -= 1) {
        const pt = this.particles[i];
        pt.life -= dt;
        if (pt.life <= 0) { this.particles.splice(i, 1); continue; }
        pt.x += pt.vx * dt; pt.y += pt.vy * dt;
        ctx.fillStyle = pt.color;
        ctx.fillRect(Math.round(pt.x), Math.round(pt.y), 3, 3);
      }

      host.rafId = requestAnimationFrame(loop);
    };
    host.rafId = requestAnimationFrame(loop);
  }
}
