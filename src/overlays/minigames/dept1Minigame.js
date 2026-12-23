// Dept 1 Minigame:
// Stage 1: Tetris-Style Falling Security Log Sorter (Steer blocks into APPROVE Left vs QUARANTINE Right!)
// Stage 2: Account Permission Switchboard (Least Privilege + Default Password Hygiene)
import { soundManager } from '../../systems/SoundManager.js';
import { getCrushProfile } from '../../systems/PlayerProfile.js';

function makeTriageEvents(crush) {
  return [
    {
      time: '08:02',
      eventId: '4624',
      account: 'dean.vera',
      short: 'Director Login',
      isThreat: false,
      wrongHint: 'Event 4624 for dean.vera is a normal Director login! Steer it LEFT to APPROVE.'
    },
    {
      time: '08:09',
      eventId: '4625',
      account: 'kai.chen',
      short: '1x Typo Login',
      isThreat: false,
      wrongHint: 'A single 4625 typo by kai.chen is harmless human error! Steer it LEFT to APPROVE.'
    },
    {
      time: '08:14',
      eventId: '4720',
      account: 'phantom_guest',
      short: 'Account Created!',
      isThreat: true,
      wrongHint: 'Event 4720 created rogue account phantom_guest! Steer it RIGHT to QUARANTINE.'
    },
    {
      time: '08:11',
      eventId: '4624',
      account: crush.account,
      short: 'Cadet Login',
      isThreat: false,
      wrongHint: `Event 4624 for ${crush.name} is a normal student login! Steer it LEFT to APPROVE.`
    },
    {
      time: '08:14',
      eventId: '4732',
      account: 'phantom_guest',
      short: 'Added to Admins!',
      isThreat: true,
      wrongHint: 'Event 4732 escalated phantom_guest to Administrators! Steer it RIGHT to QUARANTINE.'
    },
    {
      time: '08:15',
      eventId: '4624',
      account: 'phantom_guest',
      short: 'Rogue Remote Login',
      isThreat: true,
      wrongHint: 'Rogue admin phantom_guest logged in remotely to lock the kiosk! Steer it RIGHT to QUARANTINE.'
    }
  ];
}

function makeInitialSwitches(crush) {
  return {
    accounts: [
      { id: 'dean.vera', role: 'Academy Director', active: true, admin: true, wantActive: true, wantAdmin: true },
      { id: 'kai.chen', role: 'Cadet Student', active: true, admin: false, wantActive: true, wantAdmin: false },
      { id: crush.account, role: 'Cadet Student', active: true, admin: false, wantActive: true, wantAdmin: false },
      { id: 'phantom_guest', role: 'Unknown Setup Acct', active: true, admin: true, wantActive: false, wantAdmin: false }
    ],
    defaultPwdRotated: false
  };
}

export class Dept1Minigame {
  constructor() {
    this.rafId = null;
    this.keyHandler = null;
    this.reset();
  }

