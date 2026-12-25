// Dept 3 Minigame:
// Stage 1: Hidden /robots.txt Discovery + Live IDOR Evidence Capture
// Stage 2: Active Atomic Lock Timing Shield Arcade (Arm 3 Guards -> Let Green #1 Pass -> Slam Atomic Lock on Duplicates!)
import { DEPT3_DATA } from '../../data/chapters/dept3_arcade_merch.js';
import { soundManager } from '../../systems/SoundManager.js';

const EXTRA_RECORD_1099 = {
  id: '1099',
  label: 'cadet_id=1099',
  isLeak: false,
  status: '404 NOT FOUND',
  note: 'No cadet account exists for ID 1099. Try lower active cadet IDs (like 1001 or 1002)!',
  json: ['{', '  "error": "Order not found for cadet_id 1099"', '}']
};

const GATE_X = 204;
const VAULT_X = 312;

export class Dept3WebMinigame {
  constructor() {
    this.rafId = null;
    this.keyHandler = null;
    this.simTimer = null;
    this.reset();
  }

  reset() {
    this.cleanup();
    this.stage = 'enum_idor'; // 'enum_idor' -> 'defense'
    this.routePath = '/';
    this.foundDevRoute = false;
    this.selectedId = '1042';
    this.guards = {
      staging: 'open', // 'open' | 'blocked'
      auth: 'trust_url', // 'trust_url' | 'session_check'
      lock: 'none' // 'none' | 'hide_css' | 'atomic_lock'
    };
    this.cycledGuards = new Set();
    this.simState = 'idle'; // 'idle' | 'live' | 'breach_anim' | 'defended'
    this.packets = [];
    this.particles = [];
    this.gateLocked = false;
    this.doorDrop = 0;
    this.legitDelivered = false;
    this.lastTs = 0;
  }

