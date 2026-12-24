// Skippable Pokemon-Style Opening Prologue + Full Cadet ID Customizer
// Cozy childhood-friend backstory leading naturally into Day 1 Morning inside Dorm #04
import {
  SKIN_OPTIONS,
  HAIR_OPTIONS,
  OUTFIT_OPTIONS,
  ACC_OPTIONS,
  buildCustomizedCanvas
} from '../systems/PlayerSpriteFactory.js';
import { getCrushProfile, normalizePlayerName } from '../systems/PlayerProfile.js';
import { soundManager } from '../systems/SoundManager.js';

const MALE_PRESETS = ['Alex', 'Leo', 'Sam', 'Max'];
const FEMALE_PRESETS = ['Aria', 'Maya', 'Luna', 'Zoe'];

const PROLOGUE_CSS = `
.pro-backdrop,
.pro-backdrop * {
  box-sizing: border-box;
}
.pro-backdrop {
  position: fixed;
  inset: 0;
  z-index: 155;
  background: radial-gradient(circle at 50% 20%, #0f1c35 0%, #040810 86%);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 10px 12px;
  font-family: monospace;
  color: #f1f5f9;
}
.pro-backdrop.is-open {
  display: flex;
}
.pro-card {
  width: min(610px, 95vw);
  max-height: 94vh;
  background: #1e293b;
  border: 2px solid #2b4c7e;
  border-radius: 14px;
  padding: 9px 9px 7px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 20px 44px rgba(2, 6, 23, 0.88);
  display: flex;
  flex-direction: column;
}
.pro-screen {
  position: relative;
  background: #060d19;
  border: 2px solid #2b4c7e;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  max-height: calc(94vh - 40px);
}
.pro-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 11px;
  background: #0f172a;
  border-bottom: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.pro-top-left {
  display: flex;
  align-items: center;
  gap: 8px;
}
.pro-dots {
  display: flex;
  gap: 5px;
}
.pro-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.pro-dot.r { background: #ef4444; }
.pro-dot.y { background: #facc15; }
.pro-dot.g { background: #4ade80; }
.pro-step-pill {
  font-size: 9px;
  font-weight: 900;
  color: #060d19;
  background: #facc15;
  border-radius: 99px;
  padding: 2px 8px;
}
.pro-top-title {
  font-size: 11px;
  font-weight: 900;
  color: #38bdf8;
  letter-spacing: 0.6px;
}
.pro-skip-btn {
  font-family: monospace;
  font-size: 9.5px;
  font-weight: 900;
  color: #fde68a;
  background: #13223b;
  border: 1px solid #f59e0b;
  border-radius: 6px;
  padding: 4px 9px;
  cursor: pointer;
}
.pro-body {
  flex: 1;
  min-height: 0;
  padding: 11px 13px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 9px;
  scrollbar-width: thin;
  scrollbar-color: #2b4c7e #060d19;
}
.pro-body::-webkit-scrollbar { width: 6px; }
.pro-body::-webkit-scrollbar-track { background: #060d19; }
.pro-body::-webkit-scrollbar-thumb { background: #2b4c7e; border-radius: 3px; }
.pro-chin {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 8px 0;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1px;
  color: #94a3b8;
  flex-shrink: 0;
}
.pro-led-wrap {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #4ade80;
}
.pro-led {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 7px #4ade80;
}
.pro-stage-box {
  position: relative;
  width: 100%;
  border-radius: 9px;
  border: 2px solid #1e3a5f;
  background: #071022;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.pro-scene-canvas {
  width: 100%;
  height: auto;
  max-height: 164px;
  object-fit: cover;
  display: block;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
.pro-dialog-box {
  background: #0d1930;
  border: 2px solid #2b4c7e;
  box-shadow: inset 0 0 0 1px rgba(56, 189, 248, 0.2);
  border-radius: 8px;
  padding: 9px 11px;
  font-size: 11px;
  line-height: 1.5;
  color: #e2e8f0;
}
.pro-speaker {
  display: inline-block;
  font-size: 9px;
  font-weight: 900;
  color: #facc15;
  letter-spacing: 0.5px;
  margin-bottom: 3px;
}
.pro-sent-bubble {
  align-self: flex-end;
  max-width: 92%;
  background: #2563eb;
  border: 1px solid #60a5fa;
  border-radius: 12px;
  border-bottom-right-radius: 3px;
  padding: 7px 11px;
  font-size: 10.5px;
  line-height: 1.42;
  color: #ffffff;
}
.pro-sent-meta {
  font-size: 8.5px;
  color: #93c5fd;
  margin-bottom: 2px;
  font-weight: 800;
}
/* Cadet ID Registration Grid */
.pro-reg-grid {
  display: grid;
  grid-template-columns: 156px 1fr;
  gap: 11px;
  align-items: start;
}
.pro-id-card {
  position: sticky;
  top: 0;
  background: linear-gradient(160deg, #162a4d 0%, #0a1426 100%);
  border: 2px solid #38bdf8;
  border-radius: 10px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  text-align: center;
}
.pro-id-tag {
  font-size: 8px;
  font-weight: 900;
  color: #4ade80;
  letter-spacing: 0.7px;
}
.pro-id-canvas {
  width: 80px;
  height: 104px;
  border-radius: 7px;
  border: 2px solid #475569;
  background: radial-gradient(circle at 50% 60%, #1e3a5f 0%, #091223 80%);
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
.pro-id-name {
  font-size: 11.5px;
  font-weight: 900;
  color: #f8fafc;
}
.pro-id-sub {
  font-size: 8.5px;
  color: #94a3b8;
}
.pro-form-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.pro-field-lbl {
  font-size: 9px;
  font-weight: 900;
  color: #38bdf8;
  letter-spacing: 0.6px;
  margin-bottom: 4px;
}
.pro-gender-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}
.pro-pick-btn {
  font-family: monospace;
  font-size: 10.5px;
  font-weight: 900;
  color: #cbd5e1;
  background: #0f1c33;
  border: 1px solid #334155;
  border-radius: 6px;
  padding: 7px 8px;
  cursor: pointer;
}
.pro-pick-btn.is-active {
  color: #020617;
  background: #facc15;
  border-color: #fef08a;
}
.pro-skin-row {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.pro-skin-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: monospace;
  font-size: 9px;
  font-weight: 800;
  color: #cbd5e1;
  background: #0f1c33;
  border: 1px solid #334155;
  border-radius: 5px;
  padding: 4px 7px;
  cursor: pointer;
}
.pro-skin-btn.is-active {
  color: #020617;
  background: #facc15;
  border-color: #fef08a;
}
.pro-swatch {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.5);
}
.pro-name-input {
  width: 100%;
  font-family: monospace;
  font-size: 12px;
  font-weight: 800;
  color: #f8fafc;
  background: #071022;
  border: 2px solid #38bdf8;
  border-radius: 6px;
  padding: 7px 9px;
  outline: none;
}
.pro-name-input:focus {
  border-color: #4ade80;
}
.pro-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 5px;
}
.pro-preset-chip {
  font-family: monospace;
  font-size: 9px;
  font-weight: 800;
  color: #93c5fd;
  background: #0f1c33;
  border: 1px solid #2b426a;
  border-radius: 99px;
  padding: 3px 8px;
  cursor: pointer;
}
.pro-preset-chip:hover {
  border-color: #38bdf8;
  color: #ffffff;
}
.pro-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  background: #0b1426;
  border-top: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.pro-btn-sec {
  font-family: monospace;
  font-size: 10.5px;
  font-weight: 900;
  color: #cbd5e1;
  background: #0f172a;
  border: 1px solid #2b4c7e;
  border-radius: 7px;
  padding: 8px 12px;
  cursor: pointer;
}
.pro-btn-go {
  flex: 1;
  font-family: monospace;
  font-size: 11.5px;
  font-weight: 900;
  color: #052e16;
  background: #4ade80;
  border: 2px solid #86efac;
  border-radius: 7px;
  padding: 8px 14px;
  box-shadow: 0 2px 0 0 #060d19;
  cursor: pointer;
}
@media (max-width: 490px) {
  .pro-reg-grid {
    grid-template-columns: 1fr;
  }
  .pro-id-card {
    flex-direction: row;
    text-align: left;
    gap: 10px;
  }
  .pro-id-canvas {
    width: 60px;
    height: 78px;
  }
}
`;

