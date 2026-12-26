// Harbor Side Beach Volleyball Packet Rally Mini-Game (Mobile-First One-Tap Timing Rally!)
// Launched via Spiker Kia or Setter Devon on Harbor Side's Swimming Beach Cove.
// Tracks persistent high score in SaveManager (arcadeScores.volleyball) & awards cozy Harbor Side Quest completion at 10+ pts!
import { soundManager } from '../systems/SoundManager.js';

const TCP_LABELS = ['SYN', 'SYN-ACK', 'ACK', 'DATA', 'TLS', 'PING', 'PONG', 'KEEP-ALIVE'];
const QUEST_TARGET_SCORE = 10;

const VOLLEY_CSS = `
.vb-backdrop,
.vb-backdrop * {
  box-sizing: border-box;
}
.vb-backdrop {
  position: fixed;
  inset: 0;
  z-index: 136;
  background: rgba(6, 18, 34, 0.88);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 10px 12px;
  font-family: var(--font-pixel);
  color: #ffffff;
}
.vb-backdrop.is-open {
  display: flex;
}
.vb-shell {
  width: min(640px, 96vw);
  max-height: 94vh;
  background: #0c4a6e;
  border: 2px solid #38bdf8;
  border-radius: 14px;
  padding: 8px;
  box-shadow: 0 20px 44px rgba(2, 6, 23, 0.85);
  display: flex;
  flex-direction: column;
}
.vb-screen {
  background: #082f49;
  border: 2px solid #7dd3fc;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.vb-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 11px;
  background: #0f172a;
  border-bottom: 1px solid #38bdf8;
}
.vb-title {
  font-family: var(--font-pixel-head);
  font-size: 10.5px;
  font-weight: 900;
  color: #fde047;
  letter-spacing: 0.4px;
}
.vb-close-btn {
  font-family: var(--font-pixel);
  font-size: 9.5px;
  font-weight: 900;
  color: #fecaca;
  background: #7f1d1d;
  border: 1px solid #f87171;
  border-radius: 6px;
  padding: 4px 9px;
  cursor: pointer;
}
.vb-stats {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 11px;
  background: #0c4a6e;
  border-bottom: 1px solid #0284c7;
  font-size: 10px;
  font-weight: 900;
  flex-wrap: wrap;
}
.vb-hearts {
  color: #fb7185;
  letter-spacing: 2px;
}
.vb-score-pill {
  color: #fde047;
}
.vb-best-pill {
  color: #bae6fd;
}
.vb-body {
  padding: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  background: #082f49;
}
.vb-canvas {
  width: 100%;
  max-width: 540px;
  height: auto;
  border-radius: 8px;
  border: 2px solid #38bdf8;
  image-rendering: pixelated;
  cursor: pointer;
  touch-action: manipulation;
}
.vb-meter-wrap {
  width: 100%;
  max-width: 540px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.vb-meter-track {
  position: relative;
  width: 100%;
  height: 18px;
  background: #0f172a;
  border: 2px solid #38bdf8;
  border-radius: 99px;
  overflow: hidden;
}
.vb-zone-good {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 64%;
  width: 24%;
  background: rgba(74, 222, 128, 0.35);
}
.vb-zone-perfect {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 72%;
  width: 10%;
  background: rgba(250, 204, 21, 0.72);
}
.vb-cursor {
  position: absolute;
  top: 1px;
  bottom: 1px;
  width: 8px;
  margin-left: -4px;
  background: #ffffff;
  border-radius: 4px;
  box-shadow: 0 0 8px #fef08a;
}
.vb-status {
  min-height: 18px;
  font-size: 10px;
  font-weight: 800;
  text-align: center;
  color: #fef08a;
}
.vb-foot {
  display: flex;
  gap: 8px;
  padding: 8px 11px;
  background: #0f172a;
  border-top: 1px solid #0284c7;
}
.vb-hit-btn {
  flex: 1;
  font-family: var(--font-pixel-head);
  font-size: 11px;
  font-weight: 900;
  color: #0f172a;
  background: #facc15;
  border: 2px solid #fef08a;
  border-radius: 8px;
  padding: 11px 14px;
  cursor: pointer;
  touch-action: manipulation;
}
.vb-hit-btn:active {
  transform: scale(0.98);
}
.vb-end-card {
  width: 100%;
  max-width: 520px;
  background: #0f172a;
  border: 2px solid #38bdf8;
  border-radius: 10px;
  padding: 14px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
`;

