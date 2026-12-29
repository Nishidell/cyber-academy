// Reusable JSON-Driven Inspector Card Engine (Phase 2 Side Quest Template)
// Hosts #55 Extension Lens, #100 FIDO2 Key Check, and future Phase 3 card-audit quests inside TerminalOverlay!
import { soundManager } from '../../systems/SoundManager.js';
import { shuffleNoRepeat } from '../../utils/shuffle.js';

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export class InspectorCardMinigame {
  constructor(spec) {
    this.spec = spec;
    this.lastSig = '';
    this.keyHandler = null;
    this.reset();
  }

  reset() {
    this.cleanup();
    this.idx = 0;
    this.lastStatus = null;
    const res = shuffleNoRepeat(
      this.spec.cards,
      (card) => card.id,
      this.lastSig
    );
    this.lastSig = res.signature;
    this.deck = res.list;
  }

  cleanup() {
    if (this.keyHandler) {
      window.removeEventListener('keydown', this.keyHandler);
      this.keyHandler = null;
    }
  }

  render(host) {
    this.cleanup();
    host.ensureStageGuide(this.spec.tourKey);
    const total = this.deck.length;
    const card = this.deck[this.idx];
    if (!card) {
      host.complete(host.getHearts());
      return;
    }

    const pct = Math.round((this.idx / total) * 100);
    const rowsHtml = (card.visualRows || [])
      .map(
        ([k, v]) => `
        <div style="display:flex;justify-content:space-between;gap:8px;padding:3px 6px;background:#071222;border:1px solid #1e3a5f;border-radius:4px;font-size:11px;">
          <span style="color:#94a3b8;font-weight:800;">${escapeHtml(k)}</span>
          <span style="color:#7dd3fc;font-weight:700;text-align:right;word-break:break-word;">${escapeHtml(v)}</span>
        </div>
      `
      )
      .join('');

    const verdictBtnsHtml = this.spec.verdicts
      .map(
        (v, i) => `
        <button type="button" class="arc-btn ${v.cls} js-ic-verdict" data-v="${escapeHtml(v.id)}" data-idx="${i}">
          [${i + 1}] ${escapeHtml(v.label)}
        </button>
      `
      )
      .join('');

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>${escapeHtml(this.spec.stageLabel)}</span>
        <span>CASE ${this.idx + 1} / ${total}</span>
      </div>
      <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${pct}%"></div></div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap" style="margin-bottom:5px;">
            <canvas class="arc-canvas js-ic-cv" width="380" height="118"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket" style="margin-bottom:0;">
            <div class="mg-ticket-head">
              <span class="mg-code">${escapeHtml(card.badge)}</span>
              <span class="mg-time">INSPECT &amp; DECIDE</span>
            </div>
            <div class="mg-ticket-sum">${escapeHtml(card.title)}</div>
            <div class="mg-ticket-det" style="color:#cbd5e1;margin-bottom:5px;">${escapeHtml(card.subtitle)}</div>
            <div style="display:flex;flex-direction:column;gap:3px;margin-bottom:6px;" class="font-code">${rowsHtml}</div>
            <div class="mg-ticket-det" style="color:#ffffff;">${escapeHtml(card.summary)}</div>
          </div>
        </div>
      </div>
      <div class="arc-pad-row">${verdictBtnsHtml}</div>
    `;
    host.renderNotice();

    const cv = host.bodyEl.querySelector('.js-ic-cv');
    if (cv) {
      this.drawVisual(cv.getContext('2d'), cv.width, cv.height, card);
    }

    const submitVerdict = (verdictId) => {
      if (host.isGuideOpen?.()) return;
      if (verdictId === card.answer) {
        soundManager.playSfx('interact');
        this.lastStatus = 'ok';
        this.idx += 1;
        if (this.idx >= total) {
          this.cleanup();
          host.complete(host.getHearts());
        } else {
          host.setNotice(card.okMsg, true);
          host.render();
        }
      } else {
        this.lastStatus = 'err';
        host.loseHeart(card.wrongHint);
      }
    };

    host.bodyEl.querySelectorAll('.js-ic-verdict').forEach((btn) => {
      btn.addEventListener('click', () => submitVerdict(btn.dataset.v));
    });

    this.keyHandler = (e) => {
      if (host.isGuideOpen?.()) return;
      const num = Number(e.key);
      if (num >= 1 && num <= this.spec.verdicts.length) {
        e.preventDefault();
        submitVerdict(this.spec.verdicts[num - 1].id);
      }
    };
    window.addEventListener('keydown', this.keyHandler);
  }

  drawVisual(ctx, W, H, card) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#060e1c';
    ctx.fillRect(0, 0, W, H);

    const accent = this.spec.themeAccent || '#38bdf8';

    // Outer diagnostic bezel frame
    ctx.fillStyle = '#0f1c33';
    ctx.fillRect(10, 8, W - 20, H - 16);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 8, W - 20, H - 16);

    if (this.spec.visualKind === 'extension') {
      // Browser Extension Puzzle Badge Icon on Left
      ctx.fillStyle = '#162847';
      ctx.fillRect(22, 22, 54, 54);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(22, 22, 54, 54);

      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(36, 36, 26, 24);
      ctx.fillRect(45, 30, 8, 8);
      ctx.fillRect(60, 44, 8, 8);
      ctx.fillStyle = '#060e1c';
      ctx.fillRect(40, 44, 6, 8);

      // Header & manifest rows
      ctx.textAlign = 'left';
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 11px monospace';
      ctx.fillText(String(card.visualTitle || card.title).slice(0, 26), 88, 34);

      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 8.5px monospace';
      ctx.fillText(`MANIFEST AUDIT // ${card.visualStatus || 'INSPECT'}`, 88, 49);

      const rows = card.visualRows || [];
      rows.slice(0, 3).forEach(([k, v], i) => {
        const y = 66 + i * 14;
        ctx.fillStyle = '#091426';
        ctx.fillRect(88, y - 9, 266, 12);
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 8px monospace';
        ctx.fillText(String(k).slice(0, 8), 93, y);
        ctx.fillStyle = '#7dd3fc';
        ctx.fillText(String(v).slice(0, 28), 148, y);
      });

      ctx.fillStyle = '#64748b';
      ctx.font = 'bold 8px monospace';
      ctx.fillText('BROWSER LENS v1.0', 22, 96);
    } else if (this.spec.visualKind === 'fido2') {
      // Hardware FIDO2 USB Key Icon on Left
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(22, 26, 52, 34);
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(22, 26, 52, 34);
      // USB gold contacts
      ctx.fillStyle = '#facc15';
      ctx.fillRect(74, 34, 12, 18);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(78, 37, 4, 4);
      ctx.fillRect(78, 45, 4, 4);
      // Capacitive gold ring on key
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.arc(48, 43, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#060e1c';
      ctx.beginPath();
      ctx.arc(48, 43, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#86efac';
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('FIDO2 KEY', 48, 74);

      // Origin Verifier Box on Right
      ctx.textAlign = 'left';
      ctx.fillStyle = '#071222';
      ctx.fillRect(98, 22, 258, 74);
      ctx.strokeStyle = '#2b4c7e';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(98, 22, 258, 74);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 10px monospace';
      ctx.fillText(String(card.visualTitle || card.title).slice(0, 31), 108, 40);

      const rows = card.visualRows || [];
      rows.slice(0, 3).forEach(([k, v], i) => {
        const y = 58 + i * 15;
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 8.5px monospace';
        ctx.fillText(String(k).slice(0, 8), 108, y);
        ctx.fillStyle = '#fde68a';
        ctx.fillText(String(v).slice(0, 26), 166, y);
      });
    } else {
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(String(card.visualTitle || card.title).slice(0, 34), W / 2, H / 2 - 4);
      ctx.fillStyle = '#7dd3fc';
      ctx.font = 'bold 9.5px monospace';
      ctx.fillText(String(card.visualStatus || 'INSPECT CARD'), W / 2, H / 2 + 16);
      ctx.textAlign = 'left';
    }
  }
}
