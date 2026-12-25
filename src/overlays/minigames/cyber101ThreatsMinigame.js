// Act 1 Station 101-B: CIA Triad 3-Shield Sorter + Everyday Internet Scams & Public Wi-Fi Safety!
// Teaches Confidentiality/Integrity/Availability, Phishing, Smishing, Vishing, Scareware, & Public Wi-Fi!
import { CYBER101_B_DATA } from '../../data/chapters/cyber101_fundamentals.js';
import { soundManager } from '../../systems/SoundManager.js';
import { shuffleArray, shuffleNoRepeat } from '../../utils/shuffle.js';

const CIA_BUTTONS = [
  { pillar: 'C', label: '[C] CONFIDENTIAL' },
  { pillar: 'I', label: '[I] INTEGRITY' },
  { pillar: 'A', label: '[A] AVAILABILITY' }
];

const SCAM_BUTTONS = [
  { id: 'safe', label: 'SAFE / LEGITIMATE', isScam: false, cls: 'is-safe' },
  { id: 'scam', label: 'SCAM / UNSAFE WI-FI', isScam: true, cls: 'is-danger' }
];

export class Cyber101ThreatsMinigame {
  constructor() {
    this.lastCiaSig = '';
    this.lastThreatSig = '';
    this.reset();
  }

  reset() {
    this.stage = 1; // 1 = CIA Shield Sorter, 2 = Internet Scams & Public Wi-Fi Deck
    this.ciaIdx = 0;
    this.threatIdx = 0;
    this.lastPillarFlash = null;

    const ciaShuffled = shuffleNoRepeat(
      CYBER101_B_DATA.ciaItems,
      (x) => x.title,
      this.lastCiaSig
    );
    this.lastCiaSig = ciaShuffled.signature;
    this.ciaDeck = ciaShuffled.list.map((item) => ({
      ...item,
      btnOrder: shuffleArray(CIA_BUTTONS)
    }));

    const threatShuffled = shuffleNoRepeat(
      CYBER101_B_DATA.threatCards,
      (x) => x.headline,
      this.lastThreatSig
    );
    this.lastThreatSig = threatShuffled.signature;
    this.threatDeck = threatShuffled.list.map((card) => ({
      ...card,
      btnOrder: shuffleArray(SCAM_BUTTONS)
    }));
  }

  cleanup() {}

  render(host) {
    if (this.stage === 1) this.renderCiaSorter(host);
    else this.renderThreatDeck(host);
  }

