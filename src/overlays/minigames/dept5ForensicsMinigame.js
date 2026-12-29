// Dept 5: Forensics & Signals Tower - Graphical 4-Part Minigame (Forensics Seal)
// Stage 1A: #28 Pixel Header Repair (live scrambled TV-static canvas snaps into full-color Showcase Banner on 89 50!)
// Stage 1B: #40 Polyglot Peel (interactive X-Ray cutaway canvas past the brick IEND wall!)
// Stage 2A: Animated Rooftop Satellite Dish DNS Radar Arcade (spoiler-free "IN ZONE!" capture pulse!)
// Stage 2B: #86 CyberChef Recipe Tray (live Base64 decoding workbench!)
import { DEPT5_DATA } from '../../data/chapters/dept5_forensics.js';
import { soundManager } from '../../systems/SoundManager.js';

const MAGIC_SAMPLE_FILES = [
  {
    id: 'pdf',
    name: 'syllabus.pdf',
    kind: 'PDF Document',
    bytes: '25 50 44 46 2D 31 2E 37',
    ascii: '%PDF-1.7'
  },
  {
    id: 'png',
    name: 'campus_map.png',
    kind: 'PNG Image',
    bytes: '89 50 4E 47 0D 0A 1A 0A',
    ascii: '.PNG....'
  },
  {
    id: 'jpg',
    name: 'dorm_photo.jpg',
    kind: 'JPEG / JFIF Image',
    bytes: 'FF D8 FF E0 00 10 4A 46',
    ascii: '....JFIF'
  },
  {
    id: 'zip',
    name: 'lab_bundle.zip',
    kind: 'ZIP Archive',
    bytes: '50 4B 03 04 14 00 00 00',
    ascii: 'PK......'
  }
];

export class Dept5ForensicsMinigame {
  constructor() {
    this.reset();
  }

  reset() {
    this.cleanup();
    this.stage = 1; // 1 = Live Hex Repair, 2 = X-Ray Polyglot Peel, 3 = DNS Dish Radar, 4 = CyberChef Tray
    this.b0Idx = 0;
    this.b1Idx = 0;
    this.refSampleId = null;
    this.bannerRestored = false;
    this.advanceTimer = null;

    this.reticleLane = 1;
    this.caughtChunks = [];
    this.activePackets = [];
    this.spawnCursor = 0;
    this.spawnTimer = 0.25;
    this.particles = [];
    this.beamFlash = 0;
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
    if (this.stage === 1) this.renderHexRepair(host);
    else if (this.stage === 2) this.renderPolyglotXray(host);
    else if (this.stage === 3) this.renderDnsRadar(host);
    else this.renderCyberChef(host);
  }

