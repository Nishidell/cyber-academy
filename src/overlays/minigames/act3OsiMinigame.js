// Act 3 Trial 1: Prof. Vance's OSI 7-Layer Signal Tower
// Integrates Catalog #102 (Encap Onion: 7-Floor Signal Stack) + Catalog #104 (Fiber Light Meter Optical Tap Tuner)
// + 7-Layer Root-Cause Fault X-Ray (single-screen mobile friendly with crisp canvas visuals & 3s wrong cooldown!)

import { ACT3_OSI_DATA } from '../../data/chapters/act3_crucible.js';
import { soundManager } from '../../systems/SoundManager.js';
import { shuffleArray } from '../../utils/shuffle.js';

const OSI_FLOORS = [
  { layer: 7, code: 'L7', short: 'APP', name: 'Application', role: 'HTTPS / Apps', color: '#f472b6' },
  { layer: 6, code: 'L6', short: 'PRES', name: 'Presentation', role: 'TLS / Format', color: '#c084fc' },
  { layer: 5, code: 'L5', short: 'SESS', name: 'Session', role: 'Handshake', color: '#818cf8' },
  { layer: 4, code: 'L4', short: 'TRANS', name: 'Transport', role: 'TCP / Ports', color: '#38bdf8' },
  { layer: 3, code: 'L3', short: 'NET', name: 'Network', role: 'IP / Router', color: '#34d399' },
  { layer: 2, code: 'L2', short: 'LINK', name: 'Data Link', role: 'MAC / Switch', color: '#fbbf24' },
  { layer: 1, code: 'L1', short: 'PHYS', name: 'Physical', role: 'Cable / Light', color: '#fb7185' }
];

export class Act3OsiMinigame {
  constructor() {
    this.reset();
  }

  reset() {
    this.cleanup();
    this.stage = 1; // 1 = #102 Encap Onion Tower, 2 = #104 Fiber Light Meter, 3 = 7-Layer Fault X-Ray
    this.encapIdx = 0;
    this.encapDone = false;
    this.encapOptionsCache = ACT3_OSI_DATA.encapSteps.map((s) => shuffleArray(s.options));

    this.fiberCursor = 16; // 0..100 meters
    this.fiberFaultPos = 38 + Math.floor(Math.random() * 44); // Randomized tap location (38m..81m)
    this.fiberLocked = false;

    this.faultDeck = shuffleArray(ACT3_OSI_DATA.faultCases).slice(0, 5);
    this.faultIdx = 0;
    this.faultFixedLayers = new Set();

    this.rafId = null;
    this.advanceTimer = null;
    this.keyHandler = null;
    this.pulsePhase = 0;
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
  }

  render(host) {
    this.cleanup();
    if (this.stage === 1) this.renderEncapTower(host);
    else if (this.stage === 2) this.renderFiberMeter(host);
    else this.renderFaultXray(host);
  }

