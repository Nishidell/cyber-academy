// Act 3 Trial 3: Prof. Vance's Encryption, Decryption & Padlock Vault
// Integrates Catalog #84 (Caesar Dial) + Catalog #87 (XOR Key Finder)
// + Animated Padlock Vault Live Wire (Symmetric vs. Asymmetric vs. Hybrid TLS) + Root-Cause Crypto Bench!

import { ACT3_CRYPTO_DATA } from '../../data/chapters/act3_crucible.js';
import { soundManager } from '../../systems/SoundManager.js';
import { shuffleArray } from '../../utils/shuffle.js';

const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function decodeCaesar(text, shift) {
  let out = '';
  for (const ch of text) {
    const idx = ALPHA.indexOf(ch);
    if (idx < 0) out += ch;
    else out += ALPHA[(idx - shift + 26) % 26];
  }
  return out;
}

function xorEncodeBytes(str, key) {
  return Array.from(str).map((c) => c.charCodeAt(0) ^ key);
}

function xorDecodeStr(bytes, key) {
  return bytes
    .map((b) => {
      const code = b ^ key;
      return code >= 32 && code <= 126 ? String.fromCharCode(code) : '.';
    })
    .join('');
}

const BENCH_TOOLS = [
  { id: 'hash', label: 'SALTED HASH', role: 'One-Way Password', color: '#c084fc' },
  { id: 'sym', label: 'SYMMETRIC AES', role: 'Fast 1-Key Bulk', color: '#fbbf24' },
  { id: 'asym', label: 'ASYMMETRIC PUB', role: 'Public Padlock', color: '#38bdf8' },
  { id: 'sign', label: 'DIGITAL SIGN', role: 'Private Key Proof', color: '#4ade80' }
];

export class Act3CryptoMinigame {
  constructor() {
    this.reset();
  }

  reset() {
    this.cleanup();
    this.stage = 1; // 1 = #84 Caesar Dial, 2 = #87 XOR Key Finder, 3 = Padlock Vault Wire, 4 = Crypto Bench

    this.caesarPuz = shuffleArray(ACT3_CRYPTO_DATA.caesarPuzzles)[0];
    this.caesarShift = 0;

    this.xorPuz = shuffleArray(ACT3_CRYPTO_DATA.xorPuzzles)[0];
    this.xorBytes = xorEncodeBytes(this.xorPuz.plaintext, this.xorPuz.key);
    this.xorSelectedKey = this.xorPuz.keys[0];

    this.padIdx = 0;
    this.padOptionsCache = ACT3_CRYPTO_DATA.padlockScenarios.map((s) => shuffleArray(s.options));
    this.wireAnim = null; // { t, ok, spyCaught }

    this.benchDeck = shuffleArray(ACT3_CRYPTO_DATA.benchCases);
    this.benchIdx = 0;
    this.benchSolvedIds = new Set();

    this.rafId = null;
    this.advanceTimer = null;
    this.keyHandler = null;
    this.phase = 0;
  }

