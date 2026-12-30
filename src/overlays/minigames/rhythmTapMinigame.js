// Reusable JSON-Driven Live Stream Interceptor Engine (Rhythm / Reaction Tap Minigame)
// Supports real-time packet/request streams racing toward a target gate with generous mobile reading time.
import { soundManager } from '../../systems/SoundManager.js';
import { shuffleNoRepeat } from '../../utils/shuffle.js';

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export class RhythmTapMinigame {
  constructor(spec) {
    this.spec = spec;
    this.lastSig = '';
    this.keyHandler = null;
    this.rafId = null;
    this.lastTs = 0;
    this.progress = 0;
    this.flashTimer = 0;
    this.flashColor = '#22c55e';
    this.canvas = null;
    this.ctx = null;
    this.host = null;
    this.active = false;
    this.reset();
  }

  reset() {
    this.cleanup();
    this.idx = 0;
    this.progress = 0;
    this.flashTimer = 0;
    const res = shuffleNoRepeat(
      this.spec.items || [],
      (item) => item.id,
      this.lastSig
    );
    this.lastSig = res.signature;
    this.deck = res.list;
  }

  cleanup() {
    this.active = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.keyHandler) {
      window.removeEventListener('keydown', this.keyHandler);
      this.keyHandler = null;
    }
    this.canvas = null;
    this.ctx = null;
  }

  render(host) {
    this.cleanup();
    this.host = host;
    this.active = true;
    host.ensureStageGuide(this.spec.tourKey || 'side_rhythm_tap');

    const total = this.deck.length;
    const item = this.deck[this.idx];
    if (!item) {
      host.complete(host.getHearts());
      return;
    }

    const pct = Math.round((this.idx / total) * 100);
    const metaRows = (item.meta || [])
      .map(
        ([k, v]) => `
        <div style="display:flex;justify-content:space-between;gap:8px;padding:3px 6px;background:#071222;border:1px solid #1e3a5f;border-radius:4px;font-size:11px;">
          <span style="color:#94a3b8;font-weight:800;">${escapeHtml(k)}</span>
          <span style="color:#e2e8f0;font-weight:700;text-align:right;word-break:break-word;">${escapeHtml(v)}</span>
        </div>
      `
      )
      .join('');

    const verdictBtnsHtml = (this.spec.verdicts || [])
      .map(
        (v, i) => `
        <button type="button" class="arc-btn ${escapeHtml(v.cls || 'is-nav')} js-rt-verdict" data-v="${escapeHtml(v.id)}">
          [${i + 1}] ${escapeHtml(v.label)}
        </button>
      `
      )
      .join('');

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>${escapeHtml(this.spec.stageLabel)}</span>
        <span>STREAM ${this.idx + 1} / ${total}</span>
      </div>
      <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${pct}%"></div></div>
      <div class="arc-canvas-wrap" style="margin-bottom:6px;">
        <canvas class="arc-canvas js-rt-cv" width="380" height="132"></canvas>
      </div>
      <div class="mg-ticket" style="margin-bottom:6px;">
        <div class="mg-ticket-head">
          <span class="mg-code">${escapeHtml(item.badge || 'LIVE EVENT')}</span>
          <span class="mg-time js-rt-timer">INBOUND</span>
        </div>
        <div class="mg-ticket-sum">${escapeHtml(item.title)}</div>
        <div class="mg-ticket-det" style="color:#cbd5e1;margin-bottom:5px;">${escapeHtml(item.subtitle || '')}</div>
        <div style="display:flex;flex-direction:column;gap:3px;margin-bottom:4px;" class="font-code">${metaRows}</div>
        <div class="mg-ticket-det" style="color:#ffffff;">${escapeHtml(item.summary || '')}</div>
      </div>
      <div class="arc-pad-row">${verdictBtnsHtml}</div>
    `;
    host.renderNotice();

    this.canvas = host.bodyEl.querySelector('.js-rt-cv');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.progress = 0;
    this.lastTs = performance.now();

    const timerEl = host.bodyEl.querySelector('.js-rt-timer');
    const safeId = this.spec.safeActionId || 'safe';
    const travelMs = Number(this.spec.travelMs || 12500);

    const advanceItem = (msg) => {
      if (!this.active) return;
      soundManager.playSfx('interact');
      this.flashColor = '#22c55e';
      this.flashTimer = 0.25;
      this.idx += 1;
      if (this.idx >= total) {
        this.cleanup();
        host.complete(host.getHearts());
      } else {
        host.setNotice(msg, true);
        host.render();
      }
    };

    const failItem = (msg) => {
      if (!this.active) return;
      this.flashColor = '#ef4444';
      this.flashTimer = 0.3;
      this.progress = 0;
      this.lastTs = performance.now();
      host.loseHeart(msg);
    };

    const submit = (verdictId) => {
      if (!this.active || host.isGuideOpen?.()) return;
      if (verdictId === item.answer) {
        advanceItem(item.okMsg);
      } else {
        failItem(item.wrongHint);
      }
    };

    host.bodyEl.querySelectorAll('.js-rt-verdict').forEach((btn) => {
      btn.addEventListener('click', () => submit(btn.dataset.v));
    });

    this.keyHandler = (e) => {
      if (!this.active || host.isGuideOpen?.()) return;
      const num = Number(e.key);
      const list = this.spec.verdicts || [];
      if (num >= 1 && num <= list.length) {
        e.preventDefault();
        submit(list[num - 1].id);
      }
    };
    window.addEventListener('keydown', this.keyHandler);

    const tick = (ts) => {
      if (!this.active) return;
      const rawDt = (ts - this.lastTs) / 1000;
      this.lastTs = ts;
      const dt = Math.min(Math.max(rawDt, 0), 0.05);

      if (!host.isGuideOpen?.()) {
        const speedMult = Number(item.speed || 1);
        this.progress += (dt * 1000 * speedMult) / travelMs;
        if (this.flashTimer > 0) this.flashTimer = Math.max(0, this.flashTimer - dt);

        if (timerEl) {
          const secsLeft = Math.max(0, ((1 - this.progress) * travelMs) / (1000 * speedMult));
          timerEl.textContent = `${secsLeft.toFixed(1)}s TO GATE`;
        }

        if (this.progress >= 1) {
          const isSafe = Boolean(item.safeAutoPass || item.answer === safeId);
          if (isSafe) {
            advanceItem(item.okMsg || 'Verified safe traffic passed through the gate cleanly.');
            return;
          }
          failItem(item.gateMissHint || item.wrongHint);
          if (!this.active) return;
        }
      }

      if (this.ctx && this.canvas) {
        this.drawCanvas(this.ctx, this.canvas.width, this.canvas.height, item);
      }
      this.rafId = requestAnimationFrame(tick);
    };

    if (this.ctx && this.canvas) {
      this.drawCanvas(this.ctx, this.canvas.width, this.canvas.height, item);
    }
    this.rafId = requestAnimationFrame(tick);
  }

  drawCanvas(ctx, W, H, item) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#060e1c';
    ctx.fillRect(0, 0, W, H);

    const accent = this.spec.themeAccent || '#38bdf8';
    const laneTop = 36;
    const laneH = 58;
    const gateX = 334;
    const startX = 24;

    // Subtle radar grid background
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
    ctx.lineWidth = 1;
    for (let x = 20; x < W; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 8);
      ctx.lineTo(x, H - 8);
      ctx.stroke();
    }

    // Header bar inside canvas
    ctx.fillStyle = '#0f1c33';
    ctx.fillRect(8, 6, W - 16, 22);
    ctx.strokeStyle = '#1e3a5f';
    ctx.strokeRect(8, 6, W - 16, 22);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#93c5fd';
    ctx.font = 'bold 9px monospace';
    ctx.fillText(String(this.spec.laneLabel || 'LIVE INCOMING TRAFFIC LANE').slice(0, 34), 16, 20);
    ctx.textAlign = 'right';
    ctx.fillStyle = this.progress > 0.72 ? '#fbbf24' : '#7dd3fc';
    ctx.fillText(`GATE ${Math.min(100, Math.round(this.progress * 100))}%`, W - 16, 20);

    // Track lane
    ctx.fillStyle = '#0b1930';
    ctx.fillRect(10, laneTop, W - 20, laneH);
    ctx.strokeStyle = this.flashTimer > 0 ? this.flashColor : '#1e3a5f';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, laneTop, W - 20, laneH);

    // Dashed centerline guide
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(20, laneTop + laneH / 2);
    ctx.lineTo(gateX - 6, laneTop + laneH / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Target gate pillar
    ctx.fillStyle = this.progress > 0.78 ? '#78350f' : '#0f2f4a';
    ctx.fillRect(gateX, laneTop - 4, 34, laneH + 8);
    ctx.strokeStyle = this.progress > 0.78 ? '#f59e0b' : accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(gateX, laneTop - 4, 34, laneH + 8);
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    ctx.font = 'bold 8px monospace';
    ctx.fillText(String(this.spec.gateLabel || 'GATE').slice(0, 6), gateX + 17, laneTop + laneH / 2 + 3);

    // Moving event packet card
    const clampedP = Math.max(0, Math.min(1, this.progress));
    const pktW = 108;
    const pktH = 40;
    const pktX = startX + clampedP * (gateX - pktW - startX - 6);
    const pktY = laneTop + (laneH - pktH) / 2;

    const pktColor = item.packetColor || (this.progress > 0.72 ? '#f59e0b' : '#38bdf8');
    ctx.fillStyle = '#112240';
    ctx.fillRect(pktX, pktY, pktW, pktH);
    ctx.strokeStyle = pktColor;
    ctx.lineWidth = 2;
    ctx.strokeRect(pktX, pktY, pktW, pktH);

    // Accent strip along top of packet card
    ctx.fillStyle = pktColor;
    ctx.fillRect(pktX, pktY, pktW, 5);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 9.5px monospace';
    ctx.fillText(String(item.packetLabel || item.title).slice(0, 15), pktX + pktW / 2, pktY + 21);
    ctx.fillStyle = '#93c5fd';
    ctx.font = 'bold 8px monospace';
    ctx.fillText(String(item.packetSub || 'EVENT').slice(0, 17), pktX + pktW / 2, pktY + 33);

    // Bottom progress rail
    const barY = H - 22;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(10, barY, W - 20, 12);
    ctx.fillStyle = this.progress > 0.75 ? '#f59e0b' : accent;
    ctx.fillRect(10, barY, Math.round((W - 20) * clampedP), 12);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.strokeRect(10, barY, W - 20, 12);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 7.5px monospace';
    ctx.fillText('TAP VERDICT BEFORE PACKET HITS THE GATE', W / 2, barY + 9);
  }
}
