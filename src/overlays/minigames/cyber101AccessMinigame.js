// Act 1 Station 101-A: Passwords, MFA (2FA), & Least Privilege (Guest Pass vs. Master Key)
// Beginner-friendly visual mini-game designed for zero-background starters!
import { CYBER101_A_DATA } from '../../data/chapters/cyber101_fundamentals.js';
import { soundManager } from '../../systems/SoundManager.js';

export class Cyber101AccessMinigame {
  constructor() {
    this.reset();
  }

  reset() {
    this.stage = 1; // 1 = Password & MFA Forge, 2 = Guest Pass vs. Master Key Sorter
    this.upgrades = {
      length: false,
      mix: false,
      unique: false,
      mfa: false
    };
    this.cardIdx = 0;
  }

  cleanup() {}

  getLivePreview() {
    const u = this.upgrades;
    let pwd = '123456';
    if (u.length && u.mix) pwd = 'Blue-Owl-Campus-84!';
    else if (u.length) pwd = 'blue-owl-campus-sky';
    else if (u.mix) pwd = 'P@ss8!';

    const score = (u.length ? 1 : 0) + (u.mix ? 1 : 0) + (u.unique ? 1 : 0) + (u.mfa ? 1 : 0);
    const times = [
      'CRACK TIME: 0.01 SECONDS!',
      'CRACK TIME: 4 MINUTES',
      'CRACK TIME: 3 DAYS',
      'CRACK TIME: 40+ YEARS',
      'CENTURIES + MFA LOCKED!'
    ];
    return { pwd, score, timeText: times[score] };
  }

  render(host) {
    if (this.stage === 1) this.renderPasswordForge(host);
    else this.renderPrivilegeSorter(host);
  }

