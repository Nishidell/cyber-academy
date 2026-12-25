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

const ROTATED_PASSWORDS = [
  'K1osk!Sh1eld#84Vx',
  'C4mpus!Vault#92Mz',
  'Or1ent!Guard#67Qp',
  'Blue!Sh1eld#53Nw'
];

function pickRotatedPassword() {
  return ROTATED_PASSWORDS[Math.floor(Math.random() * ROTATED_PASSWORDS.length)];
}

function makeInitialSwitches(crush) {
  return {
    accounts: [
      { id: 'dean.vera', role: 'Academy Director', active: true, admin: true, wantActive: true, wantAdmin: true },
      { id: 'kai.chen', role: 'Cadet Student', active: true, admin: false, wantActive: true, wantAdmin: false },
      { id: crush.account, role: 'Cadet Student', active: true, admin: false, wantActive: true, wantAdmin: false },
      { id: 'phantom_guest', role: 'Unknown Setup Acct', active: true, admin: true, wantActive: false, wantAdmin: false }
    ],
    defaultPwdRotated: false,
    rotatedPwd: ''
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
    this.stage = 'intro'; // 'intro' -> 'triage' -> 'switchboard'
    this.introFlagged = false;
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
    if (this.stage === 'intro') {
      this.renderLogIntro(host);
    } else if (this.stage === 'triage') {
      this.renderFallingSorter(host);
    } else {
      this.renderSwitchboard(host);
    }
  }

  // --- PRE-GAME BRIEFING: SPOT UNVERIFIED ACCOUNT BEFORE FALLING LOGS ---
  renderLogIntro(host) {
    host.ensureStageGuide('dept1_intro');
    const roster = [
      {
        id: 'dean.vera',
        role: 'Academy Director',
        meta: 'Verified Staff | Enrolled 2019 | Normal logins (4624)',
        isSuspect: false,
        safeNote: 'dean.vera is the verified Academy Director on the official roster. Normal logins for dean.vera go LEFT (Approve).'
      },
      {
        id: 'kai.chen',
        role: 'Freshman Cadet',
        meta: 'Verified Student | Dorm #04 | 1x password typo (4625) is harmless',
        isSuspect: false,
        safeNote: 'kai.chen is a verified Freshman Cadet on the official roster. A single login typo (4625) is ordinary human error.'
      },
      {
        id: this.crush.account,
        role: 'Upperclassman Cadet',
        meta: `Verified Student | Year 2 | Normal campus login (4624)`,
        isSuspect: false,
        safeNote: `${this.crush.account} (${this.crush.name}) is a verified Year 2 student on the official campus roster.`
      },
      {
        id: 'phantom_guest',
        role: 'Unknown Setup Account',
        meta: 'UNVERIFIED! Created today 08:14 (Event 4720) + Added to Admins (4732)',
        isSuspect: true
      }
    ];

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>PRE-CHECK: CAMPUS ACCOUNT DIRECTORY</span>
        <span>${this.introFlagged ? 'RED FLAG IDENTIFIED!' : 'TAP THE UNVERIFIED ACCOUNT'}</span>
      </div>
      <div class="mg-prompt-head">
        Before sorting live logs, compare the verified Campus Roster against today's new entries. Tap the suspicious entry to flag it:
      </div>
      <div class="mg-roster-grid js-roster-grid"></div>
      ${
        this.introFlagged
          ? `<div class="mg-callout-ok">
              <strong>RED FLAG CONFIRMED (phantom_guest):</strong> Not on the Campus Roster! Silently created via Event <strong>4720</strong> and escalated to Admins via <strong>4732</strong>. In the chute next: steer verified users <strong>LEFT (APPROVE)</strong> and <strong>phantom_guest RIGHT (QUARANTINE)</strong>!
            </div>`
          : ''
      }
      <div class="term-actions">
        <button type="button" class="term-submit-btn ${this.introFlagged ? 'mg-tap-cue' : ''} js-start-triage" ${
          this.introFlagged ? '' : 'disabled'
        }>
          ${
            this.introFlagged
              ? 'LAUNCH FALLING LOG SORTER -&gt;'
              : 'TAP THE SUSPICIOUS ENTRY ABOVE FIRST'
          }
        </button>
      </div>
    `;

    const grid = host.bodyEl.querySelector('.js-roster-grid');
    for (const acc of roster) {
      const btn = document.createElement('button');
      btn.type = 'button';
      const flagged = this.introFlagged && acc.isSuspect;
      btn.className = `mg-roster-card ${flagged ? 'is-flagged' : ''}`;
      btn.innerHTML = `
        <div class="mg-roster-top">
          <strong class="font-code">${acc.id}</strong>
          <span class="mg-roster-role">${acc.role}</span>
        </div>
        <div class="mg-roster-meta">${acc.meta}</div>
        ${flagged ? '<span class="mg-caught-tag">[RED FLAG -> QUARANTINE!]</span>' : ''}
      `;
      btn.addEventListener('click', () => {
        if (acc.isSuspect) {
          soundManager.playSfx('interact');
          this.introFlagged = true;
          host.setNotice(
            'Red flag spotted! phantom_guest is an unauthorized account created via 4720 & 4732. Tap LAUNCH FALLING LOG SORTER below!',
            true
          );
          host.render();
        } else {
          soundManager.playSfx('tap');
          host.setNotice(acc.safeNote, false);
          host.render();
        }
      });
      grid.appendChild(btn);
    }

    host.bodyEl.querySelector('.js-start-triage').addEventListener('click', () => {
      if (!this.introFlagged) return;
      soundManager.playSfx('interact');
      this.stage = 'triage';
      host.setNotice(null);
      host.render();
    });

    host.renderNotice();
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
    const now = performance.now();

    // Server Mailroom Wall Backdrop
    ctx.fillStyle = '#060d19';
    ctx.fillRect(0, 0, W, H);

    // Background Pixel Server Racks (4 vertical racks with gently blinking LEDs)
    const rackXs = [14, 102, 206, 294];
    for (let r = 0; r < rackXs.length; r += 1) {
      const rx = rackXs[r];
      ctx.fillStyle = '#0c172b';
      ctx.fillRect(rx, 6, 52, H - 44);
      ctx.strokeStyle = '#1b3154';
      ctx.lineWidth = 1;
      ctx.strokeRect(rx, 6, 52, H - 44);
      for (let slot = 0; slot < 5; slot += 1) {
        const sy = 12 + slot * 22;
        ctx.fillStyle = '#13223b';
        ctx.fillRect(rx + 4, sy, 44, 16);
        const blink = Math.floor(now / 360 + r * 3 + slot * 2) % 3 === 0;
        ctx.fillStyle = blink ? '#38bdf8' : '#1e3a5f';
        ctx.fillRect(rx + 8, sy + 6, 4, 4);
        ctx.fillStyle = (r + slot) % 2 === 0 ? '#4ade80' : '#38bdf8';
        ctx.fillRect(rx + 15, sy + 6, 3, 4);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(rx + 24, sy + 5, 20, 2);
        ctx.fillRect(rx + 24, sy + 10, 14, 2);
      }
    }

    // Center pneumatic rail divider
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(W / 2 - 2, 0, 4, H - 36);
    ctx.fillStyle = '#334155';
    for (let ry = 4; ry < H - 40; ry += 12) {
      ctx.fillRect(W / 2 - 1, ry, 2, 6);
    }

    // Active chute target light beam
    if (this.block?.lane === 'left') {
      ctx.fillStyle = 'rgba(34, 197, 94, 0.16)';
      ctx.fillRect(0, 0, W / 2 - 2, H - 36);
    } else if (this.block?.lane === 'right') {
      ctx.fillStyle = 'rgba(239, 68, 68, 0.16)';
      ctx.fillRect(W / 2 + 2, 0, W / 2 - 2, H - 36);
    }

    // Bottom Left Chute: PIXEL CAMPUS SERVER BAY (APPROVE)
    ctx.fillStyle = this.block?.lane === 'left' ? '#14532d' : '#08261a';
    ctx.fillRect(6, H - 36, W / 2 - 12, 30);
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 2;
    ctx.strokeRect(6, H - 36, W / 2 - 12, 30);
    // Tiny server bay rack icon on left
    ctx.fillStyle = '#052e16';
    ctx.fillRect(12, H - 31, 16, 20);
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(15, H - 28, 10, 3);
    ctx.fillRect(15, H - 22, 10, 3);
    ctx.fillRect(15, H - 16, 6, 3);
    ctx.fillStyle = '#bbf7d0';
    ctx.font = 'bold 9.5px "Pixelify Sans", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('APPROVE (SERVER)', W / 4 + 8, H - 18);

    // Bottom Right Chute: PIXEL STEEL QUARANTINE VAULT (THREAT)
    ctx.fillStyle = this.block?.lane === 'right' ? '#991b1b' : '#2c0f16';
    ctx.fillRect(W / 2 + 6, H - 36, W / 2 - 12, 30);
    ctx.strokeStyle = '#f87171';
    ctx.lineWidth = 2;
    ctx.strokeRect(W / 2 + 6, H - 36, W / 2 - 12, 30);
    // Hazard stripes + pixel lock icon on right chute
    ctx.fillStyle = '#facc15';
    ctx.fillRect(W / 2 + 12, H - 30, 14, 18);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(W / 2 + 15, H - 27, 8, 5);
    ctx.fillRect(W / 2 + 17, H - 21, 4, 6);
    ctx.fillStyle = '#fecaca';
    ctx.fillText('QUARANTINE VAULT', (W * 3) / 4 + 8, H - 18);

    // Falling Pixel Event Envelope / Log Badge!
    if (this.block) {
      const bw = 138;
      const bh = 48;
      const bx = Math.round(this.block.x - bw / 2);
      const by = Math.round(this.block.y);

      // Pneumatic guide beam below block
      if (this.block.lane) {
        ctx.fillStyle =
          this.block.lane === 'left' ? 'rgba(74, 222, 128, 0.16)' : 'rgba(248, 113, 113, 0.16)';
        ctx.fillRect(bx + 14, by + bh, bw - 28, H - 36 - (by + bh));
      }

      // Drop shadow
      ctx.fillStyle = 'rgba(2, 6, 23, 0.72)';
      ctx.fillRect(bx + 3, by + 3, bw, bh);

      // Uniform neutral pixel badge envelope styling (zero answer spoilers!)
      ctx.fillStyle = '#13223b';
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, bw, bh);

      // Metal clip rivets at top corners
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(bx + 4, by + 4, 4, 4);
      ctx.fillRect(bx + bw - 8, by + 4, 4, 4);

      // Top header strip inside badge card
      ctx.fillStyle = '#0f2b52';
      ctx.fillRect(bx + 10, by + 2, bw - 20, 14);
      ctx.fillStyle = '#7dd3fc';
      ctx.font = 'bold 9.5px "Pixelify Sans", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`EVENT ${ev.eventId} [${ev.time}]`, this.block.x, by + 12);

      // Account + Short event summary
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 10px "Pixelify Sans", monospace';
      ctx.fillText(ev.account, this.block.x, by + 28);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '9px "Pixelify Sans", monospace';
      ctx.fillText(ev.short, this.block.x, by + 41);

      // Subtle directional thruster flares when steered!
      if (this.block.lane === 'left') {
        ctx.fillStyle = '#4ade80';
        ctx.fillRect(bx + bw + 2, by + 18, 6, 10);
      } else if (this.block.lane === 'right') {
        ctx.fillStyle = '#f87171';
        ctx.fillRect(bx - 8, by + 18, 6, 10);
      } else {
        ctx.fillStyle = '#facc15';
        ctx.font = 'bold 11px "Pixelify Sans", monospace';
        ctx.fillText('<<', bx - 14, by + 28);
        ctx.fillText('>>', bx + bw + 14, by + 28);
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
        ctx.fillRect(Math.round(p.x), Math.round(p.y), 4, 4);
      }
    }

    if (this.flashTimer > 0) {
      this.flashTimer -= dt;
      ctx.fillStyle = 'rgba(74, 222, 128, 0.18)';
      ctx.fillRect(0, 0, W, H);
    }
  }

  drawSwitchboardRack(ctx, W, H) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#060d19';
    ctx.fillRect(0, 0, W, H);

    // Metallic Server Rack Frame
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(6, 5, W - 12, H - 10);
    ctx.strokeStyle = '#2b4c7e';
    ctx.lineWidth = 2;
    ctx.strokeRect(6, 5, W - 12, H - 10);

    // 4 Physical Account Server Blades (100% neutral hardware telemetry - zero spoilers!)
    const shortLabels = ['VERA', 'KAI', this.crush.name.toUpperCase().slice(0, 5), 'GUEST'];
    for (let i = 0; i < this.sw.accounts.length; i += 1) {
      const acc = this.sw.accounts[i];
      const bx = 14 + i * 68;
      ctx.fillStyle = acc.active ? '#13223b' : '#090f1d';
      ctx.fillRect(bx, 11, 62, 42);
      ctx.strokeStyle = acc.active ? '#38bdf8' : '#334155';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, 11, 62, 42);

      // Power LED (Active ON = cyan, OFF = dark slate)
      ctx.fillStyle = acc.active ? '#38bdf8' : '#334155';
      ctx.fillRect(bx + 6, 17, 6, 6);
      // Admin Crown / Key Slot LED (Admin ON = gold, OFF = slate)
      ctx.fillStyle = acc.admin ? '#facc15' : '#1e293b';
      ctx.fillRect(bx + 16, 17, 10, 6);
      // Rack vent slots
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(bx + 32, 17, 24, 2);
      ctx.fillRect(bx + 32, 21, 24, 2);

      ctx.fillStyle = acc.active ? '#f8fafc' : '#64748b';
      ctx.font = 'bold 8.5px "Pixelify Sans", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(shortLabels[i], bx + 31, 37);
      ctx.fillStyle = acc.admin ? '#fde047' : '#94a3b8';
      ctx.font = 'bold 7.5px "Pixelify Sans", monospace';
      ctx.fillText(acc.admin ? 'ADMIN' : acc.active ? 'USER' : 'OFF', bx + 31, 48);
    }

    // Physical Padlock Hardware Module on far right for Onboarding Password
    const lx = 290;
    const rotated = this.sw.defaultPwdRotated;
    ctx.fillStyle = '#13223b';
    ctx.fillRect(lx, 11, 58, 42);
    ctx.strokeStyle = rotated ? '#38bdf8' : '#475569';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(lx, 11, 58, 42);
    // Pixel Padlock Shackle (open vs closed)
    ctx.strokeStyle = rotated ? '#7dd3fc' : '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(lx + 29, rotated ? 24 : 21, 6, Math.PI, rotated ? 0 : -0.35);
    ctx.stroke();
    // Padlock body
    ctx.fillStyle = rotated ? '#0284c7' : '#475569';
    ctx.fillRect(lx + 21, 24, 16, 13);
    ctx.fillStyle = '#060d19';
    ctx.fillRect(lx + 27, 28, 4, 6);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 7.5px "Pixelify Sans", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(rotated ? 'ROTATED' : 'DEFAULT', lx + 29, 48);
  }

  renderSwitchboard(host) {
    host.ensureStageGuide('dept1_switchboard');

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 2: ACCOUNT PERMISSION SWITCHBOARD</span>
        <span>LIVE SERVER BLADE RACK</span>
      </div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap" style="margin-bottom:7px;">
            <canvas class="arc-canvas js-rack-canvas" width="360" height="64"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-sw-list"></div>
          <div class="mg-sw-global" style="margin-bottom:0;"></div>
        </div>
      </div>
      <div class="term-actions">
        <button type="button" class="term-submit-btn js-apply">
          APPLY SWITCHBOARD &amp; RESTORE KIOSK
        </button>
      </div>
    `;

    const rackCanvas = host.bodyEl.querySelector('.js-rack-canvas');
    if (rackCanvas) {
      this.drawSwitchboardRack(rackCanvas.getContext('2d'), rackCanvas.width, rackCanvas.height);
    }

    const USER_SVG = `<svg class="mg-sw-avatar" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="5" y="2" width="6" height="5"/><rect x="3" y="9" width="10" height="5"/></svg>`;
    const listEl = host.bodyEl.querySelector('.mg-sw-list');
    for (const acc of this.sw.accounts) {
      const row = document.createElement('div');
      row.className = 'mg-sw-row';
      row.innerHTML = `
        <div class="mg-sw-user">
          ${USER_SVG}
          <div class="mg-sw-meta">
            <strong>${acc.id}</strong>
            <span>${acc.role}</span>
          </div>
        </div>
        <div class="mg-sw-controls">
          <button type="button" class="mg-toggle ${acc.active ? 'is-on' : 'is-off'} js-active">
            ACTIVE: ${acc.active ? 'ON' : 'OFF'}
          </button>
          <button type="button" class="mg-toggle ${acc.admin ? 'is-on' : 'is-off'} js-admin">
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
    const rotated = this.sw.defaultPwdRotated;
    const newPwd = this.sw.rotatedPwd || ROTATED_PASSWORDS[0];
    globalEl.innerHTML = `
      <div class="mg-sw-row ${rotated ? 'is-pwd-rotated' : ''}">
        <div class="mg-sw-meta" style="gap:2px;">
          <strong>
            kiosk_setup Password:
            ${
              rotated
                ? `<span class="mg-pwd-old font-code">Welcome2026!</span> -&gt; <span class="mg-pwd-new font-code">${newPwd}</span>`
                : `<span class="mg-pwd-warn font-code">Welcome2026!</span> (Factory Default)`
            }
          </strong>
          <span>
            ${
              rotated
                ? 'Rotated to a unique 16-char password so attackers cannot reuse shared setup credentials.'
                : 'Shared factory default password! Rotate to replace it with a strong unique credential.'
            }
          </span>
        </div>
        <button type="button" class="mg-toggle ${rotated ? 'is-on' : 'is-off'} js-pwd">
          ${rotated ? 'ROTATED' : 'ROTATE'}
        </button>
      </div>
    `;
    globalEl.querySelector('.js-pwd').addEventListener('click', () => {
      soundManager.playSfx('interact');
      this.sw.defaultPwdRotated = !this.sw.defaultPwdRotated;
      if (this.sw.defaultPwdRotated && !this.sw.rotatedPwd) {
        this.sw.rotatedPwd = pickRotatedPassword();
      }
      host.setNotice(
        this.sw.defaultPwdRotated
          ? `Rotated kiosk_setup from weak default "Welcome2026!" to unique strong password "${this.sw.rotatedPwd}"!`
          : 'Reverted kiosk_setup back to factory default "Welcome2026!" (unsafe!).',
        this.sw.defaultPwdRotated
      );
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
