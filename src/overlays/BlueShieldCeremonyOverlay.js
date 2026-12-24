// Official Digital Blue Shield License & Graduation Ceremony Overlay
// Celebrates earning all 6 Department Seals & unmasking Phantom Packet with customized Cadet portrait & Mastery Stats!
import { buildCustomizedCanvas } from '../systems/PlayerSpriteFactory.js';
import { getCrushProfile } from '../systems/PlayerProfile.js';
import { soundManager } from '../systems/SoundManager.js';

const ALL_SIX_SEALS = [
  { id: 'identity_seal', label: 'D1 IDENTITY' },
  { id: 'shell_seal', label: 'D2 SHELL' },
  { id: 'web_seal', label: 'D3 WEB' },
  { id: 'guardrail_seal', label: 'D4 GUARDRAIL' },
  { id: 'forensics_seal', label: 'D5 FORENSICS' },
  { id: 'soc_seal', label: 'D6 SOC' }
];

const CEREMONY_CSS = `
.bsl-backdrop,
.bsl-backdrop * {
  box-sizing: border-box;
}
.bsl-backdrop {
  position: fixed;
  inset: 0;
  z-index: 165;
  background: rgba(4, 8, 16, 0.92);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 10px 12px;
  font-family: var(--font-pixel);
  color: #ffffff;
}
.bsl-backdrop.is-open {
  display: flex;
}
.bsl-shell {
  width: min(620px, 95vw);
  max-height: 94vh;
  background: #1e293b;
  border: 2px solid #facc15;
  border-radius: 14px;
  padding: 9px 9px 7px;
  box-shadow:
    0 0 36px rgba(56, 189, 248, 0.28),
    0 20px 44px rgba(2, 6, 23, 0.9);
  display: flex;
  flex-direction: column;
}
.bsl-screen {
  position: relative;
  background: #060d19;
  border: 2px solid #38bdf8;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  max-height: calc(94vh - 40px);
}
.bsl-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 11px;
  background: #0f172a;
  border-bottom: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.bsl-head-title {
  font-size: 11px;
  font-weight: 900;
  color: #facc15;
  letter-spacing: 0.7px;
}
.bsl-close {
  height: 26px;
  font-family: var(--font-pixel);
  font-size: 10px;
  font-weight: 900;
  color: #f8fafc;
  background: #060d19;
  border: 1px solid #ef4444;
  border-radius: 6px;
  padding: 0 9px;
  cursor: pointer;
}
.bsl-close:hover {
  background: #ef4444;
  color: #060d19;
}
.bsl-body {
  padding: 12px 14px;
  overflow-y: auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  scrollbar-width: thin;
  scrollbar-color: #2b4c7e #060d19;
}
.bsl-confetti-wrap {
  position: relative;
  border-radius: 9px;
  border: 2px solid #38bdf8;
  background: linear-gradient(135deg, #0c2444 0%, #0b1426 60%, #13223b 100%);
  padding: 11px 12px;
  overflow: hidden;
}
.bsl-confetti-cv {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  opacity: 0.85;
}
.bsl-cert-row {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 92px 1fr;
  gap: 12px;
  align-items: center;
}
.bsl-portrait-box {
  background: #060d19;
  border: 2px solid #facc15;
  border-radius: 8px;
  padding: 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}
.bsl-portrait-cv {
  width: 64px;
  height: 82px;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
.bsl-license-id {
  font-size: 8px;
  font-weight: 900;
  color: #38bdf8;
  letter-spacing: 0.4px;
}
.bsl-badge-pill {
  display: inline-block;
  font-size: 8.5px;
  font-weight: 900;
  color: #052e16;
  background: #4ade80;
  border-radius: 99px;
  padding: 2px 8px;
  margin-bottom: 5px;
}
.bsl-name {
  font-size: 16px;
  font-weight: 900;
  color: #f8fafc;
  margin-bottom: 3px;
}
.bsl-sub {
  font-size: 10px;
  color: #bae6fd;
  line-height: 1.4;
}
.bsl-seals-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}
.bsl-seal {
  background: #13223b;
  border: 1px solid #4ade80;
  border-radius: 6px;
  padding: 6px 7px;
  text-align: center;
  font-size: 9px;
  font-weight: 900;
  color: #bbf7d0;
}
.bsl-stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 7px;
}
.bsl-stat {
  background: #0f172a;
  border: 1px solid #2b4c7e;
  border-radius: 7px;
  padding: 7px;
  text-align: center;
}
.bsl-stat-k { font-size: 8.5px; color: #f1f5f9; font-weight: 800; }
.bsl-stat-v { font-size: 13px; color: #facc15; font-weight: 900; margin-top: 2px; }
.bsl-quote {
  background: #0b1426;
  border: 1px solid #2b4c7e;
  border-radius: 7px;
  padding: 8px 10px;
  font-size: 10px;
  color: #ffffff;
  line-height: 1.45;
}
.bsl-footer {
  display: flex;
  gap: 8px;
  padding: 8px 12px;
  background: #0b1426;
  border-top: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.bsl-go-btn {
  flex: 1;
  font-family: var(--font-pixel);
  font-size: 11px;
  font-weight: 900;
  color: #052e16;
  background: #4ade80;
  border: 2px solid #86efac;
  border-radius: 7px;
  padding: 9px 12px;
  box-shadow: 0 2px 0 0 #060d19;
  cursor: pointer;
}
.bsl-chin {
  display: flex;
  justify-content: space-between;
  padding: 5px 8px 0;
  font-size: 9px;
  font-weight: 700;
  color: #f1f5f9;
  flex-shrink: 0;
}
@media (max-width: 480px) {
  .bsl-cert-row {
    grid-template-columns: 1fr;
    text-align: center;
  }
  .bsl-seals-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
`;

