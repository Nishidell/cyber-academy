// Dept 5: Forensics & Signals Tower - 2-Stage Playable Minigame (Forensics Seal)
// Stage 1: Interactive Hex Magic Bytes Repair (89 50) + Binwalk Polyglot Carver (past IEND)
// Stage 2: 60fps HTML5 Canvas Arcade "DNS Tunnel Interceptor" + Encoding vs. Encryption Base64 Decoder
import { DEPT5_DATA } from '../../data/chapters/dept5_forensics.js';
import { soundManager } from '../../systems/SoundManager.js';

export class Dept5ForensicsMinigame {
  constructor() {
    this.reset();
  }

  reset() {
    this.cleanup();
    this.stage = 1; // 1 = Hex & Binwalk, 2 = DNS Tunnel Arcade, 3 = Base64 Decoder
    this.b0Idx = 0; // starts at '00'
    this.b1Idx = 0; // starts at '00'
    this.headerFixed = false;

    // Stage 2: 3-lane DNS traffic waterfall arcade
    this.reticleLane = 1; // 0 = HTTPS, 1 = DNS, 2 = NTP
    this.caughtChunks = [];
    this.activePackets = [];
    this.spawnCursor = 0;
    this.spawnTimer = 0.2;
    this.particles = [];
    this.flashMsg = '';
    this.flashTimer = 0;
    this.rafId = null;
    this.keyHandler = null;
    this.lastTs = 0;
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
    if (this.stage === 1) this.renderHexAndBinwalk(host);
    else if (this.stage === 2) this.renderDnsArcade(host);
    else this.renderBase64Decoder(host);
  }

