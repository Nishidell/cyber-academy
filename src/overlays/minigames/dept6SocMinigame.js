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
    ctx.font = 'bold 8.5px "Pixelify Sans", monospace';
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

  // --- STAGE 2 / 3: CATALOG #68 INTERACTIVE RED-STRING EVIDENCE BOARD ---
  renderRedStringBoard(host, crush) {
    host.ensureStageGuide('dept6_board');
    const pairs = DEPT6_DATA.evidencePairs;
    const linkedCount = this.linkedPairs.size;

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 3: RED-STRING EVIDENCE BOARD</span>
        <span>CORRELATIONS: ${linkedCount} / 3</span>
      </div>
      <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${Math.round((linkedCount / 3) * 100)}%"></div></div>
      <div class="arc-canvas-wrap mg-editable-cue">
        <canvas class="arc-canvas js-board-cv" width="380" height="168" style="cursor:pointer;touch-action:none;"></canvas>
      </div>
      <div class="arc-pad-row">
        <button type="button" class="arc-btn is-nav js-hint-tap" style="flex:1;cursor:default;">
          ${
            this.selectedLeft
              ? 'PIN SELECTED! NOW TAP ITS MATCHING CARD ON THE RIGHT ->'
              : 'STEP 1: TAP A LEFT EVIDENCE CARD, THEN TAP ITS RIGHT MATCH!'
          }
        </button>
      </div>
    `;
    host.renderNotice();

    const canvas = host.bodyEl.querySelector('.js-board-cv');
    const ctx = canvas.getContext('2d');

    // Card layout geometry on 380x168 Corkboard
    const leftCards = pairs.map((p, idx) => ({
      pair: p,
      x: 16,
      y: 14 + idx * 50,
      w: 144,
      h: 42,
      pinX: 152,
      pinY: 35 + idx * 50
    }));
    const rightCards = RIGHT_ORDER.map((origIdx, rowIdx) => ({
      pair: pairs[origIdx],
      x: 220,
      y: 14 + rowIdx * 50,
      w: 144,
      h: 42,
      pinX: 228,
      pinY: 35 + rowIdx * 50
    }));

    const handleTap = (cx, cy) => {
      if (host.isGuideOpen?.()) return;

      // Check left column tap
      for (const lc of leftCards) {
        if (cx >= lc.x - 4 && cx <= lc.x + lc.w + 4 && cy >= lc.y - 2 && cy <= lc.y + lc.h + 2) {
          if (this.linkedPairs.has(lc.pair.id)) return;
          soundManager.playSfx('tap');
          this.selectedLeft = lc.pair.id;
          host.setNotice(
            `Selected ${lc.pair.leftCode} (${subCrush(lc.pair.leftTitle, crush)})! Now tap its matching proof card on the RIGHT!`,
            false
          );
          host.render();
          return;
        }
      }

      // Check right column tap
      for (const rc of rightCards) {
        if (cx >= rc.x - 4 && cx <= rc.x + rc.w + 4 && cy >= rc.y - 2 && cy <= rc.y + rc.h + 2) {
          if (this.linkedPairs.has(rc.pair.id)) return;
          if (!this.selectedLeft) {
            soundManager.playSfx('tap');
            host.setNotice('Tap an unlinked evidence card on the LEFT column first, then tap its matching card on the RIGHT!', false);
            host.render();
            return;
          }

          const chosenLeft = pairs.find((p) => p.id === this.selectedLeft);
          if (rc.pair.id === this.selectedLeft) {
            soundManager.playSfx('interact');
            this.linkedPairs.add(rc.pair.id);
            this.selectedLeft = null;
            this.spawnParticles(190, (rc.pinY + leftCards.find((l) => l.pair.id === rc.pair.id).pinY) / 2, '#ef4444');
            this.spawnParticles(rc.pinX, rc.pinY, '#facc15');

            if (this.linkedPairs.size >= 3) {
              this.cleanup();
              this.stage = 3;
              host.setNotice(
                `ALL 3 RED STRINGS LOCKED! Correlation proves Phantom Packet Leader = ${crush.name} (${crush.account})! File your Final SOC Report!`,
                true
              );
              host.render();
            } else {
              host.setNotice(subCrush(chosenLeft.okMsg, crush), true);
              host.render();
            }
          } else {
            this.selectedLeft = null;
            host.loseHeart(subCrush(chosenLeft.wrongHint, crush));
          }
          return;
        }
      }
    };

    canvas.addEventListener('pointerdown', (e) => {
      const rect = canvas.getBoundingClientRect();
      const rx = ((e.clientX - rect.left) / rect.width) * canvas.width;
      const ry = ((e.clientY - rect.top) / rect.height) * canvas.height;
      handleTap(rx, ry);
    });

    this.lastTs = performance.now();
    const loop = (ts) => {
      const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
      this.lastTs = ts;
      this.drawCorkboard(ctx, canvas.width, canvas.height, leftCards, rightCards, crush, dt);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  drawCorkboard(ctx, W, H, leftCards, rightCards, crush, dt) {
    ctx.imageSmoothingEnabled = false;
    // Wooden detective board outer frame + rich corkboard texture
    ctx.fillStyle = '#3b2414';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#5c3a21';
    ctx.fillRect(5, 5, W - 10, H - 10);
    // Subtle pixel cork speckles
    ctx.fillStyle = 'rgba(254, 240, 138, 0.08)';
    for (let y = 10; y < H - 10; y += 10) {
      for (let x = 10 + ((y / 10) % 2) * 6; x < W - 10; x += 18) {
        ctx.fillRect(x, y, 2, 2);
      }
    }

    const drawCard = (c, side) => {
      const linked = this.linkedPairs.has(c.pair.id);
      const selected = side === 'left' && this.selectedLeft === c.pair.id;
      // Drop shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
      ctx.fillRect(c.x + 2, c.y + 2, c.w, c.h);
      // Evidence card body (neutral crisp paper/slate - zero answer spoilers!)
      ctx.fillStyle = linked ? '#0f2922' : selected ? '#1e3a5f' : '#0f172a';
      ctx.fillRect(c.x, c.y, c.w, c.h);
      ctx.strokeStyle = linked ? '#4ade80' : selected ? '#facc15' : '#38bdf8';
      ctx.lineWidth = selected || linked ? 2 : 1.5;
      ctx.strokeRect(c.x, c.y, c.w, c.h);

      const code = side === 'left' ? c.pair.leftCode : c.pair.rightCode;
      const title = subCrush(side === 'left' ? c.pair.leftTitle : c.pair.rightTitle, crush);
      const sub = subCrush(side === 'left' ? c.pair.leftSub : c.pair.rightSub, crush);

      ctx.fillStyle = linked ? '#86efac' : '#38bdf8';
      ctx.font = 'bold 7.5px "Pixelify Sans", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(code, c.x + 7, c.y + 11);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 9px "Pixelify Sans", monospace';
      ctx.fillText(title, c.x + 7, c.y + 24);

      ctx.fillStyle = '#f1f5f9';
      ctx.font = 'bold 7.5px "Pixelify Sans", monospace';
      ctx.fillText(sub, c.x + 7, c.y + 35);

      // Brass push-pin dot
      ctx.fillStyle = linked ? '#ef4444' : selected ? '#facc15' : '#cbd5e1';
      ctx.fillRect(c.pinX - 3, c.pinY - 3, 6, 6);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(c.pinX - 2, c.pinY - 2, 2, 2);
    };

    leftCards.forEach((c) => drawCard(c, 'left'));
    rightCards.forEach((c) => drawCard(c, 'right'));

    // Draw taut glowing CRIMSON RED STRINGS for every verified correlation!
    for (const pairId of this.linkedPairs) {
      const lc = leftCards.find((c) => c.pair.id === pairId);
      const rc = rightCards.find((c) => c.pair.id === pairId);
      if (!lc || !rc) continue;
      // Dark shadow under string
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(lc.pinX, lc.pinY + 2);
      ctx.lineTo(rc.pinX, rc.pinY + 2);
      ctx.stroke();
      // Glowing crimson yarn
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(lc.pinX, lc.pinY);
      ctx.lineTo(rc.pinX, rc.pinY);
      ctx.stroke();
    }

    // Sparks
    for (let i = this.particles.length - 1; i >= 0; i -= 1) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) { this.particles.splice(i, 1); continue; }
      p.x += p.vx * dt; p.y += p.vy * dt;
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), 4, 4);
    }
  }

  // --- STAGE 3 / 3: FINAL EVIDENCE-BASED SOC ATTRIBUTION REPORT ---
  renderFinalReport(host, crush) {
    host.ensureStageGuide('dept6_report');

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 3 / 3: FINAL SOC ATTRIBUTION REPORT</span>
        <span>TAP &lt; OR &gt; TO VERIFY EACH FINDING</span>
      </div>
      <div class="mg-sw-list js-rep-list"></div>
      <div class="term-actions">
        <button type="button" class="term-submit-btn js-submit-soc">
          SUBMIT FINAL SOC REPORT &amp; UNMASK PHANTOM PACKET
        </button>
      </div>
    `;

    const listEl = host.bodyEl.querySelector('.js-rep-list');
    const DOC_SVG = `<svg class="mg-sw-avatar" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 1h7l3 3v11H3V1zm2 5v2h6V6H5zm0 4v2h6v-2H5z"/></svg>`;

    for (const pol of DEPT6_DATA.reportPolicies) {
      const idx = this.choices[pol.id] || 0;
      const curOpt = pol.options[idx];
      const row = document.createElement('div');
      row.className = 'mg-sw-row';
      row.innerHTML = `
        <div class="mg-sw-user">
          ${DOC_SVG}
          <div class="mg-sw-meta">
            <strong>${pol.label}</strong>
            <span style="color:#e0f2fe;font-weight:700;">${subCrush(curOpt.label, crush)}</span>
          </div>
        </div>
        <div class="mg-stepper-row">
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
          host.loseHeart(subCrush(pol.wrongHint, crush));
          return;
        }
      }
      host.complete(host.getHearts());
    });

    host.renderNotice();
  }
}