  // --- STAGE 1 / 2: LIVE PASSWORD & MFA VAULT FORGE ---
  renderPasswordForge(host) {
    host.ensureStageGuide('c101_pwd');
    const u = this.upgrades;
    const prev = this.getLivePreview();

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 1 / 2: PASSWORD &amp; MFA FORGE</span>
        <span>SECURITY LEVEL: ${prev.score} / 4</span>
      </div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap" style="margin-bottom:7px;">
            <canvas class="arc-canvas js-pwd-cv" width="380" height="96"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-sw-list" style="margin-bottom:0;">
            <div class="mg-sw-row">
              <div class="mg-sw-meta">
                <strong>1. Long Passphrase (12+ Chars)</strong>
                <span>Multiple memorable words beat "123456"</span>
              </div>
              <button type="button" class="mg-toggle ${u.length ? 'is-on' : 'is-off'} js-u" data-k="length">
                ${u.length ? 'ACTIVE' : 'OFF'}
              </button>
            </div>
            <div class="mg-sw-row">
              <div class="mg-sw-meta">
                <strong>2. Character Mix (A-Z, 0-9, !@#)</strong>
                <span>Multiply possible combinations</span>
              </div>
              <button type="button" class="mg-toggle ${u.mix ? 'is-on' : 'is-off'} js-u" data-k="mix">
                ${u.mix ? 'ACTIVE' : 'OFF'}
              </button>
            </div>
            <div class="mg-sw-row">
              <div class="mg-sw-meta">
                <strong>3. Unique Password (No Reuse)</strong>
                <span>Password Manager prevents stuffing</span>
              </div>
              <button type="button" class="mg-toggle ${u.unique ? 'is-on' : 'is-off'} js-u" data-k="unique">
                ${u.unique ? 'ACTIVE' : 'OFF'}
              </button>
            </div>
            <div class="mg-sw-row">
              <div class="mg-sw-meta">
                <strong>4. Multi-Factor Auth (MFA / 2FA)</strong>
                <span>Authenticator App / Hardware Key</span>
              </div>
              <button type="button" class="mg-toggle ${u.mfa ? 'is-on' : 'is-off'} js-u" data-k="mfa">
                ${u.mfa ? 'ACTIVE' : 'OFF'}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="term-actions">
        <button type="button" class="term-submit-btn js-lock-acc">
          LOCK DORM ACCOUNT &amp; CONTINUE -&gt;
        </button>
      </div>
    `;
    host.renderNotice();

    const cv = host.bodyEl.querySelector('.js-pwd-cv');
    this.drawVaultForge(cv.getContext('2d'), cv.width, cv.height, prev);

    host.bodyEl.querySelectorAll('.js-u').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        const k = btn.dataset.k;
        this.upgrades[k] = !this.upgrades[k];
        host.setNotice(null);
        host.render();
      });
    });

    host.bodyEl.querySelector('.js-lock-acc').addEventListener('click', () => {
      if (!u.length) {
        host.loseHeart('Short passwords crack in seconds! Turn ON #1 (Long Passphrase 12+ Characters).');
        return;
      }
      if (!u.mix) {
        host.loseHeart('Add variety! Turn ON #2 (Upper + Numbers + Symbols) to multiply password strength.');
        return;
      }
      if (!u.unique) {
        host.loseHeart('Password reuse is a huge risk! Turn ON #3 (Unique Password via Password Manager).');
        return;
      }
      if (!u.mfa) {
        host.loseHeart('One more shield! Turn ON #4 (MFA / 2FA) so stolen passwords alone cannot break in!');
        return;
      }
      soundManager.playSfx('interact');
      this.stage = 2;
      host.setNotice(
        'Dorm login hardened with a strong unique passphrase + MFA! Now practice Least Privilege (Guest Pass vs. Master Key)!',
        true
      );
      host.render();
    });
  }

  drawVaultForge(ctx, W, H, prev) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#050c19';
    ctx.fillRect(0, 0, W, H);

    // Pixel Safe / Padlock Icon on Left
    const sx = 18;
    const sy = 14;
    ctx.fillStyle = '#13223b';
    ctx.fillRect(sx, sy, 62, 68);
    ctx.strokeStyle = prev.score >= 4 ? '#4ade80' : '#2b4c7e';
    ctx.lineWidth = 2;
    ctx.strokeRect(sx, sy, 62, 68);
    // Shackle
    ctx.strokeStyle = prev.score >= 3 ? '#7dd3fc' : '#94a3b8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(sx + 31, prev.score >= 3 ? 36 : 31, 10, Math.PI, prev.score >= 3 ? 0 : -0.35);
    ctx.stroke();
    // Padlock body
    ctx.fillStyle = prev.score >= 4 ? '#16a34a' : prev.score >= 2 ? '#0284c7' : '#475569';
    ctx.fillRect(sx + 17, 36, 28, 24);
    ctx.fillStyle = '#060d19';
    ctx.fillRect(sx + 28, 43, 6, 10);
    // MFA Golden Badge overlay if MFA ON!
    if (this.upgrades.mfa) {
      ctx.fillStyle = '#facc15';
      ctx.fillRect(sx + 40, sy + 42, 18, 18);
      ctx.fillStyle = '#060d19';
      ctx.font = 'bold 8px "Pixelify Sans", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('2FA', sx + 49, sy + 54);
    }

    // Live Password & Strength Meter on Right
    ctx.fillStyle = '#0b1426';
    ctx.fillRect(94, 14, W - 110, 68);
    ctx.strokeStyle = '#2b4c7e';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(94, 14, W - 110, 68);

    ctx.fillStyle = '#f1f5f9';
    ctx.font = 'bold 8px "Pixelify Sans", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('LIVE DORM PASSWORD PREVIEW:', 106, 28);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 13px "Pixelify Sans", monospace';
    ctx.fillText(prev.pwd, 106, 46);

    // 4-Segment Strength Bar
    const barColors = ['#ef4444', '#f97316', '#facc15', '#38bdf8', '#4ade80'];
    const barCol = barColors[prev.score];
    for (let i = 0; i < 4; i += 1) {
      ctx.fillStyle = i < prev.score ? barCol : '#1e293b';
      ctx.fillRect(106 + i * 62, 54, 56, 8);
    }
    ctx.fillStyle = barCol;
    ctx.font = 'bold 9px "Pixelify Sans", monospace';
    ctx.fillText(prev.timeText, 106, 75);
  }

  // --- STAGE 2 / 2: GUEST PASS VS. MASTER KEY (LEAST PRIVILEGE SORTER) ---
  renderPrivilegeSorter(host) {
    host.ensureStageGuide('c101_priv');
    const cards = CYBER101_A_DATA.privilegeCards;
    const item = cards[this.cardIdx];
    if (!item) {
      host.complete(host.getHearts());
      return;
    }

    const pct = Math.round((this.cardIdx / cards.length) * 100);
    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 2: GUEST PASS VS. MASTER KEY</span>
        <span>ROLE ${this.cardIdx + 1} / ${cards.length}</span>
      </div>
      <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${pct}%"></div></div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap" style="margin-bottom:7px;">
            <canvas class="arc-canvas js-priv-cv" width="380" height="82"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket" style="margin-bottom:0;">
            <div class="mg-ticket-head">
              <span class="mg-code">CAMPUS ACCESS REQUEST</span>
              <span class="mg-time">LEAST PRIVILEGE CHECK</span>
            </div>
            <div class="mg-ticket-sum" style="font-size:12px;">${item.role}</div>
            <div class="mg-ticket-det" style="color:#ffffff;">Task: ${item.task}</div>
          </div>
        </div>
      </div>
      <div class="arc-pad-row">
        <button type="button" class="arc-btn is-safe js-std">STANDARD USER (GUEST PASS)</button>
        <button type="button" class="arc-btn is-nav js-adm">ADMIN (MASTER KEY)</button>
      </div>
    `;
    host.renderNotice();

    const cv = host.bodyEl.querySelector('.js-priv-cv');
    this.drawPrivilegeBanner(cv.getContext('2d'), cv.width, cv.height);

    const pick = (choseAdmin) => {
      if (choseAdmin === item.needsAdmin) {
        soundManager.playSfx('interact');
        this.cardIdx += 1;
        if (this.cardIdx >= cards.length) {
          host.complete(host.getHearts());
        } else {
          host.setNotice(item.okMsg, true);
          host.render();
        }
      } else {
        host.loseHeart(item.wrongHint);
      }
    };

    host.bodyEl.querySelector('.js-std').addEventListener('click', () => pick(false));
    host.bodyEl.querySelector('.js-adm').addEventListener('click', () => pick(true));
  }

  drawPrivilegeBanner(ctx, W, H) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#050c19';
    ctx.fillRect(0, 0, W, H);

    // Left: Standard Guest Pass visual
    ctx.fillStyle = '#0c2620';
    ctx.fillRect(14, 12, 158, 58);
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 12, 158, 58);
    // Tiny Guest ID badge icon
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(26, 24, 22, 28);
    ctx.fillStyle = '#060d19';
    ctx.fillRect(33, 28, 8, 8);
    ctx.fillRect(30, 39, 14, 9);
    ctx.fillStyle = '#bbf7d0';
    ctx.font = 'bold 9.5px "Pixelify Sans", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('GUEST PASS', 58, 34);
    ctx.fillStyle = '#f1f5f9';
    ctx.font = 'bold 8px "Pixelify Sans", monospace';
    ctx.fillText('Normal daily tasks', 58, 49);

    // Right: Admin Master Key visual
    ctx.fillStyle = '#13223b';
    ctx.fillRect(208, 12, 158, 58);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(208, 12, 158, 58);
    // Tiny Golden Key pixel icon
    ctx.fillStyle = '#facc15';
    ctx.fillRect(220, 28, 12, 12);
    ctx.fillStyle = '#13223b';
    ctx.fillRect(224, 32, 4, 4);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(232, 32, 14, 4);
    ctx.fillRect(240, 36, 3, 5);
    ctx.fillRect(244, 36, 3, 4);
    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 9.5px "Pixelify Sans", monospace';
    ctx.fillText('MASTER KEY', 256, 34);
    ctx.fillStyle = '#f1f5f9';
    ctx.font = 'bold 8px "Pixelify Sans", monospace';
    ctx.fillText('System Admin only', 256, 49);

    // Center "VS" pill
    ctx.fillStyle = '#facc15';
    ctx.font = 'bold 11px "Pixelify Sans", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('OR', W / 2, 44);
  }
}
