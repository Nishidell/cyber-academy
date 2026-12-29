// Reusable JSON-Driven Meter Tuner & Gateway Engine (Phase 3 Side Quest Template)
// Supports 3 interactive modes: 'fiber_scan' (#104), 'nat_pat' (#101), and 'deterrence' (#113)!
import { soundManager } from '../../systems/SoundManager.js';

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export class MeterTunerMinigame {
  constructor(spec) {
    this.spec = spec;
    this.keyHandler = null;
    this.reset();
  }

  reset() {
    this.cleanup();
    this.idx = 0;
    this.fiberCursor = 16;
    this.deterVals = [30, 30, 30];
  }

  cleanup() {
    if (this.keyHandler) {
      window.removeEventListener('keydown', this.keyHandler);
      this.keyHandler = null;
    }
  }

  computeDbm(pos, faultPos) {
    const dist = Math.abs(pos - faultPos);
    if (dist > 14) return -2.2;
    const drop = Math.max(0, 1 - dist / 14);
    return -2.2 - drop * 13.2;
  }

  render(host) {
    this.cleanup();
    host.ensureStageGuide(this.spec.tourKey);
    const total = this.spec.rounds.length;
    const round = this.spec.rounds[this.idx];
    if (!round) {
      host.complete(host.getHearts());
      return;
    }

    const pct = Math.round((this.idx / total) * 100);
    let ctrlHtml = '';
    let footerHtml = '';

    if (round.kind === 'fiber_scan') {
      const dbm = this.computeDbm(this.fiberCursor, round.faultPos);
      ctrlHtml = `
        <div style="display:flex;align-items:center;gap:6px;margin-top:6px;">
          <button type="button" class="arc-btn is-nav js-tool-btn js-fib-dec" style="flex:0 0 auto;padding:6px 10px;">-5m</button>
          <input type="range" class="js-fib-range" min="4" max="96" value="${this.fiberCursor}" style="flex:1;accent-color:#38bdf8;" aria-label="Fiber probe distance" />
          <button type="button" class="arc-btn is-nav js-tool-btn js-fib-inc" style="flex:0 0 auto;padding:6px 10px;">+5m</button>
        </div>
        <div class="font-code" style="margin-top:4px;font-size:11px;color:${dbm <= -9.5 ? '#fb7185' : '#4ade80'};font-weight:800;">
          POS: ${this.fiberCursor}m | OPTICAL POWER: ${dbm.toFixed(1)} dBm
        </div>
      `;
      footerHtml = `
        <button type="button" class="term-submit-btn js-fib-lock">
          LOCK FIBER BEND-TAP AT ${this.fiberCursor}m
        </button>
      `;
    } else if (round.kind === 'nat_pat') {
      footerHtml = round.options
        .map(
          (opt, i) => `
          <button type="button" class="arc-btn is-nav js-mt-pick" data-v="${escapeHtml(opt.id)}">
            [${i + 1}] ${escapeHtml(opt.label)}
          </button>
        `
        )
        .join('');
    } else {
      // deterrence 3-bar tuner
      const labels = round.barLabels || ['CERTAINTY', 'SWIFTNESS', 'PROPORTION'];
      ctrlHtml = `
        <div style="display:flex;flex-direction:column;gap:4px;margin-top:6px;">
          ${labels
            .map(
              (lbl, i) => `
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="font-code" style="font-size:9.5px;min-width:78px;color:#e2e8f0;font-weight:800;">${escapeHtml(lbl)}</span>
              <input type="range" class="js-det-range" data-i="${i}" min="0" max="100" step="5" value="${this.deterVals[i]}" style="flex:1;accent-color:#4ade80;" aria-label="${escapeHtml(lbl)}" />
              <span class="font-code" style="font-size:10px;min-width:30px;color:#facc15;font-weight:800;text-align:right;">${this.deterVals[i]}%</span>
            </div>
          `
            )
            .join('')}
        </div>
      `;
      footerHtml = `
        <button type="button" class="term-submit-btn js-det-verify">
          VERIFY POLICY BALANCE
        </button>
      `;
    }

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>${escapeHtml(this.spec.stageLabel)}</span>
        <span>ROUND ${this.idx + 1} / ${total}</span>
      </div>
      <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${pct}%"></div></div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap" style="margin-bottom:5px;">
            <canvas class="arc-canvas js-mt-cv" width="380" height="118"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket" style="margin-bottom:0;">
            <div class="mg-ticket-head">
              <span class="mg-code">${escapeHtml(round.badge || 'METER TUNER')}</span>
              <span class="mg-time">${escapeHtml(round.kind.toUpperCase().replace('_', ' '))}</span>
            </div>
            <div class="mg-ticket-sum">${escapeHtml(round.title)}</div>
            <div class="mg-ticket-det" style="color:#ffffff;">${escapeHtml(round.prompt)}</div>
            ${ctrlHtml}
          </div>
        </div>
      </div>
      <div class="arc-pad-row">${footerHtml}</div>
    `;
    host.renderNotice();

    const cv = host.bodyEl.querySelector('.js-mt-cv');
    if (cv) {
      this.drawRound(cv.getContext('2d'), cv.width, cv.height, round);
    }

    const advance = (okMsg) => {
      soundManager.playSfx('interact');
      this.idx += 1;
      this.fiberCursor = 16;
      this.deterVals = [30, 30, 30];
      if (this.idx >= total) {
        this.cleanup();
        host.complete(host.getHearts());
      } else {
        host.setNotice(okMsg, true);
        host.render();
      }
    };

    if (round.kind === 'fiber_scan') {
      const setFiber = (val) => {
        this.fiberCursor = Math.max(4, Math.min(96, Math.round(Number(val) || 16)));
        host.render();
      };
      host.bodyEl.querySelector('.js-fib-dec')?.addEventListener('click', () => {
        soundManager.playSfx('tap');
        setFiber(this.fiberCursor - 5);
      });
      host.bodyEl.querySelector('.js-fib-inc')?.addEventListener('click', () => {
        soundManager.playSfx('tap');
        setFiber(this.fiberCursor + 5);
      });
      host.bodyEl.querySelector('.js-fib-range')?.addEventListener('change', (e) => {
        setFiber(e.target.value);
      });
      host.bodyEl.querySelector('.js-fib-lock')?.addEventListener('click', () => {
        if (host.isGuideOpen?.()) return;
        const dbm = this.computeDbm(this.fiberCursor, round.faultPos);
        if (dbm <= -9.5) {
          advance(round.okMsg);
        } else {
          host.loseHeart(round.wrongHint);
        }
      });
      this.keyHandler = (e) => {
        if (host.isGuideOpen?.()) return;
        if (e.key === 'ArrowLeft') setFiber(this.fiberCursor - 5);
        else if (e.key === 'ArrowRight') setFiber(this.fiberCursor + 5);
      };
      window.addEventListener('keydown', this.keyHandler);
    } else if (round.kind === 'nat_pat') {
      const pick = (val) => {
        if (host.isGuideOpen?.()) return;
        if (val === round.answer) advance(round.okMsg);
        else host.loseHeart(round.wrongHint);
      };
      host.bodyEl.querySelectorAll('.js-mt-pick').forEach((btn) => {
        btn.addEventListener('click', () => pick(btn.dataset.v));
      });
      this.keyHandler = (e) => {
        if (host.isGuideOpen?.()) return;
        const n = Number(e.key);
        if (n >= 1 && n <= round.options.length) {
          e.preventDefault();
          pick(round.options[n - 1].id);
        }
      };
      window.addEventListener('keydown', this.keyHandler);
    } else {
      host.bodyEl.querySelectorAll('.js-det-range').forEach((rng) => {
        rng.addEventListener('input', () => {
          this.deterVals[Number(rng.dataset.i)] = Number(rng.value);
          host.render();
        });
      });
      host.bodyEl.querySelector('.js-det-verify')?.addEventListener('click', () => {
        if (host.isGuideOpen?.()) return;
        const targets = round.targets || [[65, 95], [65, 95], [50, 80]];
        const ok = targets.every(([lo, hi], i) => this.deterVals[i] >= lo && this.deterVals[i] <= hi);
        if (ok) {
          advance(round.okMsg);
        } else {
          host.loseHeart(round.wrongHint);
        }
      });
    }
  }

  drawRound(ctx, W, H, round) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#060e1c';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#0f1c33';
    ctx.fillRect(10, 8, W - 20, H - 16);
    ctx.strokeStyle = this.spec.themeAccent || '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 8, W - 20, H - 16);

    if (round.kind === 'fiber_scan') {
      const startX = 28;
      const spanW = W - 56;
      ctx.beginPath();
      for (let px = 0; px <= spanW; px += 2) {
        const m = (px / spanW) * 100;
        const dbm = this.computeDbm(m, round.faultPos);
        const vis = Math.abs(m - this.fiberCursor) < 18 ? 1 : 0.35;
        const shown = -2.2 + (dbm + 2.2) * vis;
        const y = 24 + ((-shown - 2) / 14) * 58;
        if (px === 0) ctx.moveTo(startX + px, y);
        else ctx.lineTo(startX + px, y);
      }
      const curDbm = this.computeDbm(this.fiberCursor, round.faultPos);
      ctx.strokeStyle = curDbm <= -9.5 ? '#fb7185' : '#38bdf8';
      ctx.lineWidth = 2.4;
      ctx.stroke();

      ctx.strokeStyle = 'rgba(251, 113, 133, 0.5)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(startX, 55);
      ctx.lineTo(startX + spanW, 55);
      ctx.stroke();
      ctx.setLineDash([]);

      const probeX = startX + (this.fiberCursor / 100) * spanW;
      ctx.strokeStyle = curDbm <= -9.5 ? '#fb7185' : '#facc15';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(probeX, 14);
      ctx.lineTo(probeX, 94);
      ctx.stroke();

      ctx.fillStyle = '#cbd5e1';
      ctx.font = 'bold 8.5px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`OPTICAL PROBE: ${this.fiberCursor}m (${curDbm.toFixed(1)} dBm)`, W / 2, 103);
      ctx.textAlign = 'left';
    } else if (round.kind === 'nat_pat') {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#7dd3fc';
      ctx.font = 'bold 9px monospace';
      ctx.fillText('PRIVATE LAN -> GATEWAY TRANSLATION -> PUBLIC INTERNET', W / 2, 26);

      const drawBox = (x, title, line1, line2, col) => {
        ctx.fillStyle = '#071222';
        ctx.fillRect(x, 38, 102, 54);
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(x, 38, 102, 54);
        ctx.fillStyle = col;
        ctx.font = 'bold 8.5px monospace';
        ctx.fillText(title, x + 51, 53);
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 8px monospace';
        ctx.fillText(line1, x + 51, 69);
        ctx.fillStyle = '#fde68a';
        ctx.fillText(line2, x + 51, 82);
      };
      drawBox(22, 'LAN HOST', round.lanIp, round.lanPort, '#38bdf8');
      drawBox(139, 'GATEWAY', round.modeHint, 'TABLE', '#facc15');
      drawBox(256, 'PUBLIC WAN', round.pubIp, round.pubPort, '#4ade80');
      ctx.textAlign = 'left';
    } else {
      const labels = round.barLabels || ['CERTAINTY', 'SWIFTNESS', 'PROPORTION'];
      const targets = round.targets || [[65, 95], [65, 95], [50, 80]];
      labels.forEach((lbl, i) => {
        const y = 26 + i * 26;
        const val = this.deterVals[i];
        const [lo, hi] = targets[i];
        const inZone = val >= lo && val <= hi;

        ctx.fillStyle = '#e2e8f0';
        ctx.font = 'bold 9px monospace';
        ctx.fillText(lbl, 24, y + 10);

        const bx = 114;
        const bw = 236;
        ctx.fillStyle = '#071222';
        ctx.fillRect(bx, y, bw, 14);
        // Green target window
        ctx.fillStyle = 'rgba(74, 222, 128, 0.25)';
        ctx.fillRect(bx + (lo / 100) * bw, y, ((hi - lo) / 100) * bw, 14);
        // Actual value bar
        ctx.fillStyle = inZone ? '#4ade80' : '#facc15';
        ctx.fillRect(bx, y + 2, (val / 100) * bw, 10);
        ctx.strokeStyle = '#334155';
        ctx.strokeRect(bx, y, bw, 14);
      });
    }
  }
}