  // --- STAGE 1 / 2: CIA TRIAD 3-SHIELD SORTER ---
  renderCiaSorter(host) {
    host.ensureStageGuide('c101_cia');
    const items = this.ciaDeck;
    const cur = items[this.ciaIdx];
    if (!cur) {
      this.stage = 2;
      this.render(host);
      return;
    }

    const pct = Math.round((this.ciaIdx / items.length) * 100);
    const ciaBtnsHtml = cur.btnOrder
      .map(
        (b) =>
          `<button type="button" class="arc-btn is-nav js-cia" data-p="${b.pillar}" style="font-size:9.5px;">${b.label}</button>`
      )
      .join('');

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 1 / 2: THE CIA TRIAD (3 GOLDEN SHIELDS)</span>
        <span>SCENARIO ${this.ciaIdx + 1} / ${items.length}</span>
      </div>
      <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${pct}%"></div></div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap" style="margin-bottom:7px;">
            <canvas class="arc-canvas js-cia-cv" width="380" height="84"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket" style="margin-bottom:0;">
            <div class="mg-ticket-head">
              <span class="mg-code">WHICH SHIELD DOES THIS PROTECT?</span>
              <span class="mg-time">PICK C, I, OR A</span>
            </div>
            <div class="mg-ticket-sum" style="font-size:12px;">${cur.title}</div>
            <div class="mg-ticket-det" style="color:#ffffff;">${cur.desc}</div>
          </div>
        </div>
      </div>
      <div class="arc-pad-row">${ciaBtnsHtml}</div>
    `;
    host.renderNotice();

    const cv = host.bodyEl.querySelector('.js-cia-cv');
    this.drawCiaShields(cv.getContext('2d'), cv.width, cv.height);

    host.bodyEl.querySelectorAll('.js-cia').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = btn.dataset.p;
        if (picked === cur.pillar) {
          soundManager.playSfx('interact');
          this.lastPillarFlash = picked;
          this.ciaIdx += 1;
          if (this.ciaIdx >= items.length) {
            this.stage = 2;
            host.setNotice(
              'CIA Triad mastered! Now spot Phishing, Smishing, Vishing, Scareware, & Unsafe Public Wi-Fi!',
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

  drawCiaShields(ctx, W, H) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#050c19';
    ctx.fillRect(0, 0, W, H);

    const shields = [
      { key: 'C', x: 14, title: 'C: PRIVATE', sub: 'Stop snooping', accent: '#38bdf8' },
      { key: 'I', x: 135, title: 'I: ACCURATE', sub: 'Stop tampering', accent: '#facc15' },
      { key: 'A', x: 256, title: 'A: ONLINE', sub: 'Stop downtime', accent: '#4ade80' }
    ];

    for (const s of shields) {
      const lit = this.lastPillarFlash === s.key;
      ctx.fillStyle = lit ? '#163256' : '#0f172a';
      ctx.fillRect(s.x, 12, 110, 60);
      ctx.strokeStyle = lit ? s.accent : '#2b4c7e';
      ctx.lineWidth = lit ? 2.5 : 1.5;
      ctx.strokeRect(s.x, 12, 110, 60);

      // Pixel shield emblem badge
      ctx.fillStyle = s.accent;
      ctx.fillRect(s.x + 10, 24, 20, 22);
      ctx.fillStyle = '#060d19';
      ctx.font = 'bold 12px "Pixelify Sans", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(s.key, s.x + 20, 39);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 9px "Pixelify Sans", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(s.title, s.x + 36, 35);
      ctx.fillStyle = '#f1f5f9';
      ctx.font = 'bold 7.5px "Pixelify Sans", monospace';
      ctx.fillText(s.sub, s.x + 36, 50);
    }
  }

  // --- STAGE 2 / 2: INTERNET SCAMS & PUBLIC WI-FI SAFETY DECK ---
  renderThreatDeck(host) {
    host.ensureStageGuide('c101_scams');
    const deck = this.threatDeck;
    const card = deck[this.threatIdx];
    if (!card) {
      host.complete(host.getHearts());
      return;
    }

    const pct = Math.round((this.threatIdx / deck.length) * 100);
    const scamBtnsHtml = card.btnOrder
      .map(
        (b) =>
          `<button type="button" class="arc-btn ${b.cls} js-scam-opt" data-scam="${
            b.isScam ? '1' : '0'
          }">${b.label}</button>`
      )
      .join('');

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 2: INTERNET SCAMS &amp; WI-FI SAFETY</span>
        <span>ALERT ${this.threatIdx + 1} / ${deck.length}</span>
      </div>
      <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${pct}%"></div></div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap" style="margin-bottom:7px;">
            <canvas class="arc-canvas js-scam-cv" width="380" height="86"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket" style="margin-bottom:0;">
            <div class="mg-ticket-head">
              <span class="mg-code">${card.channel}</span>
              <span class="mg-time">${card.sender}</span>
            </div>
            <div class="mg-ticket-sum" style="font-size:11.5px;">${card.headline}</div>
            <div class="mg-ticket-det" style="color:#ffffff;">${card.body}</div>
          </div>
        </div>
      </div>
      <div class="arc-pad-row">${scamBtnsHtml}</div>
    `;
    host.renderNotice();

    const cv = host.bodyEl.querySelector('.js-scam-cv');
    this.drawChannelVisual(cv.getContext('2d'), cv.width, cv.height, card);

    const judge = (choseScam) => {
      if (choseScam === card.isScam) {
        soundManager.playSfx('interact');
        this.threatIdx += 1;
        if (this.threatIdx >= deck.length) {
          host.complete(host.getHearts());
        } else {
          host.setNotice(card.okMsg, true);
          host.render();
        }
      } else {
        host.loseHeart(card.wrongHint);
      }
    };

    host.bodyEl.querySelectorAll('.js-scam-opt').forEach((btn) => {
      btn.addEventListener('click', () => judge(btn.dataset.scam === '1'));
    });
  }

  drawChannelVisual(ctx, W, H, card) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#050c19';
    ctx.fillRect(0, 0, W, H);

    // Recessed neutral device screen frame (100% spoiler-free across safe & scam cards!)
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(16, 10, W - 32, H - 20);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(16, 10, W - 32, H - 20);

    // Channel pixel icon badge on left
    const ix = 30;
    const iy = 21;
    ctx.fillStyle = '#13223b';
    ctx.fillRect(ix, iy, 46, 44);
    ctx.strokeStyle = '#2b4c7e';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(ix, iy, 46, 44);

    if (card.channel.includes('WI-FI') || card.channel.includes('PORTAL')) {
      // Pixel Wi-Fi signal bars
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(ix + 10, iy + 28, 6, 8);
      ctx.fillRect(ix + 20, iy + 20, 6, 16);
      ctx.fillRect(ix + 30, iy + 12, 6, 24);
    } else if (card.channel.includes('SMS') || card.channel.includes('CALL')) {
      // Pixel smartphone outline
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(ix + 14, iy + 8, 18, 28);
      ctx.fillStyle = '#060d19';
      ctx.fillRect(ix + 17, iy + 12, 12, 18);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(ix + 21, iy + 32, 4, 2);
    } else {
      // Pixel mail / browser window icon
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(ix + 8, iy + 12, 30, 22);
      ctx.fillStyle = '#060d19';
      ctx.fillRect(ix + 11, iy + 16, 24, 15);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(ix + 14, iy + 21, 18, 3);
    }

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 9px "Pixelify Sans", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`INCOMING // ${card.channel}`, 90, 32);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 11px "Pixelify Sans", monospace';
    ctx.fillText(card.headline.slice(0, 34), 90, 50);
    ctx.fillStyle = '#f1f5f9';
    ctx.font = 'bold 8.5px "Pixelify Sans", monospace';
    ctx.fillText(`FROM: ${card.sender.slice(0, 36)}`, 90, 64);
  }
}