  cleanup() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.simTimer) {
      clearTimeout(this.simTimer);
      this.simTimer = null;
    }
    if (this.keyHandler) {
      window.removeEventListener('keydown', this.keyHandler);
      this.keyHandler = null;
    }
  }

  render(host) {
    this.cleanup();
    if (this.stage === 'enum_idor') {
      this.renderEnumAndIdor(host);
    } else {
      this.renderDefenseArena(host);
    }
  }

  renderEnumAndIdor(host) {
    host.ensureStageGuide('dept3_enum');
    const allIdor = [...DEPT3_DATA.idorRecords, EXTRA_RECORD_1099];
    const rec = allIdor.find((r) => r.id === this.selectedId) || allIdor[0];

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 1 / 2: ROUTE DISCOVERY &amp; IDOR CAPTURE</span>
        <span>${this.foundDevRoute ? 'STAGING FOUND!' : 'STEP 1: CHECK /robots.txt'}</span>
      </div>
      <div class="term-filters js-routes"></div>
      <div class="mg-route-pane"></div>
    `;

    const routesWrap = host.bodyEl.querySelector('.js-routes');
    const visibleRoutes = this.foundDevRoute
      ? ['/', '/robots.txt', '/dev-vouchers']
      : ['/', '/robots.txt'];

    for (const r of visibleRoutes) {
      const pulseRobots = !this.foundDevRoute && this.routePath === '/' && r === '/robots.txt';
      const pulseDev = this.foundDevRoute && this.routePath !== '/dev-vouchers' && r === '/dev-vouchers';
      const shouldPulse = pulseRobots || pulseDev;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `term-chip ${this.routePath === r ? 'is-active' : ''} ${
        shouldPulse ? 'mg-tap-cue' : ''
      }`;
      btn.innerHTML = `GET ${r}${shouldPulse ? '<span class="mg-tap-pill">TAP</span>' : ''}`;
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.routePath = r;
        host.setNotice(null);
        host.render();
      });
      routesWrap.appendChild(btn);
    }

    const pane = host.bodyEl.querySelector('.mg-route-pane');

    if (this.routePath === '/') {
      const r0 = DEPT3_DATA.routes[0];
      pane.innerHTML = `
        <div class="web-browser-shell">
          <div class="web-browser-tabs">
            <span class="web-browser-tab">Academy Merch Store</span>
            <span class="web-browser-tab-meta">AcademyBrowser</span>
          </div>
          <div class="web-browser-toolbar">
            <span class="web-nav-glyphs" aria-hidden="true">&lt; &gt; R</span>
            <div class="web-browser-omnibox">
              <span class="web-lock-badge is-safe">HTTPS 200</span>
              <span class="web-omnibox-url">https://merch.cyber-academy.local/</span>
            </div>
          </div>
          <div class="web-browser-page">
            <div class="web-page-pre web-resp-box"></div>
          </div>
        </div>
      `;
      pane.querySelector('.web-resp-box').textContent = r0.body.join('\n');
    } else if (this.routePath === '/robots.txt') {
      pane.innerHTML = `
        <div class="web-browser-shell">
          <div class="web-browser-tabs">
            <span class="web-browser-tab">robots.txt</span>
            <span class="web-browser-tab-meta">merch.cyber-academy.local</span>
          </div>
          <div class="web-browser-toolbar">
            <span class="web-nav-glyphs" aria-hidden="true">&lt; &gt; R</span>
            <div class="web-browser-omnibox">
              <span class="web-lock-badge is-warn">PUBLIC FILE</span>
              <span class="web-omnibox-url">https://merch.cyber-academy.local/robots.txt</span>
            </div>
          </div>
          <div class="web-browser-page">
            <div class="web-page-banner">
              Tap the hidden staging route leaked inside /robots.txt to unlock it!
            </div>
            <div class="web-page-callout">
              <strong>Why is this a leak?</strong> <code>robots.txt</code> is a public file meant to tell search engine bots which pages not to index. Listing secret staging or admin routes under <code>Disallow:</code> does NOT hide or lock them - it advertises their exact path to anyone who looks!
            </div>
            <div class="mg-scan-area">
              <div class="web-page-line">User-agent: *</div>
              <div class="web-page-line">Allow: /shop</div>
              <button type="button" class="mg-scan-btn is-code is-web-light ${
                this.foundDevRoute ? 'is-caught' : 'mg-tap-cue'
              } js-unlock-dev">
                <span>Disallow: /dev-vouchers</span>
                <span class="mg-caught-tag">${
                  this.foundDevRoute ? '[UNLOCKED!]' : '<span class="mg-tap-pill">TAP</span>'
                }</span>
              </button>
              <div class="web-page-line is-comment"># TODO (dev): remove staging panel before Showcase!</div>
            </div>
          </div>
        </div>
      `;
      pane.querySelector('.js-unlock-dev').addEventListener('click', () => {
        soundManager.playSfx('interact');
        this.foundDevRoute = true;
        this.routePath = '/dev-vouchers';
        host.setNotice(
          'Discovered unprotected staging route /dev-vouchers! Now test another student\'s cadet_id and CAPTURE an IDOR leak!',
          true
        );
        host.render();
      });
    } else {
      pane.innerHTML = `
        <div class="web-browser-shell">
          <div class="web-browser-tabs">
            <span class="web-browser-tab">Dev Vouchers (Staging)</span>
            <span class="web-browser-tab-meta">Logged in as Cadet #1042</span>
          </div>
          <div class="web-browser-toolbar">
            <span class="web-nav-glyphs" aria-hidden="true">&lt; &gt; R</span>
            <div class="web-browser-omnibox">
              <span class="web-lock-badge ${rec.status.startsWith('404') ? 'is-warn' : 'is-safe'}">${rec.status}</span>
              <span class="web-omnibox-url">https://merch.cyber-academy.local/api/order?cadet_id=${rec.id}</span>
            </div>
          </div>
          <div class="web-browser-page">
            <div class="web-page-banner">
              <strong>GOAL (IDOR PROOF):</strong> You are logged in as <strong>Cadet #1042</strong>. IDOR happens when changing an ID in the URL exposes another student's private record. Pick an active other student's ID below and tap <strong>CAPTURE IDOR EVIDENCE</strong>!
            </div>
            <div class="term-filters js-idor-ids"></div>
            <div class="web-page-pre web-resp-box"></div>
          </div>
        </div>
        <div class="term-actions">
          <button type="button" class="term-submit-btn js-capture">
            CAPTURE IDOR EVIDENCE (cadet_id=${rec.id})
          </button>
        </div>
      `;

      const idsWrap = pane.querySelector('.js-idor-ids');
      for (const item of allIdor) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `web-page-chip ${rec.id === item.id ? 'is-active' : ''}`;
        b.textContent = item.label;
        b.addEventListener('click', () => {
          soundManager.playSfx('tap');
          this.selectedId = item.id;
          host.setNotice(null);
          host.render();
        });
        idsWrap.appendChild(b);
      }

      pane.querySelector('.web-resp-box').textContent = rec.json.join('\n');

      pane.querySelector('.js-capture').addEventListener('click', () => {
        if (rec.isLeak) {
          soundManager.playSfx('interact');
          const ownerLabel = rec.id === '1001' ? 'Alex Rivera' : 'Kai Chen';
          this.stage = 'defense';
          this.simState = 'idle';
          host.setNotice(
            `IDOR PROVEN on cadet_id=${rec.id}! The server leaked ${ownerLabel}'s private voucher to your #1042 session without checking ownership. Now configure the 3 Server Guards!`,
            true
          );
          host.render();
        } else if (rec.id === '1042') {
          host.loseHeart(
            'cadet_id=1042 is YOUR own logged-in voucher! Viewing your own order is normal. Switch to another student\'s active ID (like 1001 or 1002) to prove IDOR!'
          );
        } else {
          host.loseHeart(
            'cadet_id=1099 returned 404 Not Found (no student exists at ID 1099), so no private voucher leaked! Test active IDs like 1001 or 1002 to capture real IDOR proof.'
          );
        }
      });
    }

    host.renderNotice();
  }

  renderDefenseArena(host) {
    host.ensureStageGuide('dept3_defense');
    const isRunning = this.simState === 'live' || this.simState === 'breach_anim';
    const allArmed =
      this.guards.staging === 'blocked' &&
      this.guards.auth === 'session_check' &&
      this.guards.lock === 'atomic_lock';

    const stagingLabel =
      this.guards.staging === 'blocked' ? 'REMOVED / 403' : 'OPEN /dev-vouchers';
    const authLabel =
      this.guards.auth === 'session_check' ? 'VERIFY SESSION OWNER' : 'TRUST URL cadet_id';
    const lockLabel =
      this.guards.lock === 'atomic_lock'
        ? 'ATOMIC DB ROW LOCK'
        : this.guards.lock === 'hide_css'
          ? 'HIDE CSS BUTTON ONLY'
          : 'NO LOCK (FAST READ)';

    const stagingIdx = this.guards.staging === 'open' ? '1/2' : '2/2';
    const authIdx = this.guards.auth === 'trust_url' ? '1/2' : '2/2';
    const lockOrder = ['none', 'hide_css', 'atomic_lock'];
    const lockIdx = `${lockOrder.indexOf(this.guards.lock) + 1}/3`;

    const stagingCue = !isRunning && !this.cycledGuards.has('staging') ? 'mg-guard-cue' : '';
    const authCue = !isRunning && !this.cycledGuards.has('auth') ? 'mg-guard-cue' : '';
    const lockCue = !isRunning && !this.cycledGuards.has('lock') ? 'mg-guard-cue' : '';

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 2: ATOMIC LOCK TIMING SHIELD</span>
        <span>${isRunning ? 'LET GREEN #1 PASS -> SLAM ON RED!' : 'TAP EACH GUARD CARD TO CYCLE'}</span>
      </div>
      <div class="mg-guards-grid">
        <button type="button" class="mg-guard-btn ${stagingCue} js-g-staging" ${isRunning ? 'disabled' : ''}>
          <div class="mg-guard-top">
            <span class="mg-guard-k">1. STAGING ROUTE</span>
            <span class="mg-guard-cycle">TAP ${stagingIdx} &gt;</span>
          </div>
          <span class="mg-guard-v">${stagingLabel}</span>
        </button>
        <button type="button" class="mg-guard-btn ${authCue} js-g-auth" ${isRunning ? 'disabled' : ''}>
          <div class="mg-guard-top">
            <span class="mg-guard-k">2. API OWNERSHIP</span>
            <span class="mg-guard-cycle">TAP ${authIdx} &gt;</span>
          </div>
          <span class="mg-guard-v">${authLabel}</span>
        </button>
        <button type="button" class="mg-guard-btn ${lockCue} js-g-lock" ${isRunning ? 'disabled' : ''}>
          <div class="mg-guard-top">
            <span class="mg-guard-k">3. REDEEM LOCK</span>
            <span class="mg-guard-cycle">TAP ${lockIdx} &gt;</span>
          </div>
          <span class="mg-guard-v">${lockLabel}</span>
        </button>
      </div>
      <div class="mg-race-legend">
        <span class="mg-leg-item is-green">GREEN #1: Let pass</span>
        <span class="mg-leg-item is-gold">GOLD LINE: Lock gate</span>
        <span class="mg-leg-item is-red">RED #2-#5: Slam Lock!</span>
        <span class="mg-leg-status js-race-status">${
          isRunning ? 'HOLD: WAIT FOR GREEN #1...' : 'STATUS: READY'
        }</span>
      </div>
      <div class="arc-canvas-wrap">
        <canvas class="arc-canvas js-race-canvas" width="360" height="130"></canvas>
      </div>
      <div class="term-actions">
        <button type="button" class="mg-mini-btn js-back-enum" ${isRunning ? 'disabled' : ''}>&lt;- ROUTES</button>
        <button type="button" class="term-submit-btn ${
          isRunning ? 'is-slam-btn js-slam' : 'js-launch'
        }">
          ${
            isRunning
              ? 'SLAM ATOMIC LOCK GATE! [TAP / SPACE]'
              : 'LAUNCH 5-PACKET BURST TEST!'
          }
        </button>
      </div>
    `;

    host.renderNotice();

    const canvas = host.bodyEl.querySelector('.js-race-canvas');
    const ctx = canvas.getContext('2d');
    const statusEl = host.bodyEl.querySelector('.js-race-status');

    if (!isRunning) {
      this.drawRaceFrame(ctx, canvas.width, canvas.height, 0);

      host.bodyEl.querySelector('.js-g-staging').addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.cycledGuards.add('staging');
        this.guards.staging = this.guards.staging === 'open' ? 'blocked' : 'open';
        host.setNotice(null);
        host.render();
      });
      host.bodyEl.querySelector('.js-g-auth').addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.cycledGuards.add('auth');
        this.guards.auth = this.guards.auth === 'trust_url' ? 'session_check' : 'trust_url';
        host.setNotice(null);
        host.render();
      });
      host.bodyEl.querySelector('.js-g-lock').addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.cycledGuards.add('lock');
        const order = ['none', 'hide_css', 'atomic_lock'];
        this.guards.lock = order[(order.indexOf(this.guards.lock) + 1) % order.length];
        host.setNotice(null);
        host.render();
      });
      host.bodyEl.querySelector('.js-back-enum').addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.stage = 'enum_idor';
        this.simState = 'idle';
        host.render();
      });
      host.bodyEl.querySelector('.js-launch').addEventListener('click', () => {
        this.startBurstSimulation(host);
      });
      return;
    }

    // LIVE ACTIVE TIMING ARCADE LOOP!
    const slamBtn = host.bodyEl.querySelector('.js-slam');
    const slamLock = () => {
      if (this.simState !== 'live' || this.gateLocked) return;
      this.gateLocked = true;
      soundManager.playSfx('interact');

      const legitPkt = this.packets[0];
      if (!this.legitDelivered && legitPkt && legitPkt.x < GATE_X + 6) {
        // Slammed too early -> blocked legit Transaction #1!
        this.cleanup();
        this.simState = 'idle';
        host.loseHeart(
          'Slammed too early! Wait until GREEN Legit #1 passes the gold Lock Gate, then SLAM right before Red #2-#5 arrive!'
        );
        return;
      }

      // Check if any duplicate already snuck past the gate!
      const leakedDup = this.packets.slice(1).some((p) => p.x >= GATE_X + 6);
      if (leakedDup) {
        this.cleanup();
        this.simState = 'idle';
        host.loseHeart(
          'A duplicate packet slipped past the gate! Slam the Atomic Lock right after Green #1 crosses the gold line!'
        );
        return;
      }

      // PERFECT ATOMIC LOCK! Bounce duplicates #2-#5 back with 409 sparks!
      for (const dup of this.packets.slice(1)) {
        dup.bounced = true;
        dup.vx = -150;
        for (let i = 0; i < 6; i += 1) {
          this.particles.push({
            x: GATE_X,
            y: dup.y,
            vx: -(40 + Math.random() * 60),
            vy: (Math.random() - 0.5) * 60,
            life: 0.45,
            color: '#4ade80'
          });
        }
      }
      if (statusEl) {
        statusEl.textContent = 'LOCKED! 409 HELD!';
        statusEl.classList.remove('is-slam-now');
        statusEl.classList.add('is-locked');
      }
      if (slamBtn) {
        slamBtn.textContent = '409 CONFLICT! ATOMIC LOCK HELD!';
        slamBtn.disabled = true;
      }
      this.simTimer = setTimeout(() => {
        this.cleanup();
        this.simState = 'defended';
        host.complete(host.getHearts());
      }, 950);
    };

    slamBtn?.addEventListener('click', slamLock);
    canvas.addEventListener('click', slamLock);
    this.keyHandler = (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        slamLock();
      }
    };
    window.addEventListener('keydown', this.keyHandler);

    this.lastTs = performance.now();
    const loop = (ts) => {
      const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
      this.lastTs = ts;

      for (const p of this.packets) {
        if (p.bounced) {
          p.x += p.vx * dt;
        } else {
          p.x += p.vx * dt;
          if (p.isLegit && p.x >= GATE_X + 10) {
            this.legitDelivered = true;
            if (statusEl && !this.gateLocked) {
              statusEl.textContent = 'SLAM LOCK NOW!';
              statusEl.classList.add('is-slam-now');
            }
            if (slamBtn && !this.gateLocked) {
              slamBtn.classList.add('mg-tap-cue');
            }
          }
          if (!p.isLegit && !this.gateLocked && p.x >= VAULT_X - 6) {
            this.cleanup();
            const g = this.guards;
            this.simState = 'idle';
            if (g.lock !== 'atomic_lock') {
              host.loseHeart(
                g.lock === 'hide_css'
                  ? 'BREACH! Hiding the CSS button never stops parallel HTTP API calls! Arm ATOMIC DB ROW LOCK.'
                  : 'BREACH! Without an Atomic DB Lock, all 5 packets read uses_left=1 and drained 5 hoodies!'
              );
            } else if (g.staging !== 'blocked') {
              host.loseHeart('Staging /dev-vouchers is still publicly open! Switch Guard 1 to REMOVED / 403.');
            } else if (g.auth !== 'session_check') {
              host.loseHeart('API still trusts raw URL cadet_id (IDOR)! Switch Guard 2 to VERIFY SESSION OWNER.');
            } else {
              host.loseHeart(
                'Too late! Duplicate race packets reached the Merch Vault! Tap SLAM ATOMIC LOCK right after Green #1 passes the gate!'
              );
            }
            return;
          }
        }
      }

      this.drawRaceFrame(ctx, canvas.width, canvas.height, dt);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  startBurstSimulation(host) {
    soundManager.playSfx('interact');
    const g = this.guards;
    const allArmed =
      g.staging === 'blocked' && g.auth === 'session_check' && g.lock === 'atomic_lock';

    this.gateLocked = false;
    this.doorDrop = 0;
    this.legitDelivered = false;
    this.particles = [];

    // Legit Packet #1 leads nicely ahead so player has a generous, satisfying timing window (~1.0s)!
    // Duplicates #2..#5 surge right behind it!
    const speed = allArmed ? 102 : 165;
    this.packets = [
      { id: 1, label: 'LEGIT #1', isLegit: true, x: 24, y: 26, vx: speed, bounced: false },
      { id: 2, label: 'DUP #2', isLegit: false, x: -78, y: 48, vx: speed, bounced: false },
      { id: 3, label: 'DUP #3', isLegit: false, x: -88, y: 70, vx: speed, bounced: false },
      { id: 4, label: 'DUP #4', isLegit: false, x: -96, y: 92, vx: speed, bounced: false },
      { id: 5, label: 'DUP #5', isLegit: false, x: -106, y: 114, vx: speed, bounced: false }
    ];

    this.simState = allArmed ? 'live' : 'breach_anim';
    host.setNotice(
      allArmed
        ? 'HOLD! Wait for GREEN Legit #1 to pass the gold gate, then tap SLAM ATOMIC LOCK to block Red #2-#5!'
        : 'Guards incomplete! Watch what happens when 5 parallel POST /api/redeem hits rush an unprotected server...',
      allArmed
    );
    host.render();
  }

  drawRaceFrame(ctx, W, H, dt) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#040a16';
    ctx.fillRect(0, 0, W, H);

    // Animate hydraulic steel blast door dropping smoothly when locked!
    if (this.gateLocked) {
      this.doorDrop = Math.min(1, (this.doorDrop || 0) + dt * 11);
    } else {
      this.doorDrop = 0;
    }

    // 5 glowing optical fiber request tubes
    for (let i = 0; i < 5; i += 1) {
      const ly = 26 + i * 22;
      ctx.fillStyle = '#0a1529';
      ctx.fillRect(8, ly - 8, VAULT_X - 14, 16);
      ctx.strokeStyle = '#16294a';
      ctx.lineWidth = 1;
      ctx.strokeRect(8, ly - 8, VAULT_X - 14, 16);
      ctx.fillStyle = '#475569';
      ctx.font = 'bold 8px "Pixelify Sans", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`#${i + 1}`, 12, ly + 3);
    }

    // Pixel Glass Merch Display Vault on Far Right with Cyber Academy Hoodie Sprite!
    ctx.fillStyle = '#0e243d';
    ctx.fillRect(VAULT_X - 6, 8, 52, H - 16);
    ctx.strokeStyle = this.legitDelivered ? '#4ade80' : '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(VAULT_X - 6, 8, 52, H - 16);
    // Lit display pedestal
    ctx.fillStyle = '#1e3a5f';
    ctx.fillRect(VAULT_X + 2, 74, 36, 6);
    // Pixel Cyber Hoodie sprite!
    const hx = VAULT_X + 8;
    const hy = 34;
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(hx + 5, hy + 4, 14, 24); // torso
    ctx.fillRect(hx, hy + 8, 5, 16); // left sleeve
    ctx.fillRect(hx + 19, hy + 8, 5, 16); // right sleeve
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(hx + 7, hy, 10, 6); // hood
    ctx.fillStyle = '#facc15';
    ctx.fillRect(hx + 10, hy + 11, 4, 5); // tiny gold shield logo on hoodie
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 7.5px "Pixelify Sans", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('HOODIE', VAULT_X + 20, 24);
    ctx.fillStyle = this.legitDelivered ? '#4ade80' : '#fde047';
    ctx.fillText(this.legitDelivered ? '1 / 1 OK' : 'STOCK: 1', VAULT_X + 20, 96);

    // Overhead Hydraulic Steel Blast Door Housing at GATE_X
    ctx.fillStyle = '#334155';
    ctx.fillRect(GATE_X - 11, 2, 22, 11);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(GATE_X - 9, 4, 5, 5);
    ctx.fillRect(GATE_X + 4, 4, 5, 5);

    if (this.gateLocked) {
      // Heavy sliding steel blast door with hazard stripes!
      const doorH = Math.round((H - 22) * this.doorDrop);
      ctx.fillStyle = '#475569';
      ctx.fillRect(GATE_X - 7, 12, 14, doorH);
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 2;
      ctx.strokeRect(GATE_X - 7, 12, 14, doorH);
      ctx.fillStyle = '#facc15';
      for (let sy = 16; sy < 12 + doorH - 6; sy += 14) {
        ctx.fillRect(GATE_X - 5, sy, 10, 4);
      }
    } else {
      ctx.strokeStyle = this.legitDelivered ? '#facc15' : '#475569';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(GATE_X, 13);
      ctx.lineTo(GATE_X, H - 12);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.fillStyle = this.gateLocked ? '#4ade80' : this.legitDelivered ? '#fde047' : '#94a3b8';
    ctx.font = 'bold 8px "Pixelify Sans", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(
      this.gateLocked ? 'BLAST DOOR LOCKED!' : this.legitDelivered ? 'SLAM NOW!' : 'BLAST DOOR',
      GATE_X,
      H - 2
    );

    // Draw idle preview or live moving pixel HTTP Request Parcels
    if (this.simState === 'idle') {
      ctx.fillStyle = '#f1f5f9';
      ctx.font = 'bold 9.5px "Pixelify Sans", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CONFIGURE 3 GUARDS ABOVE -> LAUNCH BURST', 152, H / 2 + 3);
    } else {
      for (const p of this.packets) {
        if (p.x < -56 || p.x > W) continue;
        const pw = 56;
        const ph = 15;
        const px = Math.round(p.x - pw / 2);
        const py = Math.round(p.y - ph / 2);
        // Motion speed trail behind active packet
        if (!p.bounced) {
          ctx.fillStyle = p.isLegit ? 'rgba(74, 222, 128, 0.25)' : 'rgba(248, 113, 113, 0.25)';
          ctx.fillRect(px - 12, py + 3, 12, 9);
        }
        if (p.isLegit) {
          ctx.fillStyle = '#15803d';
          ctx.fillRect(px, py, pw, ph);
          ctx.strokeStyle = '#86efac';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(px, py, pw, ph);
          ctx.fillStyle = '#ffffff';
        } else if (p.bounced) {
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(px, py, pw, ph);
          ctx.strokeStyle = '#4ade80';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(px, py, pw, ph);
          ctx.fillStyle = '#86efac';
        } else {
          ctx.fillStyle = '#b91c1c';
          ctx.fillRect(px, py, pw, ph);
          ctx.strokeStyle = '#fca5a5';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(px, py, pw, ph);
          ctx.fillStyle = '#ffffff';
        }
        ctx.font = 'bold 8px "Pixelify Sans", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(p.bounced ? '409 BLK' : p.label, p.x, p.y + 3);
      }
    }

    // Sparks
    for (let i = this.particles.length - 1; i >= 0; i -= 1) {
      const sp = this.particles[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.life -= dt;
      if (sp.life <= 0) this.particles.splice(i, 1);
      else {
        ctx.fillStyle = sp.color;
        ctx.fillRect(Math.round(sp.x), Math.round(sp.y), 3, 3);
      }
    }
  }
}