  // --- STAGE 1: HEX MAGIC BYTES REPAIR + BINWALK POLYGLOT CARVE ---
  renderHexAndBinwalk(host) {
    host.ensureStageGuide('dept5_hex');
    const b0 = DEPT5_DATA.hexByte0Options[this.b0Idx];
    const b1 = DEPT5_DATA.hexByte1Options[this.b1Idx];

    if (!this.headerFixed) {
      host.bodyEl.innerHTML = `
        <div class="mg-stage-bar">
          <span>STAGE 1A / 2: HEX MAGIC BYTES REPAIR</span>
          <span>FILE: showcase_banner.png</span>
        </div>
        <div class="mg-ticket" style="margin-bottom:8px;">
          <div class="mg-ticket-head">
            <span class="mg-code">HEX DUMP // OFFSET 0x0000</span>
            <span class="mg-time">SIZE: 184 KB (STATUS: CORRUPTED!)</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:6px 0 4px;">
            <button type="button" class="mg-toggle is-on js-b0" style="min-width:52px;font-size:12px;">${b0}</button>
            <button type="button" class="mg-toggle is-on js-b1" style="min-width:52px;font-size:12px;">${b1}</button>
            <span style="font-size:12px;font-weight:900;color:#cbd5e1;letter-spacing:1px;">4E  47  0D  0A  1A  0A</span>
          </div>
          <div class="mg-ticket-det">Tap the first two damaged hex bytes to cycle values and restore the valid PNG file signature.</div>
        </div>
        <div class="term-actions">
          <button type="button" class="term-submit-btn js-verify-hdr">VERIFY PNG MAGIC BYTES</button>
        </div>
      `;

      host.bodyEl.querySelector('.js-b0').addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.b0Idx = (this.b0Idx + 1) % DEPT5_DATA.hexByte0Options.length;
        host.setNotice(null);
        host.render();
      });
      host.bodyEl.querySelector('.js-b1').addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.b1Idx = (this.b1Idx + 1) % DEPT5_DATA.hexByte1Options.length;
        host.setNotice(null);
        host.render();
      });
      host.bodyEl.querySelector('.js-verify-hdr').addEventListener('click', () => {
        if (b0 === DEPT5_DATA.targetByte0 && b1 === DEPT5_DATA.targetByte1) {
          soundManager.playSfx('interact');
          this.headerFixed = true;
          host.setNotice(
            'Valid PNG header restored (89 50 4E 47 0D 0A 1A 0A)! Wait - why is this tiny banner 184 KB? Run Binwalk!',
            true
          );
          host.render();
        } else {
          host.loseHeart(
            `Invalid PNG header (${b0} ${b1} 4E 47)! Remember: every PNG starts with 89 50 4E 47 0D 0A 1A 0A.`
          );
        }
      });
      host.renderNotice();
      return;
    }

    // Stage 1B: Binwalk Offset Scanner (neutral rows, zero spoiler colors)
    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 1B / 2: BINWALK POLYGLOT SCANNER</span>
        <span>TAP THE HIDDEN PAYLOAD OFFSET</span>
      </div>
      <div class="mg-sw-list js-binwalk-list"></div>
    `;

    const listEl = host.bodyEl.querySelector('.js-binwalk-list');
    for (const chunk of DEPT5_DATA.binwalkChunks) {
      const row = document.createElement('div');
      row.className = 'mg-sw-row';
      row.innerHTML = `
        <div class="mg-sw-meta">
          <strong>${chunk.offset} // ${chunk.label}</strong>
          <span>Binwalk segment inspection</span>
        </div>
        <button type="button" class="mg-toggle is-on js-carve">CARVE</button>
      `;
      row.querySelector('.js-carve').addEventListener('click', () => {
        if (chunk.isHidden) {
          soundManager.playSfx('interact');
          this.stage = 2;
          this.caughtChunks = [];
          this.activePackets = [];
          this.spawnCursor = 0;
          this.spawnTimer = 0.25;
          host.setNotice(chunk.okMsg, true);
          host.render();
        } else {
          host.loseHeart(chunk.wrongHint);
        }
      });
      listEl.appendChild(row);
    }
    host.renderNotice();
  }

  // --- STAGE 2: 60FPS HTML5 CANVAS ARCADE - DNS TUNNEL INTERCEPTOR ---
  spawnParticles(x, y, color) {
    for (let i = 0; i < 12; i += 1) {
      const a = (Math.PI * 2 * i) / 12;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * (35 + Math.random() * 48),
        vy: Math.sin(a) * (35 + Math.random() * 48),
        life: 0.4,
        color
      });
    }
  }

  renderDnsArcade(host) {
    host.ensureStageGuide('dept5_dns');

    const caughtStr = this.caughtChunks.length
      ? this.caughtChunks.join(' + ')
      : '(Move Reticle -> Capture 4 DNS Tunnel Chunks)';

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2A / 2: DNS TUNNEL INTERCEPTOR</span>
        <span>CAPTURED: ${this.caughtChunks.length} / 4</span>
      </div>
      <div class="arc-canvas-wrap">
        <canvas class="arc-canvas js-dns-canvas" width="380" height="156"></canvas>
      </div>
      <div style="font-size:10px;color:#7dd3fc;margin-bottom:6px;text-align:center;font-weight:800;">
        REASSEMBLED PAYLOAD: <span class="js-dns-buf">${caughtStr}</span>
      </div>
      <div class="arc-pad-row">
        <button type="button" class="arc-btn is-nav js-up">UP ^</button>
        <button type="button" class="arc-btn is-drop js-cap" style="flex:1.4;">CAPTURE [SPACE]</button>
        <button type="button" class="arc-btn is-nav js-down">DOWN v</button>
      </div>
    `;
    host.renderNotice();

    const canvas = host.bodyEl.querySelector('.js-dns-canvas');
    const ctx = canvas.getContext('2d');
    const bufEl = host.bodyEl.querySelector('.js-dns-buf');
    const RETICLE_X = 96;
    const LANE_Y = [34, 78, 122];

    const moveLane = (delta) => {
      this.reticleLane = Math.max(0, Math.min(2, this.reticleLane + delta));
      soundManager.playSfx('tap');
    };

    const tryCapture = () => {
      // Find any active packet inside reticle capture zone on the current lane
      const hitIdx = this.activePackets.findIndex(
        (p) => p.lane === this.reticleLane && p.x <= RETICLE_X + 46 && p.x + 114 >= RETICLE_X - 28
      );
      if (hitIdx < 0) {
        soundManager.playSfx('tap');
        this.flashMsg = 'NO PACKET IN RETICLE!';
        this.flashTimer = 0.55;
        return;
      }

      const hit = this.activePackets[hitIdx];
      this.activePackets.splice(hitIdx, 1);

      if (hit.isTunnel) {
        soundManager.playSfx('interact');
        this.spawnParticles(RETICLE_X, LANE_Y[this.reticleLane], '#4ade80');
        if (!this.caughtChunks.includes(hit.chunk)) {
          this.caughtChunks.push(hit.chunk);
        }
        bufEl.textContent = this.caughtChunks.join(' + ');
        this.flashMsg = `CAPTURED ${hit.chunk}!`;
        this.flashTimer = 0.7;

        if (this.caughtChunks.length >= 4) {
          this.cleanup();
          this.stage = 3;
          host.setNotice(
            'All 4 DNS tunnel chunks captured and reassembled into "U0hJRUxELTQwNA=="! Decode it now!',
            true
          );
          host.render();
        }
      } else {
        this.cleanup();
        host.loseHeart(
          `Captured normal ${hit.proto} traffic (${hit.label})! Focus on the DNS lane and capture the 4 suspicious "*.exfil.lab" tunnel packets.`
        );
      }
    };

    host.bodyEl.querySelector('.js-up').addEventListener('click', () => moveLane(-1));
    host.bodyEl.querySelector('.js-down').addEventListener('click', () => moveLane(1));
    host.bodyEl.querySelector('.js-cap').addEventListener('click', () => tryCapture());

    // Direct canvas tap selects lane (or captures if already on that lane!)
    canvas.addEventListener('click', (e) => {
      if (host.isGuideOpen?.()) return;
      const rect = canvas.getBoundingClientRect();
      const ry = ((e.clientY - rect.top) / rect.height) * canvas.height;
      const tappedLane = ry < 56 ? 0 : ry < 100 ? 1 : 2;
      if (tappedLane === this.reticleLane) {
        tryCapture();
      } else {
        this.reticleLane = tappedLane;
        soundManager.playSfx('tap');
      }
    });

    this.keyHandler = (e) => {
      if (host.isGuideOpen?.()) return;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        moveLane(-1);
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        moveLane(1);
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        tryCapture();
      }
    };
    window.addEventListener('keydown', this.keyHandler);

    const stream = DEPT5_DATA.dnsStream;
    this.lastTs = performance.now();

    const loop = (ts) => {
      const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
      this.lastTs = ts;

      if (!host.isGuideOpen?.()) {
        this.spawnTimer -= dt;
        if (this.spawnTimer <= 0) {
          // Ensure missing tunnel chunks keep cycling cleanly until captured!
          const missingTunnels = stream.filter(
            (s) => s.isTunnel && !this.caughtChunks.includes(s.chunk)
          );
          const alreadyOnScreen = new Set(this.activePackets.map((p) => p.id));
          let spec = stream[this.spawnCursor % stream.length];
          this.spawnCursor += 1;
          if (spec.isTunnel && this.caughtChunks.includes(spec.chunk) && missingTunnels.length) {
            spec = missingTunnels[this.spawnCursor % missingTunnels.length];
          }
          if (!alreadyOnScreen.has(spec.id)) {
            this.activePackets.push({
              ...spec,
              x: canvas.width + 8,
              speed: 74
            });
          }
          this.spawnTimer = 1.25;
        }

        for (let i = this.activePackets.length - 1; i >= 0; i -= 1) {
          const p = this.activePackets[i];
          p.x -= p.speed * dt;
          if (p.x < -130) this.activePackets.splice(i, 1);
        }
      }

      this.drawDnsFrame(ctx, canvas.width, canvas.height, LANE_Y, RETICLE_X, dt);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  drawDnsFrame(ctx, W, H, laneY, reticleX, dt) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#060d19';
    ctx.fillRect(0, 0, W, H);

    const laneNames = ['HTTPS', 'DNS', 'NTP'];
    for (let l = 0; l < 3; l += 1) {
      const cy = laneY[l];
      ctx.fillStyle = l === this.reticleLane ? 'rgba(56, 189, 248, 0.12)' : '#0b1426';
      ctx.fillRect(8, cy - 17, W - 16, 34);
      ctx.strokeStyle = l === this.reticleLane ? '#38bdf8' : '#1e3254';
      ctx.lineWidth = 1;
      ctx.strokeRect(8, cy - 17, W - 16, 34);

      // Left protocol lane label
      ctx.fillStyle = l === this.reticleLane ? '#38bdf8' : '#64748b';
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(laneNames[l], 14, cy + 3);
    }

    // Capture Reticle Window
    const ry = laneY[this.reticleLane];
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2;
    ctx.strokeRect(reticleX - 26, ry - 15, 76, 30);
    ctx.fillStyle = 'rgba(250, 204, 21, 0.14)';
    ctx.fillRect(reticleX - 26, ry - 15, 76, 30);

    // Scrolling Packets (UNIFORM NEUTRAL CYAN/NAVY - zero answer spoilers!)
    for (const p of this.activePackets) {
      const py = laneY[p.lane];
      const px = Math.round(p.x);
      ctx.fillStyle = '#13223b';
      ctx.fillRect(px, py - 11, 114, 22);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(px, py - 11, 114, 22);
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 8.5px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(p.label, px + 57, py + 3);
    }

    // Particles
    for (let i = this.particles.length - 1; i >= 0; i -= 1) {
      const pt = this.particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      ctx.fillStyle = pt.color;
      ctx.fillRect(Math.round(pt.x), Math.round(pt.y), 4, 4);
    }

    if (this.flashTimer > 0) {
      this.flashTimer = Math.max(0, this.flashTimer - dt);
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(this.flashMsg, W - 14, 14);
    }
  }

  // --- STAGE 2B: ENCODING VS. ENCRYPTION DECODER ---
  renderBase64Decoder(host) {
    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2B / 2: ENCODING VS. ENCRYPTION DECODER</span>
        <span>FINAL VERIFICATION</span>
      </div>
      <div class="mg-ticket" style="margin-bottom:9px;">
        <div class="mg-ticket-head">
          <span class="mg-code">REASSEMBLED DNS PAYLOAD</span>
          <span class="mg-time">NO SECRET KEY NEEDED!</span>
        </div>
        <div class="mg-ticket-sum" style="font-size:13px;color:#38bdf8;letter-spacing:1px;">
          ${DEPT5_DATA.encodedPayload}
        </div>
        <div class="mg-ticket-det">
          Notice the "==" padding at the end. Identify what transformed the plaintext "${DEPT5_DATA.decodedPlaintext}" into this string!
        </div>
      </div>
      <div class="mg-sw-list js-dec-opts"></div>
    `;

    const optsEl = host.bodyEl.querySelector('.js-dec-opts');
    for (const opt of DEPT5_DATA.decodeOptions) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mg-scan-btn';
      btn.innerHTML = `<span>${opt.label}</span><span class="mg-toggle is-on" style="min-width:68px;text-align:center;">SELECT</span>`;
      btn.addEventListener('click', () => {
        if (opt.value === 'base64') {
          host.complete(host.getHearts());
        } else {
          host.loseHeart(
            'Not quite! Look at the "==" padding and remember it decoded with ZERO secret key. That proves it is Base64 ENCODING (not AES encryption or one-way SHA-256 hashing)!'
          );
        }
      });
      optsEl.appendChild(btn);
    }
    host.renderNotice();
  }
}
