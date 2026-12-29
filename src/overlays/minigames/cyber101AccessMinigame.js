// Act 1 Station 101-A: Passwords, MFA (2FA), & Least Privilege (Guest Pass vs. Master Key)
// Beginner-friendly visual mini-game designed for zero-background starters!
import { CYBER101_A_DATA } from '../../data/chapters/cyber101_fundamentals.js';
import { soundManager } from '../../systems/SoundManager.js';
import { shuffleNoRepeat } from '../../utils/shuffle.js';

const IAM_BUTTONS = [
  { pillar: 'ID', label: '[ID] IDENTIFICATION' },
  { pillar: 'AUTHN', label: '[AUTHN] AUTHENTICATION' },
  { pillar: 'AUTHZ', label: '[AUTHZ] AUTHORIZATION (RBAC)' },
  { pillar: 'ACCT', label: '[ACCT] ACCOUNTABILITY' }
];

const PRIV_CHOICES = [
  { id: 'standard', label: 'STANDARD USER (GUEST PASS)', isAdmin: false, cls: 'is-safe' },
  { id: 'admin', label: 'ADMIN (MASTER KEY)', isAdmin: true, cls: 'is-nav' }
];

const COMMON_WEAK = new Set([
  '123456',
  '12345678',
  '1234567890',
  'password',
  'password123',
  'qwerty',
  'qwerty123',
  'welcome2026',
  'cyberacademy',
  'admin123'
]);

export class Cyber101AccessMinigame {
  constructor() {
    this.lastIamSig = '';
    this.lastPrivSig = '';
    this.reset();
  }

  reset() {
    this.stage = 1; // 1 = 4 IAM Pillars & RBAC, 2 = Passphrase Builder, 3 = Guest Pass vs. Master Key
    this.iamIdx = 0;
    this.solvedIam = new Set();
    this.passwordDraft = '';
    this.showPassword = true;
    this.mfaEnabled = false;
    this.cardIdx = 0;
    const iamRes = shuffleNoRepeat(
      CYBER101_A_DATA.iamPillarCards,
      (c) => c.title,
      this.lastIamSig
    );
    this.lastIamSig = iamRes.signature;
    this.iamDeck = iamRes.list.map((card) => ({
      ...card,
      btnOrder: IAM_BUTTONS
    }));

    const { list, signature } = shuffleNoRepeat(
      CYBER101_A_DATA.privilegeCards,
      (c) => c.role,
      this.lastPrivSig
    );
    this.lastPrivSig = signature;
    this.privCards = list.map((card) => ({
      ...card,
      choiceOrder: PRIV_CHOICES
    }));
  }

  cleanup() {}

  evaluatePassword(raw) {
    const pwd = String(raw || '');
    const normalized = pwd.toLowerCase().replace(/[^a-z0-9]/g, '');
    const hasLength = pwd.length >= 12;
    const hasUpper = /[A-Z]/.test(pwd);
    const hasNumber = /[0-9]/.test(pwd);
    const hasSymbol = /[^A-Za-z0-9\s]/.test(pwd);
    const isCommon = COMMON_WEAK.has(normalized);

    const passedCount =
      (hasLength ? 1 : 0) + (hasUpper ? 1 : 0) + (hasNumber ? 1 : 0) + (hasSymbol ? 1 : 0);
    const allMet = hasLength && hasUpper && hasNumber && hasSymbol && !isCommon;

    let pool = 0;
    if (/[a-z]/.test(pwd)) pool += 26;
    if (hasUpper) pool += 26;
    if (hasNumber) pool += 10;
    if (hasSymbol) pool += 32;
    if (/\s/.test(pwd)) pool += 1;
    const entropyBits = pwd.length > 0 && pool > 0 ? Math.round(pwd.length * Math.log2(pool)) : 0;

    let score = passedCount;
    if (isCommon) score = Math.min(score, 1);

    let timeText = 'CRACK TIME: INSTANT (EMPTY)';
    if (pwd.length > 0) {
      if (isCommon) {
        timeText = 'CRACK TIME: < 1 SECOND (COMMON WORD!)';
      } else if (entropyBits < 28) {
        timeText = 'CRACK TIME: UNDER 2 SECONDS';
      } else if (entropyBits < 42) {
        timeText = 'CRACK TIME: ~8 MINUTES';
      } else if (entropyBits < 56) {
        timeText = 'CRACK TIME: ~6 DAYS';
      } else if (!allMet) {
        timeText = 'CRACK TIME: ~15 YEARS (FINISH CHECKLIST!)';
      } else if (this.mfaEnabled) {
        timeText = 'CENTURIES + MFA 2FA SHIELDED!';
      } else {
        timeText = 'CRACK TIME: CENTURIES! (READY!)';
      }
    }

    const displayPwd = !pwd
      ? '(type your passphrase...)'
      : this.showPassword
        ? pwd.length > 22
          ? `${pwd.slice(0, 21)}...`
          : pwd
        : '*'.repeat(Math.min(pwd.length, 22));

    return {
      pwd,
      displayPwd,
      hasLength,
      hasUpper,
      hasNumber,
      hasSymbol,
      isCommon,
      passedCount,
      score,
      allMet,
      entropyBits,
      timeText
    };
  }