  reset() {
    this.cleanup();
    this.stage = 'triage'; // 'triage' -> 'switchboard'
    this.eventIdx = 0;
    this.crush = null;
    this.events = null;
    this.sw = null;
    this.block = null;
    this.particles = [];
    this.lastTs = 0;
    this.flashTimer = 0;
    this.flashColor = '#4ade80';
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

  ensureSynced(host) {
    const gender = host.getState?.()?.playerGender || 'male';
    const nextCrush = getCrushProfile(gender);
    if (!this.crush || this.crush.id !== nextCrush.id || !this.events || !this.sw) {
      this.crush = nextCrush;
      this.events = makeTriageEvents(nextCrush);
      this.sw = makeInitialSwitches(nextCrush);
    }
  }

  spawnBlock() {
    // 2 columns: lane 0 = LEFT (APPROVE), lane 1 = RIGHT (QUARANTINE)
    // Start centered horizontally so player actively steers left or right!
    this.block = {
      x: 180,
      targetX: 180,
      lane: null, // null (center) | 'left' | 'right'
      y: 12,
      speed: 22 + this.eventIdx * 2.4,
      fastDrop: false
    };
  }

  render(host) {
    this.cleanup();
    this.ensureSynced(host);
    if (this.stage === 'triage') {
      this.renderFallingSorter(host);
    } else {
      this.renderSwitchboard(host);
    }
  }

  renderFallingSorter(host) {
    host.ensureStageGuide('dept1_triage');
    const ev = this.events[this.eventIdx];
    const progressPct = Math.round((this.eventIdx / this.events.length) * 100);
    if (!this.block) this.spawnBlock();

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 1 / 2: FALLING LOG SORTER</span>
        <span>SORTED: ${this.eventIdx} / ${this.events.length}</span>
      </div>
      <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${progressPct}%"></div></div>
      <div class="arc-canvas-wrap">
        <canvas class="arc-canvas js-sorter-canvas" width="360" height="176"></canvas>
      </div>
      <div class="arc-pad-row">
        <button type="button" class="arc-btn is-safe ${this.eventIdx === 0 && !this.block.lane ? 'mg-tap-cue' : ''} js-left">&lt;-- APPROVE (L)</button>
        <button type="button" class="arc-btn is-drop js-drop">DROP v</button>
        <button type="button" class="arc-btn is-danger ${this.eventIdx === 0 && !this.block.lane ? 'mg-tap-cue' : ''} js-right">QUARANTINE (R) --&gt;</button>
      </div>
    `;

    host.renderNotice();

    const canvas = host.bodyEl.querySelector('.js-sorter-canvas');
    const ctx = canvas.getContext('2d');

    const steer = (dir) => {
      if (!this.block || host.isGuideOpen?.()) return;
      soundManager.playSfx('tap');
      this.block.lane = dir;
      this.block.targetX = dir === 'left' ? 92 : 268;
    };

    const dropNow = () => {
      if (!this.block || host.isGuideOpen?.()) return;
      if (!this.block.lane) {
        // Gentle nudge if still dead center
        soundManager.playSfx('error');
        host.setNotice('Steer LEFT (Approve) or RIGHT (Quarantine) before dropping!', false);
        host.render();
        return;
      }
      soundManager.playSfx('tap');
      this.block.fastDrop = true;
    };

    host.bodyEl.querySelector('.js-left').addEventListener('click', () => steer('left'));
    host.bodyEl.querySelector('.js-right').addEventListener('click', () => steer('right'));
    host.bodyEl.querySelector('.js-drop').addEventListener('click', () => dropNow());

    // Tap left or right half directly on the canvas too!
    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const rx = (e.clientX - rect.left) / rect.width;
      steer(rx < 0.5 ? 'left' : 'right');
    });

    this.keyHandler = (e) => {
      if (host.isGuideOpen?.()) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        steer('left');
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        steer('right');
      } else if (e.key === 'ArrowDown' || e.key === ' ' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        dropNow();
      }
    };
    window.addEventListener('keydown', this.keyHandler);

    const resolveLanding = () => {
      const chosenLane = this.block.lane || (this.block.x < 180 ? 'left' : 'right');
      const playerSaysThreat = chosenLane === 'right';
      const curEv = this.events[this.eventIdx];

      if (playerSaysThreat === curEv.isThreat) {
        soundManager.playSfx('interact');
        this.flashColor = '#4ade80';
        this.flashTimer = 0.25;
        this.spawnBurst(this.block.x, 140, '#4ade80');
        this.eventIdx += 1;
        this.block = null;

        if (this.eventIdx >= this.events.length) {
          this.cleanup();
          this.stage = 'switchboard';
          host.setNotice(
            'Stage 1 Clear! All 6 falling logs routed cleanly. Now secure the Account Switchboard!',
            true
          );
          host.render();
          return;
        }
        host.setNotice(
          curEv.isThreat
            ? `Quarantined Event ${curEv.eventId} (${curEv.account})!`
            : `Approved safe Event ${curEv.eventId} (${curEv.account}).`,
          true
        );
        host.render();
      } else {
        this.block = null;
        this.cleanup();
        host.loseHeart(curEv.wrongHint);
      }
    };

    this.lastTs = performance.now();
    const loop = (ts) => {
      const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
      this.lastTs = ts;

      if (!host.isGuideOpen?.() && this.block) {
        const dx = this.block.targetX - this.block.x;
        this.block.x += dx * Math.min(1, dt * 14);
        const vy = this.block.fastDrop ? 310 : this.block.speed;
        this.block.y += vy * dt;

        if (this.block.y >= 118) {
          if (!this.block.lane) {
            // Auto-bounce gently back slightly if player did not pick a lane yet!
            this.block.y = 86;
            soundManager.playSfx('tap');
          } else {
            resolveLanding();
            return;
          }
        }
      }

      this.drawSorterFrame(ctx, canvas.width, canvas.height, ev, dt);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  spawnBurst(x, y, color) {
    for (let i = 0; i < 12; i += 1) {
      const ang = (Math.PI * 2 * i) / 12;
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * (40 + Math.random() * 50),
        vy: Math.sin(ang) * (40 + Math.random() * 50),
        life: 0.4,
        color
      });
    }
  }

  drawSorterFrame(ctx, W, H, ev, dt) {
    ctx.imageSmoothingEnabled = false;
    // Deep arcade grid background
    ctx.fillStyle = '#050c1a';
    ctx.fillRect(0, 0, W, H);

    // Subtle Tetris-style pixel grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.lineWidth = 1;
    for (let gx = 0; gx < W; gx += 20) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H - 36);
      ctx.stroke();
    }
    for (let gy = 0; gy < H - 36; gy += 20) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
      ctx.stroke();
    }

    // Center lane divider
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(W / 2, 0);
    ctx.lineTo(W / 2, H - 36);
    ctx.stroke();
    ctx.setLineDash([]);

    // Active chute target glow
    if (this.block?.lane === 'left') {
      ctx.fillStyle = 'rgba(34, 197, 94, 0.14)';
      ctx.fillRect(0, 0, W / 2, H - 36);
    } else if (this.block?.lane === 'right') {
      ctx.fillStyle = 'rgba(239, 68, 68, 0.14)';
      ctx.fillRect(W / 2, 0, W / 2, H - 36);
    }

    // Bottom Left Chute: APPROVE (SAFE)
    ctx.fillStyle = this.block?.lane === 'left' ? '#15803d' : '#0a2e1d';
    ctx.fillRect(6, H - 34, W / 2 - 12, 28);
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 2;
    ctx.strokeRect(6, H - 34, W / 2 - 12, 28);
    ctx.fillStyle = '#bbf7d0';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('APPROVE (SAFE SERVER)', W / 4, H - 17);

    // Bottom Right Chute: QUARANTINE (THREAT)
    ctx.fillStyle = this.block?.lane === 'right' ? '#b91c1c' : '#331118';
    ctx.fillRect(W / 2 + 6, H - 34, W / 2 - 12, 28);
    ctx.strokeStyle = '#f87171';
    ctx.lineWidth = 2;
    ctx.strokeRect(W / 2 + 6, H - 34, W / 2 - 12, 28);
    ctx.fillStyle = '#fecaca';
    ctx.fillText('QUARANTINE (LOCKBOX)', (W * 3) / 4, H - 17);

    // Falling Event Block!
    if (this.block) {
      const bw = 136;
      const bh = 46;
      const bx = Math.round(this.block.x - bw / 2);
      const by = Math.round(this.block.y);

      // Drop shadow guide beam
      if (this.block.lane) {
        ctx.fillStyle =
          this.block.lane === 'left' ? 'rgba(74, 222, 128, 0.14)' : 'rgba(248, 113, 113, 0.14)';
        ctx.fillRect(bx + 12, by + bh, bw - 24, H - 36 - (by + bh));
      }

      const isAlertCode = ev.eventId === '4720' || ev.eventId === '4732';
      ctx.fillStyle = '#112240';
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = isAlertCode ? '#f87171' : '#38bdf8';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, bw, bh);

      // Top header bar inside falling block
      ctx.fillStyle = isAlertCode ? '#7f1d1d' : '#0f2b52';
      ctx.fillRect(bx + 2, by + 2, bw - 4, 14);
      ctx.fillStyle = isAlertCode ? '#fecaca' : '#7dd3fc';
      ctx.font = 'bold 9.5px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`EVENT ${ev.eventId}  [${ev.time}]`, this.block.x, by + 12);

      // Account + Short event summary
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 10px monospace';
      ctx.fillText(ev.account, this.block.x, by + 27);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '9px monospace';
      ctx.fillText(ev.short, this.block.x, by + 40);

      // Subtle steer arrows if still centered
      if (!this.block.lane) {
        ctx.fillStyle = '#facc15';
        ctx.font = 'bold 11px monospace';
        ctx.fillText('<<', bx - 14, by + 26);
        ctx.fillText('>>', bx + bw + 14, by + 26);
      }
    }

    // Update & render celebratory particles
    for (let i = this.particles.length - 1; i >= 0; i -= 1) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      } else {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 4, 4);
      }
    }

    if (this.flashTimer > 0) {
      this.flashTimer -= dt;
      ctx.fillStyle = 'rgba(74, 222, 128, 0.18)';
      ctx.fillRect(0, 0, W, H);
    }
  }

  renderSwitchboard(host) {
    host.ensureStageGuide('dept1_switchboard');
    const rogue = this.sw.accounts.find((a) => a.id === 'phantom_guest');
    const allFixed = Boolean(rogue && !rogue.active && !rogue.admin && this.sw.defaultPwdRotated);

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 2: ACCOUNT PERMISSION SWITCHBOARD</span>
        <span>LEAST PRIVILEGE FIX</span>
      </div>
      <div class="mg-sw-list"></div>
      <div class="mg-sw-global"></div>
      <div class="term-actions">
        <button type="button" class="term-submit-btn ${allFixed ? 'mg-tap-cue' : ''} js-apply">
          APPLY SWITCHBOARD &amp; RESTORE KIOSK${allFixed ? ' <span class="mg-tap-pill">TAP</span>' : ''}
        </button>
      </div>
    `;

    const listEl = host.bodyEl.querySelector('.mg-sw-list');
    for (const acc of this.sw.accounts) {
      const isRogue = acc.id === 'phantom_guest';
      const row = document.createElement('div');
      row.className = `mg-sw-row ${isRogue && (acc.active || acc.admin) ? 'is-warn' : ''}`;
      row.innerHTML = `
        <div class="mg-sw-meta">
          <strong>${acc.id}</strong>
          <span>${acc.role}</span>
        </div>
        <div class="mg-sw-controls">
          <button type="button" class="mg-toggle ${acc.active ? 'is-on' : 'is-off'} ${
            isRogue && acc.active ? 'mg-tap-cue' : ''
          } js-active">
            ACTIVE: ${acc.active ? 'ON' : 'OFF'}
          </button>
          <button type="button" class="mg-toggle ${acc.admin ? 'is-admin' : 'is-off'} ${
            isRogue && acc.admin ? 'mg-tap-cue' : ''
          } js-admin">
            ADMIN: ${acc.admin ? 'ON' : 'OFF'}
          </button>
        </div>
      `;
      row.querySelector('.js-active').addEventListener('click', () => {
        soundManager.playSfx('tap');
        acc.active = !acc.active;
        host.setNotice(null);
        host.render();
      });
      row.querySelector('.js-admin').addEventListener('click', () => {
        soundManager.playSfx('tap');
        acc.admin = !acc.admin;
        host.setNotice(null);
        host.render();
      });
      listEl.appendChild(row);
    }

    const globalEl = host.bodyEl.querySelector('.mg-sw-global');
    globalEl.innerHTML = `
      <div class="mg-sw-row ${this.sw.defaultPwdRotated ? '' : 'is-warn'}">
        <div class="mg-sw-meta">
          <strong>kiosk_setup Default Password ("Welcome2026!")</strong>
          <span>Onboarding credential hygiene</span>
        </div>
        <button type="button" class="mg-toggle ${this.sw.defaultPwdRotated ? 'is-on' : 'is-admin mg-tap-cue'} js-pwd">
          ${this.sw.defaultPwdRotated ? 'ROTATED (SAFE)' : 'WEAK DEFAULT!'}
        </button>
      </div>
    `;
    globalEl.querySelector('.js-pwd').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.sw.defaultPwdRotated = !this.sw.defaultPwdRotated;
      host.setNotice(null);
      host.render();
    });

