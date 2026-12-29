// Dept 6 Finale: SOC Command - Graphical 3-Part Minigame (SOC Seal & Phantom Packet Reveal)
// Stage 1: SIEM Alert Triage Queue (Animated SOC Telemetry Radar + 4 Campus Alerts)
// Stage 2: Catalog #68 Interactive RED-STRING EVIDENCE BOARD (Canvas Corkboard linking MAC, Badge, & User-Agent!)
// Stage 3: Evidence-Based SOC Escalation & Attribution Report (< / > Neutral Steppers)
import { DEPT6_DATA } from '../../data/chapters/dept6_soc_command.js';
import { soundManager } from '../../systems/SoundManager.js';
import { getCrushProfile } from '../../systems/PlayerProfile.js';

// Intentionally crossed right-column order so Red Strings crisscross diagonally like a true detective board!
const RIGHT_ORDER = [1, 2, 0];

function subCrush(str, crush) {
  return String(str || '')
    .replace(/\{CRUSH\}/g, crush.name)
    .replace(/\{CRUSH_ACCT\}/g, crush.account);
}

export class Dept6SocMinigame {
  constructor() {
    this.reset();
  }

  reset() {
    this.cleanup();
    this.stage = 1; // 1 = SIEM Triage, 2 = Red-String Evidence Board, 3 = Final Attribution Report
    this.alertIdx = 0;
    this.selectedLeft = null; // pair id or null
    this.selectedRight = null; // pair id or null
    this.linkedPairs = new Set();
    this.particles = [];
    this.sweepAngle = 0;
    this.rafId = null;
    this.keyHandler = null;
    this.lastTs = 0;
    this.choices = {
      trueLead: 0,
      attribution: 0,
      action: 0
    };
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
    if (this._boardResizeHandler) {
      window.removeEventListener('resize', this._boardResizeHandler);
      this._boardResizeHandler = null;
    }
  }

  render(host) {
    this.cleanup();
    const crush = getCrushProfile(host.getState?.()?.playerGender || 'male');
    if (this.stage === 1) this.renderSiemTriage(host, crush);
    else if (this.stage === 2) this.renderRedStringBoard(host, crush);
    else this.renderFinalReport(host, crush);
  }

