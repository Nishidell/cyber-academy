// Act 3 Trial 2: Prof. Vance's Firewall Gatekeeper & Rule-Order Debugger
// Integrates Catalog #44 (Conveyor Firewall) + First-Match Rule-Order Laser + Catalog #108 (Air Hockey Filter)!
// 100% single-screen mobile friendly with crisp canvas graphics, touch dragging, and 3s wrong cooldown!

import { ACT3_FIREWALL_DATA } from '../../data/chapters/act3_crucible.js';
import { soundManager } from '../../systems/SoundManager.js';
import { shuffleArray } from '../../utils/shuffle.js';

const HOCKEY_PUCK_POOL = [
  { label: ':443', tag: 'HTTPS', hostile: false },
  { label: ':22', tag: 'SSH BOT', hostile: true },
  { label: 'ESTAB', tag: 'REPLY', hostile: false },
  { label: ':23', tag: 'TELNET', hostile: true },
  { label: 'SYN!', tag: 'FLOOD', hostile: true },
  { label: ':443', tag: 'PORTAL', hostile: false },
  { label: ':3389', tag: 'RDP SCAN', hostile: true }
];

export class Act3FirewallMinigame {
  constructor() {
    this.reset();
  }

  reset() {
    this.cleanup();
    this.stage = 1; // 1 = #44 Conveyor Firewall, 2 = First-Match Rule Order, 3 = #108 Air Hockey Filter

    // Stage 1: Conveyor Firewall
    this.conveyorDeck = shuffleArray(ACT3_FIREWALL_DATA.conveyorPackets);
    this.conveyorIdx = 0;
    this.beltOffset = 0;
    this.capsuleX = 32;
    this.routedLane = null; // 'campus' | 'dmz' | 'drop'
    this.routedX = 0;
    this.routedY = 0;
    this.sparks = [];

    // Stage 2: First-Match Rule Order
    this.orderIdx = 0;
    this.rules = ACT3_FIREWALL_DATA.orderPuzzles[0].initialRules.map((r) => ({ ...r }));
    this.laserScanning = false;
    this.laserRow = -1;
    this.laserResult = null; // { ok, hitIdx }
    this.selectedRuleIdx = null;
    this.dragCleanup = null;

    // Stage 3: #108 Air Hockey Filter
    this.hockeyDeck = shuffleArray(HOCKEY_PUCK_POOL).slice(0, 6);
    this.hockeyCleared = 0;
    this.paddleX = 190;
    this.paddleMoveDir = 0;
    this.activePuck = null;
    this.hockeySpawnIdx = 0;
    this.hockeySpawnDelay = 0.55;
    this.hockeyParticles = [];
    this.hockeyDone = false;

    this.rafId = null;
    this.advanceTimer = null;
    this.keyHandler = null;
    this.keyUpHandler = null;
    this.lastTs = 0;
  }