export class BeachVolleyballOverlay {
  constructor() {
    this.initialized = false;
    this.isOpen = false;
    this.rafId = null;
    this.keyHandler = null;
    this.resetState();
  }

  resetState() {
    this.phase = 'ready'; // 'ready' | 'playing' | 'gameover'
    this.hearts = 3;
    this.score = 0;
    this.combo = 0;
    this.bestScore = 0;
    this.packetIdx = 0;
    this.direction = 'to_player'; // 'to_player' | 'to_kia'
    this.progress = 0; // 0..1 across court
    this.speed = 0.66; // arcs per second
    this.feedbackText = 'Tap SPIKE / PASS when the white bar enters the GREEN/GOLD zone!';
    this.feedbackColor = '#fef08a';
    this.hitFlash = 0;
    this.crabTimer = 0;
    this.lastTime = 0;
    this.hitConsumedThisArc = false;
    this.questAwardedThisRun = false;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('beach-volleyball-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'beach-volleyball-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = VOLLEY_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'vb-backdrop';
    this.backdrop.innerHTML = `
      <div class="vb-shell" role="dialog" aria-modal="true" aria-label="Beach Volleyball Packet Rally">
        <div class="vb-screen">
          <div class="vb-head">
            <div class="vb-title">HARBOR COVE // BEACH VOLLEYBALL PACKET RALLY</div>
            <button type="button" class="vb-close-btn js-vb-close">EXIT [X]</button>
          </div>
          <div class="vb-stats">
            <span class="vb-hearts js-vb-hearts">♥ ♥ ♥</span>
            <span class="vb-score-pill js-vb-score">RALLY: 0 (GOAL: ${QUEST_TARGET_SCORE})</span>
            <span class="vb-best-pill js-vb-best">BEST: 0</span>
          </div>
          <div class="vb-body js-vb-body"></div>
          <div class="vb-foot js-vb-foot"></div>
        </div>
      </div>
    `;
    document.body.appendChild(this.backdrop);

    this.heartsEl = this.backdrop.querySelector('.js-vb-hearts');
    this.scoreEl = this.backdrop.querySelector('.js-vb-score');
    this.bestEl = this.backdrop.querySelector('.js-vb-best');
    this.bodyEl = this.backdrop.querySelector('.js-vb-body');
    this.footEl = this.backdrop.querySelector('.js-vb-foot');

    this.backdrop.querySelector('.js-vb-close').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
    });

