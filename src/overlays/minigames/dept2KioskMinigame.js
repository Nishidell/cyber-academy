// Dept 2 (Part 1) Minigame: Spot-the-Phish Interactive Magnifier (Tap 3 hidden traps across Browser & HTML Source)
import { soundManager } from '../../systems/SoundManager.js';

const BROWSER_ITEMS = [
  {
    id: 'url_typo',
    isTrap: true,
    zone: 'browser',
    badge: 'NOT SECURE',
    text: 'http://cyber-acaderny.local/free-coffee',
    caughtMsg: 'TRAP 1/3 CAUGHT! Lookalike "acaderny" ("r"+"n" mimicking "m") + plain HTTP!'
  },
  {
    id: 'safe_header',
    isTrap: false,
    zone: 'browser',
    text: 'CYBER CAFE PROMO - FREE ICED LATTE FOR FIRST 5 CADETS! (00:59 LEFT)',
    wrongHint: 'Urgent banners are a hint to be cautious, but tap the actual PROOF in the URL bar or HTML Source!'
  },
  {
    id: 'safe_footer',
    isTrap: false,
    zone: 'browser',
    text: 'AcademyBrowser v4.2 - Campus Self-Order Kiosk Mode',
    wrongHint: 'That is just the normal browser footer label. Check the address bar URL or switch to HTML SOURCE!'
  }
];

const SOURCE_ITEMS = [
  {
    id: 'src_doc',
    ln: '01-05',
    isTrap: false,
    code: '<!DOCTYPE html> <html lang="en"> <meta charset="UTF-8" />',
    wrongHint: 'Standard HTML5 document headers are completely normal and safe!'
  },
  {
    id: 'src_inputs',
    ln: '06-08',
    isTrap: false,
    code: '<input name="cadet_user" /> <input name="cadet_pass" type="password" />',
    wrongHint: 'Legit login pages have username/password inputs too! Check WHERE the <form action> sends them!'
  },
  {
    id: 'steal_form',
    ln: '09',
    isTrap: true,
    code: '<form action="http://192.168.55.99/steal-creds" method="POST">',
    caughtMsg: 'TRAP CAUGHT! The form silently POSTs Academy passwords to rogue IP 192.168.55.99/steal-creds!'
  },
  {
    id: 'hidden_comment',
    ln: '14',
    isTrap: true,
    code: '<!-- PHANTOM PACKET NOTE: staging config & clue at /opt/cafe-kiosk/.secret_menu -->',
    caughtMsg: 'CLUE CAUGHT! Hidden HTML comment leaks the Linux path: /opt/cafe-kiosk/.secret_menu!'
  },
  {
    id: 'src_close',
    ln: '15-16',
    isTrap: false,
    code: '</body> </html>',
    wrongHint: 'Closing </body> and </html> tags are standard on every webpage!'
  }
];

export class Dept2KioskMinigame {
  constructor() {
    this.reset();
  }

  reset() {
    this.view = 'browser'; // 'browser' | 'source'
    this.caught = new Set();
  }

  render(host) {
    host.ensureStageGuide('dept2_kiosk');
    const browserLeft = this.caught.has('url_typo') ? 0 : 1;
    const sourceLeft =
      (this.caught.has('steal_form') ? 0 : 1) + (this.caught.has('hidden_comment') ? 0 : 1);
    const pulseBrowserTab = this.view !== 'browser' && browserLeft > 0;
    const pulseSourceTab = this.view !== 'source' && sourceLeft > 0 && browserLeft === 0;

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>SPOT-THE-PHISH MAGNIFIER</span>
        <span>TRAPS FOUND: ${this.caught.size} / 3</span>
      </div>
      <div class="mg-progress-track">
        <div class="mg-progress-fill" style="width:${Math.round((this.caught.size / 3) * 100)}%"></div>
      </div>
      <div class="mg-subtabs">
        <button type="button" class="term-chip ${this.view === 'browser' ? 'is-active' : ''} ${
          pulseBrowserTab ? 'mg-tap-cue' : ''
        } js-vb">
          BROWSER VIEW (${browserLeft} left)${pulseBrowserTab ? '<span class="mg-tap-pill">TAP</span>' : ''}
        </button>
        <button type="button" class="term-chip ${this.view === 'source' ? 'is-active' : ''} ${
          pulseSourceTab ? 'mg-tap-cue' : ''
        } js-vs">
          HTML SOURCE (${sourceLeft} left)${pulseSourceTab ? '<span class="mg-tap-pill">TAP</span>' : ''}
        </button>
      </div>
      <div class="mg-scan-area"></div>
    `;

    host.bodyEl.querySelector('.js-vb').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.view = 'browser';
      host.render();
    });
    host.bodyEl.querySelector('.js-vs').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.view = 'source';
      host.render();
    });

    const scanArea = host.bodyEl.querySelector('.mg-scan-area');

    if (this.view === 'browser') {
      const hint = document.createElement('div');
      hint.className = 'term-banner';
      hint.textContent =
        'Tap directly on the phishing evidence inside this browser screen (watch out for harmless decoys!):';
      scanArea.appendChild(hint);

      for (const item of BROWSER_ITEMS) {
        const isFound = this.caught.has(item.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `mg-scan-btn ${isFound ? 'is-caught' : ''}`;
        btn.disabled = isFound;
        btn.innerHTML = `
          ${item.badge ? `<span class="browser-badge is-danger">${item.badge}</span>` : ''}
          <span style="flex:1">${item.text}</span>
          ${isFound ? '<span class="mg-caught-tag">[TRAPPED!]</span>' : '<span style="font-size:8.5px;color:#64748b;flex-shrink:0;">[TAP?]</span>'}
        `;
        btn.addEventListener('click', () => this.handleTap(host, item));
        scanArea.appendChild(btn);
      }
    } else {
      const hint = document.createElement('div');
      hint.className = 'term-banner';
      hint.textContent =
        'Inspect index.html below and tap the 2 dangerous/clue lines (form target + leaked comment):';
      scanArea.appendChild(hint);

      for (const item of SOURCE_ITEMS) {
        const isFound = this.caught.has(item.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `mg-scan-btn is-code ${isFound ? 'is-caught' : ''}`;
        btn.disabled = isFound;
        btn.innerHTML = `
          <span class="source-ln">${item.ln}</span>
          <span class="mg-code-txt"></span>
          ${isFound ? '<span class="mg-caught-tag">[TRAPPED!]</span>' : '<span style="font-size:8.5px;color:#64748b;flex-shrink:0;">[TAP?]</span>'}
        `;
        btn.querySelector('.mg-code-txt').textContent = item.code;
        btn.addEventListener('click', () => this.handleTap(host, item));
        scanArea.appendChild(btn);
      }
    }

    host.renderNotice();
  }

  handleTap(host, item) {
    if (this.caught.has(item.id)) return;
    if (item.isTrap) {
      soundManager.playSfx('interact');
      this.caught.add(item.id);
      if (this.caught.size >= 3) {
        host.complete(host.getHearts());
      } else {
        // Automatically nudge player to HTML Source once Browser trap is caught
        if (item.id === 'url_typo') {
          this.view = 'source';
        }
        host.setNotice(item.caughtMsg, true);
        host.render();
      }
    } else {
      host.loseHeart(item.wrongHint);
    }
  }
}