  // --- STAGE 1: CATALOG #102 ENCAP ONION (7-FLOOR SIGNAL TOWER) ---
  renderEncapTower(host) {
    host.ensureStageGuide('act3_osi_encap');
    const step = ACT3_OSI_DATA.encapSteps[Math.min(this.encapIdx, ACT3_OSI_DATA.encapSteps.length - 1)];
    const opts = this.encapOptionsCache[Math.min(this.encapIdx, this.encapOptionsCache.length - 1)] || step.options;

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 1 / 3: ENCAP ONION (#102)</span>
        <span>FLOOR ${step.code} (${Math.min(this.encapIdx + 1, 7)}/7)</span>
      </div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap">
            <canvas class="arc-canvas js-osi-encap-cv" width="380" height="148"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket">
            <div class="mg-ticket-kicker" style="color:${step.color};">SNAP LAYER ${step.layer}: ${step.name}</div>
            <div class="mg-ticket-body">${step.prompt}</div>
          </div>
          <div class="js-encap-opts" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;">
            ${opts
              .map(
                (o) => `
              <button type="button" class="arc-btn js-encap-btn js-tool-btn" data-id="${o.id}" style="font-size:10px;padding:7px 6px;min-height:36px;background:#101c33;border-color:#38bdf8;color:#ffffff;" ${this.encapDone ? 'disabled' : ''}>
                ${o.label}
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
      <div class="term-actions">
        <span style="font-size:9.5px;color:#cbd5e1;font-weight:700;">
          Act 1 4-Layer -&gt; Full 7-Layer OSI: Data -&gt; Segment -&gt; Packet -&gt; Frame -&gt; Bits
        </span>
      </div>
    `;

    const cv = host.bodyEl.querySelector('.js-osi-encap-cv');
    const ctx = cv.getContext('2d');

    const drawLoop = (ts) => {
      this.pulsePhase = ts * 0.004;
      this.drawEncapCanvas(ctx, cv.width, cv.height);
      this.rafId = requestAnimationFrame(drawLoop);
    };
    this.rafId = requestAnimationFrame(drawLoop);

    host.bodyEl.querySelectorAll('.js-encap-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (this.encapDone) return;
        const picked = btn.dataset.id;
        if (picked === step.correctId) {
          soundManager.playSfx('interact');
          this.encapIdx += 1;
          if (this.encapIdx >= ACT3_OSI_DATA.encapSteps.length) {
            this.encapDone = true;
            soundManager.playSfx('seal');
            host.setNotice(
              'All 7 OSI shells wrapped & transmitted as fiber bits! Stage 2: Scan the Layer 1 Optical Cable!',
              true
            );
            this.advanceTimer = setTimeout(() => {
              this.stage = 2;
              host.render();
            }, 950);
          } else {
            host.setNotice(step.okMsg, true);
            host.render();
          }
        } else {
          host.loseHeart(step.wrongHint);
        }
      });
    });
  }

  drawEncapCanvas(ctx, w, h) {
    ctx.fillStyle = '#09111f';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }

    // Left: 7-Floor Signal Tower (Floors 7 down to 1)
    const towerX = 10;
    const towerW = 152;
    const rowH = 18;
    const topY = 10;

    for (let i = 0; i < OSI_FLOORS.length; i += 1) {
      const fl = OSI_FLOORS[i];
      const y = topY + i * rowH;
      const done = i < this.encapIdx;
      const active = i === this.encapIdx;

      ctx.fillStyle = done
        ? 'rgba(34, 197, 94, 0.22)'
        : active
          ? 'rgba(250, 204, 21, 0.22)'
          : '#111b2e';
      ctx.fillRect(towerX, y, towerW, rowH - 2);

      ctx.strokeStyle = done ? '#4ade80' : active ? '#facc15' : '#263854';
      ctx.lineWidth = active ? 2 : 1;
      ctx.strokeRect(towerX, y, towerW, rowH - 2);

      ctx.fillStyle = fl.color;
      ctx.fillRect(towerX + 2, y + 2, 24, rowH - 6);
      ctx.fillStyle = '#06101f';
      ctx.font = 'bold 9px monospace';
      ctx.fillText(fl.code, towerX + 7, y + 11);

      ctx.fillStyle = done ? '#86efac' : active ? '#fef08a' : '#94a3b8';
      ctx.font = 'bold 9px monospace';
      ctx.fillText(fl.name.toUpperCase(), towerX + 32, y + 11);

      if (done) {
        ctx.fillStyle = '#4ade80';
        ctx.fillText('OK', towerX + towerW - 18, y + 11);
      } else if (active) {
        const pulseX = towerX + towerW - 14 + Math.sin(this.pulsePhase * 2) * 2;
        ctx.fillStyle = '#facc15';
        ctx.fillText('<', pulseX, y + 11);
      }
    }

    // Vertical elevator shaft between tower and onion
    const curFloorIdx = Math.min(this.encapIdx, 6);
    const shaftX = 169;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(shaftX, topY, 6, 7 * rowH - 2);
    const carY = topY + curFloorIdx * rowH + 3;
    ctx.fillStyle = '#facc15';
    ctx.fillRect(shaftX - 1, carY, 8, 10);

