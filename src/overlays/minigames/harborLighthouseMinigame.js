// Harbor Point Lighthouse Signal Decoder Minigame (2 Stages: Visual Beam Morse + Even-Parity Checksum Repair)
// Hosted cleanly inside TerminalOverlay with animated twilight Lighthouse canvas & touch-first mobile buttons!
import { HARBOR_LIGHTHOUSE_DATA } from '../../data/chapters/harborSideQuests.js';
import { soundManager } from '../../systems/SoundManager.js';

function shuffleList(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export class HarborLighthouseMinigame {
  constructor() {
    this.rafId = null;
    this.beamTimer = 0;
    this.reset();
  }

  reset() {
    this.cleanup();
    this.stage = 0; // 0 = Visual Morse Beam Decoder (3 rounds), 1 = Even-Parity Integrity Check (3 triage + 1 bit repair)
    this.roundIdx = 0;
    this.morseQueue = shuffleList(HARBOR_LIGHTHOUSE_DATA.morseRounds);
    this.choiceOrder = shuffleList(HARBOR_LIGHTHOUSE_DATA.codebook);
    this.parityQueue = shuffleList(HARBOR_LIGHTHOUSE_DATA.parityFrames);
    this.parityIdx = 0;
    this.repairParityBit = HARBOR_LIGHTHOUSE_DATA.repairFrame.initialParityBit;
    this.beamStartAt = performance.now();
  }

  cleanup() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  // Compute pulse schedule in ms for a DOT/DASH pattern: DOT = 260ms, DASH = 640ms, gap = 240ms, loop pause = 950ms
  buildPulseSchedule(pattern) {
    const segs = [];
    let t = 220;
    pattern.forEach((p, idx) => {
      const dur = p === 'DASH' ? 620 : 250;
      segs.push({ idx, kind: p, start: t, end: t + dur });
      t += dur + 240;
    });
    return { segs, totalMs: t + 850 };
  }

  render(host) {
    this.cleanup();
    if (this.stage === 0) {
      this.renderMorseStage(host);
    } else {
      this.renderParityStage(host);
    }
  }

  renderMorseStage(host) {
    host.ensureStageGuide('harbor_beacon_morse');
    const round = this.morseQueue[this.roundIdx] || this.morseQueue[0];
    const targetCode = HARBOR_LIGHTHOUSE_DATA.codebook.find((c) => c.id === round.targetId);
    const schedule = this.buildPulseSchedule(targetCode.pattern);
    this.beamStartAt = performance.now();

    const codebookHtml = HARBOR_LIGHTHOUSE_DATA.codebook
      .map(
        (c) => `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:4px 7px;background:#0f1d33;border:1px solid #2b4c7e;border-radius:6px;font-size:9.5px;">
            <span style="color:#f8fafc;font-weight:900;">${c.label}</span>
            <span style="font-family:var(--font-code);color:#7dd3fc;font-weight:900;letter-spacing:2px;">${c.symbols}</span>
          </div>
        `
      )
      .join('');

    const pulseSlotsHtml = targetCode.pattern
      .map(
        (p, idx) => `
          <span class="js-lh-slot" data-idx="${idx}" style="display:inline-flex;align-items:center;justify-content:center;min-width:${
            p === 'DASH' ? '34px' : '18px'
          };height:16px;padding:0 6px;border-radius:99px;background:#1e293b;border:1px solid #475569;color:#cbd5e1;font-family:var(--font-code);font-size:10px;font-weight:900;transition:all 0.08s;">
            ${p === 'DASH' ? 'LONG' : 'SHORT'}
          </span>
        `
      )
      .join('');

    const choicesHtml = this.choiceOrder
      .map(
        (c) => `
          <button type="button" class="js-lh-pick" data-id="${c.id}" style="flex:1 1 calc(50% - 6px);min-width:130px;text-align:center;padding:9px 8px;background:#0f2942;border:2px solid #38bdf8;border-radius:8px;cursor:pointer;font-family:var(--font-pixel);box-shadow:0 3px 0 #082036;">
            <div style="font-size:10.5px;font-weight:900;color:#ffffff;letter-spacing:0.4px;">${c.label}</div>
            <div style="font-family:var(--font-code);font-size:10.5px;font-weight:900;color:#7dd3fc;letter-spacing:2px;margin-top:3px;">${c.symbols}</div>
          </button>
        `
      )
      .join('');

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 1 / 2 // LIGHTHOUSE BEAM MORSE DECODER</span>
        <span>SIGNAL ${this.roundIdx + 1} / ${this.morseQueue.length}</span>
      </div>
      <div style="font-size:10px;color:#f1f5f9;line-height:1.4;margin-bottom:7px;">
        ${round.prompt}
      </div>
      <div style="display:grid;grid-template-columns:1.15fr 1fr;gap:8px;align-items:stretch;margin-bottom:8px;">
        <div style="background:#081224;border:1px solid #2b4c7e;border-radius:8px;padding:6px;display:flex;flex-direction:column;align-items:center;gap:6px;">
          <canvas class="js-lh-canvas" width="210" height="106" style="width:100%;max-width:210px;height:auto;border-radius:5px;border:1px solid #1e3a5f;image-rendering:pixelated;"></canvas>
          <div style="display:flex;align-items:center;justify-content:center;gap:5px;flex-wrap:wrap;">
            ${pulseSlotsHtml}
          </div>
        </div>
        <div style="background:#081224;border:1px solid #2b4c7e;border-radius:8px;padding:7px;display:flex;flex-direction:column;gap:5px;">
          <div style="font-size:9px;font-weight:900;color:#7dd3fc;letter-spacing:0.6px;">COASTAL SIGNAL CHART</div>
          <div style="font-size:8.5px;color:#cbd5e1;">. = Short Flash | - = Long Beam</div>
          ${codebookHtml}
          <button type="button" class="js-lh-replay" style="margin-top:auto;padding:6px 8px;background:#1e3a5f;border:2px solid #38bdf8;border-radius:6px;color:#ffffff;font-family:var(--font-pixel);font-size:9.5px;font-weight:900;cursor:pointer;">REPLAY BEAM</button>
        </div>
      </div>
      <div class="term-actions" style="flex-wrap:wrap;gap:6px;">
        ${choicesHtml}
      </div>
    `;

    const cv = host.bodyEl.querySelector('.js-lh-canvas');
    const ctx = cv.getContext('2d');
    const slotEls = Array.from(host.bodyEl.querySelectorAll('.js-lh-slot'));

    const drawLighthouse = (now) => {
      const elapsed = (now - this.beamStartAt) % schedule.totalMs;
      let activeSeg = null;
      for (const seg of schedule.segs) {
        if (elapsed >= seg.start && elapsed <= seg.end) {
          activeSeg = seg;
          break;
        }
      }

      // Highlight live pulse ribbon chips
      slotEls.forEach((el, idx) => {
        const isLit = activeSeg && activeSeg.idx === idx;
        el.style.background = isLit ? '#facc15' : '#1e293b';
        el.style.borderColor = isLit ? '#fef08a' : '#475569';
        el.style.color = isLit ? '#0f172a' : '#94a3b8';
      });

      const W = cv.width;
      const H = cv.height;
      // Twilight coastal sky
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.72);
      sky.addColorStop(0, '#0f172a');
      sky.addColorStop(1, '#1e3a5f');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Tiny pixel stars
      ctx.fillStyle = '#e2e8f0';
      for (const [sx, sy] of [[18, 14], [46, 22], [156, 16], [186, 28], [134, 11], [28, 38]]) {
        ctx.fillRect(sx, sy, 2, 2);
      }

      // Ocean water with shimmering wave bars
      ctx.fillStyle = '#0e7490';
      ctx.fillRect(0, 74, W, 32);
      ctx.fillStyle = '#22d3ee';
      const waveShift = Math.floor(now / 360) % 2;
      for (let wx = 8; wx < W - 12; wx += 24) {
        ctx.fillRect(wx + waveShift * 4, 82, 10, 2);
        ctx.fillRect(wx + 10 - waveShift * 4, 92, 8, 2);
      }

      // Grassy cliff headland on left
      ctx.fillStyle = '#7c4a32';
      ctx.fillRect(0, 68, 72, 38);
      ctx.fillStyle = '#4d8b55';
      ctx.fillRect(0, 64, 72, 7);

      // Harbor Point red-and-white striped Lighthouse tower
      const lx = 34;
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(lx - 13, 58, 26, 8); // stone base
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(lx - 10, 46, 20, 12); // red stripe 1
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(lx - 9, 36, 18, 10); // white stripe
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(lx - 8, 28, 16, 8); // red stripe 2
      ctx.fillStyle = '#475569';
      ctx.fillRect(lx - 11, 26, 22, 3); // gallery railing
      ctx.fillStyle = activeSeg ? '#fef08a' : '#93c5fd';
      ctx.fillRect(lx - 6, 16, 12, 10); // lantern room glass
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(lx - 8, 12, 16, 5); // dome cap
      ctx.fillRect(lx - 3, 9, 6, 3);

      // Small pixel ferry silhouette on right ocean
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(154, 68, 28, 7);
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(151, 74, 34, 5);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(160, 70, 4, 3);
      ctx.fillRect(168, 70, 4, 3);

      // Pulsing golden lighthouse beam cone when active!
      if (activeSeg) {
        const coneAlpha = activeSeg.kind === 'DASH' ? 0.56 : 0.45;
        ctx.fillStyle = `rgba(253, 224, 71, ${coneAlpha})`;
        ctx.beginPath();
        ctx.moveTo(lx + 6, 19);
        ctx.lineTo(W, 2);
        ctx.lineTo(W, 56);
        ctx.lineTo(lx + 6, 24);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#fef08a';
        ctx.fillRect(lx - 4, 18, 8, 6);
      }

      this.rafId = requestAnimationFrame(drawLighthouse);
    };
    this.rafId = requestAnimationFrame(drawLighthouse);

    host.bodyEl.querySelector('.js-lh-replay').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.beamStartAt = performance.now();
    });

    host.bodyEl.querySelectorAll('.js-lh-pick').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = btn.dataset.id;
        if (picked !== round.targetId) {
          host.loseHeart(
            'Compare the short (.) and long (-) beam pulses against the Coastal Signal Chart, then tap REPLAY BEAM!'
          );
          return;
        }
        soundManager.playSfx('interact');
        this.roundIdx += 1;
        if (this.roundIdx >= this.morseQueue.length) {
          this.stage = 1;
          this.parityIdx = 0;
          this.repairParityBit = HARBOR_LIGHTHOUSE_DATA.repairFrame.initialParityBit;
          host.setNotice(
            'All 3 lighthouse ferry signals decoded! Next: check Harbor Point\'s automated radio buoy parity bits!',
            true
          );
        } else {
          this.choiceOrder = shuffleList(HARBOR_LIGHTHOUSE_DATA.codebook);
          host.setNotice(`Signal verified (${targetCode.label})! Decoding next coastal beacon...`, true);
        }
        host.render();
      });
    });
  }

  renderParityStage(host) {
    host.ensureStageGuide('harbor_beacon_parity');
    const isRepairStep = this.parityIdx >= this.parityQueue.length;

    if (!isRepairStep) {
      const frame = this.parityQueue[this.parityIdx];
      const ones = frame.dataBits.filter((b) => b === 1).length + frame.parityBit;
      const bitsHtml = frame.dataBits
        .map(
          (b) =>
            `<span style="display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:7px;background:${
              b ? '#1e3a5f' : '#0f172a'
            };border:2px solid ${b ? '#38bdf8' : '#334155'};font-family:var(--font-code);font-size:15px;font-weight:900;color:${
              b ? '#ffffff' : '#94a3b8'
            };">${b}</span>`
        )
        .join('');

      host.bodyEl.innerHTML = `
        <div class="mg-stage-bar">
          <span>STAGE 2 / 2 // EVEN-PARITY INTEGRITY CHECK</span>
          <span>FRAME ${this.parityIdx + 1} / ${this.parityQueue.length + 1}</span>
        </div>
        <div style="background:#0b172b;border:1px solid #2b4c7e;border-radius:8px;padding:8px 10px;margin-bottom:8px;font-size:10px;color:#e2e8f0;line-height:1.42;">
          <strong style="color:#38bdf8;">EVEN-PARITY RULE:</strong> Count all the <strong>1</strong> bits across Data + Parity [P].
          <strong style="color:#4ade80;">EVEN count (0, 2, 4) = VALID</strong> | <strong style="color:#f87171;">ODD count (1, 3, 5) = CORRUPTED!</strong>
        </div>
        <div style="background:#081224;border:2px solid #2b4c7e;border-radius:10px;padding:12px 10px;text-align:center;">
          <div style="font-size:10px;font-weight:900;color:#f8fafc;margin-bottom:8px;letter-spacing:0.4px;">${frame.label}</div>
          <div style="display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;">
            ${bitsHtml}
            <span style="font-size:13px;font-weight:900;color:#64748b;padding:0 4px;">|</span>
            <span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:44px;height:36px;border-radius:7px;background:#312e81;border:2px solid #818cf8;font-family:var(--font-code);font-size:15px;font-weight:900;color:#ffffff;">
              ${frame.parityBit}
            </span>
          </div>
          <div style="display:flex;justify-content:center;gap:28px;margin-top:6px;font-size:8.5px;color:#94a3b8;">
            <span>4 DATA BITS</span>
            <span style="color:#a5b4fc;font-weight:900;">PARITY BIT [P]</span>
          </div>
        </div>
        <div class="term-actions">
          <button type="button" class="term-submit-btn js-pf-valid" style="background:#166534;border-color:#4ade80;color:#ffffff;">VALID BEACON (EVEN)</button>
          <button type="button" class="term-submit-btn js-pf-bad" style="background:#991b1b;border-color:#f87171;color:#ffffff;">FLAG CORRUPTED (ODD)</button>
        </div>
      `;

      const submitTriage = (pickedValid) => {
        if (pickedValid !== frame.isValid) {
          host.loseHeart(
            `Count the 1s carefully! This frame has ${ones} total 1-bits (${
              ones % 2 === 0 ? 'EVEN = VALID' : 'ODD = CORRUPTED'
            }).`
          );
          return;
        }
        soundManager.playSfx('interact');
        this.parityIdx += 1;
        host.setNotice(frame.explain, true);
        host.render();
      };

      host.bodyEl.querySelector('.js-pf-valid').addEventListener('click', () => submitTriage(true));
      host.bodyEl.querySelector('.js-pf-bad').addEventListener('click', () => submitTriage(false));
      return;
    }

    // Final Interactive Step: Flip the Parity Bit [P] to fix the Lighthouse Relay!
    const rep = HARBOR_LIGHTHOUSE_DATA.repairFrame;
    const totalOnes = rep.dataBits.filter((b) => b === 1).length + this.repairParityBit;
    const isEven = totalOnes % 2 === 0;
    const bitsHtml = rep.dataBits
      .map(
        (b) =>
          `<span style="display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:7px;background:${
            b ? '#1e3a5f' : '#0f172a'
          };border:2px solid ${b ? '#38bdf8' : '#334155'};font-family:var(--font-code);font-size:15px;font-weight:900;color:${
            b ? '#fef08a' : '#94a3b8'
          };">${b}</span>`
      )
      .join('');

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 2 // REPAIR MAIN LIGHTHOUSE PARITY BIT</span>
        <span>FINAL CHECK</span>
      </div>
      <div style="font-size:10px;color:#e2e8f0;line-height:1.4;margin-bottom:8px;">
        ${rep.prompt}
      </div>
      <div style="background:#081224;border:2px solid ${isEven ? '#4ade80' : '#f59e0b'};border-radius:10px;padding:12px 10px;text-align:center;">
        <div style="font-size:10px;font-weight:900;color:#f8fafc;margin-bottom:8px;letter-spacing:0.4px;">${rep.label}</div>
        <div style="display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;">
          ${bitsHtml}
          <span style="font-size:13px;font-weight:900;color:#64748b;padding:0 4px;">|</span>
          <button type="button" class="js-flip-p" style="width:52px;height:40px;border-radius:8px;background:${
            isEven ? '#166534' : '#9a3412'
          };border:2px solid ${isEven ? '#4ade80' : '#fb923c'};font-family:var(--font-code);font-size:16px;font-weight:900;color:#ffffff;cursor:pointer;" title="Tap to toggle Parity Bit P">
            ${this.repairParityBit}
          </button>
        </div>
        <div style="margin-top:8px;font-size:10px;font-weight:900;color:${isEven ? '#4ade80' : '#fb923c'};">
          TOTAL 1-BITS: ${totalOnes} (${isEven ? 'EVEN - READY TO TRANSMIT!' : 'ODD - TAP [P] TO FLIP!'})
        </div>
      </div>
      <div class="term-actions">
        <button type="button" class="term-submit-btn js-tx-beacon">TRANSMIT RESTORED BEACON</button>
      </div>
    `;

    host.bodyEl.querySelector('.js-flip-p').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.repairParityBit = this.repairParityBit === 1 ? 0 : 1;
      host.render();
    });

    host.bodyEl.querySelector('.js-tx-beacon').addEventListener('click', () => {
      if (this.repairParityBit !== rep.targetParityBit) {
        host.loseHeart(
          'Total 1-bits are still ODD (3)! Tap the glowing [P] bit button to flip it from 0 to 1 so the total becomes 4 (EVEN)!'
        );
        return;
      }
      soundManager.playSfx('seal');
      host.complete(host.getHearts());
    });
  }
}