  cleanup() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.advanceTimer) {
      clearTimeout(this.advanceTimer);
      this.advanceTimer = null;
    }
    if (this.keyHandler) {
      window.removeEventListener('keydown', this.keyHandler);
      this.keyHandler = null;
    }
  }

  render(host) {
    this.cleanup();
    if (this.stage === 1) this.renderCaesarDial(host);
    else if (this.stage === 2) this.renderXorFinder(host);
    else if (this.stage === 3) this.renderPadlockWire(host);
    else this.renderCryptoBench(host);
  }

  // --- STAGE 1: CATALOG #84 CAESAR DIAL (ROTATING CIPHER WHEEL) ---
  renderCaesarDial(host) {
    host.ensureStageGuide('act3_crypto_wheel');
    const decoded = decodeCaesar(this.caesarPuz.ciphertext, this.caesarShift);

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 1 / 4: CAESAR CIPHER WHEEL (#84)</span>
        <span class="font-code js-csr-shift">SHIFT: -${this.caesarShift}</span>
      </div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap">
            <canvas class="arc-canvas js-caesar-cv" width="380" height="148"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket">
            <div class="mg-ticket-kicker" style="color:#fbbf24;">INTERCEPTED CIPHERTEXT</div>
            <div class="font-code" style="font-size:12px;color:#fda4af;letter-spacing:1px;">${this.caesarPuz.ciphertext}</div>
            <div style="margin-top:4px;font-size:9.5px;color:#cbd5e1;">${this.caesarPuz.clue}</div>
          </div>
          <div class="js-caesar-ctrl" style="display:flex;align-items:center;gap:6px;">
            <button type="button" class="arc-btn is-nav js-csr-dec" style="padding:6px 10px;flex:0 0 auto;">-1</button>
            <input type="range" class="js-csr-range" min="0" max="10" value="${this.caesarShift}" style="flex:1;accent-color:#38bdf8;" aria-label="Caesar cipher shift" />
            <button type="button" class="arc-btn is-nav js-csr-inc" style="padding:6px 10px;flex:0 0 auto;">+1</button>
          </div>
          <div class="font-code js-csr-preview" style="background:#071120;border:1.5px solid #38bdf8;border-radius:6px;padding:6px 8px;text-align:center;font-size:12px;color:#7dd3fc;letter-spacing:1.2px;">
            ${decoded}
          </div>
        </div>
      </div>
      <div class="term-actions">
        <button type="button" class="term-btn primary js-csr-lock js-tool-btn">LOCK PLAINTEXT</button>
      </div>
    `;

    const cv = host.bodyEl.querySelector('.js-caesar-cv');
    const ctx = cv.getContext('2d');
    const rangeEl = host.bodyEl.querySelector('.js-csr-range');
    const shiftEl = host.bodyEl.querySelector('.js-csr-shift');
    const prevEl = host.bodyEl.querySelector('.js-csr-preview');

    const setShift = (val) => {
      this.caesarShift = Math.max(0, Math.min(10, Number(val) || 0));
      rangeEl.value = String(this.caesarShift);
      shiftEl.textContent = `SHIFT: -${this.caesarShift}`;
      const text = decodeCaesar(this.caesarPuz.ciphertext, this.caesarShift);
      prevEl.textContent = text;
      const isMatch = text === this.caesarPuz.plaintext;
      prevEl.style.borderColor = isMatch ? '#4ade80' : '#38bdf8';
      prevEl.style.color = isMatch ? '#86efac' : '#7dd3fc';
    };
    setShift(this.caesarShift);

    rangeEl.addEventListener('input', () => setShift(rangeEl.value));
    host.bodyEl.querySelector('.js-csr-dec').addEventListener('click', () => {
      soundManager.playSfx('tap');
      setShift(this.caesarShift - 1);
    });
    host.bodyEl.querySelector('.js-csr-inc').addEventListener('click', () => {
      soundManager.playSfx('tap');
      setShift(this.caesarShift + 1);
    });

    this.keyHandler = (e) => {
      if (e.key === 'ArrowLeft') setShift(this.caesarShift - 1);
      else if (e.key === 'ArrowRight') setShift(this.caesarShift + 1);
    };
    window.addEventListener('keydown', this.keyHandler);

    host.bodyEl.querySelector('.js-csr-lock').addEventListener('click', () => {
      const text = decodeCaesar(this.caesarPuz.ciphertext, this.caesarShift);
      if (text === this.caesarPuz.plaintext) {
        soundManager.playSfx('seal');
        host.setNotice(
          `Decoded "${this.caesarPuz.plaintext}" with Shift -${this.caesarShift}! Encryption is key-reversible. Next: Single-Byte XOR!`,
          true
        );
        this.advanceTimer = setTimeout(() => {
          this.stage = 2;
          host.render();
        }, 900);
      } else {
        host.loseHeart(
          'That text is still scrambled! Turn the Caesar wheel slowly until clear English campus words snap into view!'
        );
      }
    });

    const loop = (ts) => {
      this.phase = ts * 0.004;
      this.drawCaesarWheel(ctx, cv.width, cv.height);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  drawCaesarWheel(ctx, w, h) {
    ctx.fillStyle = '#08101f';
    ctx.fillRect(0, 0, w, h);

    // Left: Rotating Dual-Ring Brass Cipher Wheel
    const cx = 92;
    const cy = h / 2;
    const outerR = 58;
    const innerR = 38;

    ctx.fillStyle = '#111d34';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0c1628';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Show 12 evenly spaced wheel letters (rotating inner ring with caesarShift!)
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const sampleLetters = 'ACEGIKMOQSUW';
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      ctx.fillStyle = '#fde68a';
      ctx.fillText(sampleLetters[i], cx + Math.cos(a) * (outerR - 9), cy + Math.sin(a) * (outerR - 9));

      const rotA = a + (this.caesarShift * Math.PI * 2) / 26;
      ctx.fillStyle = '#7dd3fc';
      ctx.fillText(sampleLetters[i], cx + Math.cos(rotA) * (innerR - 9), cy + Math.sin(rotA) * (innerR - 9));
    }

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 11px monospace';
    ctx.fillText(`-${this.caesarShift}`, cx, cy);

    // Right: Live Cipher <-> Plaintext Console
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    const rx = 172;
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 8.5px monospace';
    ctx.fillText('CIPHERTEXT INPUT:', rx, 34);
    ctx.fillStyle = '#fda4af';
    ctx.font = 'bold 11px monospace';
    ctx.fillText(this.caesarPuz.ciphertext, rx, 52);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 8.5px monospace';
    ctx.fillText(`APPLY KEY (SHIFT -${this.caesarShift})`, rx, 76);

    const decoded = decodeCaesar(this.caesarPuz.ciphertext, this.caesarShift);
    const ok = decoded === this.caesarPuz.plaintext;
    ctx.fillStyle = ok ? 'rgba(34, 197, 94, 0.2)' : '#101d35';
    ctx.strokeStyle = ok ? '#4ade80' : '#38bdf8';
    ctx.lineWidth = 1.8;
    ctx.fillRect(rx - 4, 88, 196, 32);
    ctx.strokeRect(rx - 4, 88, 196, 32);
    ctx.fillStyle = ok ? '#86efac' : '#e0f2fe';
    ctx.font = 'bold 12px monospace';
    ctx.fillText(decoded, rx + 8, 108);
  }

  // --- STAGE 2: CATALOG #87 XOR KEY FINDER ---
  renderXorFinder(host) {
    host.ensureStageGuide('act3_crypto_xor');
    const hexStr = this.xorBytes.map((b) => b.toString(16).toUpperCase().padStart(2, '0')).join(' ');
    const decoded = xorDecodeStr(this.xorBytes, this.xorSelectedKey);

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 4: XOR KEY BREAKER (#87)</span>
        <span class="font-code">KEY: 0x${this.xorSelectedKey.toString(16).toUpperCase()}</span>
      </div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap">
            <canvas class="arc-canvas js-xor-cv" width="380" height="142"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket">
            <div class="mg-ticket-kicker" style="color:#38bdf8;">SYMMETRIC XOR INTERCEPT (HEX)</div>
            <div class="font-code" style="font-size:11px;color:#fda4af;">${hexStr}</div>
            <div style="margin-top:4px;font-size:9.5px;color:#cbd5e1;">${this.xorPuz.clue}</div>
          </div>
          <div class="js-xor-keys" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;">
            ${this.xorPuz.keys
              .map((k) => {
                const label = `0x${k.toString(16).toUpperCase().padStart(2, '0')}`;
                const active = k === this.xorSelectedKey;
                return `<button type="button" class="arc-btn font-code js-xor-key" data-key="${k}" style="padding:8px 4px;background:${
                  active ? '#0284c7' : '#101c33'
                };border-color:${active ? '#7dd3fc' : '#475569'};color:#ffffff;box-shadow:${
                  active ? '0 0 10px rgba(56, 189, 248, 0.55)' : 'none'
                };">${label}</button>`;
              })
              .join('')}
          </div>
        </div>
      </div>
      <div class="term-actions">
        <button type="button" class="term-btn primary js-xor-lock js-tool-btn">LOCK XOR KEY (0x${this.xorSelectedKey.toString(16).toUpperCase().padStart(2, '0')})</button>
      </div>
    `;

    const cv = host.bodyEl.querySelector('.js-xor-cv');
    const ctx = cv.getContext('2d');
    this.drawXorCanvas(ctx, cv.width, cv.height, decoded);

    host.bodyEl.querySelectorAll('.js-xor-key').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.xorSelectedKey = Number(btn.dataset.key);
        host.render();
      });
    });

    host.bodyEl.querySelector('.js-xor-lock').addEventListener('click', () => {
      if (this.xorSelectedKey === this.xorPuz.key) {
        soundManager.playSfx('seal');
        host.setNotice(
          `XOR Key 0x${this.xorPuz.key.toString(16).toUpperCase()} cracked "${this.xorPuz.plaintext}"! Stage 3: Padlock Vault vs. Wi-Fi Spy!`,
          true
        );
        this.advanceTimer = setTimeout(() => {
          this.stage = 3;
          host.render();
        }, 900);
      } else {
        host.loseHeart(
          'That XOR key produces unreadable characters! Tap each hex key chip until a crisp 6-letter English word appears!'
        );
      }
    });
  }

  drawXorCanvas(ctx, w, h, decoded) {
    ctx.fillStyle = '#08101f';
    ctx.fillRect(0, 0, w, h);

    const ok = decoded === this.xorPuz.plaintext;
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 9px monospace';
    ctx.fillText('BYTE-BY-BYTE XOR TRANSFORM: CIPHER ^ KEY = ASCII', 14, 18);

    const startX = 24;
    const stepX = 56;
    for (let i = 0; i < this.xorBytes.length; i += 1) {
      const x = startX + i * stepX;
      const hex = this.xorBytes[i].toString(16).toUpperCase().padStart(2, '0');
      const ch = decoded[i] || '.';

      // Cipher byte box
      ctx.fillStyle = '#1e1b4b';
      ctx.strokeStyle = '#818cf8';
      ctx.lineWidth = 1.4;
      ctx.fillRect(x, 28, 44, 24);
      ctx.strokeRect(x, 28, 44, 24);
      ctx.fillStyle = '#e0e7ff';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(hex, x + 22, 44);

      // XOR operator
      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 8.5px monospace';
      ctx.fillText(`^ ${this.xorSelectedKey.toString(16).toUpperCase().padStart(2, '0')}`, x + 22, 68);

      // Output ASCII box
      ctx.fillStyle = ok ? 'rgba(34, 197, 94, 0.22)' : '#101d35';
      ctx.strokeStyle = ok ? '#4ade80' : '#38bdf8';
      ctx.lineWidth = ok ? 2 : 1.4;
      ctx.fillRect(x, 78, 44, 32);
      ctx.strokeRect(x, 78, 44, 32);
      ctx.fillStyle = ok ? '#86efac' : '#f8fafc';
      ctx.font = 'bold 14px monospace';
      ctx.fillText(ch, x + 22, 99);
    }

    ctx.fillStyle = ok ? '#4ade80' : '#94a3b8';
    ctx.font = 'bold 9.5px monospace';
    ctx.fillText(ok ? `PLAINTEXT VERIFIED: "${decoded}"` : 'TRY ANOTHER HEX KEY CHIP', w / 2, h - 10);
    ctx.textAlign = 'left';
  }

  // --- STAGE 3: PADLOCK VAULT LIVE WIRE (SYMMETRIC VS ASYMMETRIC VS HYBRID) ---
  renderPadlockWire(host) {
    host.ensureStageGuide('act3_crypto_padlock');
    const scen = ACT3_CRYPTO_DATA.padlockScenarios[this.padIdx];
    const opts = this.padOptionsCache[this.padIdx] || scen.options;

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 3 / 4: PADLOCK VAULT WIRE</span>
        <span>${scen.title}</span>
      </div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap">
            <canvas class="arc-canvas js-padlock-cv" width="380" height="148"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket">
            <div class="mg-ticket-kicker" style="color:#38bdf8;">PUBLIC PADLOCK ANALOGY</div>
            <div class="mg-ticket-body">${scen.prompt}</div>
          </div>
          <div class="js-pad-opts" style="display:flex;flex-direction:column;gap:5px;">
            ${opts
              .map(
                (o) => `
              <button type="button" class="arc-btn js-pad-btn js-tool-btn" data-id="${o.id}" style="font-size:10px;padding:7px 9px;text-align:left;background:#101c33;border-color:#38bdf8;color:#ffffff;" ${this.wireAnim ? 'disabled' : ''}>
                > ${o.label}
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
      <div class="term-actions">
        <span style="font-size:9.5px;color:#cbd5e1;font-weight:700;">
          Public Key locks | Private Key unlocks | CA Certificate proves server identity
        </span>
      </div>
    `;

    const cv = host.bodyEl.querySelector('.js-padlock-cv');
    const ctx = cv.getContext('2d');

    host.bodyEl.querySelectorAll('.js-pad-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (this.wireAnim) return;
        const ok = btn.dataset.id === scen.correctId;
        soundManager.playSfx(ok ? 'interact' : 'error');
        this.wireAnim = { t: 0, ok };

        if (ok) {
          this.advanceTimer = setTimeout(() => {
            this.wireAnim = null;
            this.padIdx += 1;
            if (this.padIdx >= ACT3_CRYPTO_DATA.padlockScenarios.length) {
              soundManager.playSfx('seal');
              host.setNotice(
                'All 4 Padlock & TLS Certificate transfers secured past the Wi-Fi spy! Final Stage: Vance\'s Crypto Bench!',
                true
              );
              this.stage = 4;
              host.render();
            } else {
              host.setNotice(scen.okMsg, true);
              host.render();
            }
          }, 900);
        } else {
          this.advanceTimer = setTimeout(() => {
            this.wireAnim = null;
            host.loseHeart(scen.wrongHint);
          }, 680);
        }
      });
    });

    let last = performance.now();
    const loop = (ts) => {
      const dt = Math.min(0.05, (ts - last) / 1000);
      last = ts;
      this.phase = ts * 0.005;
      if (this.wireAnim) {
        this.wireAnim.t = Math.min(1, this.wireAnim.t + dt * 1.45);
      }
      this.drawPadlockCanvas(ctx, cv.width, cv.height);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  drawPadlockCanvas(ctx, w, h) {
    ctx.fillStyle = '#08111f';
    ctx.fillRect(0, 0, w, h);

    // Wire between YOUR DESK (left) and PROF. VANCE (right)
    const wireY = 92;
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(64, wireY);
    ctx.lineTo(w - 64, wireY);
    ctx.stroke();

    // Animated data shimmer along wire
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.setLineDash([6, 8]);
    ctx.lineDashOffset = -this.phase * 14;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(64, wireY);
    ctx.lineTo(w - 64, wireY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Left Desk: YOU
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.fillRect(14, 62, 56, 56);
    ctx.strokeRect(14, 62, 56, 56);
    ctx.fillStyle = '#7dd3fc';
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('YOU', 42, 86);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 7.5px monospace';
    ctx.fillText('SENDER', 42, 100);

    // Right Desk: PROF. VANCE
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#4ade80';
    ctx.fillRect(w - 70, 62, 56, 56);
    ctx.strokeRect(w - 70, 62, 56, 56);
    ctx.fillStyle = '#86efac';
    ctx.font = 'bold 9px monospace';
    ctx.fillText('VANCE', w - 42, 86);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 7.5px monospace';
    ctx.fillText('PRIV KEY', w - 42, 100);

    // Center Wi-Fi Eavesdropper Spy
    const spyX = w / 2;
    const spyY = 34 + Math.sin(this.phase * 1.4) * 2.5;
    ctx.fillStyle = '#3b0712';
    ctx.strokeStyle = '#fb7185';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(spyX - 44, spyY - 14, 88, 28, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fda4af';
    ctx.font = 'bold 8.5px monospace';
    ctx.fillText('WI-FI SPY', spyX, spyY - 1);
    ctx.fillStyle = '#fb7185';
    ctx.font = 'bold 7.5px monospace';
    ctx.fillText('SNIFFING WIRE!', spyX, spyY + 9);

    // Dashed spy listening beam
    ctx.strokeStyle = 'rgba(251, 113, 133, 0.45)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(spyX, spyY + 14);
    ctx.lineTo(spyX, wireY - 6);
    ctx.stroke();
    ctx.setLineDash([]);

    // Moving Lockbox on wire during animation
    const boxT = this.wireAnim ? this.wireAnim.t : 0.08;
    const boxX = 84 + boxT * (w - 168);
    const boxCol = this.wireAnim ? (this.wireAnim.ok ? '#4ade80' : '#fb7185') : '#fbbf24';
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = boxCol;
    ctx.lineWidth = 2.2;
    ctx.fillRect(boxX - 18, wireY - 14, 36, 28);
    ctx.strokeRect(boxX - 18, wireY - 14, 36, 28);
    ctx.fillStyle = boxCol;
    ctx.font = 'bold 8px monospace';
    ctx.fillText('LOCK', boxX, wireY + 3);

    if (this.wireAnim && this.wireAnim.t > 0.45) {
      ctx.fillStyle = this.wireAnim.ok ? '#4ade80' : '#fb7185';
      ctx.font = 'bold 9.5px monospace';
      ctx.fillText(
        this.wireAnim.ok ? 'SPY BLOCKED -> VANCE UNLOCKED!' : 'SPY COPIED KEY / BLOCKED!',
        w / 2,
        h - 10
      );
    }
    ctx.textAlign = 'left';
  }

  // --- STAGE 4: VANCE'S ROOT-CAUSE CRYPTO BENCH ---
  renderCryptoBench(host) {
    host.ensureStageGuide('act3_crypto_bench');
    const cur = this.benchDeck[this.benchIdx];

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 4 / 4: CRYPTO SECURITY BENCH</span>
        <span>CASE ${this.benchIdx + 1} / ${this.benchDeck.length}</span>
      </div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap">
            <canvas class="arc-canvas js-bench-cv" width="380" height="136" style="cursor:pointer;"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket">
            <div class="mg-ticket-kicker" style="color:#4ade80;">CIA + ACCOUNTABILITY BENCH: ${cur.title}</div>
            <div class="mg-ticket-body">${cur.detail}</div>
            <div style="margin-top:4px;font-size:9.5px;color:#7dd3fc;">Tap the matching tool bay on the bench (or buttons below)!</div>
          </div>
        </div>
      </div>
      <div class="term-actions" style="flex-wrap:wrap;gap:5px;">
        ${BENCH_TOOLS.map(
          (t) => `
          <button type="button" class="arc-btn js-bench-pick js-tool-btn" data-tool="${t.id}" style="padding:6px 9px;font-size:9.2px;background:#101c33;color:#ffffff;border-color:${t.color};">
            ${t.label}
          </button>
        `
        ).join('')}
      </div>
    `;

    const cv = host.bodyEl.querySelector('.js-bench-cv');
    const ctx = cv.getContext('2d');
    this.drawBenchCanvas(ctx, cv.width, cv.height);

    const handlePick = (toolId) => {
      if (toolId === cur.answer) {
        soundManager.playSfx('interact');
        this.benchSolvedIds.add(toolId);
        this.benchIdx += 1;
        if (this.benchIdx >= this.benchDeck.length) {
          this.cleanup();
          host.complete(host.getHearts());
        } else {
          host.setNotice(cur.okMsg, true);
          host.render();
        }
      } else {
        host.loseHeart(cur.wrongHint);
      }
    };

    cv.addEventListener('click', (e) => {
      const rect = cv.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * cv.width;
      const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * cv.height;
      const col = x < cv.width / 2 ? 0 : 1;
      const row = y < cv.height / 2 ? 0 : 1;
      const idx = row * 2 + col;
      if (BENCH_TOOLS[idx]) handlePick(BENCH_TOOLS[idx].id);
    });

    host.bodyEl.querySelectorAll('.js-bench-pick').forEach((btn) => {
      btn.addEventListener('click', () => handlePick(btn.dataset.tool));
    });
  }

  drawBenchCanvas(ctx, w, h) {
    ctx.fillStyle = '#08101f';
    ctx.fillRect(0, 0, w, h);

    const cardW = 174;
    const cardH = 54;
    const padX = 12;
    const padY = 10;

    BENCH_TOOLS.forEach((t, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = padX + col * (cardW + 8);
      const y = padY + row * (cardH + 8);
      const solved = this.benchSolvedIds.has(t.id);

      ctx.fillStyle = solved ? 'rgba(34, 197, 94, 0.2)' : '#101c33';
      ctx.fillRect(x, y, cardW, cardH);
      ctx.strokeStyle = solved ? '#4ade80' : t.color;
      ctx.lineWidth = solved ? 2.2 : 1.5;
      ctx.strokeRect(x, y, cardW, cardH);

      ctx.fillStyle = t.color;
      ctx.font = 'bold 10px monospace';
      ctx.fillText(t.label, x + 10, y + 22);

      ctx.fillStyle = '#cbd5e1';
      ctx.font = 'bold 8.5px monospace';
      ctx.fillText(t.role, x + 10, y + 38);

      if (solved) {
        ctx.fillStyle = '#4ade80';
        ctx.textAlign = 'right';
        ctx.fillText('OK', x + cardW - 10, y + 22);
        ctx.textAlign = 'left';
      }
    });
  }
}
