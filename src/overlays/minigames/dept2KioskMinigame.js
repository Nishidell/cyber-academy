// Dept 2 (Part 1) Minigame:
// Stage 1: Spot-the-Phish Interactive Magnifier (Browser + HTML Source)
// Stage 2: URL Guardian Packet Dodger (3-Lane Scrolling Arcade: Collect 4 Safe Packets, Dodge Phishing Hooks!)
import { soundManager } from '../../systems/SoundManager.js';

const BROWSER_ITEMS = [
  {
    id: 'url_typo',
    isTrap: true,
    zone: 'browser',
    badge: 'NOT SECURE',
    text: 'http://cyber-acaderny.local/free-coffee',
    caughtMsg: 'TRAP 1/3 CAUGHT! Lookalike "acaderny" ("r"+"n" mimicking "m") + plain HTTP!'
  },
  {
    id: 'safe_header',
    isTrap: false,
    zone: 'browser',
    text: 'CYBER CAFE PROMO - FREE ICED LATTE FOR FIRST 5 CADETS! (00:59 LEFT)',
    wrongHint: 'Urgent banners are a hint to be cautious, but tap the actual PROOF in the URL bar or HTML Source!'
  },
  {
    id: 'safe_footer',
    isTrap: false,
    zone: 'browser',
    text: 'AcademyBrowser v4.2 - Campus Self-Order Kiosk Mode',
    wrongHint: 'That is just the normal browser footer label. Check the address bar URL or switch to HTML SOURCE!'
  }
];

const SOURCE_ITEMS = [
  {
    id: 'src_doc',
    ln: '01-05',
    isTrap: false,
    code: '<!DOCTYPE html> <html lang="en"> <meta charset="UTF-8" />',
    wrongHint: 'Standard HTML5 document headers are completely normal and safe!'
  },
  {
    id: 'src_inputs',
    ln: '06-08',
    isTrap: false,
    code: '<input name="cadet_user" /> <input name="cadet_pass" type="password" />',
    wrongHint: 'Legit login pages have username/password inputs too! Check WHERE the <form action> sends them!'
  },
  {
    id: 'steal_form',
    ln: '09',
    isTrap: true,
    code: '<form action="http://192.168.55.99/steal-creds" method="POST">',
    caughtMsg: 'TRAP CAUGHT! The form silently POSTs Academy passwords to rogue IP 192.168.55.99/steal-creds!'
  },
  {
    id: 'hidden_comment',
    ln: '14',
    isTrap: true,
    code: '<!-- PHANTOM PACKET NOTE: staging config & clue at /opt/cafe-kiosk/.secret_menu -->',
    caughtMsg: 'CLUE CAUGHT! Hidden HTML comment leaks the Linux path: /opt/cafe-kiosk/.secret_menu!'
  },
  {
    id: 'src_close',
    ln: '15-16',
    isTrap: false,
    code: '</body> </html>',
    wrongHint: 'Closing </body> and </html> tags are standard on every webpage!'
  }
];

const SAFE_LABELS = ['HTTPS OK', 'academy.loc', 'TLS VALID', 'CERT PASS'];
const TRAP_POOL = [
  { label: 'acaderny!', tip: 'Hit "acaderny" typosquat hook ("r"+"n" mimicking "m")! Dodge red hooks!' },
  { label: 'http://', tip: 'Hit unencrypted HTTP phishing hook! Collect green HTTPS packets instead!' },
  { label: 'steal-creds', tip: 'Hit credential-stealing POST hook! Dodge red hooks and grab green packets!' },
  { label: '00:59 SCAM', tip: 'Hit fake urgency scam banner! Steer into green safe lanes!' }
];

const LANE_Y = [34, 84, 134];

export class Dept2KioskMinigame {
  constructor() {
    this.rafId = null;
    this.keyHandler = null;
    this.reset();
  }

  reset() {
    this.cleanup();
    this.stage = 'scan'; // 'scan' -> 'runner'
    this.view = 'browser';
    this.caught = new Set();
    this.resetRunner();
  }

  resetRunner() {
    this.playerLane = 1;
    this.playerY = LANE_Y[1];
    this.collected = 0;
    this.goalCollect = 4;
    this.entities = [];
    this.particles = [];
    this.spawnCooldown = 0.45;
    this.scrollX = 0;
    this.waveCount = 0;
    this.lastTs = 0;
  }

