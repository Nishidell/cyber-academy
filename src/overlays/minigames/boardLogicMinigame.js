// Reusable JSON-Driven Board Logic Engine (Deduction Matrix & Chunk Sequencing)
// Supports two tactile mobile-first round modes: 'matrix' (row-to-column assignment) and 'sequence' (tap-to-order slots).
import { soundManager } from '../../systems/SoundManager.js';
import { shuffleNoRepeat } from '../../utils/shuffle.js';

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export class BoardLogicMinigame {
  constructor(spec) {
    this.spec = spec;
    this.keyHandler = null;
    this.lastSeqSig = {};
    this.reset();
  }

  reset() {
    this.cleanup();
    this.roundIdx = 0;
    this.selections = {};
    this.badRows = new Set();
    this.seqSlots = [];
    this.seqPool = [];
    this.initRoundState();
  }

  cleanup() {
    if (this.keyHandler) {
      window.removeEventListener('keydown', this.keyHandler);
      this.keyHandler = null;
    }
  }

  initRoundState() {
    const round = (this.spec.rounds || [])[this.roundIdx];
    this.selections = {};
    this.badRows = new Set();
    this.seqSlots = [];
    this.seqPool = [];
    if (!round) return;

    if (round.mode === 'sequence') {
      const tiles = round.tiles || [];
      const res = shuffleNoRepeat(
        tiles,
        (t) => t.id,
        this.lastSeqSig[round.id || this.roundIdx] || ''
      );
      this.lastSeqSig[round.id || this.roundIdx] = res.signature;
      this.seqPool = res.list.map((t) => ({ ...t }));
      this.seqSlots = new Array(tiles.length).fill(null);
    }
  }

  render(host) {
    this.cleanup();
    host.ensureStageGuide(this.spec.tourKey || 'side_board_logic');

    const rounds = this.spec.rounds || [];
    const round = rounds[this.roundIdx];
    if (!round) {
      host.complete(host.getHearts());
      return;
    }

    const pct = Math.round((this.roundIdx / rounds.length) * 100);
    const cluesHtml = (round.clues || [])
      .map(
        (c) =>
          `<div style="font-size:10.5px;line-height:1.35;color:#dbeafe;padding:3px 6px;background:#0a1930;border:1px solid #1e3a5f;border-radius:4px;">${escapeHtml(c)}</div>`
      )
      .join('');

    if (round.mode === 'matrix') {
      this.renderMatrix(host, round, rounds.length, pct, cluesHtml);
    } else {
      this.renderSequence(host, round, rounds.length, pct, cluesHtml);
    }
  }

  renderMatrix(host, round, totalRounds, pct, cluesHtml) {
    const cols = round.cols || [];
    const rows = round.rows || [];
    const rowsHtml = rows
      .map((r) => {
        const picked = this.selections[r.id] || '';
        const isBad = this.badRows.has(r.id);
        const btnHtml = cols
          .map((c) => {
            const active = picked === c.id;
            const bg = active ? '#0284c7' : '#0f2340';
            const bd = active ? '#7dd3fc' : '#26456e';
            const fg = active ? '#ffffff' : '#cbd5e1';
            return `<button type="button" class="js-bl-cell" data-row="${escapeHtml(r.id)}" data-col="${escapeHtml(c.id)}" style="flex:1 1 0;min-width:68px;padding:6px 4px;border-radius:5px;border:1.5px solid ${bd};background:${bg};color:${fg};font-family:inherit;font-size:10px;font-weight:800;cursor:pointer;line-height:1.2;">${escapeHtml(c.label)}</button>`;
          })
          .join('');
        return `
          <div style="padding:6px;border-radius:6px;border:1.5px solid ${isBad ? '#ef4444' : '#1e3a5f'};background:${isBad ? '#2a121b' : '#071222'};display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <span style="font-size:11px;font-weight:800;color:#f8fafc;">${escapeHtml(r.label)}</span>
              ${r.sub ? `<span style="font-size:9.5px;color:#94a3b8;">${escapeHtml(r.sub)}</span>` : ''}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;">${btnHtml}</div>
          </div>
        `;
      })
      .join('');

    const allFilled = rows.every((r) => Boolean(this.selections[r.id]));

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>${escapeHtml(this.spec.stageLabel)}</span>
        <span>BOARD ${this.roundIdx + 1} / ${totalRounds}</span>
      </div>
      <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${pct}%"></div></div>
      <div class="mg-ticket" style="margin-bottom:6px;">
        <div class="mg-ticket-head">
          <span class="mg-code">${escapeHtml(round.badge || 'LOGIC MATRIX')}</span>
          <span class="mg-time">ASSIGN EACH ROW</span>
        </div>
        <div class="mg-ticket-sum">${escapeHtml(round.title)}</div>
        <div class="mg-ticket-det" style="color:#cbd5e1;margin-bottom:5px;">${escapeHtml(round.prompt || '')}</div>
        ${cluesHtml ? `<div style="display:flex;flex-direction:column;gap:3px;">${cluesHtml}</div>` : ''}
      </div>
      <div style="display:flex;flex-direction:column;gap:5px;margin-bottom:8px;">${rowsHtml}</div>
      <div class="arc-pad-row">
        <button type="button" class="arc-btn is-nav js-bl-clear">CLEAR</button>
        <button type="button" class="arc-btn is-safe js-bl-verify" ${allFilled ? '' : 'disabled'}>VERIFY MATRIX</button>
      </div>
    `;
    host.renderNotice();

    host.bodyEl.querySelectorAll('.js-bl-cell').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (host.isGuideOpen?.()) return;
        soundManager.playSfx('tap');
        const rId = btn.dataset.row;
        const cId = btn.dataset.col;
        this.selections[rId] = cId;
        this.badRows.delete(rId);
        this.render(host);
      });
    });

    const clearBtn = host.bodyEl.querySelector('.js-bl-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (host.isGuideOpen?.()) return;
        soundManager.playSfx('tap');
        this.selections = {};
        this.badRows.clear();
        this.render(host);
      });
    }

    const verifyBtn = host.bodyEl.querySelector('.js-bl-verify');
    if (verifyBtn) {
      verifyBtn.addEventListener('click', () => {
        if (host.isGuideOpen?.()) return;
        if (!rows.every((r) => Boolean(this.selections[r.id]))) return;
        const wrong = rows.filter((r) => this.selections[r.id] !== r.answer);
        if (wrong.length === 0) {
          soundManager.playSfx('interact');
          this.roundIdx += 1;
          if (this.roundIdx >= totalRounds) {
            this.cleanup();
            host.complete(host.getHearts());
          } else {
            this.initRoundState();
            host.setNotice(round.okMsg, true);
            host.render();
          }
        } else {
          this.badRows = new Set(wrong.map((w) => w.id));
          host.loseHeart(round.wrongHint);
        }
      });
    }
  }

  renderSequence(host, round, totalRounds, pct, cluesHtml) {
    const usedIds = new Set(this.seqSlots.filter(Boolean).map((t) => t.id));
    const slotsHtml = this.seqSlots
      .map((slot, i) => {
        if (slot) {
          return `
            <button type="button" class="js-bl-slot" data-idx="${i}" style="text-align:left;padding:6px 8px;border-radius:6px;border:1.5px solid #38bdf8;background:#0c2d48;color:#f8fafc;font-family:inherit;font-size:10.5px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:8px;">
              <span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:4px;background:#0284c7;color:#fff;font-size:10px;flex-shrink:0;">${i + 1}</span>
              <span style="flex:1;">${escapeHtml(slot.label)}</span>
              <span style="font-size:9px;color:#7dd3fc;">TAP TO REMOVE</span>
            </button>
          `;
        }
        return `
          <div style="padding:6px 8px;border-radius:6px;border:1.5px dashed #334155;background:#060e1c;color:#64748b;font-size:10.5px;font-weight:700;display:flex;align-items:center;gap:8px;">
            <span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:4px;background:#1e293b;color:#94a3b8;font-size:10px;flex-shrink:0;">${i + 1}</span>
            <span>Empty slot #${i + 1}</span>
          </div>
        `;
      })
      .join('');

    const poolHtml = this.seqPool
      .filter((t) => !usedIds.has(t.id))
      .map(
        (t) => `
        <button type="button" class="js-bl-tile" data-id="${escapeHtml(t.id)}" style="text-align:left;padding:7px 9px;border-radius:6px;border:1.5px solid #3b82f6;background:#10223d;color:#e0f2fe;font-family:inherit;font-size:10.5px;font-weight:800;cursor:pointer;line-height:1.25;">
          ${escapeHtml(t.label)}
          ${t.sub ? `<div style="font-size:9px;font-weight:600;color:#93c5fd;margin-top:2px;">${escapeHtml(t.sub)}</div>` : ''}
        </button>
      `
      )
      .join('');

    const allPlaced = this.seqSlots.every(Boolean);

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>${escapeHtml(this.spec.stageLabel)}</span>
        <span>BOARD ${this.roundIdx + 1} / ${totalRounds}</span>
      </div>
      <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${pct}%"></div></div>
      <div class="mg-ticket" style="margin-bottom:6px;">
        <div class="mg-ticket-head">
          <span class="mg-code">${escapeHtml(round.badge || 'SEQUENCE BOARD')}</span>
          <span class="mg-time">ORDER 1 TO ${this.seqSlots.length}</span>
        </div>
        <div class="mg-ticket-sum">${escapeHtml(round.title)}</div>
        <div class="mg-ticket-det" style="color:#cbd5e1;margin-bottom:5px;">${escapeHtml(round.prompt || '')}</div>
        ${cluesHtml ? `<div style="display:flex;flex-direction:column;gap:3px;">${cluesHtml}</div>` : ''}
      </div>
      <div style="font-size:9.5px;font-weight:800;color:#7dd3fc;margin-bottom:3px;letter-spacing:0.4px;">ORDERED SLOTS (TAP TO UNDO)</div>
      <div style="display:flex;flex-direction:column;gap:4px;margin-bottom:7px;">${slotsHtml}</div>
      ${
        poolHtml
          ? `<div style="font-size:9.5px;font-weight:800;color:#fbbf24;margin-bottom:3px;letter-spacing:0.4px;">AVAILABLE PIECES (TAP TO PLACE)</div>
             <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:8px;">${poolHtml}</div>`
          : ''
      }
      <div class="arc-pad-row">
        <button type="button" class="arc-btn is-nav js-bl-clear">CLEAR</button>
        <button type="button" class="arc-btn is-safe js-bl-verify" ${allPlaced ? '' : 'disabled'}>VERIFY ORDER</button>
      </div>
    `;
    host.renderNotice();

    host.bodyEl.querySelectorAll('.js-bl-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (host.isGuideOpen?.()) return;
        const tile = this.seqPool.find((t) => t.id === btn.dataset.id);
        const openIdx = this.seqSlots.findIndex((s) => !s);
        if (!tile || openIdx === -1) return;
        soundManager.playSfx('tap');
        this.seqSlots[openIdx] = tile;
        this.render(host);
      });
    });

    host.bodyEl.querySelectorAll('.js-bl-slot').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (host.isGuideOpen?.()) return;
        const idx = Number(btn.dataset.idx);
        if (idx >= 0 && idx < this.seqSlots.length && this.seqSlots[idx]) {
          soundManager.playSfx('tap');
          this.seqSlots[idx] = null;
          this.render(host);
        }
      });
    });

    const clearBtn = host.bodyEl.querySelector('.js-bl-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (host.isGuideOpen?.()) return;
        soundManager.playSfx('tap');
        this.seqSlots = new Array(this.seqSlots.length).fill(null);
        this.render(host);
      });
    }

    const verifyBtn = host.bodyEl.querySelector('.js-bl-verify');
    if (verifyBtn) {
      verifyBtn.addEventListener('click', () => {
        if (host.isGuideOpen?.()) return;
        if (!this.seqSlots.every(Boolean)) return;
        const pickedIds = this.seqSlots.map((s) => s.id);
        const answerIds = round.answerOrder || [];
        const match =
          pickedIds.length === answerIds.length &&
          pickedIds.every((id, i) => id === answerIds[i]);
        if (match) {
          soundManager.playSfx('interact');
          this.roundIdx += 1;
          if (this.roundIdx >= totalRounds) {
            this.cleanup();
            host.complete(host.getHearts());
          } else {
            this.initRoundState();
            host.setNotice(round.okMsg, true);
            host.render();
          }
        } else {
          host.loseHeart(round.wrongHint);
        }
      });
    }
  }
}