  render(host) {
    if (this.stage === 1) this.renderIamPillars(host);
    else if (this.stage === 2) this.renderPasswordForge(host);
    else this.renderPrivilegeSorter(host);
  }

  // --- STAGE 1 / 3: THE 4 IAM PILLARS & RBAC ---
  renderIamPillars(host) {
    host.ensureStageGuide('c101_iam');
    const deck = this.iamDeck;
    const cur = deck[this.iamIdx];
    if (!cur) {
      this.stage = 2;
      this.render(host);
      return;
    }

    const pct = Math.round((this.iamIdx / deck.length) * 100);
    const btnsHtml = cur.btnOrder
      .map(
        (b) =>
          `<button type="button" class="arc-btn is-nav js-iam-opt" data-p="${b.pillar}" style="min-height:44px;padding:10px 12px;">${b.label}</button>`
      )
      .join('');

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 1 / 3: THE 4 IAM PILLARS &amp; RBAC</span>
        <span>PILLAR ${this.iamIdx + 1} / ${deck.length}</span>
      </div>
      <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${pct}%"></div></div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap" style="margin-bottom:7px;">
            <canvas class="arc-canvas js-iam-cv" width="380" height="84"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket" style="margin-bottom:0;">
            <div class="mg-ticket-head">
              <span class="mg-code">WHICH IAM PILLAR IS THIS?</span>
              <span class="mg-time">PICK 1 OF 4</span>
            </div>
            <div class="mg-ticket-sum" style="font-size:11.5px;">${cur.title}</div>
            <div class="mg-ticket-det" style="color:#ffffff;">${cur.desc}</div>
          </div>
        </div>
      </div>
      <div class="arc-pad-row" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;">${btnsHtml}</div>
    `;
    host.renderNotice();

    const cv = host.bodyEl.querySelector('.js-iam-cv');
    this.drawIamPillars(cv.getContext('2d'), cv.width, cv.height);

    host.bodyEl.querySelectorAll('.js-iam-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.p === cur.pillar) {
          soundManager.playSfx('interact');
          this.solvedIam.add(cur.pillar);
          this.iamIdx += 1;
          if (this.iamIdx >= deck.length) {
            this.stage = 2;
            host.setNotice(
              'All 4 IAM Pillars mastered! Now build a strong unique passphrase + 2FA to stop Brute Force & Credential Stuffing!',
              true
            );
          } else {
            host.setNotice(cur.okMsg, true);
          }
          host.render();
        } else {
          host.loseHeart(cur.wrongHint);
        }
      });
    });
  }

  drawIamPillars(ctx, W, H) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#050c19';
    ctx.fillRect(0, 0, W, H);

    const pillars = [
      { key: 'ID', title: '1. IDENTIFY', sub: 'Claim ID', x: 12 },
      { key: 'AUTHN', title: '2. AUTHN', sub: 'Pwd + MFA', x: 102 },
      { key: 'AUTHZ', title: '3. AUTHZ', sub: 'Role / RBAC', x: 192 },
      { key: 'ACCT', title: '4. ACCT', sub: 'Audit Logs', x: 282 }
    ];

    for (const p of pillars) {
      const ok = this.solvedIam.has(p.key);
      ctx.fillStyle = ok ? '#0d3324' : '#0f172a';
      ctx.fillRect(p.x, 12, 84, 60);
      ctx.strokeStyle = ok ? '#4ade80' : '#2b4c7e';
      ctx.lineWidth = ok ? 2 : 1.5;
      ctx.strokeRect(p.x, 12, 84, 60);

      ctx.fillStyle = ok ? '#4ade80' : '#38bdf8';
      ctx.fillRect(p.x + 12, 20, 60, 4);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 8.5px "Pixelify Sans", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(p.title, p.x + 42, 42);
      ctx.fillStyle = ok ? '#bbf7d0' : '#94a3b8';
      ctx.font = 'bold 7.5px "Pixelify Sans", monospace';
      ctx.fillText(p.sub, p.x + 42, 58);
    }
  }

  // --- STAGE 2 / 3: INTERACTIVE PASSPHRASE & MFA BUILDER ---
  renderPasswordForge(host) {
    host.ensureStageGuide('c101_pwd');
    const prev = this.evaluatePassword(this.passwordDraft);

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 3: BUILD A STRONG PASSPHRASE</span>
        <span class="js-pwd-count">CHECKS: ${prev.passedCount} / 4</span>
      </div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap" style="margin-bottom:5px;">
            <canvas class="arc-canvas js-pwd-cv" width="380" height="82"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-pwd-builder js-pwd-builder">
            <div class="mg-pwd-input-row">
              <input
                type="${this.showPassword ? 'text' : 'password'}"
                class="mg-pwd-input font-code js-pwd-input"
                maxlength="40"
                placeholder="Type a 12+ char passphrase..."
                autocomplete="off"
                autocapitalize="none"
                spellcheck="false"
                aria-label="Build your dorm passphrase"
              />
              <button type="button" class="mg-mini-btn js-pwd-vis js-tool-btn" aria-label="Toggle password visibility">
                ${this.showPassword ? 'HIDE' : 'SHOW'}
              </button>
              <button type="button" class="mg-toggle ${this.mfaEnabled ? 'is-on' : 'is-off'} js-pwd-mfa js-tool-btn" style="min-width:66px;padding:4px 6px;">
                2FA: ${this.mfaEnabled ? 'ON' : 'OFF'}
              </button>
            </div>
            <div class="mg-pwd-tip">
              Stops Brute Force &amp; Credential Stuffing: combine 2-3 unique words + number + symbol, store in a Password Manager, and turn on 2FA.
            </div>
            <div class="mg-pwd-checks">
              <div class="mg-pwd-chk ${prev.hasLength ? 'is-met' : ''} js-chk-len">
                <span class="js-chk-mark">${prev.hasLength ? '[OK]' : '[ ]'}</span>
                <span>12+ Characters (<span class="js-len-num">${prev.pwd.length}</span>/12)</span>
              </div>
              <div class="mg-pwd-chk ${prev.hasUpper ? 'is-met' : ''} js-chk-upper">
                <span class="js-chk-mark">${prev.hasUpper ? '[OK]' : '[ ]'}</span>
                <span>Uppercase Letter (A-Z)</span>
              </div>
              <div class="mg-pwd-chk ${prev.hasNumber ? 'is-met' : ''} js-chk-num">
                <span class="js-chk-mark">${prev.hasNumber ? '[OK]' : '[ ]'}</span>
                <span>Number (0-9)</span>
              </div>
              <div class="mg-pwd-chk ${prev.hasSymbol ? 'is-met' : ''} js-chk-sym">
                <span class="js-chk-mark">${prev.hasSymbol ? '[OK]' : '[ ]'}</span>
                <span>Special Symbol (!@#...)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="term-actions">
        <button type="button" class="term-submit-btn js-lock-acc" ${prev.allMet ? '' : 'disabled'}>
          ${prev.allMet ? 'LOCK DORM ACCOUNT & CONTINUE ->' : 'COMPLETE ALL 4 CHECKS TO UNLOCK'}
        </button>
      </div>
    `;
    host.renderNotice();

    const cv = host.bodyEl.querySelector('.js-pwd-cv');
    const ctx = cv.getContext('2d');
    const inputEl = host.bodyEl.querySelector('.js-pwd-input');
    const visBtn = host.bodyEl.querySelector('.js-pwd-vis');
    const mfaBtn = host.bodyEl.querySelector('.js-pwd-mfa');
    const countEl = host.bodyEl.querySelector('.js-pwd-count');
    const chkLen = host.bodyEl.querySelector('.js-chk-len');
    const chkUpper = host.bodyEl.querySelector('.js-chk-upper');
    const chkNum = host.bodyEl.querySelector('.js-chk-num');
    const chkSym = host.bodyEl.querySelector('.js-chk-sym');
    const lenNumEl = host.bodyEl.querySelector('.js-len-num');
    const submitBtn =
      host.footerSlotEl?.querySelector('.js-lock-acc') ||
      host.bodyEl.querySelector('.js-lock-acc');

    inputEl.value = this.passwordDraft;

    const setCheckState = (el, met) => {
      if (!el) return;
      el.classList.toggle('is-met', met);
      const mark = el.querySelector('.js-chk-mark');
      if (mark) mark.textContent = met ? '[OK]' : '[ ]';
    };

    const syncLiveUi = () => {
      const state = this.evaluatePassword(this.passwordDraft);
      if (countEl) countEl.textContent = `CHECKS: ${state.passedCount} / 4`;
      if (lenNumEl) lenNumEl.textContent = String(state.pwd.length);
      setCheckState(chkLen, state.hasLength);
      setCheckState(chkUpper, state.hasUpper);
      setCheckState(chkNum, state.hasNumber);
      setCheckState(chkSym, state.hasSymbol);
      if (submitBtn) {
        submitBtn.disabled = !state.allMet;
        submitBtn.textContent = state.allMet
          ? 'LOCK DORM ACCOUNT & CONTINUE ->'
          : state.isCommon
            ? 'COMMON PASSWORD DETECTED - PICK UNIQUE WORDS'
            : 'COMPLETE ALL 4 CHECKS TO UNLOCK';
      }
      this.drawVaultForge(ctx, cv.width, cv.height, state);
    };

    this.drawVaultForge(ctx, cv.width, cv.height, prev);

    // Keep checklist & submit visible on mobile soft keyboard open
    inputEl.addEventListener('focus', () => {
      setTimeout(() => {
        inputEl.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
      }, 120);
    });

    inputEl.addEventListener('input', () => {
      this.passwordDraft = inputEl.value;
      syncLiveUi();
    });

    inputEl.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') {
        e.preventDefault();
        submitBtn?.click();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        host.close();
      }
    });

    visBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.showPassword = !this.showPassword;
      inputEl.type = this.showPassword ? 'text' : 'password';
      visBtn.textContent = this.showPassword ? 'HIDE' : 'SHOW';
      syncLiveUi();
    });

    mfaBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.mfaEnabled = !this.mfaEnabled;
      mfaBtn.classList.toggle('is-on', this.mfaEnabled);
      mfaBtn.classList.toggle('is-off', !this.mfaEnabled);
      mfaBtn.textContent = `2FA: ${this.mfaEnabled ? 'ON' : 'OFF'}`;
      syncLiveUi();
    });

    submitBtn?.addEventListener('click', () => {
      const state = this.evaluatePassword(this.passwordDraft);
      if (state.isCommon) {
        host.loseHeart('That is a super common leaked password! Build a unique multi-word passphrase instead.');
        return;
      }
      if (!state.hasLength) {
        host.loseHeart('Too short! Type at least 12 characters so brute-force crack time jumps from seconds to centuries.');
        return;
      }
      if (!state.hasUpper) {
        host.loseHeart('Add at least one UPPERCASE letter (A-Z) to expand the character pool.');
        return;
      }
      if (!state.hasNumber) {
        host.loseHeart('Add at least one number (0-9) to strengthen your passphrase.');
        return;
      }
      if (!state.hasSymbol) {
        host.loseHeart('Add at least one special symbol (!, @, #, $, -, etc.) to finish hardening your passphrase.');
        return;
      }
      soundManager.playSfx('interact');
      this.stage = 3;
      host.setNotice(
        this.mfaEnabled
          ? 'Strong passphrase + 2FA shield locked in! Now practice Least Privilege (Guest Pass vs. Master Key)!'
          : 'Strong unique passphrase locked in! (Tip: Always pair great passphrases with MFA/2FA!) Now practice Least Privilege!',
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
    const sx = 16;
    const sy = 10;
    ctx.fillStyle = '#13223b';
    ctx.fillRect(sx, sy, 58, 62);
    ctx.strokeStyle = prev.allMet ? '#4ade80' : '#2b4c7e';
    ctx.lineWidth = 2;
    ctx.strokeRect(sx, sy, 58, 62);
    // Shackle
    ctx.strokeStyle = prev.allMet ? '#4ade80' : prev.score >= 3 ? '#7dd3fc' : '#94a3b8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(sx + 29, prev.allMet ? 32 : 27, 9, Math.PI, prev.allMet ? 0 : -0.35);
    ctx.stroke();
    // Padlock body
    ctx.fillStyle = prev.allMet ? '#16a34a' : prev.score >= 2 ? '#0284c7' : '#475569';
    ctx.fillRect(sx + 16, 32, 26, 22);
    ctx.fillStyle = '#060d19';
    ctx.fillRect(sx + 26, 38, 6, 9);
    // MFA Golden Badge overlay if 2FA ON!
    if (this.mfaEnabled) {
      ctx.fillStyle = '#facc15';
      ctx.fillRect(sx + 38, sy + 40, 18, 16);
      ctx.fillStyle = '#060d19';
      ctx.font = 'bold 8px "Pixelify Sans", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('2FA', sx + 47, sy + 51);
    }

    // Live Password & Strength Meter on Right
    ctx.fillStyle = '#0b1426';
    ctx.fillRect(88, 10, W - 104, 62);
    ctx.strokeStyle = prev.allMet ? '#4ade80' : '#2b4c7e';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(88, 10, W - 104, 62);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 8px "Pixelify Sans", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`LIVE VAULT PREVIEW (${prev.entropyBits} BITS ENTROPY):`, 98, 23);

    ctx.fillStyle = prev.pwd ? '#f8fafc' : '#64748b';
    ctx.font = 'bold 12px "Roboto Mono", Consolas, "DejaVu Sans Mono", monospace';
    ctx.fillText(prev.displayPwd, 98, 40);

    // 4-Segment Strength Bar
    const barColors = ['#ef4444', '#f97316', '#facc15', '#38bdf8', '#4ade80'];
    const barCol = barColors[Math.min(4, prev.score)];
    for (let i = 0; i < 4; i += 1) {
      ctx.fillStyle = i < prev.score ? barCol : '#1e293b';
      ctx.fillRect(98 + i * 64, 47, 58, 7);
    }
    ctx.fillStyle = barCol;
    ctx.font = 'bold 8.5px "Pixelify Sans", monospace';
    ctx.fillText(prev.timeText, 98, 66);
  }

  // --- STAGE 2 / 2: GUEST PASS VS. MASTER KEY (LEAST PRIVILEGE SORTER) ---
  renderPrivilegeSorter(host) {
    host.ensureStageGuide('c101_priv');
    const cards = this.privCards;
    const item = cards[this.cardIdx];
    if (!item) {
      host.complete(host.getHearts());
      return;
    }

    const pct = Math.round((this.cardIdx / cards.length) * 100);
    const btnsHtml = item.choiceOrder
      .map(
        (opt) =>
          `<button type="button" class="arc-btn ${opt.cls} js-priv-opt" data-admin="${
            opt.isAdmin ? '1' : '0'
          }">${opt.label}</button>`
      )
      .join('');

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 3 / 3: GUEST PASS VS. MASTER KEY (RBAC)</span>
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
      <div class="arc-pad-row" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;">${btnsHtml}</div>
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

    host.bodyEl.querySelectorAll('.js-priv-opt').forEach((btn) => {
      btn.addEventListener('click', () => pick(btn.dataset.admin === '1'));
    });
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