class PrologueOverlay {
  constructor() {
    this.isOpen = false;
    this.initialized = false;
    this.scene = null;
    this.onComplete = null;
    this.step = 0; // 0: welcome, 1: register, 2: childhood, 3: night_text, 4: morning
    this.gender = 'male';
    this.skin = 'default';
    this.hair = 'default';
    this.outfit = 'default';
    this.acc = 'none';
    this.accColor = '#38bdf8';
    this.nameDraft = '';
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('prologue-overlay-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'prologue-overlay-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = PROLOGUE_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'pro-backdrop';
    this.backdrop.innerHTML = `
      <div class="pro-card" role="dialog" aria-modal="true" aria-label="Cyber Academy Prologue">
        <div class="pro-screen">
          <div class="pro-top">
            <div class="pro-top-left">
              <div class="pro-dots">
                <span class="pro-dot r"></span>
                <span class="pro-dot y"></span>
                <span class="pro-dot g"></span>
              </div>
              <span class="pro-step-pill js-step-pill">1 / 5</span>
              <span class="pro-top-title">CYBER ACADEMY // PROLOGUE</span>
            </div>
            <button type="button" class="pro-skip-btn js-skip">SKIP &gt;&gt;</button>
          </div>
          <div class="pro-body js-body"></div>
          <div class="pro-footer js-footer"></div>
        </div>
        <div class="pro-chin">
          <span>CADET ENROLLMENT // DORM #04</span>
          <span class="pro-led-wrap"><span class="pro-led"></span>PWR</span>
        </div>
      </div>
    `;
    document.body.appendChild(this.backdrop);

    this.stepPillEl = this.backdrop.querySelector('.js-step-pill');
    this.skipBtn = this.backdrop.querySelector('.js-skip');
    this.bodyEl = this.backdrop.querySelector('.js-body');
    this.footerEl = this.backdrop.querySelector('.js-footer');

    this.skipBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      // If skipping before registration, jump to Registration so player can set their name/gender (or skip again straight into Dorm!)
      if (this.step === 0) {
        this.step = 1;
        this.render();
      } else {
        this.finish();
      }
    });
  }

  open({ scene, onComplete }) {
    this.init();
    this.scene = scene;
    this.onComplete = onComplete;
    this.step = 0;
    this.gender = 'male';
    this.skin = 'default';
    this.hair = 'default';
    this.outfit = 'default';
    this.acc = 'none';
    this.accColor = '#38bdf8';
    this.nameDraft = '';
    this.isOpen = true;
    this.backdrop.classList.add('is-open');
    soundManager.playPrologueJazz();
    this.render();
  }

  close() {
    this.isOpen = false;
    this.backdrop?.classList.remove('is-open');
    soundManager.stopPrologueJazz();
  }

  buildAppearance() {
    return {
      base: this.gender === 'female' ? 'amelia' : 'player',
      skin: this.skin,
      hair: this.hair,
      outfit: this.outfit,
      acc: this.acc,
      accColor: this.accColor
    };
  }

  finish() {
    const payload = {
      name: normalizePlayerName(this.nameDraft),
      gender: this.gender,
      appearance: this.buildAppearance()
    };
    this.close();
    const cb = this.onComplete;
    this.onComplete = null;
    if (typeof cb === 'function') cb(payload);
  }

  render() {
    this.stepPillEl.textContent = `${this.step + 1} / 5`;
    this.skipBtn.textContent = this.step === 0 ? 'SKIP TO ID >>' : 'SKIP TO DORM >>';

    if (this.step === 0) this.renderWelcome();
    else if (this.step === 1) this.renderRegister();
    else if (this.step === 2) this.renderChildhood();
    else if (this.step === 3) this.renderNightText();
    else this.renderMorning();
  }

  renderWelcome() {
    this.bodyEl.innerHTML = `
      <div class="pro-stage-box">
        <canvas class="pro-scene-canvas js-art" width="260" height="106"></canvas>
      </div>
      <div class="pro-dialog-box">
        <div class="pro-speaker">DEAN VERA // ACADEMY DIRECTOR</div>
        <div>
          "Welcome to <strong>Cyber Academy</strong>! Today begins our annual <strong>Badge Trial</strong>, where new cadets explore campus wings, solve hands-on cybersecurity puzzles, and collect 6 Department Seals to earn their Blue Shield License."
        </div>
      </div>
    `;
    this.footerEl.innerHTML = `
      <button type="button" class="pro-btn-go js-next">NEXT: CREATE CADET ID -&gt;</button>
    `;

    this.drawWelcomeArt(this.bodyEl.querySelector('.js-art'));
    this.footerEl.querySelector('.js-next').addEventListener('click', () => {
      soundManager.playSfx('interact');
      this.step = 1;
      this.render();
    });
  }

  renderRegister() {
    const playerName = normalizePlayerName(this.nameDraft);
    const presets = this.gender === 'female' ? FEMALE_PRESETS : MALE_PRESETS;

    this.bodyEl.innerHTML = `
      <div class="pro-dialog-box" style="padding:7px 10px;">
        <div class="pro-speaker">DEAN VERA</div>
        <div>"Before Orientation starts, let's print your Cadet ID badge! Choose your look and tell me your name."</div>
      </div>
      <div class="pro-reg-grid">
        <div class="pro-id-card">
          <div class="pro-id-tag">CADET ID // DORM #04</div>
          <canvas class="pro-id-canvas js-id-preview" width="80" height="104"></canvas>
          <div>
            <div class="pro-id-name js-id-name">${playerName}</div>
            <div class="pro-id-sub">${this.gender === 'female' ? 'Female Cadet' : 'Male Cadet'}</div>
          </div>
        </div>
        <div class="pro-form-col">
          <div>
            <div class="pro-field-lbl">1. CHARACTER GENDER</div>
            <div class="pro-gender-row">
              <button type="button" class="pro-pick-btn ${this.gender === 'male' ? 'is-active' : ''} js-g-male">MALE</button>
              <button type="button" class="pro-pick-btn ${this.gender === 'female' ? 'is-active' : ''} js-g-female">FEMALE</button>
            </div>
          </div>
          <div>
            <div class="pro-field-lbl">2. SKIN TONE</div>
            <div class="pro-skin-row js-skins"></div>
          </div>
          <div>
            <div class="pro-field-lbl">3. HAIR COLOR</div>
            <div class="pro-skin-row js-hairs"></div>
          </div>
          <div>
            <div class="pro-field-lbl">4. CAMPUS OUTFIT</div>
            <div class="pro-skin-row js-outfits"></div>
          </div>
          <div>
            <div class="pro-field-lbl">5. ACCESSORY</div>
            <div class="pro-skin-row js-accs"></div>
          </div>
          <div>
            <div class="pro-field-lbl">6. YOUR NAME (MAX 12)</div>
            <input
              type="text"
              maxlength="12"
              class="pro-name-input js-name-input"
              placeholder="Type your name (or Cadet)..."
              autocomplete="off"
              spellcheck="false"
            />
            <div class="pro-presets js-presets"></div>
          </div>
        </div>
      </div>
    `;

    this.footerEl.innerHTML = `
      <button type="button" class="pro-btn-sec js-back">&lt;- BACK</button>
      <button type="button" class="pro-btn-go js-confirm">CONFIRM ID &amp; START STORY -&gt;</button>
    `;

    const nameInput = this.bodyEl.querySelector('.js-name-input');
    const idNameEl = this.bodyEl.querySelector('.js-id-name');
    nameInput.value = this.nameDraft;
    nameInput.addEventListener('input', () => {
      this.nameDraft = nameInput.value;
      idNameEl.textContent = normalizePlayerName(this.nameDraft);
    });
    nameInput.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') {
        e.preventDefault();
        soundManager.playSfx('interact');
        this.step = 2;
        this.render();
      }
    });

    this.bodyEl.querySelector('.js-g-male').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.gender = 'male';
      this.render();
    });
    this.bodyEl.querySelector('.js-g-female').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.gender = 'female';
      this.render();
    });

    const makeChipRow = (selector, items, currentId, onPick) => {
      const wrap = this.bodyEl.querySelector(selector);
      for (const item of items) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `pro-skin-btn ${currentId === item.id ? 'is-active' : ''}`;
        btn.innerHTML = `${
          item.swatch ? `<span class="pro-swatch" style="background:${item.swatch}"></span>` : ''
        }<span>${item.label}</span>`;
        btn.addEventListener('click', () => {
          soundManager.playSfx('tap');
          onPick(item);
          wrap.querySelectorAll('.pro-skin-btn').forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          this.drawCadetBadgePreview(this.bodyEl.querySelector('.js-id-preview'));
        });
        wrap.appendChild(btn);
      }
    };

    makeChipRow('.js-skins', SKIN_OPTIONS, this.skin, (item) => {
      this.skin = item.id;
    });
    makeChipRow('.js-hairs', HAIR_OPTIONS, this.hair, (item) => {
      this.hair = item.id;
    });
    makeChipRow('.js-outfits', OUTFIT_OPTIONS, this.outfit, (item) => {
      this.outfit = item.id;
    });
    makeChipRow('.js-accs', ACC_OPTIONS, this.acc, (item) => {
      this.acc = item.id;
      this.accColor = item.color;
    });

    const presetsWrap = this.bodyEl.querySelector('.js-presets');
    for (const p of presets) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pro-preset-chip';
      btn.textContent = p;
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.nameDraft = p;
        nameInput.value = p;
        idNameEl.textContent = p;
      });
      presetsWrap.appendChild(btn);
    }

    this.drawCadetBadgePreview(this.bodyEl.querySelector('.js-id-preview'));

    this.footerEl.querySelector('.js-back').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.step = 0;
      this.render();
    });
    this.footerEl.querySelector('.js-confirm').addEventListener('click', () => {
      soundManager.playSfx('interact');
      this.step = 2;
      this.render();
    });
  }

  renderChildhood() {
    const playerName = normalizePlayerName(this.nameDraft);
    const crush = getCrushProfile(this.gender);

    this.bodyEl.innerHTML = `
      <div class="pro-stage-box">
        <canvas class="pro-scene-canvas js-art" width="260" height="106"></canvas>
      </div>
      <div class="pro-dialog-box">
        <div class="pro-speaker">PROLOGUE // CHILDHOOD FRIEND &amp; UPPERCLASSMAN</div>
        <div>
          You and <strong>${crush.name}</strong> grew up on the same street, tinkering with laptops after school. When <strong>${crush.name}</strong> got into Cyber Academy a year ahead of you, watching your upperclassman shine inspired you, <strong>${playerName}</strong>, to study late every night until you passed the entrance exam too!
        </div>
      </div>
    `;
    this.footerEl.innerHTML = `
      <button type="button" class="pro-btn-sec js-back">&lt;- EDIT ID</button>
      <button type="button" class="pro-btn-go js-next">NEXT -&gt;</button>
    `;

    this.drawChildhoodArt(this.bodyEl.querySelector('.js-art'), crush);

    this.footerEl.querySelector('.js-back').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.step = 1;
      this.render();
    });
    this.footerEl.querySelector('.js-next').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.step = 3;
      this.render();
    });
  }

  renderNightText() {
    const playerName = normalizePlayerName(this.nameDraft);
    const crush = getCrushProfile(this.gender);

    this.bodyEl.innerHTML = `
      <div class="pro-stage-box">
        <canvas class="pro-scene-canvas js-art" width="260" height="92"></canvas>
      </div>
      <div class="pro-dialog-box" style="padding:8px 10px;">
        <div class="pro-speaker">LAST NIGHT // DORM #04</div>
        <div>Right after unpacking your bags, you finally worked up the courage to send ${crush.name} a message before Orientation:</div>
      </div>
      <div class="pro-sent-bubble">
        <div class="pro-sent-meta">${playerName.toUpperCase()} -> ${crush.name.toUpperCase()} (22:48)</div>
        "Hey ${crush.name}! I finally made it to Cyber Academy too! Want to grab iced coffee after Orientation tomorrow? Just the two of us?"
      </div>
      <div style="font-size:10px;color:#94a3b8;text-align:right;">Delivered. You set your phone on the desk and went to sleep...</div>
    `;
    this.footerEl.innerHTML = `
      <button type="button" class="pro-btn-sec js-back">&lt;- BACK</button>
      <button type="button" class="pro-btn-go js-next">NEXT: DAY 1 MORNING -&gt;</button>
    `;

    this.drawNightArt(this.bodyEl.querySelector('.js-art'));

    this.footerEl.querySelector('.js-back').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.step = 2;
      this.render();
    });
    this.footerEl.querySelector('.js-next').addEventListener('click', () => {
      soundManager.playSfx('interact');
      this.step = 4;
      this.render();
    });
  }

  renderMorning() {
    const playerName = normalizePlayerName(this.nameDraft);
    const crush = getCrushProfile(this.gender);

    this.bodyEl.innerHTML = `
      <div class="pro-stage-box">
        <canvas class="pro-scene-canvas js-art" width="260" height="106"></canvas>
      </div>
      <div class="pro-dialog-box" style="border-color:#22c55e;">
        <div class="pro-speaker" style="color:#4ade80;">DAY 1 MORNING // DORM #04</div>
        <div>
          Warm morning sunlight fills Dorm #04! Today is the big Badge Trial, <strong>${playerName}</strong>. Suddenly, your phone buzzes on your <strong>Desk PC</strong>: <strong>1 New Message from ${crush.name}!</strong>
        </div>
      </div>
    `;
    this.footerEl.innerHTML = `
      <button type="button" class="pro-btn-sec js-back">&lt;- BACK</button>
      <button type="button" class="pro-btn-go js-start">WAKE UP IN DORM #04 -&gt;</button>
    `;

    this.drawMorningArt(this.bodyEl.querySelector('.js-art'), crush);

    this.footerEl.querySelector('.js-back').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.step = 3;
      this.render();
    });
    this.footerEl.querySelector('.js-start').addEventListener('click', () => {
      soundManager.playSfx('chime');
      this.finish();
    });
  }

  drawSpriteFront(ctx, texKey, dx, dy, scale = 2) {
    if (!this.scene?.textures?.exists(texKey)) return;
    const src = this.scene.textures.get(texKey).getSourceImage();
    if (!src) return;
    // Row 0 Col 3 (x=48, y=0, 16x32) is the crisp front-facing character frame
    ctx.drawImage(src, 48, 0, 16, 32, dx, dy, 16 * scale, 32 * scale);
  }

  drawCadetBadgePreview(canvas) {
    if (!canvas || !this.scene) return;
    const sheet = buildCustomizedCanvas(this.scene, this.buildAppearance());
    if (!sheet) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Draw front-facing Row 0 Col 3 zoomed 3x (48x96) centered
    ctx.drawImage(sheet, 48, 0, 16, 32, 16, 4, 48, 96);
  }

  drawWelcomeArt(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const W = canvas.width;
    const H = canvas.height;
    // Bright morning sky & sunlit Academy campus
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(0, 0, W, 50);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, 32, W, 28);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(212, 10, 22, 22);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(22, 14, 34, 8);
    ctx.fillRect(30, 8, 18, 6);
    ctx.fillRect(148, 18, 28, 6);
    // Green lawn & Academy archway
    ctx.fillStyle = '#15803d';
    ctx.fillRect(0, 60, W, 46);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(0, 68, W, 38);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(102, 74, 56, 32);
    // Campus Hall silhouette
    ctx.fillStyle = '#475569';
    ctx.fillRect(58, 38, 144, 12);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(64, 34, 132, 6);
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(64, 50, 132, 26);
    ctx.fillStyle = '#0284c7';
    for (let wx = 74; wx <= 174; wx += 22) ctx.fillRect(wx, 56, 10, 10);
    // Dean Vera portrait standing front and center!
    ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
    ctx.fillRect(114, 92, 32, 8);
    this.drawSpriteFront(ctx, 'npc_bob', 114, 34, 2);
  }

  drawChildhoodArt(canvas, crush) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const W = canvas.width;
    const H = canvas.height;
    // Golden sunset neighborhood sky
    ctx.fillStyle = '#fb923c';
    ctx.fillRect(0, 0, W, 44);
    ctx.fillStyle = '#fdba74';
    ctx.fillRect(0, 32, W, 28);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(118, 14, 24, 24);
    // Cozy neighborhood homes
    ctx.fillStyle = '#9a3412';
    ctx.fillRect(16, 32, 56, 14);
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(20, 46, 48, 26);
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(188, 32, 56, 14);
    ctx.fillStyle = '#e0f2fe';
    ctx.fillRect(192, 46, 48, 26);
    // Grass & warm stone sidewalk
    ctx.fillStyle = '#166534';
    ctx.fillRect(0, 72, W, 34);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, 82, W, 16);
    // Both Player (customized!) and Childhood Friend standing together!
    const playerSheet = this.scene ? buildCustomizedCanvas(this.scene, this.buildAppearance()) : null;
    if (playerSheet) {
      ctx.drawImage(playerSheet, 48, 0, 16, 32, 92, 32, 32, 64);
    }
    this.drawSpriteFront(ctx, crush.spriteKey, 136, 32, 2);
  }

  drawNightArt(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const W = canvas.width;
    const H = canvas.height;
    // Starry dorm night wall + window
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 62, W, 30);
    // Window showing starry sky & crescent moon
    ctx.fillStyle = '#020617';
    ctx.fillRect(28, 10, 96, 46);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 10, 96, 46);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(98, 16, 14, 14);
    ctx.fillStyle = '#020617';
    ctx.fillRect(102, 14, 12, 12);
    ctx.fillStyle = '#bae6fd';
    [
      [38, 18],
      [54, 28],
      [74, 16],
      [84, 34],
      [48, 42]
    ].forEach(([sx, sy]) => ctx.fillRect(sx, sy, 2, 2));
    // Glowing smartphone on cozy dorm desk
    ctx.fillStyle = '#78350f';
    ctx.fillRect(148, 56, 86, 28);
    ctx.fillStyle = '#92400e';
    ctx.fillRect(148, 56, 86, 5);
    ctx.fillStyle = '#334155';
    ctx.fillRect(178, 22, 28, 42);
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(181, 26, 22, 34);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(184, 32, 16, 6);
    ctx.fillStyle = '#60a5fa';
    ctx.fillRect(186, 42, 14, 8);
  }

  drawMorningArt(canvas, crush) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const W = canvas.width;
    const H = canvas.height;
    // Bright cozy dorm morning sunrise!
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, W, H);
    // Sunlit window
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(24, 12, 86, 50);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(82, 18, 18, 18);
    ctx.fillStyle = 'rgba(254, 240, 138, 0.16)';
    ctx.fillRect(24, 62, 118, 44);
    // Desk PC + buzzing phone notification badge
    ctx.fillStyle = '#78350f';
    ctx.fillRect(130, 64, 108, 34);
    ctx.fillStyle = '#92400e';
    ctx.fillRect(130, 64, 108, 6);
    // Monitor
    ctx.fillStyle = '#334155';
    ctx.fillRect(144, 30, 44, 32);
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(148, 34, 36, 24);
    // Buzzing phone with glowing notification
    ctx.fillStyle = '#475569';
    ctx.fillRect(202, 42, 20, 28);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(204, 45, 16, 22);
    ctx.fillStyle = crush.accent;
    ctx.fillRect(206, 50, 12, 8);
    // Buzz lines!
    ctx.fillStyle = '#facc15';
    ctx.fillRect(196, 46, 3, 6);
    ctx.fillRect(225, 46, 3, 6);
    ctx.fillRect(194, 56, 3, 6);
    ctx.fillRect(227, 56, 3, 6);
  }
}

export const prologueOverlay = new PrologueOverlay();