class BlueShieldCeremonyOverlay {
  constructor() {
    this.isOpen = false;
    this.initialized = false;
    this.rafId = null;
    this.confetti = [];
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('blue-shield-ceremony-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'blue-shield-ceremony-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = CEREMONY_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'bsl-backdrop';
    this.backdrop.innerHTML = `
      <div class="bsl-shell" role="dialog" aria-modal="true" aria-label="Official Blue Shield License">
        <div class="bsl-screen">
          <div class="bsl-head">
            <span class="bsl-head-title">CYBER ACADEMY // OFFICIAL BLUE SHIELD LICENSE</span>
            <button type="button" class="bsl-close js-close">EXIT [X]</button>
          </div>
          <div class="bsl-body js-body"></div>
          <div class="bsl-footer">
            <button type="button" class="bsl-go-btn js-continue">CONTINUE IN POST-GAME FREE ROAM!</button>
          </div>
        </div>
        <div class="bsl-chin">
          <span>ISSUED BY DEAN VERA // GRAND SHOWCASE EDITION</span>
          <span style="color:#4ade80;">VERIFIED 6/6 SEALS</span>
        </div>
      </div>
    `;
    document.body.appendChild(this.backdrop);
    this.bodyEl = this.backdrop.querySelector('.js-body');

    const closeAll = () => {
      soundManager.playSfx('tap');
      this.close();
    };
    this.backdrop.querySelector('.js-close').addEventListener('click', closeAll);
    this.backdrop.querySelector('.js-continue').addEventListener('click', closeAll);
    window.addEventListener('keydown', (e) => {
      if (this.isOpen && e.key === 'Escape') {
        e.preventDefault();
        this.close();
      }
    });
  }

  open({ scene, state }) {
    this.init();
    this.cleanup();
    this.isOpen = true;
    this.backdrop.classList.add('is-open');
    soundManager.playSfx('seal');

    const name = state.playerName || 'Cadet';
    const gender = state.playerGender || 'male';
    const crush = getCrushProfile(gender);
    const starsMap = state.masteryStars || {};
    const totalStars = ALL_SIX_SEALS.reduce((acc, s) => acc + (starsMap[s.id] || 0), 0);
    const arcade = state.arcadeScores || { flappy: 0, cipherle: 0, entropy: 0 };
    const licenseCode = `CA-BSL-${name.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'CADET'}`;

    const sealsHtml = ALL_SIX_SEALS.map((s) => {
      const st = starsMap[s.id] || 3;
      return `<div class="bsl-seal">${s.label}<div style="color:#facc15;margin-top:2px;">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</div></div>`;
    }).join('');

    this.bodyEl.innerHTML = `
      <div class="bsl-confetti-wrap">
        <canvas class="bsl-confetti-cv js-confetti" width="540" height="150"></canvas>
        <div class="bsl-cert-row">
          <div class="bsl-portrait-box">
            <canvas class="bsl-portrait-cv js-portrait" width="64" height="82"></canvas>
            <span class="bsl-license-id">${licenseCode}</span>
          </div>
          <div>
            <span class="bsl-badge-pill">CERTIFIED BLUE SHIELD DEFENDER</span>
            <div class="bsl-name">${name}</div>
            <div class="bsl-sub">
              Cleared all 6 Campus Wings, restored Cyber Academy for the Grand Showcase, and unmasked
              <strong>${crush.name}</strong> (${crush.account}) using correlated SIEM, MAC, &amp; Badge evidence!
            </div>
          </div>
        </div>
      </div>
      <div class="bsl-seals-grid">${sealsHtml}</div>
      <div class="bsl-stats-row">
        <div class="bsl-stat">
          <div class="bsl-stat-k">MASTERY STARS</div>
          <div class="bsl-stat-v">${totalStars} / 18 ★</div>
        </div>
        <div class="bsl-stat">
          <div class="bsl-stat-k">BITBOT TRIVIA</div>
          <div class="bsl-stat-v">${state.triviaBestScore || 0} / 5</div>
        </div>
        <div class="bsl-stat">
          <div class="bsl-stat-k">ARCADE FLAPPY</div>
          <div class="bsl-stat-v">${arcade.flappy || 0} GATES</div>
        </div>
      </div>
      <div class="bsl-quote">
        <strong>DORM JOURNAL (FINAL):</strong> "Came into the Trial nursing a heartbreak; walked out with
        all 6 Department Seals, a Blue Shield License, and a Purple Team rivalry with ${crush.name}.
        Visit SOC 2F Ceremony Hall, Dept 3 Arcade Pods, or Drill Mode anytime!"
      </div>
    `;

    // Render live customized Cadet Pixel Portrait!
    const portraitCv = this.bodyEl.querySelector('.js-portrait');
    if (portraitCv && scene) {
      const pCtx = portraitCv.getContext('2d');
      pCtx.imageSmoothingEnabled = false;
      const sheet = buildCustomizedCanvas(scene, state.playerAppearance);
      if (sheet) {
        // Frame 3 on row 0 is the crisp front-facing idle sprite (x=48, y=0, 16x32)
        pCtx.drawImage(sheet, 48, 0, 16, 32, 12, 8, 40, 80);
      }
    }

    // Gentle celebratory pixel confetti animation!
    const confCv = this.bodyEl.querySelector('.js-confetti');
    const cCtx = confCv.getContext('2d');
    const palette = ['#38bdf8', '#4ade80', '#facc15', '#f472b6', '#a78bfa'];
    this.confetti = Array.from({ length: 34 }, () => ({
      x: Math.random() * confCv.width,
      y: Math.random() * confCv.height,
      vy: 18 + Math.random() * 28,
      vx: (Math.random() - 0.5) * 18,
      s: 3 + Math.floor(Math.random() * 3),
      color: palette[Math.floor(Math.random() * palette.length)]
    }));

    let last = performance.now();
    const tick = (ts) => {
      const dt = Math.min(0.05, (ts - last) / 1000);
      last = ts;
      cCtx.clearRect(0, 0, confCv.width, confCv.height);
      for (const p of this.confetti) {
        p.y += p.vy * dt;
        p.x += p.vx * dt;
        if (p.y > confCv.height + 6) {
          p.y = -6;
          p.x = Math.random() * confCv.width;
        }
        cCtx.fillStyle = p.color;
        cCtx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
      }
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  cleanup() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  close() {
    this.cleanup();
    this.isOpen = false;
    this.backdrop?.classList.remove('is-open');
  }
}

export const blueShieldCeremony = new BlueShieldCeremonyOverlay();
