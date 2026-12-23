// Dept 3 Minigame: Stage 1 (Hidden /robots.txt Discovery + Live IDOR Capture)
//                  Stage 2 (Animated 5-Packet Race-Condition Server Defense Pipeline)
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

export class Dept3WebMinigame {
  constructor() {
    this.reset();
  }

  reset() {
    this.stage = 'enum_idor'; // 'enum_idor' -> 'defense'
    this.routePath = '/';
    this.foundDevRoute = false;
    this.selectedId = '1042';
    // Stage 2 defense slot settings (all start insecure!)
    this.guards = {
      staging: 'open', // 'open' | 'blocked'
      auth: 'trust_url', // 'trust_url' | 'session_check'
      lock: 'none' // 'none' | 'hide_css' | 'atomic_lock'
    };
    this.simState = 'idle'; // 'idle' | 'running' | 'breached' | 'defended'
    this.simTimer = null;
  }

  cleanup() {
    if (this.simTimer) {
      clearTimeout(this.simTimer);
      this.simTimer = null;
    }
  }

  render(host) {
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
        <div class="browser-bar">
          <span class="browser-badge is-safe">200 OK</span>
          <span class="browser-url">https://merch.cyber-academy.local/</span>
        </div>
        <div class="web-resp-box"></div>
      `;
      pane.querySelector('.web-resp-box').textContent = r0.body.join('\n');
    } else if (this.routePath === '/robots.txt') {
      pane.innerHTML = `
        <div class="browser-bar">
          <span class="browser-badge is-danger">PUBLIC FILE</span>
          <span class="browser-url">https://merch.cyber-academy.local/robots.txt</span>
        </div>
        <div class="term-banner">
          Tap the hidden staging route leaked inside /robots.txt to unlock it!
        </div>
        <div class="mg-scan-area">
          <div class="mg-static-line">User-agent: *</div>
          <div class="mg-static-line">Allow: /shop</div>
          <button type="button" class="mg-scan-btn is-code ${
            this.foundDevRoute ? 'is-caught' : 'mg-tap-cue'
          } js-unlock-dev">
            <span>Disallow: /dev-vouchers</span>
            <span class="mg-caught-tag">${
              this.foundDevRoute ? '[UNLOCKED!]' : '<span class="mg-tap-pill">TAP</span>'
            }</span>
          </button>
          <div class="mg-static-line"># TODO (dev): remove staging panel before Showcase!</div>
        </div>
      `;
      pane.querySelector('.js-unlock-dev').addEventListener('click', () => {
        soundManager.playSfx('interact');
        this.foundDevRoute = true;
        this.routePath = '/dev-vouchers';
        host.setNotice(
          'Discovered unprotected staging route /dev-vouchers! Now tamper with cadet_id and CAPTURE an IDOR leak!',
          true
        );
        host.render();
      });
    } else {
      pane.innerHTML = `
        <div class="browser-bar">
          <span class="browser-badge ${rec.isLeak ? 'is-danger' : 'is-safe'}">${rec.status}</span>
          <span class="browser-url">GET /api/order?cadet_id=${rec.id}</span>
        </div>
        <div class="term-filters js-idor-ids"></div>
        <div class="web-resp-box ${rec.isLeak ? 'is-leak' : ''}"></div>
        <div class="term-actions">
          <button type="button" class="term-submit-btn ${rec.isLeak ? 'mg-tap-cue' : ''} js-capture">
            CAPTURE IDOR EVIDENCE (cadet_id=${rec.id})${rec.isLeak ? ' <span class="mg-tap-pill">TAP</span>' : ''}
          </button>
        </div>
      `;

      const idsWrap = pane.querySelector('.js-idor-ids');
      for (const item of allIdor) {
        const pulseOtherId = !rec.isLeak && item.id !== '1042' && item.id !== rec.id;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `term-chip ${rec.id === item.id ? 'is-active' : ''} ${
          pulseOtherId ? 'mg-tap-cue' : ''
        }`;
        b.textContent = item.label;
        b.addEventListener('click', () => {
          soundManager.playSfx(item.isLeak ? 'interact' : 'tap');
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
          this.stage = 'defense';
          host.setNotice(
            `IDOR Evidence Captured (${rec.id})! Now configure the 3 Server Guards & pass the 5-Packet Race-Condition Stress Test!`,
            true
          );
          host.render();
        } else if (rec.id === '1042') {
          host.loseHeart(
            'cadet_id=1042 is YOUR own voucher! Accessing your own order is normal - switch to another student\'s ID to prove IDOR!'
          );
        } else {
          host.loseHeart(
            'cadet_id=1099 returned 404 Not Found! Test active IDs like 1001 or 1002 to capture a leaked voucher.'
          );
        }
      });
    }

    host.renderNotice();
  }

  renderDefenseArena(host) {
    host.ensureStageGuide('dept3_defense');
    const running = this.simState === 'running';
    const breached = this.simState === 'breached';
    const defended = this.simState === 'defended';
    const allArmed =
      this.guards.staging === 'blocked' &&
      this.guards.auth === 'session_check' &&
      this.guards.lock === 'atomic_lock';

    const stagingLabel =
      this.guards.staging === 'blocked' ? 'REMOVED / 403 (SAFE)' : 'OPEN /dev-vouchers';
    const authLabel =
      this.guards.auth === 'session_check' ? 'VERIFY SESSION OWNER' : 'TRUST URL cadet_id';
    const lockLabel =
      this.guards.lock === 'atomic_lock'
        ? 'ATOMIC DB ROW LOCK'
        : this.guards.lock === 'hide_css'
          ? 'HIDE CSS BUTTON ONLY'
          : 'NO LOCK (FAST READ)';

    const lanesHtml = [1, 2, 3, 4, 5]
      .map((n) => {
        let posClass = '';
        let tag = 'READY';
        if (running) {
          posClass = 'is-racing';
          tag = 'POST /redeem';
        } else if (breached) {
          posClass = 'is-breached';
          tag = '200 OK (DRAIN!)';
        } else if (defended) {
          posClass = n === 1 ? 'is-ok-pass' : 'is-shielded';
          tag = n === 1 ? '200 OK (1 HOODIE)' : '409 BLOCKED!';
        }
        return `
          <div class="mg-lane">
            <span class="mg-lane-lbl">REQ #${n}</span>
            <div class="mg-lane-track">
              <div class="mg-shield-line ${this.guards.lock === 'atomic_lock' ? 'is-armed' : ''}"></div>
              <div class="mg-pkt ${posClass}">${tag}</div>
            </div>
          </div>
        `;
      })
      .join('');

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 2: RACE-CONDITION PACKET DEFENSE</span>
        <span>5 SIMULTANEOUS POST /api/redeem HITS</span>
      </div>
      <div class="mg-guards-grid">
        <button type="button" class="mg-guard-btn ${
          this.guards.staging === 'blocked' ? 'is-armed' : 'mg-tap-cue'
        } js-g-staging" ${running ? 'disabled' : ''}>
          <span class="mg-guard-k">1. STAGING ROUTE${
            this.guards.staging === 'blocked' ? '' : '<span class="mg-tap-pill">TAP</span>'
          }</span>
          <span class="mg-guard-v">${stagingLabel}</span>
        </button>
        <button type="button" class="mg-guard-btn ${
          this.guards.auth === 'session_check' ? 'is-armed' : 'mg-tap-cue'
        } js-g-auth" ${running ? 'disabled' : ''}>
          <span class="mg-guard-k">2. API OWNERSHIP${
            this.guards.auth === 'session_check' ? '' : '<span class="mg-tap-pill">TAP</span>'
          }</span>
          <span class="mg-guard-v">${authLabel}</span>
        </button>
        <button type="button" class="mg-guard-btn ${
          this.guards.lock === 'atomic_lock' ? 'is-armed' : 'mg-tap-cue'
        } js-g-lock" ${running ? 'disabled' : ''}>
          <span class="mg-guard-k">3. REDEEM LOCK${
            this.guards.lock === 'atomic_lock' ? '' : '<span class="mg-tap-pill">TAP</span>'
          }</span>
          <span class="mg-guard-v">${lockLabel}</span>
        </button>
      </div>
      <div class="mg-arena">
        <div class="mg-arena-head">
          <span>5x BURST ATTACK (+0ms..+4ms)</span>
          <span>SERVER GUARD</span>
          <span>MERCH DB (${breached ? 'STOCK: -4!' : defended ? 'STOCK: 4 (SAFE)' : 'USES: 1'})</span>
        </div>
        ${lanesHtml}
      </div>
      <div class="term-actions">
        <button type="button" class="mg-mini-btn js-back-enum" ${running ? 'disabled' : ''}>&lt;- ROUTES</button>
        <button type="button" class="term-submit-btn ${allArmed && !running ? 'mg-tap-cue' : ''} js-launch" ${
          running ? 'disabled' : ''
        }>
          ${
            running
              ? 'RUNNING 5-PACKET BURST...'
              : allArmed
                ? 'LAUNCH 5-PACKET STRESS TEST! <span class="mg-tap-pill">TAP</span>'
                : 'LAUNCH 5-PACKET STRESS TEST!'
          }
        </button>
      </div>
    `;