  spawnParticles(x, y, color) {
    for (let i = 0; i < 14; i += 1) {
      const a = (Math.PI * 2 * i) / 14;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * (36 + Math.random() * 52),
        vy: Math.sin(a) * (36 + Math.random() * 52),
        life: 0.48,
        color
      });
    }
  }

  // --- STAGE 1 / 3: SIEM ALERT TRIAGE QUEUE ---
  renderSiemTriage(host) {
    host.ensureStageGuide('dept6_siem');
    const alerts = DEPT6_DATA.triageAlerts;
    const al = alerts[this.alertIdx];
    if (!al) {
      this.stage = 2;
      this.render(host);
      return;
    }

    const pct = Math.round((this.alertIdx / alerts.length) * 100);
    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 1 / 3: SOC SIEM ALERT TRIAGE</span>
        <span>ALERT ${this.alertIdx + 1} / ${alerts.length}</span>
      </div>
      <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${pct}%"></div></div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap">
            <canvas class="arc-canvas js-siem-cv" width="380" height="106"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket" style="margin-bottom:0;padding:8px 10px;">
            <div class="mg-ticket-head" style="margin-bottom:4px;">
              <span class="mg-code">HOST: ${al.host}</span>
              <span class="mg-time">TIME: ${al.time}</span>
            </div>
            <div class="mg-ticket-sum" style="margin-bottom:3px;font-size:11.5px;">${al.title}</div>
            <div class="mg-ticket-det" style="font-size:10.5px;color:#ffffff;">${al.detail}</div>
          </div>
        </div>
      </div>
      <div class="arc-pad-row">
        <button type="button" class="arc-btn is-safe js-benign">CLOSE (BENIGN / SCHEDULED)</button>
        <button type="button" class="arc-btn is-danger js-escalate">ESCALATE (TRUE LEAD)</button>
      </div>
    `;
    host.renderNotice();

    const canvas = host.bodyEl.querySelector('.js-siem-cv');
    const ctx = canvas.getContext('2d');

    const judge = (escalate) => {
      this.cleanup();
      if (escalate === al.isTrueLead) {
        soundManager.playSfx('interact');
        this.alertIdx += 1;
        if (this.alertIdx >= alerts.length) {
          this.stage = 2;
        }
        host.setNotice(al.okMsg, true);
        host.render();
      } else {
        host.loseHeart(al.wrongHint);
      }
    };

    host.bodyEl.querySelector('.js-benign').addEventListener('click', () => judge(false));
    host.bodyEl.querySelector('.js-escalate').addEventListener('click', () => judge(true));

    this.keyHandler = (e) => {
      if (host.isGuideOpen?.()) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); judge(false); }
      else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); judge(true); }
    };
    window.addEventListener('keydown', this.keyHandler);

    this.lastTs = performance.now();
    const loop = (ts) => {
      const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
      this.lastTs = ts;
      this.sweepAngle = (this.sweepAngle + dt * 2.2) % (Math.PI * 2);
      this.drawSiemRadar(ctx, canvas.width, canvas.height, al);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  drawSiemRadar(ctx, W, H, al) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#050c18';
    ctx.fillRect(0, 0, W, H);

    // Left Circular Campus SIEM Sonar Radar
    const cx = 56;
    const cy = 53;
    ctx.fillStyle = '#071426';
    ctx.beginPath();
    ctx.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#2b4c7e';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, 26, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.stroke();
    // Rotating sonar sweep line
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(this.sweepAngle) * 40, cy + Math.sin(this.sweepAngle) * 40);
    ctx.stroke();
    // Neutral cyan alert blip (never spoils answer!)
    ctx.fillStyle = '#facc15';
    ctx.fillRect(cx + 14, cy - 16, 5, 5);

    // Right SIEM Live Telemetry Stream Bars (100% neutral across all 4 alerts!)
    ctx.fillStyle = '#0b1426';
    ctx.fillRect(112, 10, W - 122, H - 20);
    ctx.strokeStyle = '#2b4c7e';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(112, 10, W - 122, H - 20);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 9px "Roboto Mono", Consolas, "DejaVu Sans Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`SIEM QUEUE // ${al.host} [${al.time}]`, 122, 24);

    // Animated telemetry waveform bars
    const t = performance.now() / 160;
    for (let i = 0; i < 24; i += 1) {
      const h = 8 + Math.round((Math.sin(t + i * 0.65) + 1) * 14);
      ctx.fillStyle = i % 5 === 0 ? '#38bdf8' : '#1e3a5f';
      ctx.fillRect(122 + i * 10, 74 - h, 6, h);
    }

    // Progress dots for the 4 alerts
    for (let k = 0; k < 4; k += 1) {
      const dx = 122 + k * 60;
      ctx.fillStyle = k < this.alertIdx ? '#4ade80' : k === this.alertIdx ? '#facc15' : '#1e293b';
      ctx.fillRect(dx, 82, 50, 6);
    }
  }

  // --- STAGE 2 / 3: INTERACTIVE EVIDENCE CORRELATION BOARD (NATIVE HIGH-DPI + SVG RED STRINGS) ---
  renderRedStringBoard(host, crush) {
    host.ensureStageGuide('dept6_board');
    const pairs = DEPT6_DATA.evidencePairs;
    const linkedCount = this.linkedPairs.size;
    const selectedLeftPair = pairs.find((p) => p.id === this.selectedLeft) || null;
    const selectedRightPair = pairs.find((p) => p.id === this.selectedRight) || null;
    const rightPairs = RIGHT_ORDER.map((origIdx) => pairs[origIdx]);

    const stepPrompt = selectedLeftPair
      ? `Selected "${subCrush(selectedLeftPair.leftTitle, crush)}". Now tap the matching record on the right (MAC, Time, or UA).`
      : selectedRightPair
        ? `Selected "${subCrush(selectedRightPair.rightTitle, crush)}". Now tap the matching artifact on the left (MAC, Time, or UA).`
        : 'Tap any unlinked card on the left OR right, then tap its matching record across the board.';

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 3: EVIDENCE CORRELATION BOARD</span>
        <span>LINKED: ${linkedCount} / 3</span>
      </div>
      <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${Math.round((linkedCount / 3) * 100)}%"></div></div>
      <div class="mg-prompt-head">${stepPrompt}</div>
      <div class="soc-board js-board-cv">
        <svg class="soc-board-svg js-board-svg" aria-hidden="true"></svg>
        <div class="soc-col">
          <div class="soc-col-head">INCIDENT ARTIFACTS (ALERT)</div>
          <div class="soc-card-list">
            ${pairs
              .map((p) => {
                const linked = this.linkedPairs.has(p.id);
                const selected = this.selectedLeft === p.id;
                const readyMatch = Boolean(this.selectedRight) && !linked;
                return `
                  <button
                    type="button"
                    class="soc-ev-card is-left ${linked ? 'is-linked' : ''} ${selected ? 'is-selected' : ''} ${readyMatch ? 'is-targetable' : ''} js-ev-left"
                    data-pair="${p.id}"
                    ${linked ? 'disabled' : ''}
                  >
                    <span class="soc-ev-code font-code">${p.leftCode}</span>
                    <strong class="soc-ev-title font-code">${subCrush(p.leftTitle, crush)}</strong>
                    <span class="soc-ev-sub font-code">${subCrush(p.leftSub, crush)}</span>
                    <span class="soc-pin is-right-pin"></span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
        <div class="soc-col">
          <div class="soc-col-head">LOG / HOST / SUSPECT RECORDS</div>
          <div class="soc-card-list">
            ${rightPairs
              .map((p) => {
                const linked = this.linkedPairs.has(p.id);
                const selected = this.selectedRight === p.id;
                const readyMatch = Boolean(this.selectedLeft) && !linked;
                return `
                  <button
                    type="button"
                    class="soc-ev-card is-right ${linked ? 'is-linked' : ''} ${selected ? 'is-selected' : ''} ${readyMatch ? 'is-targetable' : ''} js-ev-right"
                    data-pair="${p.id}"
                    ${linked ? 'disabled' : ''}
                  >
                    <span class="soc-pin is-left-pin"></span>
                    <span class="soc-ev-code font-code">${p.rightCode}</span>
                    <strong class="soc-ev-title font-code">${subCrush(p.rightTitle, crush)}</strong>
                    <span class="soc-ev-sub font-code">${subCrush(p.rightSub, crush)}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>
      <div class="arc-pad-row">
        <div class="soc-board-status">
          ${
            selectedLeftPair
              ? `STEP 2: MATCHING ${subCrush(selectedLeftPair.leftSub, crush)} -> TAP RIGHT CARD`
              : selectedRightPair
                ? `STEP 2: MATCHING ${subCrush(selectedRightPair.rightSub, crush)} -> TAP LEFT CARD`
                : `STEP 1: PICK ANY UNLINKED CARD LEFT OR RIGHT (${3 - linkedCount} LEFT)`
          }
        </div>
      </div>
    `;
    host.renderNotice();

    const boardEl = host.bodyEl.querySelector('.js-board-cv');
    const svgEl = host.bodyEl.querySelector('.js-board-svg');

    const drawStrings = () => {
      if (!boardEl || !svgEl) return;
      const bRect = boardEl.getBoundingClientRect();
      if (!bRect.width || !bRect.height) return;
      svgEl.setAttribute('viewBox', `0 0 ${bRect.width} ${bRect.height}`);
      const lines = [];
      for (const pairId of this.linkedPairs) {
        const lCard = boardEl.querySelector(`.js-ev-left[data-pair="${pairId}"]`);
        const rCard = boardEl.querySelector(`.js-ev-right[data-pair="${pairId}"]`);
        if (!lCard || !rCard) continue;
        const lr = lCard.getBoundingClientRect();
        const rr = rCard.getBoundingClientRect();
        const x1 = lr.right - bRect.left - 3;
        const y1 = lr.top + lr.height / 2 - bRect.top;
        const x2 = rr.left - bRect.left + 3;
        const y2 = rr.top + rr.height / 2 - bRect.top;
        lines.push(
          `<line x1="${x1}" y1="${y1 + 2}" x2="${x2}" y2="${y2 + 2}" stroke="rgba(0,0,0,0.5)" stroke-width="4" stroke-linecap="round"/>`,
          `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round"/>`,
          `<circle cx="${x1}" cy="${y1}" r="3.5" fill="#facc15" stroke="#ef4444" stroke-width="1.5"/>`,
          `<circle cx="${x2}" cy="${y2}" r="3.5" fill="#facc15" stroke="#ef4444" stroke-width="1.5"/>`
        );
      }
      svgEl.innerHTML = lines.join('');
    };

    requestAnimationFrame(drawStrings);
    const onResize = () => drawStrings();
    window.addEventListener('resize', onResize);
    this._boardResizeHandler = onResize;

    const resolvePair = (leftId, rightId) => {
      const chosenLeft = pairs.find((p) => p.id === leftId);
      if (leftId === rightId) {
        soundManager.playSfx('interact');
        this.linkedPairs.add(leftId);
        this.selectedLeft = null;
        this.selectedRight = null;
        if (this.linkedPairs.size >= 3) {
          this.cleanup();
          this.stage = 3;
          host.setNotice(
            `All 3 correlations verified! MAC + Badge + User-Agent prove Phantom Packet Leader = ${crush.name} (${crush.account}). File your Final SOC Report!`,
            true
          );
          host.render();
        } else {
          host.setNotice(subCrush(chosenLeft.okMsg, crush), true);
          host.render();
        }
      } else {
        this.selectedLeft = null;
        this.selectedRight = null;
        host.loseHeart(subCrush(chosenLeft.wrongHint, crush));
      }
    };

    host.bodyEl.querySelectorAll('.js-ev-left').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (host.isGuideOpen?.()) return;
        const pid = btn.dataset.pair;
        if (this.linkedPairs.has(pid)) return;
        if (this.selectedRight) {
          resolvePair(pid, this.selectedRight);
          return;
        }
        soundManager.playSfx('tap');
        this.selectedLeft = this.selectedLeft === pid ? null : pid;
        this.selectedRight = null;
        host.setNotice(null);
        host.render();
      });
    });

    host.bodyEl.querySelectorAll('.js-ev-right').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (host.isGuideOpen?.()) return;
        const pid = btn.dataset.pair;
        if (this.linkedPairs.has(pid)) return;
        if (this.selectedLeft) {
          resolvePair(this.selectedLeft, pid);
          return;
        }
        soundManager.playSfx('tap');
        this.selectedRight = this.selectedRight === pid ? null : pid;
        this.selectedLeft = null;
        host.setNotice(null);
        host.render();
      });
    });
  }

  // --- STAGE 3 / 3: FINAL EVIDENCE-BASED SOC ATTRIBUTION REPORT ---
  renderFinalReport(host, crush) {
    host.ensureStageGuide('dept6_report');

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 3 / 3: FINDINGS VERIFICATION &amp; ESCALATION</span>
        <span>REVIEW EVIDENCE RECAP -> PICK EACH FINDING</span>
      </div>
      <div class="mg-sw-list js-rep-list"></div>
      <div class="term-actions">
        <button type="button" class="term-submit-btn js-submit-soc">
          SUBMIT FINAL SOC REPORT &amp; UNMASK PHANTOM PACKET
        </button>
      </div>
    `;

    const listEl = host.bodyEl.querySelector('.js-rep-list');

    for (const pol of DEPT6_DATA.reportPolicies) {
      const idx = this.choices[pol.id] || 0;
      const curOpt = pol.options[idx];
      const row = document.createElement('div');
      row.className = 'soc-finding-card';
      row.innerHTML = `
        <div class="soc-finding-left">
          <strong class="soc-finding-title">${pol.label}</strong>
          <div class="soc-finding-recap">${subCrush(pol.recap || '', crush)}</div>
        </div>
        <div class="soc-finding-center">
          <span class="soc-choice-text">${subCrush(curOpt.label, crush)}</span>
        </div>
        <div class="soc-finding-controls">
          <button type="button" class="mg-step-btn js-prev" aria-label="Previous option">&lt;</button>
          <span class="mg-step-idx">${idx + 1}/${pol.options.length}</span>
          <button type="button" class="mg-step-btn js-next" aria-label="Next option">&gt;</button>
        </div>
      `;
      row.querySelector('.js-prev').addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.choices[pol.id] = (idx - 1 + pol.options.length) % pol.options.length;
        host.setNotice(null);
        host.render();
      });
      row.querySelector('.js-next').addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.choices[pol.id] = (idx + 1) % pol.options.length;
        host.setNotice(null);
        host.render();
      });
      listEl.appendChild(row);
    }

    host.bodyEl.querySelector('.js-submit-soc').addEventListener('click', () => {
      for (const pol of DEPT6_DATA.reportPolicies) {
        const picked = pol.options[this.choices[pol.id] || 0];
        if (picked.value !== pol.answer) {
          const specificHint = pol.optionHints?.[picked.value] || pol.wrongHint;
          host.loseHeart(subCrush(specificHint, crush));
          return;
        }
      }
      host.complete(host.getHearts());
    });

    host.renderNotice();
  }
}