    this.keyHandler = (e) => {
      if (!this.isOpen) return;
      if (e.key === 'Escape') {
        this.close();
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (this.phase === 'ready') this.startMatch();
        else if (this.phase === 'playing') this.handlePlayerHit();
        else if (this.phase === 'gameover') this.startMatch();
      }
    };
    window.addEventListener('keydown', this.keyHandler);
  }

  open({ getBestScore, onRecordScore, onQuestGoalReached, onClose } = {}) {
    this.init();
    this.getBestScore = getBestScore || (() => 0);
    this.onRecordScore = onRecordScore || null;
    this.onQuestGoalReached = onQuestGoalReached || null;
    this.onClose = onClose || null;

    this.resetState();
    this.bestScore = Number(this.getBestScore() || 0);
    this.isOpen = true;
    this.backdrop.classList.add('is-open');
    soundManager.setTaskMusicActive(true, 'cyber');
    this.renderView();
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.backdrop.classList.remove('is-open');
    soundManager.setTaskMusicActive(false);
    if (typeof this.onClose === 'function') this.onClose();
  }

  updateStatsUi() {
    const filled = '♥ '.repeat(Math.max(0, this.hearts)).trim();
    const empty = '♡ '.repeat(Math.max(0, 3 - this.hearts)).trim();
    this.heartsEl.textContent = `${filled}${filled && empty ? ' ' : ''}${empty}`;
    const comboTag = this.combo >= 2 ? ` | x${this.combo}` : '';
    this.scoreEl.textContent = `RALLY: ${this.score} (GOAL: ${QUEST_TARGET_SCORE})${comboTag}`;
    this.bestEl.textContent = `BEST: ${this.bestScore}`;
  }

  startMatch() {
    soundManager.playSfx('interact');
    this.resetState();
    this.bestScore = Number(this.getBestScore() || 0);
    this.phase = 'playing';
    this.lastTime = performance.now();
    this.renderView();
  }

  handlePlayerHit() {
    if (this.phase !== 'playing') return;
    if (this.direction !== 'to_player' || this.hitConsumedThisArc) {
      return;
    }
    // Sweet spot: Good = 0.64..0.88, Perfect = 0.72..0.82
    if (this.progress >= 0.72 && this.progress <= 0.82) {
      this.hitConsumedThisArc = true;
      this.combo += 1;
      this.score += 2;
      this.direction = 'to_kia';
      this.progress = 0;
      this.packetIdx = (this.packetIdx + 1) % TCP_LABELS.length;
      this.speed = Math.min(1.18, 0.66 + this.score * 0.018);
      this.hitFlash = 1;
      this.feedbackText = `PERFECT SPIKE! +2 (${TCP_LABELS[this.packetIdx]} SENT!)`;
      this.feedbackColor = '#fde047';
      soundManager.playSfx('seal');
      this.checkScoreMilestones();
    } else if (this.progress >= 0.64 && this.progress <= 0.88) {
      this.hitConsumedThisArc = true;
      this.combo += 1;
      this.score += 1;
      this.direction = 'to_kia';
      this.progress = 0;
      this.packetIdx = (this.packetIdx + 1) % TCP_LABELS.length;
      this.speed = Math.min(1.18, 0.66 + this.score * 0.018);
      this.hitFlash = 0.6;
      this.feedbackText = `NICE PASS! +1 (${TCP_LABELS[this.packetIdx]} ACKED!)`;
      this.feedbackColor = '#4ade80';
      soundManager.playSfx('interact');
      this.checkScoreMilestones();
    } else {
      this.dropPoint(this.progress < 0.64 ? 'TOO EARLY! Wait for the bar to reach GREEN/GOLD!' : 'TOO LATE! Packet dropped in the sand!');
    }
    this.updateStatsUi();
  }

  checkScoreMilestones() {
    if (this.score > this.bestScore) {
      this.bestScore = this.score;
      if (typeof this.onRecordScore === 'function') {
        this.onRecordScore(this.bestScore);
      }
    }
    if (!this.questAwardedThisRun && this.score >= QUEST_TARGET_SCORE) {
      this.questAwardedThisRun = true;
      this.feedbackText = 'GOAL REACHED (10+ PTS)! Keep rallying for a new high score!';
      this.feedbackColor = '#4ade80';
      if (typeof this.onQuestGoalReached === 'function') {
        this.onQuestGoalReached(this.score);
      }
    }
  }

  dropPoint(reason) {
    soundManager.playSfx('error');
    this.hearts = Math.max(0, this.hearts - 1);
    this.combo = 0;
    this.crabTimer = 1.2;
    this.feedbackText = reason;
    this.feedbackColor = '#fb7185';
    this.updateStatsUi();

    if (this.hearts <= 0) {
      this.phase = 'gameover';
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.renderView();
      return;
    }

    // Serve fresh ball from Kia's side
    this.direction = 'to_player';
    this.progress = 0;
    this.hitConsumedThisArc = false;
  }

  renderView() {
    this.updateStatsUi();
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    if (this.phase === 'gameover') {
      const hitGoal = this.score >= QUEST_TARGET_SCORE || this.bestScore >= QUEST_TARGET_SCORE;
      this.bodyEl.innerHTML = `
        <div class="vb-end-card">
          <div style="font-family:var(--font-pixel-head);font-size:13px;color:${
            hitGoal ? '#4ade80' : '#fde047'
          };">
            ${hitGoal ? 'HARBOR COVE RALLY CLEARED!' : 'RALLY FINISHED!'}
          </div>
          <div style="font-size:11px;color:#e2e8f0;line-height:1.5;">
            FINAL RALLY SCORE: <strong style="color:#fde047;">${this.score}</strong> &nbsp;|&nbsp;
            BEST SCORE: <strong style="color:#38bdf8;">${this.bestScore}</strong>
          </div>
          <div style="font-size:10px;color:#cbd5e1;line-height:1.45;">
            ${
              hitGoal
                ? 'Spiker Kia cheers: "Clean TCP handshake! Your 10+ rally is logged in the Cadet Quest Book and Dorm Journal!"'
                : `Reach ${QUEST_TARGET_SCORE}+ points in one rally to clear the Harbor Cove Volleyball Side Quest (PERFECT spikes = +2 pts!).`
            }
          </div>
        </div>
      `;
      this.footEl.innerHTML = `
        <button type="button" class="vb-hit-btn js-vb-again">PLAY AGAIN</button>
        <button type="button" class="vb-close-btn js-vb-back" style="padding:10px 14px;">BACK TO BEACH</button>
      `;
      this.footEl.querySelector('.js-vb-again').addEventListener('click', () => this.startMatch());
      this.footEl.querySelector('.js-vb-back').addEventListener('click', () => this.close());
      return;
    }

    this.bodyEl.innerHTML = `
      <canvas class="vb-canvas js-vb-cv" width="400" height="190"></canvas>
      <div class="vb-meter-wrap">
        <div class="vb-meter-track">
          <div class="vb-zone-good"></div>
          <div class="vb-zone-perfect"></div>
          <div class="vb-cursor js-vb-cursor" style="left:4%;"></div>
        </div>
        <div class="vb-status js-vb-status">${this.feedbackText}</div>
      </div>
    `;

    this.footEl.innerHTML =
      this.phase === 'ready'
        ? `<button type="button" class="vb-hit-btn js-vb-start">SERVE BALL! (GOAL: ${QUEST_TARGET_SCORE} PTS)</button>`
        : `<button type="button" class="vb-hit-btn js-vb-spike">SPIKE / PASS! (TAP OR SPACE)</button>`;

    const cv = this.bodyEl.querySelector('.js-vb-cv');
    const ctx = cv.getContext('2d');
    const cursorEl = this.bodyEl.querySelector('.js-vb-cursor');
    const statusEl = this.bodyEl.querySelector('.js-vb-status');

    if (this.phase === 'ready') {
      this.footEl.querySelector('.js-vb-start').addEventListener('click', () => this.startMatch());
      cv.addEventListener('pointerdown', () => this.startMatch());
      this.drawFrame(ctx, performance.now());
      return;
    }

    const hitBtn = this.footEl.querySelector('.js-vb-spike');
    hitBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.handlePlayerHit();
    });
    cv.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.handlePlayerHit();
    });

    const tick = (now) => {
      if (!this.isOpen || this.phase !== 'playing') return;
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
      this.lastTime = now;

      if (this.hitFlash > 0) this.hitFlash = Math.max(0, this.hitFlash - dt * 3);
      if (this.crabTimer > 0) this.crabTimer = Math.max(0, this.crabTimer - dt);

      if (this.direction === 'to_player') {
        this.progress += dt * this.speed;
        if (this.progress >= 0.94 && !this.hitConsumedThisArc) {
          this.dropPoint('MISSED THE PASS! Ball splashed into the sand!');
          if (this.phase !== 'playing') return;
        }
      } else {
        // Ball arcs back to Kia slightly faster, then Kia auto-returns!
        this.progress += dt * (this.speed * 1.15);
        if (this.progress >= 1) {
          this.direction = 'to_player';
          this.progress = 0;
          this.hitConsumedThisArc = false;
          soundManager.playSfx('tap');
        }
      }

      // Sync timing bar cursor & status text
      const pct = this.direction === 'to_player' ? Math.min(98, this.progress * 100) : 6;
      cursorEl.style.left = `${pct}%`;
      cursorEl.style.opacity = this.direction === 'to_player' ? '1' : '0.35';
      statusEl.textContent = this.feedbackText;
      statusEl.style.color = this.feedbackColor;

      this.drawFrame(ctx, now);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  drawFrame(ctx, now) {
    const W = 400;
    const H = 190;
    // Bright sunlit coastal sky
    const sky = ctx.createLinearGradient(0, 0, 0, 86);
    sky.addColorStop(0, '#38bdf8');
    sky.addColorStop(1, '#bae6fd');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, 86);

    // Sun & soft pixel clouds
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(348, 28, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(42, 20, 44, 10);
    ctx.fillRect(52, 14, 24, 8);
    ctx.fillRect(198, 28, 38, 8);

    // Turquoise Harbor Cove ocean + surf line
    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(0, 86, W, 30);
    ctx.fillStyle = '#67e8f9';
    const wShift = Math.floor(now / 300) % 2;
    for (let x = 10; x < W; x += 36) {
      ctx.fillRect(x + wShift * 6, 95, 16, 3);
      ctx.fillRect(x + 14 - wShift * 6, 106, 12, 2);
    }
    ctx.fillStyle = '#ecfeff';
    ctx.fillRect(0, 113, W, 4);

    // Golden beach sand court
    ctx.fillStyle = '#f5c76b';
    ctx.fillRect(0, 117, W, 73);
    ctx.fillStyle = '#e5b052';
    ctx.fillRect(0, 164, W, 26);
    // Red court boundary line
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 126, W - 48, 52);

    // Center Volleyball Net
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(197, 94, 6, 78);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(196, 96, 8, 4);
    ctx.fillStyle = 'rgba(248, 250, 252, 0.85)';
    for (let ny = 102; ny < 138; ny += 6) ctx.fillRect(194, ny, 12, 2);

    // Spiker Kia (Left side, x=84)
    const kiaHop = this.direction === 'to_player' && this.progress < 0.16 ? -7 : 0;
    this.drawMiniPlayer(ctx, 84, 148 + kiaHop, '#1e293b', '#fb7185', '#fde047', 'KIA');

    // Cadet Player (Right side, x=316)
    const pHop = this.hitFlash > 0.2 ? -10 : 0;
    this.drawMiniPlayer(ctx, 316, 148 + pHop, '#92400e', '#38bdf8', '#1e3a8a', 'YOU');

    // Target sweet-spot ring on Cadet's side when ball is incoming
    if (this.phase === 'playing' && this.direction === 'to_player') {
      const inPerfect = this.progress >= 0.72 && this.progress <= 0.82;
      const inGood = this.progress >= 0.64 && this.progress <= 0.88;
      ctx.strokeStyle = inPerfect ? '#facc15' : inGood ? '#4ade80' : 'rgba(255,255,255,0.45)';
      ctx.lineWidth = inPerfect ? 3 : 2;
      const ringR = Math.max(8, 30 * (1 - Math.min(0.9, this.progress)));
      ctx.beginPath();
      ctx.ellipse(316, 152, ringR, ringR * 0.45, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Parabolic Volleyball + TCP Packet Tag
    const t = this.phase === 'ready' ? 0.5 : Math.min(1, this.progress);
    const bx = this.direction === 'to_player' ? 88 + (316 - 88) * t : 316 - (316 - 88) * t;
    const arcLift = Math.sin(Math.PI * t) * 86;
    const by = 136 - arcLift;

    // Ground shadow
    ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.beginPath();
    ctx.ellipse(bx, 154, Math.max(5, 11 - arcLift * 0.06), 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Striped pixel volleyball
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(bx, by, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(bx, by, 10, -0.4, 0.9);
    ctx.lineTo(bx, by);
    ctx.fill();
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.arc(bx, by, 10, 1.8, 3.1);
    ctx.lineTo(bx, by);
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bx, by, 10, 0, Math.PI * 2);
    ctx.stroke();

    // Floating TCP packet label above ball
    const pkt = TCP_LABELS[this.packetIdx];
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fillRect(bx - 24, by - 25, 48, 12);
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(pkt, bx, by - 16);

    // Funny tiny beach crab cameo when a point is dropped!
    if (this.crabTimer > 0) {
      const cx = 290 + Math.sin(now * 0.02) * 14;
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(cx - 6, 166, 12, 7);
      ctx.fillRect(cx - 9, 163, 3, 4);
      ctx.fillRect(cx + 6, 163, 3, 4);
    }

    // Golden flash burst on spike!
    if (this.hitFlash > 0) {
      ctx.fillStyle = `rgba(253, 224, 71, ${this.hitFlash * 0.35})`;
      ctx.beginPath();
      ctx.arc(316, 134, 28, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawMiniPlayer(ctx, x, y, hair, top, shorts, tag) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
    ctx.beginPath();
    ctx.ellipse(x, y + 10, 10, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    // Legs
    ctx.fillStyle = '#f6ae9f';
    ctx.fillRect(x - 5, y + 3, 4, 7);
    ctx.fillRect(x + 1, y + 3, 4, 7);
    // Shorts
    ctx.fillStyle = shorts;
    ctx.fillRect(x - 7, y - 2, 14, 6);
    // Torso
    ctx.fillStyle = top;
    ctx.fillRect(x - 7, y - 12, 14, 10);
    // Head + Hair
    ctx.fillStyle = '#ffcbb0';
    ctx.fillRect(x - 6, y - 24, 12, 12);
    ctx.fillStyle = hair;
    ctx.fillRect(x - 7, y - 27, 14, 7);
    // Tiny tag
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(tag, x, y + 22);
  }
}

export const beachVolleyballOverlay = new BeachVolleyballOverlay();