    // Right: Live Concentric Encap Onion Capsule
    const cx = 278;
    const cy = 68;
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('LIVE ENCAP ONION', cx, 14);

    const wrappedCount = this.encapIdx;
    for (let k = wrappedCount - 1; k >= 0; k -= 1) {
      const st = ACT3_OSI_DATA.encapSteps[k];
      const rx = 28 + k * 10.5;
      const ry = 14 + k * 6.2;
      ctx.fillStyle = `${st.color}26`;
      ctx.strokeStyle = st.color;
      ctx.lineWidth = k === wrappedCount - 1 ? 2.2 : 1.3;
      ctx.beginPath();
      ctx.roundRect(cx - rx, cy - ry, rx * 2, ry * 2, 7);
      ctx.fill();
      ctx.stroke();
    }

    // Inner payload core
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(cx - 26, cy - 11, 52, 22, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 8px monospace';
    ctx.fillText('ORDER', cx, cy + 3);

    // PDU progression labels
    const pduStages = ['DATA', 'SEG', 'PKT', 'FRM', 'BITS'];
    const activePdu =
      this.encapIdx >= 7
        ? 4
        : this.encapIdx >= 6
          ? 3
          : this.encapIdx >= 5
            ? 2
            : this.encapIdx >= 4
              ? 1
              : 0;
    ctx.font = 'bold 8px monospace';
    for (let p = 0; p < pduStages.length; p += 1) {
      const px = 200 + p * 39;
      ctx.fillStyle = p <= activePdu ? '#38bdf8' : '#475569';
      ctx.fillText(pduStages[p], px, h - 8);
    }

    if (this.encapIdx >= 7) {
      const bitOffset = Math.floor(this.pulsePhase * 24) % 16;
      ctx.fillStyle = '#fb7185';
      ctx.font = 'bold 9px monospace';
      ctx.fillText('01011001 10110010 ->', cx - 6 + bitOffset, h - 22);
    }
    ctx.textAlign = 'left';
  }

