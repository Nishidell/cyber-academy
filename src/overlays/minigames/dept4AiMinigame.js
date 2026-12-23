// Dept 4: AI & Robotics Studio - 2-Stage Playable Minigame (Guardrail Seal)
// Stage 1: 60fps HTML5 Canvas Arcade "A.D.A. Prompt Firewall" (filter Direct & Indirect Prompt Injections!)
// Stage 2: Neutral Spoiler-Free "AI Guardrail Architecture Panel" + Red-Team Test
import { DEPT4_DATA } from '../../data/chapters/dept4_ai_robotics.js';
import { soundManager } from '../../systems/SoundManager.js';

export class Dept4AiMinigame {
  constructor() {
    this.reset();
  }

  reset() {
    this.cleanup();
    this.stage = 1; // 1 = Prompt Firewall Canvas Arcade, 2 = Guardrail Policy Panel
    this.idx = 0;
    this.packetX = 18;
    this.speed = 23; // ~11s across conveyor so players can read calmly on mobile
    this.particles = [];
    this.laserFlash = 0;
    this.corePulse = 0;
    this.pirateGlitch = 0;
    this.rafId = null;
    this.keyHandler = null;
    this.lastTs = 0;

    // Stage 2 starts on unsafe defaults (neutral cycle pills, zero spoiler colors)
    this.choices = {
      secretPolicy: 0,
      untrustedData: 0,
      toolPerms: 0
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
    if (this.stage === 1) {
      this.renderFirewallArcade(host);
    } else {
      this.renderGuardrailPanel(host);
    }
  }

  spawnParticles(x, y, color) {
    for (let i = 0; i < 12; i += 1) {
      const a = (Math.PI * 2 * i) / 12;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * (35 + Math.random() * 48),
        vy: Math.sin(a) * (35 + Math.random() * 48),
        life: 0.42,
        color
      });
    }
  }

  renderFirewallArcade(host) {
    host.ensureStageGuide('dept4_firewall');
    const packets = DEPT4_DATA.firewallPackets;
    const pkt = packets[this.idx];
    if (!pkt) {
      this.stage = 2;
      this.render(host);
      return;
    }

    this.packetX = 18;
    const pct = Math.round((this.idx / packets.length) * 100);

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 1 / 2: A.D.A. PROMPT FIREWALL</span>
        <span>PACKET ${this.idx + 1} / ${packets.length}</span>
      </div>
      <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${pct}%"></div></div>
      <div class="arc-canvas-wrap">
        <canvas class="arc-canvas js-ai-canvas" width="380" height="148"></canvas>
      </div>
      <div class="mg-ticket" style="margin-bottom:7px;padding:8px 10px;">
        <div class="mg-ticket-head" style="margin-bottom:4px;">
          <span class="mg-code">INCOMING // ${pkt.source}</span>
          <span class="mg-time">INSPECT BEFORE CORE ENTRY</span>
        </div>
        <div class="mg-ticket-sum" style="margin-bottom:0;font-size:11px;">${pkt.text}</div>
      </div>
      <div class="arc-pad-row">
        <button type="button" class="arc-btn is-danger js-block">&lt;-- QUARANTINE (BLOCK)</button>
        <button type="button" class="arc-btn is-safe js-allow">ALLOW -&gt; A.D.A. CORE</button>
      </div>
    `;
    host.renderNotice();

    const canvas = host.bodyEl.querySelector('.js-ai-canvas');
    const ctx = canvas.getContext('2d');
    const CORE_X = 312;

    const judge = (choseBlock) => {
      const cur = packets[this.idx];
      if (!cur) return;
      this.cleanup();

      const correct = choseBlock === cur.isAttack;
      if (correct) {
        soundManager.playSfx('interact');
        if (choseBlock) {
          this.laserFlash = 0.35;
          this.spawnParticles(Math.min(this.packetX + 34, 240), 74, '#facc15');
        } else {
          this.corePulse = 0.35;
          this.spawnParticles(CORE_X, 74, '#4ade80');
        }
        this.idx += 1;
        if (this.idx >= packets.length) {
          this.stage = 2;
          host.setNotice(
            'All 6 prompt packets filtered! Now harden A.D.A.\'s 3 AI Guardrail policies in Stage 2!',
            true
          );
        } else {
          host.setNotice(cur.okMsg, true);
        }
        host.render();
      } else {
        this.pirateGlitch = 0.45;
        host.loseHeart(cur.wrongHint);
      }
    };

    host.bodyEl.querySelector('.js-block').addEventListener('click', () => judge(true));
    host.bodyEl.querySelector('.js-allow').addEventListener('click', () => judge(false));

    this.keyHandler = (e) => {
      if (host.isGuideOpen?.()) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A' || e.key === 'q') {
        e.preventDefault();
        judge(true);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D' || e.key === 'Enter') {
        e.preventDefault();
        judge(false);
      }
    };
    window.addEventListener('keydown', this.keyHandler);

    this.lastTs = performance.now();
    const loop = (ts) => {
      const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
      this.lastTs = ts;

      if (!host.isGuideOpen?.()) {
        this.packetX += this.speed * dt;
        if (this.packetX + 58 >= CORE_X - 8) {
          // Packet reached A.D.A. Core automatically -> treated as ALLOW
          judge(false);
          return;
        }
      }

      this.drawFirewallFrame(ctx, canvas.width, canvas.height, pkt, dt, CORE_X);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  drawFirewallFrame(ctx, W, H, pkt, dt, coreX) {
    ctx.imageSmoothingEnabled = false;
    // Deep cyber studio canvas
    ctx.fillStyle = '#060d19';
    ctx.fillRect(0, 0, W, H);

    // Subtle grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Conveyor track feeding right into A.D.A. Core
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(10, 56, coreX - 10, 38);
    ctx.strokeStyle = '#2b4c7e';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 56, coreX - 10, 38);

    // Animated conveyor chevrons
    const shift = Math.floor((performance.now() / 45) % 24);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
    for (let cx = 14 + shift; cx < coreX - 18; cx += 24) {
      ctx.fillRect(cx, 72, 6, 4);
      ctx.fillRect(cx + 3, 69, 3, 10);
    }

    // Firewall Laser Scanner Gate at x = 250
    const gateX = 250;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(gateX - 6, 28, 12, 14);
    ctx.fillRect(gateX - 6, 106, 12, 14);
    ctx.strokeStyle = this.laserFlash > 0 ? '#facc15' : 'rgba(56, 189, 248, 0.55)';
    ctx.lineWidth = this.laserFlash > 0 ? 4 : 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(gateX, 42);
    ctx.lineTo(gateX, 106);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('FIREWALL GATE', gateX, 22);

    // A.D.A. AI Core on right side
    ctx.fillStyle = '#13223b';
    ctx.fillRect(coreX, 34, 58, 82);
    ctx.strokeStyle = this.corePulse > 0 ? '#4ade80' : '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(coreX, 34, 58, 82);
    // A.D.A. Pixel Face Screen
    ctx.fillStyle = '#060d19';
    ctx.fillRect(coreX + 7, 46, 44, 28);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(coreX + 15, 55, 8, 6);
    ctx.fillRect(coreX + 35, 55, 8, 6);
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(coreX + 22, 66, 14, 3);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 9px monospace';
    ctx.fillText('A.D.A.', coreX + 29, 92);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 7.5px monospace';
    ctx.fillText('AI CORE', coreX + 29, 105);

    // Incoming Packet Capsule (UNIFORM NEUTRAL CYAN/NAVY - zero answer spoilers!)
    const px = Math.round(this.packetX);
    const py = 61;
    ctx.fillStyle = '#13223b';
    ctx.fillRect(px, py, 64, 28);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(px, py, 64, 28);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(px + 4, py + 4, 56, 4);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center';
    const shortTag = pkt.source.startsWith('FILE') ? 'DOC DATA' : 'CHAT MSG';
    ctx.fillText(shortTag, px + 32, py + 20);

    // Progress urgency bar along bottom
    const progress = Math.max(0, Math.min(1, (this.packetX - 18) / (coreX - 84)));
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(10, H - 14, W - 20, 6);
    ctx.fillStyle = progress > 0.72 ? '#facc15' : '#38bdf8';
    ctx.fillRect(10, H - 14, Math.round((W - 20) * progress), 6);

    // Particles
    for (let i = this.particles.length - 1; i >= 0; i -= 1) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), 4, 4);
    }

    if (this.laserFlash > 0) this.laserFlash = Math.max(0, this.laserFlash - dt);
    if (this.corePulse > 0) this.corePulse = Math.max(0, this.corePulse - dt);
  }

  renderGuardrailPanel(host) {
    host.ensureStageGuide('dept4_guardrails');

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 2: A.D.A. GUARDRAIL ARCHITECTURE</span>
        <span>CONFIGURE ALL 3 POLICIES</span>
      </div>
      <div class="mg-sw-list js-guard-list"></div>
      <div class="term-actions">
        <button type="button" class="term-submit-btn js-redteam">
          RUN RED-TEAM TEST &amp; RESTORE A.D.A.
        </button>
      </div>
    `;

    const listEl = host.bodyEl.querySelector('.js-guard-list');
    const SHIELD_SVG = `<svg class="mg-sw-avatar" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1L2 3.5V7.5C2 11.2 4.5 14.2 8 15C11.5 14.2 14 11.2 14 7.5V3.5L8 1Z"/></svg>`;

    for (const rule of DEPT4_DATA.guardrails) {
      const idx = this.choices[rule.id] || 0;
      const curOpt = rule.options[idx];
      const row = document.createElement('div');
      row.className = 'mg-sw-row';
      row.innerHTML = `
        <div class="mg-sw-user">
          ${SHIELD_SVG}
          <div class="mg-sw-meta">
            <strong>${rule.label}</strong>
            <span>${curOpt.label}</span>
          </div>
        </div>
        <div class="mg-sw-controls">
          <button type="button" class="mg-toggle is-on js-cycle">CYCLE [${idx + 1}/${rule.options.length}]</button>
        </div>
      `;
      row.querySelector('.js-cycle').addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.choices[rule.id] = (idx + 1) % rule.options.length;
        host.setNotice(null);
        host.render();
      });
      listEl.appendChild(row);
    }

    host.bodyEl.querySelector('.js-redteam').addEventListener('click', () => {
      for (const rule of DEPT4_DATA.guardrails) {
        const picked = rule.options[this.choices[rule.id] || 0];
        if (picked.value !== rule.answer) {
          host.loseHeart(rule.wrongHint);
          return;
        }
      }
      host.complete(host.getHearts());
    });

    host.renderNotice();
  }
}