  spawnParticles(x, y, color) {
    for (let i = 0; i < 14; i += 1) {
      const a = (Math.PI * 2 * i) / 14;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * (36 + Math.random() * 54),
        vy: Math.sin(a) * (36 + Math.random() * 54),
        life: 0.45,
        color
      });
    }
  }

  // --- STAGE 1A: CATALOG #28 LIVE PIXEL HEADER REPAIR ---
  renderHexRepair(host) {
    host.ensureStageGuide('dept5_hex');
    const b0 = DEPT5_DATA.hexByte0Options[this.b0Idx];
    const b1 = DEPT5_DATA.hexByte1Options[this.b1Idx];
    const activeSample = MAGIC_SAMPLE_FILES.find((s) => s.id === this.refSampleId) || null;

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 1 / 4: PIXEL HEADER REPAIR</span>
        <span>FILE: showcase_banner.png</span>
      </div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap">
            <canvas class="arc-canvas js-png-canvas" width="380" height="100"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ref-tray">
            <div class="mg-ref-head">
              <span>REFERENCE FOLDER (TAP ANY SAMPLE TO INSPECT MAGIC BYTES)</span>
            </div>
            <div class="mg-ref-files">
              ${MAGIC_SAMPLE_FILES.map(
                (sf) => `
                <button
                  type="button"
                  class="mg-ref-file ${this.refSampleId === sf.id ? 'is-active' : ''} js-ref-file js-tool-btn"
                  data-ref="${sf.id}"
                >${sf.name}</button>
              `
              ).join('')}
            </div>
            <div class="mg-ref-viewer font-code">
              ${
                activeSample
                  ? `<span>${activeSample.kind}:</span> <strong>${activeSample.bytes}</strong> <span class="mg-ref-ascii">[${activeSample.ascii}]</span>`
                  : '<span class="mg-ref-placeholder">Tap any sample file above to inspect its real header bytes.</span>'
              }
            </div>
          </div>
          <div class="mg-ticket" style="margin-bottom:0;padding:7px 10px;">
            <div class="mg-ticket-head" style="margin-bottom:6px;">
              <span class="mg-code">TAP PULSING BYTES TO CYCLE</span>
              <span class="mg-time">SIZE: 184 KB</span>
            </div>
            <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
              <button type="button" class="mg-toggle is-on mg-editable-cue font-code js-b0" style="min-width:54px;font-size:14px;font-weight:800;">${b0}</button>
              <button type="button" class="mg-toggle is-on mg-editable-cue font-code js-b1" style="min-width:54px;font-size:14px;font-weight:800;">${b1}</button>
              <span class="font-code" style="font-size:13px;font-weight:800;color:#ffffff;letter-spacing:1.4px;">4E  47  0D  0A  1A  0A</span>
            </div>
          </div>
        </div>
      </div>
      <div class="term-actions">
        <button type="button" class="term-submit-btn js-lock-hdr">LOCK PNG MAGIC BYTES</button>
      </div>
    `;
    host.renderNotice();

    const canvas = host.bodyEl.querySelector('.js-png-canvas');
    const ctx = canvas.getContext('2d');

    host.bodyEl.querySelectorAll('.js-ref-file').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.refSampleId = this.refSampleId === btn.dataset.ref ? null : btn.dataset.ref;
        host.render();
      });
    });

    host.bodyEl.querySelector('.js-b0').addEventListener('click', () => {
      if (this.bannerRestored) return;
      soundManager.playSfx('tap');
      this.b0Idx = (this.b0Idx + 1) % DEPT5_DATA.hexByte0Options.length;
      host.setNotice(null);
      host.render();
    });
    host.bodyEl.querySelector('.js-b1').addEventListener('click', () => {
      if (this.bannerRestored) return;
      soundManager.playSfx('tap');
      this.b1Idx = (this.b1Idx + 1) % DEPT5_DATA.hexByte1Options.length;
      host.setNotice(null);
      host.render();
    });
    host.bodyEl.querySelector('.js-lock-hdr').addEventListener('click', () => {
      if (this.bannerRestored) return;
      if (b0 === DEPT5_DATA.targetByte0 && b1 === DEPT5_DATA.targetByte1) {
        soundManager.playSfx('save');
        this.bannerRestored = true;
        this.spawnParticles(190, 52, '#4ade80');
        this.spawnParticles(110, 52, '#facc15');
        this.spawnParticles(270, 52, '#38bdf8');
        host.setNotice(
          'PNG restored (89 50 4E 47)! Wait - why is this banner 184 KB?! Opening X-Ray Polyglot Scanner...',
          true
        );
        this.advanceTimer = setTimeout(() => {
          this.stage = 2;
          host.render();
        }, 1250);
      } else {
        host.loseHeart(
          `Header ${b0} ${b1} 4E 47 failed PNG verification! Remember: PNG magic bytes always begin with 89 50 4E 47.`
        );
      }
    });

    this.lastTs = performance.now();
    const loop = (ts) => {
      const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
      this.lastTs = ts;
      this.drawBannerPreview(ctx, canvas.width, canvas.height, dt);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  drawBannerPreview(ctx, W, H, dt) {
    ctx.imageSmoothingEnabled = false;
    if (!this.bannerRestored) {
      // Animated corrupted TV-static & scrambled glitch strips!
      ctx.fillStyle = '#060d19';
      ctx.fillRect(0, 0, W, H);
      const t = Math.floor(performance.now() / 80);
      const glitchPalette = ['#1e293b', '#334155', '#0f172a', '#7f1d1d', '#1e3a5f', '#4c1d95'];
      for (let y = 6; y < H - 6; y += 8) {
        for (let x = 8; x < W - 8; x += 24) {
          const idx = (x * 7 + y * 13 + t * 5) % glitchPalette.length;
          ctx.fillStyle = glitchPalette[idx];
          ctx.fillRect(x, y, 22, 6);
        }
      }
      // Broken file warning stamp
      ctx.fillStyle = 'rgba(6, 13, 25, 0.88)';
      ctx.fillRect(66, 28, W - 132, 50);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.strokeRect(66, 28, W - 132, 50);
      ctx.fillStyle = '#f87171';
      ctx.font = 'bold 11px "Pixelify Sans", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('IMAGE CORRUPTED // ERR_MAGIC', W / 2, 49);
      ctx.fillStyle = '#f1f5f9';
      ctx.font = 'bold 9px "Pixelify Sans", monospace';
      ctx.fillText('Fix bytes 0 & 1 to rebuild showcase_banner.png', W / 2, 66);
    } else {
      // Crisp full-color pixel-art GRAND SHOWCASE BANNER restored!
      ctx.fillStyle = '#0c4a6e';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(0, 0, W, 56);
      ctx.fillStyle = '#15803d';
      ctx.fillRect(0, 74, W, 32);
      // Pixel stars & glowing golden trophy shield
      ctx.fillStyle = '#fef08a';
      [[26, 18], [58, 30], [322, 20], [348, 34]].forEach(([sx, sy]) => ctx.fillRect(sx, sy, 4, 4));
      // Left Pixel Shield Emblem
      ctx.fillStyle = '#facc15';
      ctx.fillRect(28, 36, 26, 28);
      ctx.fillStyle = '#13223b';
      ctx.fillRect(32, 40, 18, 20);
      ctx.fillStyle = '#4ade80';
      ctx.fillRect(39, 44, 4, 12);
      ctx.fillRect(35, 48, 12, 4);
      // Banner headline
      ctx.fillStyle = '#060d19';
      ctx.fillRect(72, 22, 236, 62);
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 2;
      ctx.strokeRect(72, 22, 236, 62);
      ctx.fillStyle = '#4ade80';
      ctx.font = 'bold 10px "Roboto Mono", Consolas, "DejaVu Sans Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('HEADER VERIFIED: 89 50 4E 47', W / 2, 40);
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 13px "Pixelify Sans", monospace';
      ctx.fillText('CYBER ACADEMY SHOWCASE', W / 2, 59);
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 9px "Pixelify Sans", monospace';
      ctx.fillText('BLUE SHIELD FINALS - THIS WEEKEND!', W / 2, 74);
    }

    for (let i = this.particles.length - 1; i >= 0; i -= 1) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) { this.particles.splice(i, 1); continue; }
      p.x += p.vx * dt; p.y += p.vy * dt;
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), 4, 4);
    }
  }

  // --- STAGE 1B: CATALOG #40 X-RAY POLYGLOT PEEL ---
  renderPolyglotXray(host) {
    host.ensureStageGuide('dept5_polyglot');

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 4: BINWALK POLYGLOT PEEL (DEEPER STEP)</span>
        <span>TAP A ZONE TO EXTRACT / PEEL</span>
      </div>
      <div class="mg-prompt-head">
        OBJECTIVE: Find hidden appended data inside this polyglot PNG (184 KB for a 12 KB image). Tap a zone below to extract it!
      </div>
      <div class="arc-canvas-wrap mg-editable-cue">
        <canvas class="arc-canvas js-xray-canvas" width="380" height="118" style="cursor:pointer;"></canvas>
      </div>
      <div class="mg-zone-legend">
        <div class="mg-zone-item"><strong class="font-code">0x0000</strong> Start / visible PNG image pixel data</div>
        <div class="mg-zone-item"><strong class="font-code">IEND</strong> Standard PNG end-of-file marker</div>
        <div class="mg-zone-item"><strong class="font-code">TRAILING</strong> Extra bytes appended past IEND</div>
      </div>
      <div class="arc-pad-row">
        <button type="button" class="arc-btn is-nav font-code js-seg" data-idx="0" style="font-size:9.5px;">EXTRACT 0x0000</button>
        <button type="button" class="arc-btn is-nav font-code js-seg" data-idx="1" style="font-size:9.5px;">EXTRACT IEND</button>
        <button type="button" class="arc-btn is-nav font-code js-seg" data-idx="2" style="font-size:9.5px;">EXTRACT TRAILING</button>
      </div>
    `;
    host.renderNotice();

    const canvas = host.bodyEl.querySelector('.js-xray-canvas');
    const ctx = canvas.getContext('2d');
    this.drawXrayCutaway(ctx, canvas.width, canvas.height);

    const inspectIdx = (idx) => {
      const chunk = DEPT5_DATA.binwalkChunks[idx];
      if (!chunk) return;
      if (chunk.isHidden) {
        soundManager.playSfx('interact');
        this.stage = 3;
        this.caughtChunks = [];
        this.activePackets = [];
        this.spawnCursor = 0;
        this.spawnTimer = 0.25;
        host.setNotice(chunk.okMsg, true);
        host.render();
      } else {
        host.loseHeart(chunk.wrongHint);
      }
    };

    host.bodyEl.querySelectorAll('.js-seg').forEach((btn) => {
      btn.addEventListener('click', () => inspectIdx(Number(btn.dataset.idx)));
    });

    canvas.addEventListener('click', (e) => {
      if (host.isGuideOpen?.()) return;
      const rect = canvas.getBoundingClientRect();
      const rx = ((e.clientX - rect.left) / rect.width) * canvas.width;
      const picked = rx < 138 ? 0 : rx < 236 ? 1 : 2;
      inspectIdx(picked);
    });
  }

  drawXrayCutaway(ctx, W, H) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#060d19';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 8.5px "Pixelify Sans", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('X-RAY FILE CUTAWAY: showcase_banner.png (184 KB TOTAL)', W / 2, 16);

    // Block 1: Normal Image Compartment (0x0000)
    ctx.fillStyle = '#13223b';
    ctx.fillRect(14, 28, 120, 74);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 28, 120, 74);
    // Mini picture icon
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(36, 38, 76, 30);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(36, 56, 76, 12);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(96, 42, 8, 8);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 9px "Roboto Mono", Consolas, "DejaVu Sans Mono", monospace';
    ctx.fillText('0x0000: PNG PIXELS', 74, 82);
    ctx.fillStyle = '#f1f5f9';
    ctx.fillText('(12 KB Visible)', 74, 94);

    // Block 2: Solid Brick Wall IEND Marker (0x2E80)
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(142, 28, 88, 74);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(142, 28, 88, 74);
    // Pixel brick pattern symbolizing viewer STOP wall
    ctx.fillStyle = '#7c2d12';
    for (let by = 36; by < 68; by += 10) {
      for (let bx = 148; bx < 222; bx += 18) {
        ctx.fillRect(bx + ((by / 10) % 2) * 4, by, 14, 7);
      }
    }
    ctx.fillStyle = '#f8fafc';
    ctx.fillText('0x2E80: IEND', 186, 82);
    ctx.fillStyle = '#f1f5f9';
    ctx.fillText('(End Marker)', 186, 94);

    // Block 3: Taped Parcel Glued Past IEND (0x2E8C) - neutral cyan styling (zero spoilers!)
    ctx.fillStyle = '#13223b';
    ctx.fillRect(238, 28, 128, 74);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(238, 28, 128, 74);
    // Pixel parcel box with question icon
    ctx.fillStyle = '#334155';
    ctx.fillRect(274, 38, 56, 30);
    ctx.strokeStyle = '#94a3b8';
    ctx.strokeRect(274, 38, 56, 30);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(298, 38, 8, 30);
    ctx.fillStyle = '#f8fafc';
    ctx.fillText('0x2E8C: TRAILING', 302, 82);
    ctx.fillStyle = '#f1f5f9';
    ctx.fillText('(172 KB Unindexed)', 302, 94);

    ctx.fillStyle = '#f1f5f9';
    ctx.font = 'bold 8px "Pixelify Sans", monospace';
    ctx.fillText('TAP A COMPARTMENT ABOVE OR EXTRACT BUTTON BELOW', W / 2, 112);
  }

  // --- STAGE 2A: ANIMATED ROOFTOP SATELLITE DISH DNS RADAR ARCADE ---
  renderDnsRadar(host) {
    host.ensureStageGuide('dept5_dns');

    const caughtStr = this.caughtChunks.length
      ? this.caughtChunks.join(' + ')
      : '(Move Reticle -> Wait for "IN ZONE!" -> Capture 4 DNS Chunks)';

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 3 / 4: SATELLITE DISH DNS RADAR</span>
        <span>CAPTURED: ${this.caughtChunks.length} / 4</span>
      </div>
      <div class="mg-dns-brief">
        <strong>DNS EXFIL TARGET:</strong> Catch 4 chunked subdomains sent to unknown external suffix <code class="font-code">*.exfil.lab</code> on the <strong>DNS</strong> lane. Ignore normal campus traffic (<code class="font-code">*.academy.edu</code> / <code class="font-code">*.local</code>).
      </div>
      <div class="arc-canvas-wrap">
        <canvas class="arc-canvas js-dns-canvas" width="380" height="148"></canvas>
      </div>
      <div style="font-size:10px;color:#7dd3fc;margin-bottom:5px;text-align:center;font-weight:800;">
        REASSEMBLED: <span class="font-code js-dns-buf">${caughtStr}</span>
      </div>
      <div class="arc-pad-row">
        <button type="button" class="arc-btn is-nav js-up">UP ^</button>
        <button type="button" class="arc-btn is-nav js-cap" style="flex:1.5;">WAIT FOR PACKET...</button>
        <button type="button" class="arc-btn is-nav js-down">DOWN v</button>
      </div>
    `;
    host.renderNotice();

    const canvas = host.bodyEl.querySelector('.js-dns-canvas');
    const ctx = canvas.getContext('2d');
    const bufEl = host.bodyEl.querySelector('.js-dns-buf');
    const capBtn = host.bodyEl.querySelector('.js-cap');
    const RETICLE_X = 118;
    const LANE_Y = [34, 78, 122];

    const findPacketInZone = () =>
      this.activePackets.findIndex(
        (p) => p.lane === this.reticleLane && p.x <= RETICLE_X + 52 && p.x + 114 >= RETICLE_X - 30
      );

    const moveLane = (delta) => {
      this.reticleLane = Math.max(0, Math.min(2, this.reticleLane + delta));
      soundManager.playSfx('tap');
    };

    const tryCapture = () => {
      const hitIdx = findPacketInZone();
      if (hitIdx < 0) {
        soundManager.playSfx('tap');
        this.flashMsg = 'WAIT FOR A PACKET TO ENTER THE GOLD BOX!';
        this.flashTimer = 0.7;
        return;
      }

      const hit = this.activePackets[hitIdx];
      this.activePackets.splice(hitIdx, 1);
      this.beamFlash = 0.28;

      if (hit.isTunnel) {
        soundManager.playSfx('interact');
        this.spawnParticles(RETICLE_X, LANE_Y[this.reticleLane], '#4ade80');
        if (!this.caughtChunks.includes(hit.chunk)) {
          this.caughtChunks.push(hit.chunk);
        }
        bufEl.textContent = this.caughtChunks.join(' + ');
        this.flashMsg = `CAPTURED ${hit.chunk}!`;
        this.flashTimer = 0.75;

        if (this.caughtChunks.length >= 4) {
          this.cleanup();
          this.stage = 4;
          host.setNotice(
            'All 4 DNS tunnel chunks captured -> "U0hJRUxELTQwNA=="! Bake it in CyberChef now!',
            true
          );
          host.render();
        }
      } else {
        this.cleanup();
        host.loseHeart(
          `Captured normal ${hit.proto} traffic (${hit.label})! Only capture suspicious "*.exfil.lab" packets on the DNS lane.`
        );
      }
    };

    host.bodyEl.querySelector('.js-up').addEventListener('click', () => moveLane(-1));
    host.bodyEl.querySelector('.js-down').addEventListener('click', () => moveLane(1));
    capBtn.addEventListener('click', () => tryCapture());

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
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { e.preventDefault(); moveLane(-1); }
      else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') { e.preventDefault(); moveLane(1); }
      else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); tryCapture(); }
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
              speed: 56 // smooth, easy-to-read mobile speed!
            });
          }
          this.spawnTimer = 1.5;
        }

        for (let i = this.activePackets.length - 1; i >= 0; i -= 1) {
          const p = this.activePackets[i];
          p.x -= p.speed * dt;
          if (p.x < -130) this.activePackets.splice(i, 1);
        }
      }

      // Spoiler-free timing pulse: lights up whenever ANY packet (safe OR tunnel!) enters the gold capture zone
      const inZone = findPacketInZone() >= 0;
      capBtn.classList.toggle('is-zone-ready', inZone);
      capBtn.textContent = inZone ? 'IN ZONE - TAP CAPTURE!' : 'WAIT FOR PACKET...';

      this.drawRadarFrame(ctx, canvas.width, canvas.height, LANE_Y, RETICLE_X, dt, inZone);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  drawRadarFrame(ctx, W, H, laneY, reticleX, dt, inZone) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#050c18';
    ctx.fillRect(0, 0, W, H);

    // Sweeping green radar arcs in background
    const sweep = (performance.now() / 16) % 240;
    ctx.strokeStyle = 'rgba(74, 222, 128, 0.14)';
    ctx.lineWidth = 1.5;
    for (const rOff of [0, 80, 160]) {
      const rad = ((sweep + rOff) % 240) + 26;
      ctx.beginPath();
      ctx.arc(38, laneY[this.reticleLane], rad, -0.55, 0.55);
      ctx.stroke();
    }

    const laneNames = ['HTTPS', 'DNS', 'NTP'];
    for (let l = 0; l < 3; l += 1) {
      const cy = laneY[l];
      ctx.fillStyle = l === this.reticleLane ? 'rgba(56, 189, 248, 0.11)' : 'rgba(11, 20, 38, 0.85)';
      ctx.fillRect(58, cy - 17, W - 66, 34);
      ctx.strokeStyle = l === this.reticleLane ? '#38bdf8' : '#1e3254';
      ctx.lineWidth = 1;
      ctx.strokeRect(58, cy - 17, W - 66, 34);

      ctx.fillStyle = l === this.reticleLane ? '#38bdf8' : '#64748b';
      ctx.font = 'bold 8.5px "Pixelify Sans", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(laneNames[l], 63, cy + 3);
    }

    // Animated Pixel Rooftop Satellite Dish aiming at the active lane!
    const dishY = laneY[this.reticleLane];
    ctx.fillStyle = '#334155';
    ctx.fillRect(14, dishY - 12, 12, 24);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(26, dishY - 14, 6, 28);
    ctx.fillRect(32, dishY - 10, 4, 20);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(36, dishY - 2, 12, 4);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(46, dishY - 3, 4, 6);

    // Intercept laser beam when capturing
    if (this.beamFlash > 0) {
      this.beamFlash = Math.max(0, this.beamFlash - dt);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(50, dishY);
      ctx.lineTo(reticleX + 20, dishY);
      ctx.stroke();
    }

    // Gold Capture Reticle Box
    ctx.strokeStyle = inZone ? '#fef08a' : '#facc15';
    ctx.lineWidth = inZone ? 3 : 2;
    ctx.strokeRect(reticleX - 24, dishY - 15, 76, 30);
    ctx.fillStyle = inZone ? 'rgba(250, 204, 21, 0.24)' : 'rgba(250, 204, 21, 0.1)';
    ctx.fillRect(reticleX - 24, dishY - 15, 76, 30);

    // Neutral Pixel Radio-Wave Packet Sprites (zero answer spoilers!)
    for (const p of this.activePackets) {
      const py = laneY[p.lane];
      const px = Math.round(p.x);
      ctx.fillStyle = '#13223b';
      ctx.fillRect(px, py - 11, 114, 22);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(px, py - 11, 114, 22);
      // Tiny pixel signal wave badge on left of packet
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(px + 4, py - 5, 3, 10);
      ctx.fillRect(px + 8, py - 2, 3, 7);
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 9px "Roboto Mono", Consolas, "DejaVu Sans Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(p.label, px + 62, py + 3);
    }

    for (let i = this.particles.length - 1; i >= 0; i -= 1) {
      const pt = this.particles[i];
      pt.life -= dt;
      if (pt.life <= 0) { this.particles.splice(i, 1); continue; }
      pt.x += pt.vx * dt; pt.y += pt.vy * dt;
      ctx.fillStyle = pt.color;
      ctx.fillRect(Math.round(pt.x), Math.round(pt.y), 4, 4);
    }

    if (this.flashTimer > 0) {
      this.flashTimer = Math.max(0, this.flashTimer - dt);
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 8.5px "Pixelify Sans", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(this.flashMsg, W - 12, 13);
    }
  }

  // --- STAGE 2B: CATALOG #86 CYBERCHEF RECIPE TRAY ---
  renderCyberChef(host) {
    host.ensureStageGuide('dept5_chef');

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 4 / 4: CYBERCHEF RECIPE WORKBENCH</span>
        <span>TAP A RECIPE CHIP TO BAKE</span>
      </div>
      <div class="mg-vault-policy" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 10px;">
        <div><strong>Base64 (Encoding):</strong> A-Z, a-z, 0-9, +, / (often ends in <code>=</code> or <code>==</code>)</div>
        <div><strong>Base32 (Encoding):</strong> UPPERCASE A-Z &amp; 2-7 only (often ends in <code>===</code>)</div>
        <div><strong>SHA-256 (Hash):</strong> 64 hex chars (<code>0-9, a-f</code>), one-way fingerprint</div>
        <div><strong>AES (Encryption):</strong> Random unreadable bytes + needs a <strong>Secret Key</strong></div>
      </div>
      <div class="mg-chef-grid">
        <div class="mg-chef-pane">
          <div class="mg-chef-lbl">INPUT (DNS PAYLOAD)</div>
          <div class="mg-chef-val" style="color:#38bdf8;">${DEPT5_DATA.encodedPayload}</div>
        </div>
        <div class="mg-chef-pane">
          <div class="mg-chef-lbl">OUTPUT (PREVIEW)</div>
          <div class="mg-chef-val" style="color:#f1f5f9;">Waiting for recipe... (No key needed!)</div>
        </div>
      </div>
      <div class="mg-sw-list js-dec-opts"></div>
    `;

    const optsEl = host.bodyEl.querySelector('.js-dec-opts');
    for (const opt of DEPT5_DATA.decodeOptions) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mg-scan-btn';
      btn.innerHTML = `<span>${opt.label}</span><span class="mg-toggle is-on" style="min-width:68px;text-align:center;">BAKE</span>`;
      btn.addEventListener('click', () => {
        if (opt.value === 'base64') {
          host.complete(host.getHearts());
        } else {
          host.loseHeart(
            'CyberChef error: look at the "==" padding and notice ZERO secret key was needed - that proves it is Base64 ENCODING (not AES encryption or one-way SHA-256 hashing)!'
          );
        }
      });
      optsEl.appendChild(btn);
    }
    host.renderNotice();
  }
}