  // --- STAGE 2: CATALOG #104 FIBER LIGHT METER (L1 OPTICAL TAP SCANNER) ---
  renderFiberMeter(host) {
    host.ensureStageGuide('act3_osi_fiber');
    const lossDb = this.computeFiberDbm(this.fiberCursor);

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 3: FIBER LIGHT METER (#104)</span>
        <span class="font-code js-fiber-stat">POS: ${this.fiberCursor}m | ${lossDb.toFixed(1)} dBm</span>
      </div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap">
            <canvas class="arc-canvas js-fiber-cv" width="380" height="146" style="touch-action:none;cursor:ew-resize;"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket">
            <div class="mg-ticket-kicker" style="color:#fb7185;">LAYER 1 PHYSICAL // OPTICAL BEND-TAP</div>
            <div class="mg-ticket-body">Someone bent the Cafe 2F fiber cable to tap light! Slide the optical probe until the dBm meter crashes into the RED light-loss dip, then lock the fault!</div>
          </div>
          <div class="js-fiber-slider-row" style="display:flex;align-items:center;gap:6px;margin-top:2px;">
            <button type="button" class="arc-btn is-nav js-fib-left" style="padding:6px 10px;flex:0 0 auto;">-5m</button>
            <input type="range" class="js-fib-range" min="4" max="96" value="${this.fiberCursor}" style="flex:1;accent-color:#38bdf8;" aria-label="Fiber cable distance meter" />
            <button type="button" class="arc-btn is-nav js-fib-right" style="padding:6px 10px;flex:0 0 auto;">+5m</button>
          </div>
        </div>
      </div>
      <div class="term-actions">
        <button type="button" class="term-btn primary js-fib-lock js-tool-btn">LOCK FIBER BEND-TAP AT ${this.fiberCursor}m</button>
      </div>
    `;

    const cv = host.bodyEl.querySelector('.js-fiber-cv');
    const ctx = cv.getContext('2d');
    const rangeEl = host.bodyEl.querySelector('.js-fib-range');
    const statEl = host.bodyEl.querySelector('.js-fiber-stat');
    const lockBtn = host.bodyEl.querySelector('.js-fib-lock');

    const updatePos = (val) => {
      this.fiberCursor = Math.max(4, Math.min(96, Math.round(val)));
      rangeEl.value = String(this.fiberCursor);
      const dbm = this.computeFiberDbm(this.fiberCursor);
      statEl.textContent = `POS: ${this.fiberCursor}m | ${dbm.toFixed(1)} dBm`;
      statEl.style.color = dbm <= -9.5 ? '#fb7185' : '#4ade80';
      lockBtn.textContent = `LOCK FIBER BEND-TAP AT ${this.fiberCursor}m`;
    };

    updatePos(this.fiberCursor);

    rangeEl.addEventListener('input', () => updatePos(Number(rangeEl.value)));
    host.bodyEl.querySelector('.js-fib-left').addEventListener('click', () => {
      soundManager.playSfx('tap');
      updatePos(this.fiberCursor - 5);
    });
    host.bodyEl.querySelector('.js-fib-right').addEventListener('click', () => {
      soundManager.playSfx('tap');
      updatePos(this.fiberCursor + 5);
    });

    let dragging = false;
    const setFromPointer = (e) => {
      const rect = cv.getBoundingClientRect();
      const rel = (e.clientX - rect.left) / Math.max(1, rect.width);
      const cablePct = (rel - 0.08) / 0.84;
      updatePos(4 + cablePct * 92);
    };
    cv.addEventListener('pointerdown', (e) => {
      dragging = true;
      setFromPointer(e);
    });
    cv.addEventListener('pointermove', (e) => {
      if (dragging) setFromPointer(e);
    });
    const stopDrag = () => {
      dragging = false;
    };
    cv.addEventListener('pointerup', stopDrag);
    cv.addEventListener('pointercancel', stopDrag);

    this.keyHandler = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') updatePos(this.fiberCursor - 3);
      else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') updatePos(this.fiberCursor + 3);
    };
    window.addEventListener('keydown', this.keyHandler);

    lockBtn.addEventListener('click', () => {
      if (this.fiberLocked) return;
      const dist = Math.abs(this.fiberCursor - this.fiberFaultPos);
      if (dist <= 6) {
        this.fiberLocked = true;
        soundManager.playSfx('seal');
        host.setNotice(
          `Direct hit at ${this.fiberFaultPos}m (-14.8 dBm)! Layer 1 fiber bend-tap removed! Moving to Stage 3...`,
          true
        );
        this.advanceTimer = setTimeout(() => {
          this.stage = 3;
          host.render();
        }, 1050);
      } else {
        const dirHint =
          this.fiberCursor < this.fiberFaultPos
            ? 'Signal is still clean here (-2 dBm). Sweep further RIGHT toward the Core Switch to find the red dBm dip!'
            : 'Signal is clean here (-2 dBm). Sweep further LEFT back toward Cafe 2F to find the red dBm dip!';
        host.loseHeart(dirHint);
      }
    });

    const drawLoop = (ts) => {
      this.pulsePhase = ts * 0.006;
      this.drawFiberCanvas(ctx, cv.width, cv.height);
      this.rafId = requestAnimationFrame(drawLoop);
    };
    this.rafId = requestAnimationFrame(drawLoop);
  }

  computeFiberDbm(pos) {
    const dist = Math.abs(pos - this.fiberFaultPos);
    if (dist > 14) return -2.1 - pos * 0.008;
    const dip = 12.6 * Math.exp(-(dist * dist) / 26);
    return -2.2 - dip;
  }

  drawFiberCanvas(ctx, w, h) {
    ctx.fillStyle = '#07101d';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
    ctx.lineWidth = 1;
    for (let y = 18; y < 96; y += 18) {
      ctx.beginPath();
      ctx.moveTo(14, y);
      ctx.lineTo(w - 14, y);
      ctx.stroke();
    }

    const curDbm = this.computeFiberDbm(this.fiberCursor);
    const inDip = Math.abs(this.fiberCursor - this.fiberFaultPos) <= 6;
    ctx.font = 'bold 9px monospace';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('OPTICAL POWER (dBm)', 16, 14);
    ctx.fillStyle = inDip ? '#fb7185' : '#4ade80';
    ctx.textAlign = 'right';
    ctx.fillText(inDip ? 'ALERT: BEND-TAP DIP!' : 'NORMAL SIGNAL (-2 dBm)', w - 16, 14);
    ctx.textAlign = 'left';

    const startX = 28;
    const spanW = w - 56;
    ctx.beginPath();
    for (let px = 0; px <= spanW; px += 2) {
      const m = (px / spanW) * 100;
      const distToProbe = Math.abs(m - this.fiberCursor);
      const trueDbm = this.computeFiberDbm(m);
      const visibility = distToProbe < 18 ? 1 : 0.35;
      const shownDbm = -2.2 + (trueDbm + 2.2) * visibility;
      const ripple = Math.sin(px * 0.16 - this.pulsePhase * 2) * 1.6;
      const y = 30 + ((-shownDbm - 2) / 14) * 52 + ripple;
      if (px === 0) ctx.moveTo(startX + px, y);
      else ctx.lineTo(startX + px, y);
    }
    ctx.strokeStyle = inDip ? '#fb7185' : '#38bdf8';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(251, 113, 133, 0.45)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(startX, 62);
    ctx.lineTo(startX + spanW, 62);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#fda4af';
    ctx.font = 'bold 8px monospace';
    ctx.fillText('-10 dBm LOSS', startX + 2, 60);

    const cableY = 114;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(startX, cableY - 6, spanW, 12);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(startX, cableY);
    ctx.lineTo(startX + spanW, cableY);
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#4ade80';
    ctx.fillRect(4, cableY - 12, 24, 24);
    ctx.strokeRect(4, cableY - 12, 24, 24);
    ctx.fillRect(w - 28, cableY - 12, 24, 24);
    ctx.strokeRect(w - 28, cableY - 12, 24, 24);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 7px monospace';
    ctx.fillText('2F', 11, cableY + 3);
    ctx.fillText('SW', w - 22, cableY + 3);

    const probeX = startX + (this.fiberCursor / 100) * spanW;
    ctx.strokeStyle = inDip ? '#fb7185' : '#facc15';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(probeX, 18);
    ctx.lineTo(probeX, cableY + 12);
    ctx.stroke();

    const dotY = 30 + ((-curDbm - 2) / 14) * 52;
    ctx.fillStyle = inDip ? '#fb7185' : '#facc15';
    ctx.beginPath();
    ctx.arc(probeX, dotY, 4.5, 0, Math.PI * 2);
    ctx.fill();

    if (this.fiberLocked || inDip) {
      const fx = startX + (this.fiberFaultPos / 100) * spanW;
      ctx.fillStyle = this.fiberLocked ? '#4ade80' : '#fb7185';
      ctx.beginPath();
      ctx.arc(fx, cableY, 6 + Math.sin(this.pulsePhase * 2) * 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#06101f';
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(this.fiberLocked ? 'OK' : '!', fx, cableY + 3);
      ctx.textAlign = 'left';
    }

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`PROBE: ${this.fiberCursor}m (${curDbm.toFixed(1)} dBm)`, w / 2, h - 6);
    ctx.textAlign = 'left';
  }

  // --- STAGE 3: PROF. VANCE'S 7-LAYER ROOT-CAUSE FAULT X-RAY ---
  renderFaultXray(host) {
    host.ensureStageGuide('act3_osi_fault');
    const curCase = this.faultDeck[this.faultIdx];

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 3 / 3: OSI ROOT-CAUSE X-RAY</span>
        <span>OUTAGE ${this.faultIdx + 1} / ${this.faultDeck.length}</span>
      </div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap">
            <canvas class="arc-canvas js-fault-cv" width="380" height="148" style="cursor:pointer;"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket">
            <div class="mg-ticket-kicker" style="color:#fbbf24;">ACT 2 ARTIFACT &amp; OUTAGE: ${curCase.title}</div>
            <div class="mg-ticket-body">${curCase.symptom}</div>
            <div style="margin-top:4px;font-size:9.5px;color:#7dd3fc;">Tap the failing OSI Layer on the tower (or buttons below)!</div>
          </div>
        </div>
      </div>
      <div class="term-actions" style="flex-wrap:wrap;gap:4px;">
        ${OSI_FLOORS.map(
          (f) => `
          <button type="button" class="arc-btn js-fault-layer js-tool-btn" data-layer="${f.layer}" style="padding:5px 7px;font-size:9.5px;background:#101c33;color:#ffffff;border-color:${f.color};">
            ${f.code} ${f.short}
          </button>
        `
        ).join('')}
      </div>
    `;

    const cv = host.bodyEl.querySelector('.js-fault-cv');
    const ctx = cv.getContext('2d');

    const handlePick = (layerNum) => {
      if (layerNum === curCase.layer) {
        soundManager.playSfx('interact');
        this.faultFixedLayers.add(layerNum);
        this.faultIdx += 1;
        if (this.faultIdx >= this.faultDeck.length) {
          this.cleanup();
          host.complete(host.getHearts());
        } else {
          host.setNotice(curCase.okMsg, true);
          host.render();
        }
      } else {
        host.loseHeart(curCase.wrongHint);
      }
    };

    cv.addEventListener('click', (e) => {
      const rect = cv.getBoundingClientRect();
      const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * cv.height;
      const idx = Math.floor((y - 10) / 18);
      if (idx >= 0 && idx < OSI_FLOORS.length) {
        handlePick(OSI_FLOORS[idx].layer);
      }
    });

    host.bodyEl.querySelectorAll('.js-fault-layer').forEach((btn) => {
      btn.addEventListener('click', () => handlePick(Number(btn.dataset.layer)));
    });

    const drawLoop = (ts) => {
      this.pulsePhase = ts * 0.005;
      this.drawFaultCanvas(ctx, cv.width, cv.height);
      this.rafId = requestAnimationFrame(drawLoop);
    };
    this.rafId = requestAnimationFrame(drawLoop);
  }

  drawFaultCanvas(ctx, w, h) {
    ctx.fillStyle = '#09111f';
    ctx.fillRect(0, 0, w, h);

    const rowH = 18;
    const topY = 10;
    const blink = Math.sin(this.pulsePhase * 2) > 0;

    for (let i = 0; i < OSI_FLOORS.length; i += 1) {
      const fl = OSI_FLOORS[i];
      const y = topY + i * rowH;
      const fixed = this.faultFixedLayers.has(fl.layer);

      ctx.fillStyle = fixed ? 'rgba(34, 197, 94, 0.2)' : '#121d33';
      ctx.fillRect(14, y, w - 28, rowH - 2);
      ctx.strokeStyle = fixed ? '#4ade80' : fl.color;
      ctx.lineWidth = fixed ? 1.8 : 1.2;
      ctx.strokeRect(14, y, w - 28, rowH - 2);

      ctx.fillStyle = fl.color;
      ctx.fillRect(16, y + 2, 26, rowH - 6);
      ctx.fillStyle = '#06101f';
      ctx.font = 'bold 9px monospace';
      ctx.fillText(fl.code, 22, y + 11);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 9px monospace';
      ctx.fillText(fl.name.toUpperCase(), 48, y + 11);

      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 8px monospace';
      ctx.fillText(`(${fl.role})`, 146, y + 11);

      ctx.textAlign = 'right';
      if (fixed) {
        ctx.fillStyle = '#4ade80';
        ctx.fillText('[VERIFIED]', w - 20, y + 11);
      } else {
        ctx.fillStyle = blink ? '#facc15' : '#cbd5e1';
        ctx.fillText('[TAP]', w - 20, y + 11);
      }
      ctx.textAlign = 'left';
    }
  }
}