  cleanup() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.keyHandler) {
      window.removeEventListener('keydown', this.keyHandler);
      this.keyHandler = null;
    }
  }

  render(host) {
    this.cleanup();
    if (this.stage === 'scan') {
      this.renderScanner(host);
    } else {
      this.renderRunner(host);
    }
  }

  renderScanner(host) {
    host.ensureStageGuide('dept2_kiosk');
    const browserLeft = this.caught.has('url_typo') ? 0 : 1;
    const sourceLeft =
      (this.caught.has('steal_form') ? 0 : 1) + (this.caught.has('hidden_comment') ? 0 : 1);
    const pulseBrowserTab = this.view !== 'browser' && browserLeft > 0;
    const pulseSourceTab = this.view !== 'source' && sourceLeft > 0 && browserLeft === 0;

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 1 / 2: SPOT-THE-PHISH MAGNIFIER</span>
        <span>TRAPS FOUND: ${this.caught.size} / 3</span>
      </div>
      <div class="mg-progress-track">
        <div class="mg-progress-fill" style="width:${Math.round((this.caught.size / 3) * 100)}%"></div>
      </div>
      <div class="mg-subtabs">
        <button type="button" class="term-chip ${this.view === 'browser' ? 'is-active' : ''} ${
          pulseBrowserTab ? 'mg-tap-cue' : ''
        } js-vb">
          BROWSER VIEW (${browserLeft} left)${pulseBrowserTab ? '<span class="mg-tap-pill">TAP</span>' : ''}
        </button>
        <button type="button" class="term-chip ${this.view === 'source' ? 'is-active' : ''} ${
          pulseSourceTab ? 'mg-tap-cue' : ''
        } js-vs">
          HTML SOURCE (${sourceLeft} left)${pulseSourceTab ? '<span class="mg-tap-pill">TAP</span>' : ''}
        </button>
      </div>
      <div class="mg-scan-area"></div>
    `;

    host.bodyEl.querySelector('.js-vb').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.view = 'browser';
      host.render();
    });
    host.bodyEl.querySelector('.js-vs').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.view = 'source';
      host.render();
    });

    const scanArea = host.bodyEl.querySelector('.mg-scan-area');

    if (this.view === 'browser') {
      const hint = document.createElement('div');
      hint.className = 'term-banner';
      hint.textContent =
        'Tap directly on the phishing evidence inside this browser screen (watch out for harmless decoys!):';
      scanArea.appendChild(hint);

      for (const item of BROWSER_ITEMS) {
        const isFound = this.caught.has(item.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `mg-scan-btn ${isFound ? 'is-caught' : ''}`;
        btn.disabled = isFound;
        btn.innerHTML = `
          ${item.badge ? `<span class="browser-badge is-danger">${item.badge}</span>` : ''}
          <span style="flex:1">${item.text}</span>
          ${isFound ? '<span class="mg-caught-tag">[TRAPPED!]</span>' : '<span style="font-size:8.5px;color:#64748b;flex-shrink:0;">[TAP?]</span>'}
        `;
        btn.addEventListener('click', () => this.handleTap(host, item));
        scanArea.appendChild(btn);
      }
    } else {
      const hint = document.createElement('div');
      hint.className = 'term-banner';
      hint.textContent =
        'Inspect index.html below and tap the 2 dangerous/clue lines (form target + leaked comment):';
      scanArea.appendChild(hint);

      for (const item of SOURCE_ITEMS) {
        const isFound = this.caught.has(item.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `mg-scan-btn is-code ${isFound ? 'is-caught' : ''}`;
        btn.disabled = isFound;
        btn.innerHTML = `
          <span class="source-ln">${item.ln}</span>
          <span class="mg-code-txt"></span>
          ${isFound ? '<span class="mg-caught-tag">[TRAPPED!]</span>' : '<span style="font-size:8.5px;color:#64748b;flex-shrink:0;">[TAP?]</span>'}
        `;
        btn.querySelector('.mg-code-txt').textContent = item.code;
        btn.addEventListener('click', () => this.handleTap(host, item));
        scanArea.appendChild(btn);
      }
    }

    host.renderNotice();
  }

  handleTap(host, item) {
    if (this.caught.has(item.id)) return;
    if (item.isTrap) {
      soundManager.playSfx('interact');
      this.caught.add(item.id);
      if (this.caught.size >= 3) {
        this.stage = 'runner';
        this.resetRunner();
        host.setNotice(
          'Stage 1 Clear! All 3 phishing traps flagged. Now guide Kai\'s safe packets past the phishing hooks!',
          true
        );
        host.render();
      } else {
        if (item.id === 'url_typo') {
          this.view = 'source';
        }
        host.setNotice(item.caughtMsg, true);
        host.render();
      }
    } else {
      host.loseHeart(item.wrongHint);
    }
  }

  spawnWave() {
    this.waveCount += 1;
    // Guarantee at least 1 green safe packet and 1-2 red traps (ALWAYS an open/safe lane!)
    const safeLane = Math.floor(Math.random() * 3);
    const otherLanes = [0, 1, 2].filter((l) => l !== safeLane);
    const trapCount = this.waveCount === 1 ? 1 : 2;
    const speed = 104 + Math.min(34, this.collected * 9);

    this.entities.push({
      kind: 'safe',
      lane: safeLane,
      x: 386,
      y: LANE_Y[safeLane],
      w: 72,
      h: 24,
      speed,
      label: SAFE_LABELS[(this.waveCount - 1) % SAFE_LABELS.length]
    });

    for (let i = 0; i < trapCount; i += 1) {
      const lane = otherLanes[i];
      const spec = TRAP_POOL[(this.waveCount + i) % TRAP_POOL.length];
      this.entities.push({
        kind: 'trap',
        lane,
        x: 386 + (i === 1 ? 16 : 0),
        y: LANE_Y[lane],
        w: 76,
        h: 24,
        speed,
        label: spec.label,
        tip: spec.tip
      });
    }
  }

  renderRunner(host) {
    host.ensureStageGuide('dept2_runner');
    const progressPct = Math.round((this.collected / this.goalCollect) * 100);

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 2: URL GUARDIAN PACKET RUNNER</span>
        <span class="js-run-score">SAFE PACKETS: ${this.collected} / ${this.goalCollect}</span>
      </div>
      <div class="mg-progress-track"><div class="mg-progress-fill js-run-prog" style="width:${progressPct}%"></div></div>
      <div class="arc-canvas-wrap">
        <canvas class="arc-canvas js-runner-canvas" width="360" height="168"></canvas>
      </div>
      <div class="arc-pad-row">
        <button type="button" class="arc-btn is-nav js-up">▲ MOVE UP</button>
        <button type="button" class="arc-btn is-nav js-down">▼ MOVE DOWN</button>
      </div>
    `;

    host.renderNotice();

    const canvas = host.bodyEl.querySelector('.js-runner-canvas');
    const ctx = canvas.getContext('2d');
    const scoreEl = host.bodyEl.querySelector('.js-run-score');
    const progEl = host.bodyEl.querySelector('.js-run-prog');

    const moveLane = (delta) => {
      if (host.isGuideOpen?.()) return;
      const next = Math.max(0, Math.min(2, this.playerLane + delta));
      if (next !== this.playerLane) {
        soundManager.playSfx('tap');
        this.playerLane = next;
      }
    };

    host.bodyEl.querySelector('.js-up').addEventListener('click', () => moveLane(-1));
    host.bodyEl.querySelector('.js-down').addEventListener('click', () => moveLane(1));

    // Tap directly on top/middle/bottom lane on the canvas for super smooth mobile play!
    canvas.addEventListener('click', (e) => {
      if (host.isGuideOpen?.()) return;
      const rect = canvas.getBoundingClientRect();
      const ry = (e.clientY - rect.top) / rect.height;
      const picked = ry < 0.34 ? 0 : ry < 0.67 ? 1 : 2;
      if (picked !== this.playerLane) {
        soundManager.playSfx('tap');
        this.playerLane = picked;
      }
    });

    this.keyHandler = (e) => {
      if (host.isGuideOpen?.()) return;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        moveLane(-1);
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        moveLane(1);
      }
    };
    window.addEventListener('keydown', this.keyHandler);

    const burst = (x, y, color) => {
      for (let i = 0; i < 10; i += 1) {
        const ang = (Math.PI * 2 * i) / 10;
        this.particles.push({
          x,
          y,
          vx: Math.cos(ang) * (45 + Math.random() * 45),
          vy: Math.sin(ang) * (45 + Math.random() * 45),
          life: 0.35,
          color
        });
      }
    };

    this.lastTs = performance.now();
    const loop = (ts) => {
      const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
      this.lastTs = ts;

      if (!host.isGuideOpen?.()) {
        this.scrollX = (this.scrollX + dt * 90) % 36;
        this.playerY += (LANE_Y[this.playerLane] - this.playerY) * Math.min(1, dt * 18);

        this.spawnCooldown -= dt;
        if (this.spawnCooldown <= 0) {
          this.spawnWave();
          this.spawnCooldown = 1.65;
        }

        const px = 48;
        const py = this.playerY;

        for (let i = this.entities.length - 1; i >= 0; i -= 1) {
          const ent = this.entities[i];
          ent.x -= ent.speed * dt;

          // Forgiving hitbox collision check with Cadet Packet
          const hitX = Math.abs(ent.x - px) < ent.w / 2 + 11;
          const hitY = Math.abs(ent.y - py) < 16;

          if (hitX && hitY) {
            this.entities.splice(i, 1);
            if (ent.kind === 'safe') {
              soundManager.playSfx('interact');
              burst(px + 12, py, '#4ade80');
              this.collected += 1;
              if (scoreEl) scoreEl.textContent = `SAFE PACKETS: ${this.collected} / ${this.goalCollect}`;
              if (progEl) progEl.style.width = `${Math.round((this.collected / this.goalCollect) * 100)}%`;
              if (this.collected >= this.goalCollect) {
                this.cleanup();
                host.complete(host.getHearts());
                return;
              }
            } else {
              // Hit a red phishing hook -> clear wave and deduct 1 heart with lesson tip!
              this.entities = [];
              this.spawnCooldown = 0.7;
              this.cleanup();
              host.loseHeart(ent.tip);
              return;
            }
            continue;
          }

          if (ent.x < -60) {
            this.entities.splice(i, 1);
          }
        }
      }

      this.drawRunnerFrame(ctx, canvas.width, canvas.height, dt);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  drawRunnerFrame(ctx, W, H, dt) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#050c1b';
    ctx.fillRect(0, 0, W, H);

    // 3 scrolling cyber highway lanes
    for (let l = 0; l < 3; l += 1) {
      const ly = LANE_Y[l];
      ctx.fillStyle = l === this.playerLane ? 'rgba(56, 189, 248, 0.12)' : 'rgba(15, 23, 42, 0.55)';
      ctx.fillRect(0, ly - 22, W, 44);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, ly + 22);
      ctx.lineTo(W, ly + 22);
      ctx.stroke();

      // Scrolling dashed lane speed markers
      ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
      for (let sx = -this.scrollX; sx < W; sx += 36) {
        ctx.fillRect(sx, ly - 1, 14, 2);
      }
    }

    // Draw incoming Safe Packets (Green) & Phishing Hooks (Red)
    for (const ent of this.entities) {
      const ex = Math.round(ent.x - ent.w / 2);
      const ey = Math.round(ent.y - ent.h / 2);
      if (ent.kind === 'safe') {
        ctx.fillStyle = '#064e3b';
        ctx.fillRect(ex, ey, ent.w, ent.h);
        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = 2;
        ctx.strokeRect(ex, ey, ent.w, ent.h);
        ctx.fillStyle = '#bbf7d0';
        ctx.font = 'bold 9.5px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(ent.label, ent.x, ent.y + 3);
      } else {
        ctx.fillStyle = '#450a0a';
        ctx.fillRect(ex, ey, ent.w, ent.h);
        ctx.strokeStyle = '#f87171';
        ctx.lineWidth = 2;
        ctx.strokeRect(ex, ey, ent.w, ent.h);
        // Little pixel hook prong on left side
        ctx.fillStyle = '#facc15';
        ctx.fillRect(ex - 5, ent.y - 3, 5, 6);
        ctx.fillStyle = '#fecaca';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(ent.label, ent.x, ent.y + 3);
      }
    }

    // Draw Cadet Shield Ship / Data Packet on left
    const px = 48;
    const py = Math.round(this.playerY);
    // Engine glow trail
    ctx.fillStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.fillRect(px - 22, py - 4, 10, 8);
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(px - 14, py - 11, 28, 22);
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 2;
    ctx.strokeRect(px - 14, py - 11, 28, 22);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 8.5px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('PKT', px, py + 3);

    // Particles
    for (let i = this.particles.length - 1; i >= 0; i -= 1) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) this.particles.splice(i, 1);
      else {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 4, 4);
      }
    }
  }
}