    host.bodyEl.querySelector('.js-apply').addEventListener('click', () => {
      for (const acc of this.sw.accounts) {
        if (acc.id === 'phantom_guest') {
          if (acc.admin) {
            host.loseHeart('phantom_guest still has ADMIN ON! Flip ADMIN to OFF to revoke rogue privileges.');
            return;
          }
          if (acc.active) {
            host.loseHeart('phantom_guest is still ACTIVE! Flip ACTIVE to OFF to disable the rogue account.');
            return;
          }
        } else {
          if (!acc.active) {
            host.loseHeart(`Oops! You disabled legitimate user ${acc.id}! Keep authorized staff & students ACTIVE.`);
            return;
          }
          if (acc.admin !== acc.wantAdmin) {
            host.loseHeart(
              acc.wantAdmin
                ? `Oops! Dean Vera needs ADMIN ON to manage Orientation Hall!`
                : `Least Privilege alert: student ${acc.id} should NOT have ADMIN privileges!`
            );
            return;
          }
        }
      }

      if (!this.sw.defaultPwdRotated) {
        host.loseHeart('You forgot to rotate the weak "Welcome2026!" onboarding password! Flip it to ROTATED.');
        return;
      }

      host.complete(host.getHearts());
    });

    host.renderNotice();
  }
}