    host.bodyEl.querySelector('.js-g-staging').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.guards.staging = this.guards.staging === 'open' ? 'blocked' : 'open';
      this.simState = 'idle';
      host.setNotice(null);
      host.render();
    });

    host.bodyEl.querySelector('.js-g-auth').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.guards.auth = this.guards.auth === 'trust_url' ? 'session_check' : 'trust_url';
      this.simState = 'idle';
      host.setNotice(null);
      host.render();
    });

    host.bodyEl.querySelector('.js-g-lock').addEventListener('click', () => {
      soundManager.playSfx('tap');
      const order = ['none', 'hide_css', 'atomic_lock'];
      this.guards.lock = order[(order.indexOf(this.guards.lock) + 1) % order.length];
      this.simState = 'idle';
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
      this.launchStressTest(host);
    });

    host.renderNotice();
  }

  launchStressTest(host) {
    if (this.simState === 'running') return;
    soundManager.playSfx('interact');
    this.simState = 'running';
    host.setNotice('Firing 5 parallel POST /api/redeem packets within 4ms...', true);
    host.render();

    this.cleanup();
    this.simTimer = setTimeout(() => {
      this.simTimer = null;
      const g = this.guards;
      if (g.lock !== 'atomic_lock') {
        this.simState = 'breached';
        const why =
          g.lock === 'hide_css'
            ? 'BREACH! Hiding the button in CSS never stops parallel HTTP API packets! Enable ATOMIC DB ROW LOCK on the server!'
            : 'BREACH! Without a lock, all 5 packets read uses_left=1 at once and drained 5 hoodies! Enable ATOMIC DB ROW LOCK!';
        host.loseHeart(why);
        return;
      }

      if (g.staging !== 'blocked') {
        this.simState = 'breached';
        host.loseHeart(
          'Atomic lock held, BUT /dev-vouchers is still publicly exposed! Switch Slot 1 to REMOVED / 403!'
        );
        return;
      }

      if (g.auth !== 'session_check') {
        this.simState = 'breached';
        host.loseHeart(
          'Atomic lock held, BUT the API still trusts raw URL cadet_id (IDOR)! Switch Slot 2 to VERIFY SESSION OWNER!'
        );
        return;
      }

      this.simState = 'defended';
      host.render();
      this.simTimer = setTimeout(() => {
        this.simTimer = null;
        host.complete(host.getHearts());
      }, 850);
    }, 850);
  }
}
