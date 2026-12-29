// Reusable JSON-Driven Cipher Lab & Logic Workbench Engine (Phase 3 Side Quest Template)
// Supports 4 interactive modes: 'atbash', 'recipe' (Base32 / XOR / Vigenere), 'token_hash', and 'vending_logic'!
import { soundManager } from '../../systems/SoundManager.js';

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function atbashTransform(text) {
  let out = '';
  for (const ch of String(text || '')) {
    const code = ch.charCodeAt(0);
    if (code >= 65 && code <= 90) out += String.fromCharCode(90 - (code - 65));
    else if (code >= 97 && code <= 122) out += String.fromCharCode(122 - (code - 97));
    else out += ch;
  }
  return out;
}

export class CipherLabMinigame {
  constructor(spec) {
    this.spec = spec;
    this.keyHandler = null;
    this.reset();
  }

  reset() {
    this.cleanup();
    this.idx = 0;
    this.mirrorActive = false;
    this.selectedRecipeId = null;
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
    const total = this.spec.rounds.length;
    const round = this.spec.rounds[this.idx];
    if (!round) {
      host.complete(host.getHearts());
      return;
    }

    const pct = Math.round((this.idx / total) * 100);
    let ctrlExtrasHtml = '';
    let footerBtnsHtml = '';

    if (round.kind === 'atbash') {
      ctrlExtrasHtml = `
        <div style="display:flex;gap:6px;margin-top:6px;">
          <button type="button" class="mg-mini-btn js-tool-btn js-toggle-mirror" style="padding:5px 10px;border-color:#38bdf8;color:${
            this.mirrorActive ? '#060d19' : '#7dd3fc'
          };background:${this.mirrorActive ? '#38bdf8' : '#0b1526'};font-weight:800;">
            ${this.mirrorActive ? 'ATBASH MIRROR: ON' : 'TOGGLE ATBASH MIRROR'}
          </button>
        </div>
      `;
      footerBtnsHtml = round.options
        .map(
          (opt, i) => `
          <button type="button" class="arc-btn is-nav js-cl-pick" data-v="${escapeHtml(opt.id)}">
            [${i + 1}] ${escapeHtml(opt.label)}
          </button>
        `
        )
        .join('');
    } else if (round.kind === 'recipe') {
      const activeId = this.selectedRecipeId || round.recipes[0].id;
      this.selectedRecipeId = activeId;
      ctrlExtrasHtml = `
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-top:6px;">
          ${round.recipes
            .map(
              (r) => `
            <button type="button" class="mg-mini-btn js-tool-btn js-recipe-chip" data-r="${escapeHtml(r.id)}" style="padding:6px 5px;border-color:${
                activeId === r.id ? '#facc15' : '#334155'
              };background:${activeId === r.id ? '#1e3a5f' : '#091426'};color:#f8fafc;font-weight:800;">
              ${escapeHtml(r.label)}
            </button>
          `
            )
            .join('')}
        </div>
      `;
      footerBtnsHtml = `
        <button type="button" class="term-submit-btn js-lock-recipe">
          LOCK DECODED OUTPUT
        </button>
      `;
    } else if (round.kind === 'token_hash') {
      footerBtnsHtml = `
        <button type="button" class="arc-btn is-nav js-cl-pick" data-v="A">[1] PICK TOKEN A</button>
        <button type="button" class="arc-btn is-safe js-cl-pick" data-v="B">[2] PICK TOKEN B</button>
      `;
    } else {
      // vending_logic
      footerBtnsHtml = round.options
        .map(
          (opt, i) => `
          <button type="button" class="arc-btn is-nav js-cl-pick" data-v="${escapeHtml(opt.id)}">
            [${i + 1}] ${escapeHtml(opt.label)}
          </button>
        `
        )
        .join('');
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
            <canvas class="arc-canvas js-cl-cv" width="380" height="118"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket" style="margin-bottom:0;">
            <div class="mg-ticket-head">
              <span class="mg-code">${escapeHtml(round.badge || 'CIPHER LAB')}</span>
              <span class="mg-time">${escapeHtml(round.kind.toUpperCase().replace('_', ' '))}</span>
            </div>
            <div class="mg-ticket-sum">${escapeHtml(round.title)}</div>
            <div class="mg-ticket-det" style="color:#ffffff;">${escapeHtml(round.prompt)}</div>
            ${ctrlExtrasHtml}
          </div>
        </div>
      </div>
      <div class="arc-pad-row">${footerBtnsHtml}</div>
    `;
    host.renderNotice();

    const cv = host.bodyEl.querySelector('.js-cl-cv');
    if (cv) {
      this.drawRound(cv.getContext('2d'), cv.width, cv.height, round);
    }

    const advance = (okMsg) => {
      soundManager.playSfx('interact');
      this.idx += 1;
      this.mirrorActive = false;
      this.selectedRecipeId = null;
      if (this.idx >= total) {
        this.cleanup();
        host.complete(host.getHearts());
      } else {
        host.setNotice(okMsg, true);
        host.render();
      }
    };

    host.bodyEl.querySelector('.js-toggle-mirror')?.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.mirrorActive = !this.mirrorActive;
      host.render();
    });

    host.bodyEl.querySelectorAll('.js-recipe-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.selectedRecipeId = btn.dataset.r;
        host.render();
      });
    });

    host.bodyEl.querySelector('.js-lock-recipe')?.addEventListener('click', () => {
      if (host.isGuideOpen?.()) return;
      if (this.selectedRecipeId === round.correctRecipe) {
        advance(round.okMsg);
      } else {
        host.loseHeart(round.wrongHint);
      }
    });

    const pickChoice = (val) => {
      if (host.isGuideOpen?.()) return;
      if (val === round.answer) {
        advance(round.okMsg);
      } else {
        host.loseHeart(round.wrongHint);
      }
    };

    host.bodyEl.querySelectorAll('.js-cl-pick').forEach((btn) => {
      btn.addEventListener('click', () => pickChoice(btn.dataset.v));
    });

    this.keyHandler = (e) => {
      if (host.isGuideOpen?.()) return;
      if (round.kind === 'recipe' && e.key === 'Enter') {
        e.preventDefault();
        if (this.selectedRecipeId === round.correctRecipe) advance(round.okMsg);
        else host.loseHeart(round.wrongHint);
        return;
      }
      const num = Number(e.key);
      if (round.kind === 'token_hash') {
        if (num === 1) pickChoice('A');
        else if (num === 2) pickChoice('B');
      } else if (round.options && num >= 1 && num <= round.options.length) {
        e.preventDefault();
        pickChoice(round.options[num - 1].id);
      }
    };
    window.addEventListener('keydown', this.keyHandler);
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

    ctx.textAlign = 'center';
    if (round.kind === 'atbash') {
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 8.5px monospace';
      ctx.fillText('ATBASH MIRROR: A<->Z  B<->Y  C<->X ... M<->N', W / 2, 26);

      ctx.fillStyle = '#071222';
      ctx.fillRect(24, 36, W - 48, 28);
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(24, 36, W - 48, 28);
      ctx.fillStyle = '#fda4af';
      ctx.font = 'bold 12px monospace';
      ctx.fillText(`CIPHER: ${round.ciphertext}`, W / 2, 54);

      const shown = this.mirrorActive ? atbashTransform(round.ciphertext) : '??? (TOGGLE MIRROR!)';
      ctx.fillStyle = this.mirrorActive ? '#052e16' : '#0b1426';
      ctx.fillRect(24, 72, W - 48, 28);
      ctx.strokeStyle = this.mirrorActive ? '#4ade80' : '#38bdf8';
      ctx.strokeRect(24, 72, W - 48, 28);
      ctx.fillStyle = this.mirrorActive ? '#86efac' : '#7dd3fc';
      ctx.font = 'bold 12px monospace';
      ctx.fillText(shown, W / 2, 90);
    } else if (round.kind === 'recipe') {
      const rec = round.recipes.find((r) => r.id === this.selectedRecipeId) || round.recipes[0];
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 8.5px monospace';
      ctx.fillText('INTERCEPTED PAYLOAD -> LIVE RECIPE PREVIEW', W / 2, 25);

      ctx.fillStyle = '#071222';
      ctx.fillRect(22, 34, W - 44, 28);
      ctx.strokeStyle = '#818cf8';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(22, 34, W - 44, 28);
      ctx.fillStyle = '#e0e7ff';
      ctx.font = 'bold 11px monospace';
      ctx.fillText(String(round.payload).slice(0, 34), W / 2, 52);

      const isReadable = rec.id === round.correctRecipe;
      ctx.fillStyle = isReadable ? '#052e16' : '#1e293b';
      ctx.fillRect(22, 70, W - 44, 30);
      ctx.strokeStyle = isReadable ? '#4ade80' : '#facc15';
      ctx.strokeRect(22, 70, W - 44, 30);
      ctx.fillStyle = isReadable ? '#86efac' : '#fde68a';
      ctx.font = 'bold 11px monospace';
      ctx.fillText(`${rec.label}: ${rec.output}`, W / 2, 89);
    } else if (round.kind === 'token_hash') {
      const drawPane = (x, label, token, meta, accent) => {
        ctx.fillStyle = '#071222';
        ctx.fillRect(x, 22, 162, 76);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(x, 22, 162, 76);
        ctx.fillStyle = accent;
        ctx.font = 'bold 9.5px monospace';
        ctx.fillText(label, x + 81, 39);
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 9px monospace';
        ctx.fillText(String(token).slice(0, 20), x + 81, 61);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = 'bold 8px monospace';
        ctx.fillText(String(meta).slice(0, 22), x + 81, 82);
      };
      drawPane(22, 'TOKEN A', round.tokenA, round.metaA, '#38bdf8');
      drawPane(196, 'TOKEN B', round.tokenB, round.metaB, '#4ade80');
    } else {
      // vending_logic
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 8.5px monospace';
      ctx.fillText('MERCH CART API TELEMETRY (TAMPER CHECK)', W / 2, 26);

      const rows = round.cartRows || [];
      rows.slice(0, 3).forEach(([k, v], i) => {
        const y = 42 + i * 21;
        ctx.fillStyle = '#071222';
        ctx.fillRect(28, y - 10, W - 56, 17);
        ctx.strokeStyle = '#334155';
        ctx.strokeRect(28, y - 10, W - 56, 17);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#facc15';
        ctx.font = 'bold 9.5px monospace';
        ctx.fillText(String(k), 38, y + 2);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#fda4af';
        ctx.fillText(String(v), W - 38, y + 2);
      });
    }
    ctx.textAlign = 'left';
  }
}