  cleanup() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.advanceTimer) {
      clearTimeout(this.advanceTimer);
      this.advanceTimer = null;
    }
    if (this.keyHandler) {
      window.removeEventListener('keydown', this.keyHandler);
      this.keyHandler = null;
    }
    if (this.keyUpHandler) {
      window.removeEventListener('keyup', this.keyUpHandler);
      this.keyUpHandler = null;
    }
    if (this.dragCleanup) {
      this.dragCleanup();
      this.dragCleanup = null;
    }
  }

  render(host) {
    this.cleanup();
    if (this.stage === 1) this.renderConveyor(host);
    else if (this.stage === 2) this.renderRuleOrder(host);
    else this.renderAirHockey(host);
  }

  // --- STAGE 1: CATALOG #44 CONVEYOR FIREWALL ---
  renderConveyor(host) {
    host.ensureStageGuide('act3_fw_conveyor');
    const pkt = this.conveyorDeck[Math.min(this.conveyorIdx, this.conveyorDeck.length - 1)];

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 1 / 3: CONVEYOR FIREWALL (#44)</span>
        <span>PACKET ${Math.min(this.conveyorIdx + 1, this.conveyorDeck.length)} / ${this.conveyorDeck.length}</span>
      </div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap">
            <canvas class="arc-canvas js-fw-belt-cv" width="380" height="148" style="cursor:pointer;"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket">
            <div class="mg-ticket-kicker" style="color:#38bdf8;">${pkt.osiTag} | ${pkt.label} (${pkt.stateTag})</div>
            <div class="mg-ticket-body">${pkt.detail}</div>
            <div style="margin-top:4px;font-size:8.8px;color:#cbd5e1;line-height:1.35;">
              <b style="color:#4ade80;">CAMPUS:</b> Internal HTTPS / L5 Stateful &amp; PAT Replies<br/>
              <b style="color:#fbbf24;">DMZ:</b> Public Guest Web / Kiosk<br/>
              <b style="color:#fb7185;">DROP:</b> External SSH :22 / Telnet :23 / L7 WAF Attacks
            </div>
          </div>
        </div>
      </div>
      <div class="term-actions" style="gap:6px;">
        <button type="button" class="term-btn js-fw-lane js-tool-btn" data-lane="campus" style="border-color:#4ade80;color:#86efac;">ALLOW CAMPUS</button>
        <button type="button" class="term-btn js-fw-lane js-tool-btn" data-lane="dmz" style="border-color:#fbbf24;color:#fde68a;">ROUTE DMZ</button>
        <button type="button" class="term-btn js-fw-lane js-tool-btn" data-lane="drop" style="border-color:#fb7185;color:#fda4af;">DROP SHIELD</button>
      </div>
    `;

    const cv = host.bodyEl.querySelector('.js-fw-belt-cv');
    const ctx = cv.getContext('2d');
    this.capsuleX = 36;
    this.routedLane = null;

    const handleRoute = (lane) => {
      if (this.routedLane) return;
      if (lane === pkt.answer) {
        soundManager.playSfx('interact');
        this.routedLane = lane;
        this.routedX = 190;
        this.routedY = 74;
        for (let i = 0; i < 12; i += 1) {
          const a = (Math.PI * 2 * i) / 12;
          this.sparks.push({
            x: 205,
            y: lane === 'campus' ? 32 : lane === 'dmz' ? 74 : 116,
            vx: Math.cos(a) * 55,
            vy: Math.sin(a) * 55,
            life: 0.4,
            color: lane === 'campus' ? '#4ade80' : lane === 'dmz' ? '#fbbf24' : '#fb7185'
          });
        }
        this.conveyorIdx += 1;
        if (this.conveyorIdx >= this.conveyorDeck.length) {
          soundManager.playSfx('seal');
          host.setNotice(
            `All ${this.conveyorDeck.length} packets sorted across L3/L4, L5 PAT, DMZ & L7 WAF! Stage 2: Fix First-Match Rule Order!`,
            true
          );
          this.advanceTimer = setTimeout(() => {
            this.stage = 2;
            this.orderIdx = 0;
            this.rules = ACT3_FIREWALL_DATA.orderPuzzles[0].initialRules.map((r) => ({ ...r }));
            host.render();
          }, 850);
        } else {
          host.setNotice(pkt.okMsg, true);
          this.advanceTimer = setTimeout(() => {
            host.render();
          }, 420);
        }
      } else {
        host.loseHeart(pkt.wrongHint);
      }
    };

    host.bodyEl.querySelectorAll('.js-fw-lane').forEach((btn) => {
      btn.addEventListener('click', () => handleRoute(btn.dataset.lane));
    });

    // Also allow tapping directly on the 3 glowing destination chutes on the right side of the canvas!
    cv.addEventListener('click', (e) => {
      const rect = cv.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * cv.width;
      const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * cv.height;
      if (x >= 210) {
        if (y < 52) handleRoute('campus');
        else if (y < 96) handleRoute('dmz');
        else handleRoute('drop');
      }
    });

    this.lastTs = performance.now();
    const loop = (ts) => {
      const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
      this.lastTs = ts;
      this.beltOffset = (this.beltOffset + dt * 46) % 24;
      if (!this.routedLane && this.capsuleX < 156) {
        this.capsuleX = Math.min(156, this.capsuleX + dt * 160);
      } else if (this.routedLane) {
        const targetY = this.routedLane === 'campus' ? 30 : this.routedLane === 'dmz' ? 74 : 118;
        this.routedX = Math.min(340, this.routedX + dt * 290);
        this.routedY += (targetY - this.routedY) * Math.min(1, dt * 12);
      }
      this.sparks = this.sparks.filter((s) => {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.life -= dt;
        return s.life > 0;
      });
      this.drawConveyorCanvas(ctx, cv.width, cv.height, pkt);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  drawConveyorCanvas(ctx, w, h, pkt) {
    ctx.fillStyle = '#08101e';
    ctx.fillRect(0, 0, w, h);

    // Main incoming conveyor belt (left -> center scanner)
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(8, 56, 198, 36);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.strokeRect(8, 56, 198, 36);

    // Moving chevron treads
    ctx.strokeStyle = '#475569';
    for (let x = 14 + this.beltOffset; x < 198; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x - 4, 62);
      ctx.lineTo(x + 2, 74);
      ctx.lineTo(x - 4, 86);
      ctx.stroke();
    }

    // Center Scanner Gate Frame
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2;
    ctx.strokeRect(118, 48, 86, 52);
    ctx.fillStyle = '#facc15';
    ctx.font = 'bold 8px monospace';
    ctx.fillText('SCAN GATE', 136, 44);

    // 3 Output Chutes on the right (CAMPUS / DMZ / DROP)
    const lanes = [
      { id: 'campus', label: 'CAMPUS LAN', y: 14, col: '#4ade80' },
      { id: 'dmz', label: 'DMZ SANDBOX', y: 58, col: '#fbbf24' },
      { id: 'drop', label: 'DROP SHIELD', y: 102, col: '#fb7185' }
    ];
    for (const ln of lanes) {
      const lit = this.routedLane === ln.id;
      ctx.fillStyle = lit ? `${ln.col}38` : '#101a2e';
      ctx.fillRect(236, ln.y, 134, 32);
      ctx.strokeStyle = ln.col;
      ctx.lineWidth = lit ? 2.5 : 1.4;
      ctx.strokeRect(236, ln.y, 134, 32);

      // Diverter pipe track
      ctx.strokeStyle = lit ? ln.col : '#334155';
      ctx.lineWidth = lit ? 3 : 2;
      ctx.beginPath();
      ctx.moveTo(206, 74);
      ctx.lineTo(236, ln.y + 16);
      ctx.stroke();

      ctx.fillStyle = ln.col;
      ctx.font = 'bold 9.5px monospace';
      ctx.fillText(ln.label, 248, ln.y + 19);
    }

    // Active Packet Capsule
    const cx = this.routedLane ? this.routedX : this.capsuleX;
    const cy = this.routedLane ? this.routedY : 74;
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cx - 34, cy - 16, 68, 32, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(pkt.label, cx, cy - 2);
    ctx.fillStyle = '#7dd3fc';
    ctx.font = 'bold 7.5px monospace';
    ctx.fillText(pkt.stateTag, cx, cy + 10);
    ctx.textAlign = 'left';

    for (const s of this.sparks) {
      ctx.fillStyle = s.color;
      ctx.fillRect(s.x, s.y, 3, 3);
    }
  }

  // --- STAGE 2: FIRST-MATCH RULE-ORDER LASER DEBUGGER ---
  renderRuleOrder(host) {
    host.ensureStageGuide('act3_fw_order');
    const puz = ACT3_FIREWALL_DATA.orderPuzzles[this.orderIdx];

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 3: FIRST-MATCH RULE ORDER</span>
        <span>${puz.title}</span>
      </div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap">
            <canvas class="arc-canvas js-fw-laser-cv" width="380" height="142"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket" style="padding:6px 8px;">
            <div class="mg-ticket-kicker" style="color:#facc15;">FIRST-MATCH CLIPBOARD (DRAG TO REORDER)</div>
            <div class="mg-ticket-body" style="font-size:9.8px;">${puz.goal}</div>
          </div>
          <div class="js-rule-rack" style="display:flex;flex-direction:column;gap:5px;touch-action:none;">
            ${this.rules
              .map(
                (r, idx) => `
              <div class="js-rule-row" data-idx="${idx}" style="display:flex;align-items:center;gap:6px;background:${
                this.selectedRuleIdx === idx ? '#1e3a5f' : '#0f172a'
              };border:1.8px solid ${
                this.selectedRuleIdx === idx
                  ? '#38bdf8'
                  : r.kind === 'allow'
                    ? '#4ade80'
                    : r.kind === 'deny'
                      ? '#fb7185'
                      : '#f59e0b'
              };border-radius:6px;padding:6px 8px;cursor:grab;touch-action:none;user-select:none;transition:transform 0.08s ease,background 0.1s ease;">
                <span class="font-code" style="font-size:11px;color:#94a3b8;line-height:1;" aria-hidden="true">::</span>
                <span class="font-code js-rule-num" style="font-size:9.5px;color:#cbd5e1;min-width:18px;font-weight:800;">#${idx + 1}</span>
                <span class="font-code" style="font-size:9px;font-weight:800;color:${
                  r.kind === 'allow' ? '#4ade80' : r.kind === 'deny' ? '#fb7185' : '#fbbf24'
                };min-width:42px;">${r.action}</span>
                <span style="flex:1;font-size:10px;color:#ffffff;font-weight:700;">${r.text}</span>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
      <div class="term-actions">
        <button type="button" class="term-btn primary js-fire-laser js-tool-btn" ${this.laserScanning ? 'disabled' : ''}>FIRE TEST LASER (VERIFY ORDER)</button>
      </div>
    `;

    const cv = host.bodyEl.querySelector('.js-fw-laser-cv');
    const ctx = cv.getContext('2d');
    const rackEl = host.bodyEl.querySelector('.js-rule-rack');

    const syncRackDom = () => {
      const rows = Array.from(rackEl.querySelectorAll('.js-rule-row'));
      rows.forEach((row, i) => {
        row.dataset.idx = String(i);
        const numEl = row.querySelector('.js-rule-num');
        if (numEl) numEl.textContent = `#${i + 1}`;
      });
    };

    const swapRulesInPlace = (a, b) => {
      if (a === b || this.laserScanning) return;
      soundManager.playSfx('tap');
      const tmp = this.rules[a];
      this.rules[a] = this.rules[b];
      this.rules[b] = tmp;
      this.laserResult = null;
      this.laserRow = -1;

      const rows = Array.from(rackEl.querySelectorAll('.js-rule-row'));
      if (rows[a] && rows[b]) {
        if (a < b) rackEl.insertBefore(rows[a], rows[b].nextSibling);
        else rackEl.insertBefore(rows[a], rows[b]);
        syncRackDom();
      }
    };

    // Smooth touch + mouse drag-and-drop (plus tap-to-swap fallback)
    let dragState = null;

    const onPointerMove = (e) => {
      if (!dragState || e.pointerId !== dragState.pointerId || this.laserScanning) return;
      const dy = Math.abs(e.clientY - dragState.startY);
      if (dy > 5) dragState.moved = true;
      if (!dragState.moved) return;

      const rows = Array.from(rackEl.querySelectorAll('.js-rule-row'));
      let targetIdx = dragState.curIdx;
      for (let i = 0; i < rows.length; i += 1) {
        const rect = rows[i].getBoundingClientRect();
        const midY = rect.top + rect.height / 2;
        if (i < dragState.curIdx && e.clientY < midY) {
          targetIdx = i;
          break;
        }
        if (i > dragState.curIdx && e.clientY > midY) {
          targetIdx = i;
        }
      }
      if (targetIdx !== dragState.curIdx) {
        swapRulesInPlace(dragState.curIdx, targetIdx);
        dragState.curIdx = targetIdx;
      }
    };

    const onPointerUp = (e) => {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      const { rowEl, moved, curIdx } = dragState;
      rowEl.style.transform = '';
      rowEl.style.boxShadow = '';
      rowEl.style.cursor = 'grab';
      rowEl.style.zIndex = '';
      dragState = null;

      if (!moved && !this.laserScanning) {
        // Quick tap-to-swap support alongside drag-and-drop
        if (this.selectedRuleIdx === null) {
          soundManager.playSfx('tap');
          this.selectedRuleIdx = curIdx;
          host.render();
        } else if (this.selectedRuleIdx === curIdx) {
          soundManager.playSfx('tap');
          this.selectedRuleIdx = null;
          host.render();
        } else {
          const from = this.selectedRuleIdx;
          this.selectedRuleIdx = null;
          swapRulesInPlace(from, curIdx);
          host.render();
        }
      } else if (moved) {
        this.selectedRuleIdx = null;
        host.render();
      }
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    this.dragCleanup = () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };

    rackEl.querySelectorAll('.js-rule-row').forEach((row) => {
      row.addEventListener('pointerdown', (e) => {
        if (this.laserScanning) return;
        e.preventDefault();
        const idx = Number(row.dataset.idx);
        dragState = {
          pointerId: e.pointerId,
          rowEl: row,
          startY: e.clientY,
          curIdx: idx,
          moved: false
        };
        row.style.transform = 'scale(1.02)';
        row.style.boxShadow = '0 4px 14px rgba(56, 189, 248, 0.45)';
        row.style.cursor = 'grabbing';
        row.style.zIndex = '5';
      });
    });

    host.bodyEl.querySelector('.js-fire-laser').addEventListener('click', () => {
      if (this.laserScanning) return;
      this.selectedRuleIdx = null;
      soundManager.playSfx('tap');
      const verdict = puz.verify(this.rules);
      this.laserScanning = true;
      this.laserRow = 0;
      this.laserResult = null;

      const stepLaser = () => {
        if (this.laserRow < verdict.hitIdx) {
          this.laserRow += 1;
          this.advanceTimer = setTimeout(stepLaser, 240);
          return;
        }
        this.laserResult = verdict;
        this.laserScanning = false;
        if (verdict.ok) {
          soundManager.playSfx('seal');
          host.setNotice(verdict.msg, true);
          this.advanceTimer = setTimeout(() => {
            this.orderIdx += 1;
            this.laserRow = -1;
            this.laserResult = null;
            if (this.orderIdx >= ACT3_FIREWALL_DATA.orderPuzzles.length) {
              this.stage = 3;
              host.render();
            } else {
              this.rules = ACT3_FIREWALL_DATA.orderPuzzles[this.orderIdx].initialRules.map((r) => ({ ...r }));
              host.render();
            }
          }, 950);
        } else {
          host.loseHeart(verdict.msg);
        }
      };

      this.advanceTimer = setTimeout(stepLaser, 200);
    });

    const loop = (ts) => {
      this.drawLaserCanvas(ctx, cv.width, cv.height, puz, ts * 0.006);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  drawLaserCanvas(ctx, w, h, puz, phase) {
    ctx.fillStyle = '#08111f';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 9px monospace';
    ctx.fillText(`TEST PACKET: ${puz.testPacket.label}`, 12, 14);
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'right';
    ctx.fillText('EVAL: #1 -> #4', w - 12, 14);
    ctx.textAlign = 'left';

    const startY = 24;
    const rowH = 28;
    for (let i = 0; i < this.rules.length; i += 1) {
      const r = this.rules[i];
      const y = startY + i * rowH;
      const isHit = this.laserRow === i;
      const passed = this.laserRow > i;

      let border = r.kind === 'allow' ? '#4ade80' : r.kind === 'deny' ? '#fb7185' : '#fbbf24';
      if (isHit && this.laserResult) {
        border = this.laserResult.ok ? '#4ade80' : '#fb7185';
      }

      ctx.fillStyle = isHit ? 'rgba(250, 204, 21, 0.22)' : passed ? 'rgba(56, 189, 248, 0.09)' : '#101b30';
      ctx.fillRect(28, y, w - 42, rowH - 4);
      ctx.strokeStyle = border;
      ctx.lineWidth = isHit ? 2.2 : 1.2;
      ctx.strokeRect(28, y, w - 42, rowH - 4);

      // Left laser vertical rail
      ctx.fillStyle = passed || isHit ? '#facc15' : '#1e293b';
      ctx.fillRect(14, y + 6, 6, rowH - 12);

      ctx.fillStyle = '#cbd5e1';
      ctx.font = 'bold 9px monospace';
      ctx.fillText(`#${i + 1}`, 35, y + 15);
      ctx.fillStyle = border;
      ctx.fillText(r.action, 56, y + 15);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(r.text, 102, y + 15);

      if (isHit) {
        ctx.fillStyle = this.laserResult
          ? this.laserResult.ok
            ? '#4ade80'
            : '#fb7185'
          : '#facc15';
        ctx.textAlign = 'right';
        ctx.fillText(
          this.laserResult ? (this.laserResult.ok ? 'MATCH OK!' : 'BAD HIT!') : 'SCAN...',
          w - 20,
          y + 15
        );
        ctx.textAlign = 'left';

        // Animated horizontal laser beam
        ctx.strokeStyle = `rgba(250, 204, 21, ${0.55 + Math.sin(phase * 3) * 0.35})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(20, y + 12);
        ctx.lineTo(w - 16, y + 12);
        ctx.stroke();
      }
    }
  }

  // --- STAGE 3: CATALOG #108 AIR HOCKEY FILTER (LIVE FIREWALL PADDLE!) ---
  renderAirHockey(host) {
    host.ensureStageGuide('act3_fw_hockey');

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 3 / 3: AIR HOCKEY FILTER (#108)</span>
        <span class="js-hockey-score">FILTERED: ${this.hockeyCleared} / ${this.hockeyDeck.length}</span>
      </div>
      <div class="arc-canvas-wrap" style="max-width:520px;margin:0 auto;">
        <canvas class="arc-canvas js-hockey-cv" width="380" height="154" style="touch-action:none;cursor:ew-resize;"></canvas>
      </div>
      <div style="text-align:center;font-size:9.5px;color:#cbd5e1;margin-top:3px;">
        <b style="color:#fb7185;">DEFLECT RED PROBES</b> with your shield paddle | <b style="color:#4ade80;">LET GREEN HTTPS / REPLIES PASS</b> into Campus Goal!
      </div>
      <div class="term-actions" style="gap:10px;">
        <button type="button" class="term-btn js-hk-left" style="min-width:110px;">◀ MOVE LEFT</button>
        <button type="button" class="term-btn js-hk-right" style="min-width:110px;">MOVE RIGHT ▶</button>
      </div>
    `;

    const cv = host.bodyEl.querySelector('.js-hockey-cv');
    const ctx = cv.getContext('2d');
    const scoreEl = host.bodyEl.querySelector('.js-hockey-score');
    const leftBtn = host.bodyEl.querySelector('.js-hk-left');
    const rightBtn = host.bodyEl.querySelector('.js-hk-right');

    let dragging = false;
    const movePaddleToPointer = (e) => {
      const rect = cv.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * cv.width;
      this.paddleX = Math.max(44, Math.min(cv.width - 44, x));
    };
    cv.addEventListener('pointerdown', (e) => {
      dragging = true;
      movePaddleToPointer(e);
    });
    cv.addEventListener('pointermove', (e) => {
      if (dragging) movePaddleToPointer(e);
    });
    const endDrag = () => {
      dragging = false;
    };
    cv.addEventListener('pointerup', endDrag);
    cv.addEventListener('pointercancel', endDrag);

    const bindHold = (btn, dir) => {
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.paddleMoveDir = dir;
      });
      const stop = () => {
        if (this.paddleMoveDir === dir) this.paddleMoveDir = 0;
      };
      btn.addEventListener('pointerup', stop);
      btn.addEventListener('pointercancel', stop);
      btn.addEventListener('pointerleave', stop);
    };
    bindHold(leftBtn, -1);
    bindHold(rightBtn, 1);

    this.keyHandler = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') this.paddleMoveDir = -1;
      else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') this.paddleMoveDir = 1;
    };
    this.keyUpHandler = (e) => {
      if (['ArrowLeft', 'ArrowRight', 'a', 'A', 'd', 'D'].includes(e.key)) this.paddleMoveDir = 0;
    };
    window.addEventListener('keydown', this.keyHandler);
    window.addEventListener('keyup', this.keyUpHandler);

    const spawnSparks = (x, y, col) => {
      for (let i = 0; i < 12; i += 1) {
        const a = (Math.PI * 2 * i) / 12;
        this.hockeyParticles.push({
          x,
          y,
          vx: Math.cos(a) * 65,
          vy: Math.sin(a) * 65,
          life: 0.4,
          color: col
        });
      }
    };

    this.lastTs = performance.now();
    const loop = (ts) => {
      const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
      this.lastTs = ts;

      if (!host.isGuideOpen() && !this.hockeyDone) {
        if (this.paddleMoveDir !== 0) {
          this.paddleX = Math.max(44, Math.min(cv.width - 44, this.paddleX + this.paddleMoveDir * 240 * dt));
        }

        if (!this.activePuck) {
          this.hockeySpawnDelay -= dt;
          if (this.hockeySpawnDelay <= 0 && this.hockeySpawnIdx < this.hockeyDeck.length) {
            const spec = this.hockeyDeck[this.hockeySpawnIdx];
            const laneX = 68 + Math.random() * (cv.width - 136);
            this.activePuck = {
              ...spec,
              x: laneX,
              y: 18,
              vx: (Math.random() - 0.5) * 32,
              vy: 56,
              bounced: false
            };
          }
        } else {
          const p = this.activePuck;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.x < 22) {
            p.x = 22;
            p.vx = Math.abs(p.vx);
          } else if (p.x > cv.width - 22) {
            p.x = cv.width - 22;
            p.vx = -Math.abs(p.vx);
          }

          // Paddle deflection check (paddle at y=126, width=74)
          const paddleY = 124;
          if (!p.bounced && p.vy > 0 && p.y + 13 >= paddleY - 5 && p.y - 13 <= paddleY + 6 && Math.abs(p.x - this.paddleX) <= 44) {
            p.bounced = true;
            if (p.hostile) {
              // Blocked hostile probe!
              p.vy = -165;
              p.vx = (p.x - this.paddleX) * 2.5;
              soundManager.playSfx('interact');
              spawnSparks(p.x, paddleY, '#38bdf8');
              this.hockeyCleared += 1;
              this.hockeySpawnIdx += 1;
              scoreEl.textContent = `FILTERED: ${this.hockeyCleared} / ${this.hockeyDeck.length}`;
              host.setNotice(`DEFLECTED ${p.tag} (${p.label})! Hostile probe bounced out of Campus Goal!`, true);
            } else {
              // Oops, blocked a valid green HTTPS/Established puck!
              spawnSparks(p.x, paddleY, '#fb7185');
              this.activePuck = null;
              this.hockeySpawnDelay = 0.7;
              host.loseHeart(
                `Oops! You blocked authorized GREEN traffic (${p.tag} ${p.label})! Move your shield aside so valid HTTPS & replies enter the Campus Goal!`
              );
              return;
            }
          }

          // Bounced hostile puck exited top cleanly
          if (p.bounced && p.y < -16) {
            this.activePuck = null;
            this.hockeySpawnDelay = 0.45;
            if (this.hockeyCleared >= this.hockeyDeck.length) {
              this.hockeyDone = true;
              this.cleanup();
              host.complete(host.getHearts());
              return;
            }
          }

          // Reached Campus Goal at bottom
          if (p && !p.bounced && p.y >= cv.height - 12) {
            if (!p.hostile) {
              soundManager.playSfx('interact');
              spawnSparks(p.x, cv.height - 14, '#4ade80');
              this.hockeyCleared += 1;
              this.hockeySpawnIdx += 1;
              this.activePuck = null;
              this.hockeySpawnDelay = 0.45;
              scoreEl.textContent = `FILTERED: ${this.hockeyCleared} / ${this.hockeyDeck.length}`;
              host.setNotice(`PASSED ${p.tag} (${p.label}) safely into the Campus Server!`, true);
              if (this.hockeyCleared >= this.hockeyDeck.length) {
                this.hockeyDone = true;
                this.cleanup();
                host.complete(host.getHearts());
                return;
              }
            } else {
              spawnSparks(p.x, cv.height - 14, '#fb7185');
              this.activePuck = null;
              this.hockeySpawnDelay = 0.7;
              host.loseHeart(
                `BREACH! Hostile ${p.tag} (${p.label}) slipped into Campus Goal! Slide your shield paddle under RED pucks to deflect them!`
              );
              return;
            }
          }
        }
      }

      this.hockeyParticles = this.hockeyParticles.filter((pt) => {
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.life -= dt;
        return pt.life > 0;
      });

      this.drawHockeyCanvas(ctx, cv.width, cv.height);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  drawHockeyCanvas(ctx, w, h) {
    ctx.fillStyle = '#071120';
    ctx.fillRect(0, 0, w, h);

    // Rink markings
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.beginPath();
    ctx.moveTo(8, h / 2);
    ctx.lineTo(w - 8, h / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 22, 0, Math.PI * 2);
    ctx.stroke();

    // Top Internet zone & Bottom Campus Goal zone
    ctx.fillStyle = 'rgba(251, 113, 133, 0.12)';
    ctx.fillRect(8, 8, w - 16, 16);
    ctx.fillStyle = '#fda4af';
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('UNTRUSTED INTERNET (INBOUND)', w / 2, 19);

    ctx.fillStyle = 'rgba(74, 222, 128, 0.14)';
    ctx.fillRect(8, h - 22, w - 16, 14);
    ctx.fillStyle = '#86efac';
    ctx.fillText('CAMPUS SERVER GOAL (ALLOW GREEN ONLY)', w / 2, h - 12);

    // Glowing Cyan Firewall Shield Paddle
    const paddleY = 124;
    ctx.fillStyle = '#0284c7';
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(this.paddleX - 37, paddleY - 5, 74, 11, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 7.5px monospace';
    ctx.fillText('FW SHIELD', this.paddleX, paddleY + 3);

    // Active Puck
    if (this.activePuck) {
      const p = this.activePuck;
      const col = p.hostile ? '#fb7185' : '#4ade80';
      ctx.fillStyle = p.hostile ? '#4c0519' : '#052e16';
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 8px monospace';
      ctx.fillText(p.label, p.x, p.y - 1);
      ctx.fillStyle = col;
      ctx.font = 'bold 7px monospace';
      ctx.fillText(p.tag, p.x, p.y + 8);
    }

    ctx.textAlign = 'left';
    for (const pt of this.hockeyParticles) {
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x, pt.y, 3, 3);
    }
  }
}
