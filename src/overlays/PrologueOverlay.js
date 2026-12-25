// Skippable Full-Screen Cinematic Opening Prologue + Compact Cadet ID Customizer
// Full-viewport 16:9 pixel-art story scenes + Pokemon-style bottom dialogue with typing animation!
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
const TYPE_CHAR_MS = 22;

const PROLOGUE_CSS = `
.pro-backdrop,
.pro-backdrop * {
  box-sizing: border-box;
}
.pro-backdrop {
  position: fixed;
  inset: 0;
  z-index: 155;
  background: #040810;
  display: none;
  font-family: var(--font-pixel);
  color: #ffffff;
  overflow: hidden;
  user-select: none;
}
.pro-backdrop.is-open {
  display: block;
}
/* --- FULL-SCREEN STORY CINEMA MODE (Steps 0, 2, 3, 4) --- */
.pro-cinema {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  cursor: pointer;
}
.pro-full-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
.pro-cinema-vignette {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    to bottom,
    rgba(4, 8, 16, 0.42) 0%,
    rgba(4, 8, 16, 0) 24%,
    rgba(4, 8, 16, 0.08) 62%,
    rgba(4, 8, 16, 0.84) 100%
  );
}
.pro-hud-top {
  position: absolute;
  top: 10px;
  left: 12px;
  right: 12px;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: none;
}
.pro-hud-top > * {
  pointer-events: auto;
}
.pro-step-pill {
  font-size: 10px;
  font-weight: 900;
  color: #060d19;
  background: #facc15;
  border: 1.5px solid #060d19;
  border-radius: 99px;
  padding: 3px 10px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.55);
}
.pro-skip-btn {
  font-family: var(--font-pixel);
  font-size: 10px;
  font-weight: 900;
  color: #fde68a;
  background: rgba(6, 13, 25, 0.82);
  border: 1.5px solid #f59e0b;
  border-radius: 7px;
  padding: 5px 11px;
  cursor: pointer;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.55);
}
.pro-skip-btn:hover {
  background: rgba(19, 34, 59, 0.96);
}
/* Mobile Device Chat Frame on Step 3 (Last Night - Beat 4 of 5) */
.pro-phone-stage {
  position: absolute;
  top: 44px;
  right: clamp(14px, 5vw, 56px);
  bottom: 136px;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  pointer-events: none;
}
.pro-phone-device {
  width: min(334px, 84vw);
  max-height: 100%;
  background: linear-gradient(165deg, #1e293b 0%, #0b1120 100%);
  border: 2.5px solid #64748b;
  border-radius: 22px;
  padding: 7px;
  display: flex;
  flex-direction: column;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.16),
    0 14px 36px rgba(2, 6, 23, 0.88),
    0 0 26px rgba(56, 189, 248, 0.22);
}
.pro-phone-screen {
  background: #071020;
  border: 1.5px solid #2b4c7e;
  border-radius: 15px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.pro-phone-status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 11px 3px;
  background: #0b1528;
  font-family: var(--font-code);
  font-size: 9px;
  font-weight: 700;
  color: #cbd5e1;
  position: relative;
}
.pro-phone-notch {
  width: 44px;
  height: 5px;
  border-radius: 99px;
  background: #020617;
  border: 1px solid #334155;
}
.pro-phone-signals {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.pro-phone-bat {
  display: inline-flex;
  align-items: center;
  width: 18px;
  height: 9px;
  padding: 1px;
  border: 1px solid #94a3b8;
  border-radius: 2px;
}
.pro-phone-bat-fill {
  width: 80%;
  height: 100%;
  background: #4ade80;
  border-radius: 1px;
}
.pro-phone-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  background: #0f1b33;
  border-top: 1px solid #1e293b;
  border-bottom: 1.5px solid #2b4c7e;
}
.pro-phone-back {
  font-family: var(--font-code);
  font-size: 12px;
  font-weight: 700;
  color: #38bdf8;
}
.pro-phone-avatar {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-pixel-head);
  font-size: 11px;
  font-weight: 700;
  color: #060d19;
  border: 2px solid #ffffff;
  flex-shrink: 0;
}
.pro-phone-contact {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
  min-width: 0;
}
.pro-phone-name {
  font-family: var(--font-pixel-head);
  font-size: 10.5px;
  font-weight: 700;
  color: #ffffff;
}
.pro-phone-handle {
  font-family: var(--font-code);
  font-size: 8.5px;
  color: #93c5fd;
}
.pro-phone-app-tag {
  margin-left: auto;
  font-family: var(--font-code);
  font-size: 8px;
  font-weight: 700;
  color: #4ade80;
  background: rgba(6, 78, 59, 0.55);
  border: 1px solid #22c55e;
  border-radius: 99px;
  padding: 1px 6px;
}
.pro-phone-chat {
  padding: 8px 9px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  background: linear-gradient(180deg, #060d19 0%, #091326 100%);
}
.pro-chat-divider {
  align-self: center;
  font-family: var(--font-code);
  font-size: 8.5px;
  font-weight: 700;
  letter-spacing: 0.4px;
  color: #cbd5e1;
  background: #13223b;
  border: 1px solid #334155;
  border-radius: 99px;
  padding: 2px 9px;
}
.pro-chat-divider.is-now {
  color: #e0f2fe;
  background: #0c4a6e;
  border-color: #38bdf8;
}
.pro-chat-msg {
  max-width: 88%;
  padding: 6px 9px;
  border-radius: 10px;
  font-family: var(--font-pixel);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: 0.2px;
  color: #ffffff;
  text-shadow: 1px 1px 0 rgba(2, 6, 23, 0.72);
}
.pro-chat-msg.is-old-in {
  align-self: flex-start;
  background: #1a2942;
  border: 1.5px solid #475569;
  border-bottom-left-radius: 3px;
  color: #e2e8f0;
}
.pro-chat-msg.is-old-out {
  align-self: flex-end;
  background: #16335b;
  border: 1.5px solid #3b82f6;
  border-bottom-right-radius: 3px;
  color: #e0f2fe;
}
@keyframes proMsgPop {
  0% { opacity: 0.25; transform: translateY(6px) scale(0.97); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
.pro-chat-msg.is-new-out {
  align-self: flex-end;
  background: #2563eb;
  border: 2px solid #93c5fd;
  border-bottom-right-radius: 3px;
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(37, 99, 235, 0.48);
  animation: proMsgPop 0.36s ease-out both;
}
.pro-chat-meta {
  margin-top: 2px;
  font-family: var(--font-code);
  font-size: 8px;
  font-weight: 700;
  color: #94a3b8;
  text-align: right;
}
.pro-chat-msg.is-old-in .pro-chat-meta {
  text-align: left;
  color: #93c5fd;
}
.pro-chat-msg.is-new-out .pro-chat-meta {
  color: #dbeafe;
}
.pro-phone-composer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 5px 8px;
  background: #0b1528;
  border-top: 1px solid #1e293b;
}
.pro-phone-input-mock {
  flex: 1;
  font-family: var(--font-pixel);
  font-size: 10px;
  color: #94a3b8;
  background: #060d19;
  border: 1px solid #2b4c7e;
  border-radius: 99px;
  padding: 3px 9px;
}
.pro-phone-send-mock {
  font-family: var(--font-pixel-head);
  font-size: 8.5px;
  font-weight: 700;
  color: #060d19;
  background: #38bdf8;
  border-radius: 99px;
  padding: 3px 8px;
}
.pro-phone-homebar {
  width: 58px;
  height: 3.5px;
  margin: 5px auto 1px;
  border-radius: 99px;
  background: #475569;
}
/* Pokemon-Style Bottom Dialogue Box matching WorldScene DialogueBox */
.pro-dlg-wrap {
  position: absolute;
  left: 50%;
  bottom: 12px;
  transform: translateX(-50%);
  z-index: 6;
  width: min(680px, 94vw);
}
.pro-dlg-frame {
  position: relative;
  background: rgba(6, 13, 25, 0.96);
  border: 2px solid #38bdf8;
  border-radius: 9px;
  padding: 15px 15px 10px;
  box-shadow:
    0 0 0 3px rgba(30, 41, 59, 0.92),
    0 12px 30px rgba(0, 0, 0, 0.85);
}
.pro-dlg-speaker {
  position: absolute;
  top: -11px;
  left: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #0f172a;
  border: 1.5px solid #38bdf8;
  border-radius: 5px;
  padding: 2px 9px;
  font-family: var(--font-pixel-head);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.4px;
  color: #38bdf8;
}
.pro-dlg-dot {
  width: 6px;
  height: 6px;
  background: #38bdf8;
  display: inline-block;
}
.pro-dlg-text {
  min-height: 46px;
  font-family: var(--font-pixel);
  font-size: clamp(16px, 2.5vw, 19px);
  font-weight: 500;
  line-height: 1.42;
  letter-spacing: 0.35px;
  color: #ffffff;
  text-shadow: 1.5px 1.5px 0 rgba(2, 6, 23, 0.92);
  white-space: pre-wrap;
}
.pro-dlg-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 6px;
  gap: 8px;
}
.pro-dlg-back {
  font-family: var(--font-pixel);
  font-size: 9.5px;
  font-weight: 900;
  color: #f1f5f9;
  background: #0f172a;
  border: 1px solid #2b4c7e;
  border-radius: 5px;
  padding: 3px 8px;
  cursor: pointer;
}
.pro-dlg-back:hover {
  color: #f8fafc;
  border-color: #38bdf8;
}
.pro-dlg-prompt {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  font-weight: 900;
  color: #facc15;
  letter-spacing: 0.5px;
}
@keyframes proBlink {
  0%, 100% { opacity: 1; transform: translateY(0); }
  50% { opacity: 0.25; transform: translateY(2px); }
}
.pro-dlg-chev {
  display: inline-block;
  animation: proBlink 0.75s ease-in-out infinite;
}
/* --- FULL-BLEED COMPACT CADET ID REGISTRATION (Step 1) --- */
.pro-reg-shell {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: radial-gradient(circle at 30% 20%, #122444 0%, #050b16 86%);
}
.pro-reg-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 14px;
  background: rgba(15, 23, 42, 0.94);
  border-bottom: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.pro-reg-title {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 11px;
  font-weight: 900;
  color: #38bdf8;
  letter-spacing: 0.7px;
}
.pro-reg-main {
  flex: 1;
  min-height: 0;
  width: min(760px, 98vw);
  margin: 0 auto;
  padding: 9px 12px;
  display: grid;
  grid-template-columns: 186px 1fr;
  gap: 12px;
  align-items: stretch;
  overflow: hidden;
}
.pro-id-col {
  background: linear-gradient(160deg, #162a4d 0%, #0a1426 100%);
  border: 2px solid #38bdf8;
  border-radius: 10px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 5px;
  text-align: center;
}
.pro-id-tag {
  font-size: 8.5px;
  font-weight: 900;
  color: #4ade80;
  letter-spacing: 0.7px;
}
.pro-id-canvas {
  width: 72px;
  height: 92px;
  border-radius: 7px;
  border: 2px solid #475569;
  background: radial-gradient(circle at 50% 60%, #1e3a5f 0%, #091223 80%);
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
.pro-id-name {
  font-size: 12px;
  font-weight: 900;
  color: #f8fafc;
}
.pro-id-sub {
  font-size: 8.5px;
  color: #f1f5f9;
}
.pro-name-input {
  width: 100%;
  font-family: var(--font-pixel);
  font-size: 11px;
  font-weight: 800;
  color: #f8fafc;
  background: #071022;
  border: 2px solid #38bdf8;
  border-radius: 6px;
  padding: 5px 7px;
  outline: none;
}
.pro-name-input:focus {
  border-color: #4ade80;
}
.pro-presets {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px;
}
.pro-preset-chip {
  font-family: var(--font-pixel);
  font-size: 8.5px;
  font-weight: 800;
  color: #93c5fd;
  background: #0f1c33;
  border: 1px solid #2b426a;
  border-radius: 99px;
  padding: 2px 7px;
  cursor: pointer;
}
.pro-preset-chip:hover {
  border-color: #38bdf8;
  color: #ffffff;
}
.pro-form-col {
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding-right: 4px;
  scrollbar-width: thin;
  scrollbar-color: #2b4c7e #060d19;
}
.pro-field-lbl {
  font-size: 9px;
  font-weight: 900;
  color: #38bdf8;
  letter-spacing: 0.6px;
  margin-bottom: 3px;
}
.pro-gender-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}
.pro-pick-btn {
  font-family: var(--font-pixel);
  font-size: 10px;
  font-weight: 900;
  color: #ffffff;
  background: #0f1c33;
  border: 1px solid #334155;
  border-radius: 6px;
  padding: 6px 8px;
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
  gap: 4px;
}
.pro-skin-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: var(--font-pixel);
  font-size: 8.8px;
  font-weight: 800;
  color: #ffffff;
  background: #0f1c33;
  border: 1px solid #334155;
  border-radius: 5px;
  padding: 3.5px 6.5px;
  cursor: pointer;
}
.pro-skin-btn.is-active {
  color: #020617;
  background: #facc15;
  border-color: #fef08a;
}
.pro-swatch {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.5);
}
.pro-reg-foot {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 7px 14px;
  background: rgba(11, 20, 38, 0.96);
  border-top: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.pro-reg-foot-inner {
  width: min(760px, 98vw);
  display: flex;
  gap: 8px;
}
.pro-btn-sec {
  font-family: var(--font-pixel);
  font-size: 10.5px;
  font-weight: 900;
  color: #ffffff;
  background: #0f172a;
  border: 1px solid #2b4c7e;
  border-radius: 7px;
  padding: 7px 12px;
  cursor: pointer;
}
.pro-btn-go {
  flex: 1;
  font-family: var(--font-pixel);
  font-size: 11px;
  font-weight: 900;
  color: #052e16;
  background: #4ade80;
  border: 2px solid #86efac;
  border-radius: 7px;
  padding: 7px 14px;
  box-shadow: 0 2px 0 0 #060d19;
  cursor: pointer;
}
@media (max-width: 580px) {
  .pro-phone-stage {
    left: 10px;
    right: 10px;
    justify-content: center;
  }
  .pro-phone-device {
    width: min(330px, 94vw);
  }
}
@media (max-height: 540px) {
  .pro-phone-stage {
    top: 36px;
    bottom: 108px;
  }
  .pro-phone-device {
    width: min(326px, 66vw);
    padding: 5px;
    border-radius: 16px;
  }
  .pro-phone-screen {
    border-radius: 11px;
  }
  .pro-phone-status {
    padding: 2px 9px;
    font-size: 8px;
  }
  .pro-phone-head {
    padding: 3px 8px;
    gap: 6px;
  }
  .pro-phone-avatar {
    width: 20px;
    height: 20px;
    font-size: 9px;
  }
  .pro-phone-name { font-size: 9.5px; }
  .pro-phone-handle { font-size: 7.8px; }
  .pro-phone-chat {
    padding: 5px 7px;
    gap: 3.5px;
  }
  .pro-chat-divider {
    font-size: 7.8px;
    padding: 1px 7px;
  }
  .pro-chat-msg {
    padding: 3.5px 7px;
    font-size: 10.8px;
    line-height: 1.22;
  }
  .pro-chat-meta {
    margin-top: 1px;
    font-size: 7.4px;
  }
  .pro-phone-composer {
    display: none;
  }
  .pro-phone-homebar {
    width: 44px;
    height: 3px;
    margin: 3px auto 0;
  }
}
@media (max-height: 440px) {
  .pro-dlg-wrap { bottom: 7px; }
  .pro-dlg-frame { padding: 11px 13px 7px; }
  .pro-dlg-text { min-height: 34px; font-size: 14px; line-height: 1.32; }
  .pro-phone-stage {
    top: 32px;
    bottom: 92px;
    right: clamp(10px, 3vw, 28px);
  }
  .pro-phone-device {
    width: min(318px, 64vw);
    padding: 4px;
    border-radius: 14px;
  }
  .pro-phone-chat {
    padding: 4px 6px;
    gap: 3px;
  }
  .pro-chat-msg {
    padding: 3px 6px;
    font-size: 10.2px;
    line-height: 1.18;
  }
  .pro-id-canvas { width: 58px; height: 74px; }
  .pro-reg-main { padding: 6px 10px; gap: 9px; grid-template-columns: 168px 1fr; }
  .pro-reg-top { padding: 5px 12px; }
  .pro-reg-foot { padding: 5px 12px; }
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

    // Typewriter state
    this.typeTimer = null;
    this.isTyping = false;
    this.fullLineText = '';
    this.typedChars = 0;
    this.keyHandler = null;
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
    this.backdrop.setAttribute('role', 'dialog');
    this.backdrop.setAttribute('aria-modal', 'true');
    this.backdrop.setAttribute('aria-label', 'Cyber Academy Prologue');
    document.body.appendChild(this.backdrop);
  }

  stopTyping() {
    if (this.typeTimer) {
      clearInterval(this.typeTimer);
      this.typeTimer = null;
    }
    this.isTyping = false;
  }

  clearKeyHandler() {
    if (this.keyHandler) {
      window.removeEventListener('keydown', this.keyHandler);
      this.keyHandler = null;
    }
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
    this.stopTyping();
    this.clearKeyHandler();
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
    this.stopTyping();
    this.clearKeyHandler();

    if (this.step === 0) this.renderWelcome();
    else if (this.step === 1) this.renderRegister();
    else if (this.step === 2) this.renderChildhood();
    else if (this.step === 3) this.renderNightText();
    else this.renderMorning();
  }

  // Shared Full-Screen Story Cinema Renderer (zero box, full viewport art + typing dialogue!)
  renderCinemaScene({
    speaker,
    accent = '#38bdf8',
    text,
    nextLabel = 'TAP TO CONTINUE',
    backStep = null,
    floatBubbleHtml = '',
    drawArt,
    onNext
  }) {
    const skipLabel = this.step === 0 ? 'SKIP TO ID >>' : 'SKIP TO DORM >>';

    this.backdrop.innerHTML = `
      <div class="pro-cinema js-cinema">
        <canvas class="pro-full-canvas js-art" width="384" height="216"></canvas>
        <div class="pro-cinema-vignette"></div>

        <div class="pro-hud-top">
          <span class="pro-step-pill">${this.step + 1} / 5</span>
          <button type="button" class="pro-skip-btn js-skip">${skipLabel}</button>
        </div>

        ${floatBubbleHtml}

        <div class="pro-dlg-wrap">
          <div class="pro-dlg-frame" style="border-color:${accent};">
            <div class="pro-dlg-speaker" style="border-color:${accent};color:${accent};">
              <span class="pro-dlg-dot" style="background:${accent};"></span>
              <span>${speaker}</span>
            </div>
            <div class="pro-dlg-text js-dlg-text"></div>
            <div class="pro-dlg-foot">
              ${
                backStep !== null
                  ? `<button type="button" class="pro-dlg-back js-back">&lt;- BACK</button>`
                  : '<span></span>'
              }
              <span class="pro-dlg-prompt js-prompt" style="visibility:hidden;">
                <span>${nextLabel}</span>
                <span class="pro-dlg-chev">v</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    `;

    const artCanvas = this.backdrop.querySelector('.js-art');
    if (typeof drawArt === 'function') drawArt(artCanvas);

    const textEl = this.backdrop.querySelector('.js-dlg-text');
    const promptEl = this.backdrop.querySelector('.js-prompt');
    const skipBtn = this.backdrop.querySelector('.js-skip');
    const backBtn = this.backdrop.querySelector('.js-back');
    const cinemaEl = this.backdrop.querySelector('.js-cinema');

    this.fullLineText = text;
    this.typedChars = 0;
    this.isTyping = true;
    textEl.textContent = '';

    const finishLine = () => {
      this.stopTyping();
      this.typedChars = this.fullLineText.length;
      textEl.textContent = this.fullLineText;
      promptEl.style.visibility = 'visible';
    };

    this.typeTimer = setInterval(() => {
      this.typedChars += 1;
      textEl.textContent = this.fullLineText.slice(0, this.typedChars);
      const ch = this.fullLineText[this.typedChars - 1];
      if (ch && ch !== ' ' && this.typedChars % 2 === 1) {
        soundManager.playSfx('blip');
      }
      if (this.typedChars >= this.fullLineText.length) {
        finishLine();
      }
    }, TYPE_CHAR_MS);

    const advance = () => {
      if (this.isTyping) {
        soundManager.playSfx('tap');
        finishLine();
        return;
      }
      onNext();
    };

    skipBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      soundManager.playSfx('tap');
      if (this.step === 0) {
        this.step = 1;
        this.render();
      } else {
        this.finish();
      }
    });

    if (backBtn) {
      backBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        soundManager.playSfx('tap');
        this.step = backStep;
        this.render();
      });
    }

    cinemaEl.addEventListener('click', () => advance());

    this.keyHandler = (e) => {
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'e' || e.key === 'E') {
        e.preventDefault();
        advance();
      }
    };
    window.addEventListener('keydown', this.keyHandler);
  }

  renderWelcome() {
    this.renderCinemaScene({
      speaker: 'DEAN VERA // ACADEMY DIRECTOR',
      accent: '#facc15',
      text: '"Welcome to Cyber Academy! Today begins our annual Badge Trial, where new cadets explore campus wings, solve hands-on cybersecurity puzzles, and collect 6 Department Seals to earn their Blue Shield License."',
      nextLabel: 'CREATE CADET ID',
      backStep: null,
      drawArt: (cv) => this.drawWelcomeArt(cv),
      onNext: () => {
        soundManager.playSfx('interact');
        this.step = 1;
        this.render();
      }
    });
  }

  renderRegister() {
    const playerName = normalizePlayerName(this.nameDraft);
    const presets = this.gender === 'female' ? FEMALE_PRESETS : MALE_PRESETS;

    this.backdrop.innerHTML = `
      <div class="pro-reg-shell">
        <div class="pro-reg-top">
          <div class="pro-reg-title">
            <span class="pro-step-pill">2 / 5</span>
            <span>CADET ID REGISTRATION // DORM #04</span>
          </div>
          <button type="button" class="pro-skip-btn js-skip">SKIP TO DORM &gt;&gt;</button>
        </div>

        <div class="pro-reg-main">
          <div class="pro-id-col">
            <div class="pro-id-tag">LIVE CADET ID</div>
            <canvas class="pro-id-canvas js-id-preview" width="80" height="104"></canvas>
            <div>
              <div class="pro-id-name js-id-name">${playerName}</div>
              <div class="pro-id-sub">${this.gender === 'female' ? 'Female Cadet' : 'Male Cadet'}</div>
            </div>
            <input
              type="text"
              maxlength="12"
              class="pro-name-input js-name-input"
              placeholder="Your name..."
              autocomplete="off"
              spellcheck="false"
            />
            <div class="pro-presets js-presets"></div>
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
          </div>
        </div>

        <div class="pro-reg-foot">
          <div class="pro-reg-foot-inner">
            <button type="button" class="pro-btn-sec js-back">&lt;- BACK</button>
            <button type="button" class="pro-btn-go js-confirm">CONFIRM ID &amp; START STORY -&gt;</button>
          </div>
        </div>
      </div>
    `;

    this.backdrop.querySelector('.js-skip').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.finish();
    });

    const nameInput = this.backdrop.querySelector('.js-name-input');
    const idNameEl = this.backdrop.querySelector('.js-id-name');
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

    this.backdrop.querySelector('.js-g-male').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.gender = 'male';
      this.render();
    });
    this.backdrop.querySelector('.js-g-female').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.gender = 'female';
      this.render();
    });

    const makeChipRow = (selector, items, currentId, onPick) => {
      const wrap = this.backdrop.querySelector(selector);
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
          this.drawCadetBadgePreview(this.backdrop.querySelector('.js-id-preview'));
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

    const presetsWrap = this.backdrop.querySelector('.js-presets');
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

    this.drawCadetBadgePreview(this.backdrop.querySelector('.js-id-preview'));

    this.backdrop.querySelector('.js-back').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.step = 0;
      this.render();
    });
    this.backdrop.querySelector('.js-confirm').addEventListener('click', () => {
      soundManager.playSfx('interact');
      this.step = 2;
      this.render();
    });
  }

  renderChildhood() {
    const playerName = normalizePlayerName(this.nameDraft);
    const crush = getCrushProfile(this.gender);

    this.renderCinemaScene({
      speaker: 'PROLOGUE // CHILDHOOD FRIEND & UPPERCLASSMAN',
      accent: crush.accent,
      text: `You and ${crush.name} grew up on the same street, tinkering with laptops after school. When ${crush.name} got into Cyber Academy a year ahead of you, watching your upperclassman shine inspired you, ${playerName}, to study late every night until you passed the entrance exam too!`,
      nextLabel: 'NEXT',
      backStep: 1,
      drawArt: (cv) => this.drawChildhoodArt(cv, crush),
      onNext: () => {
        soundManager.playSfx('tap');
        this.step = 3;
        this.render();
      }
    });
  }

  renderNightText() {
    const playerName = normalizePlayerName(this.nameDraft);
    const crush = getCrushProfile(this.gender);
    const initial = crush.name.charAt(0).toUpperCase();

    const floatBubbleHtml = `
      <div class="pro-phone-stage" aria-label="Chat history with ${crush.name}">
        <div class="pro-phone-device">
          <div class="pro-phone-screen">
            <div class="pro-phone-status">
              <span>22:48</span>
              <span class="pro-phone-notch"></span>
              <span class="pro-phone-signals">
                <span>5G</span>
                <span class="pro-phone-bat"><span class="pro-phone-bat-fill"></span></span>
              </span>
            </div>
            <div class="pro-phone-head">
              <span class="pro-phone-back">&lt;</span>
              <span class="pro-phone-avatar" style="background:${crush.accent};">${initial}</span>
              <div class="pro-phone-contact">
                <span class="pro-phone-name">${crush.name}</span>
                <span class="pro-phone-handle">${crush.handle}</span>
              </div>
              <span class="pro-phone-app-tag">CHAT</span>
            </div>
            <div class="pro-phone-chat">
              <div class="pro-chat-divider">1 YEAR AGO | SEP 12</div>
              <div class="pro-chat-msg is-old-in">
                <div>First week at Cyber Academy! Study hard so you can join me next year, ${playerName}!</div>
                <div class="pro-chat-meta">${crush.name} | 16:04</div>
              </div>
              <div class="pro-chat-msg is-old-out">
                <div>Deal! I'll pass the entrance exam and see you on campus next fall!</div>
                <div class="pro-chat-meta">Read | 16:09</div>
              </div>
              <div class="pro-chat-divider is-now">TONIGHT | 22:48</div>
              <div class="pro-chat-msg is-new-out">
                <div>Hey ${crush.name}! I finally made it to Cyber Academy too! Want to grab iced coffee after Orientation tomorrow? Just the two of us?</div>
                <div class="pro-chat-meta">Delivered | 22:48</div>
              </div>
            </div>
            <div class="pro-phone-composer">
              <span class="pro-phone-input-mock">Message ${crush.name}...</span>
              <span class="pro-phone-send-mock">SEND</span>
            </div>
          </div>
          <div class="pro-phone-homebar"></div>
        </div>
      </div>
    `;

    this.renderCinemaScene({
      speaker: 'LAST NIGHT // DORM #04',
      accent: '#38bdf8',
      text: `Right after unpacking your bags, you scrolled past last year's messages and worked up the courage to text ${crush.name} before Orientation. Delivered... You set your phone on the desk and went to sleep.`,
      nextLabel: 'DAY 1 MORNING',
      backStep: 2,
      floatBubbleHtml,
      drawArt: (cv) => this.drawNightArt(cv),
      onNext: () => {
        soundManager.playSfx('interact');
        this.step = 4;
        this.render();
      }
    });
  }

  renderMorning() {
    const playerName = normalizePlayerName(this.nameDraft);
    const crush = getCrushProfile(this.gender);

    this.renderCinemaScene({
      speaker: 'DAY 1 MORNING // DORM #04',
      accent: '#4ade80',
      text: `Warm morning sunlight fills Dorm #04! Today is the big Badge Trial, ${playerName}. Suddenly, your phone buzzes on your Desk PC: 1 New Message from ${crush.name}!`,
      nextLabel: 'WAKE UP IN DORM #04',
      backStep: 3,
      drawArt: (cv) => this.drawMorningArt(cv, crush),
      onNext: () => {
        soundManager.playSfx('chime');
        this.finish();
      }
    });
  }

  drawSpriteFront(ctx, texKey, dx, dy, scale = 2) {
    if (!this.scene?.textures?.exists(texKey)) return;
    const src = this.scene.textures.get(texKey).getSourceImage();
    if (!src) return;
    ctx.drawImage(src, 48, 0, 16, 32, dx, dy, 16 * scale, 32 * scale);
  }

  drawCadetBadgePreview(canvas) {
    if (!canvas || !this.scene) return;
    const sheet = buildCustomizedCanvas(this.scene, this.buildAppearance());
    if (!sheet) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(sheet, 48, 0, 16, 32, 16, 4, 48, 96);
  }

  // 384x216 Full-Screen Scene 0: Sunlit Cyber Academy Campus + Full-Body Dean Vera
  drawWelcomeArt(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const W = canvas.width;
    const H = canvas.height;

    // Bright morning sky gradient bands
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(0, 0, W, 42);
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(0, 42, W, 38);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, 80, W, 34);
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(0, 104, W, 16);

    // Warm sun + fluffy pixel clouds
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(310, 18, 28, 28);
    ctx.fillStyle = 'rgba(254, 240, 138, 0.25)';
    ctx.fillRect(302, 10, 44, 44);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(34, 26, 48, 10);
    ctx.fillRect(46, 18, 24, 8);
    ctx.fillRect(198, 22, 42, 8);
    ctx.fillRect(210, 16, 20, 6);

    // Sunlit green Academy quad lawn & cobblestone walkway
    ctx.fillStyle = '#15803d';
    ctx.fillRect(0, 118, W, 98);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(0, 128, W, 88);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(148, 120, 88, 96);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(154, 120, 76, 96);

    // Grand Cyber Academy Main Hall
    ctx.fillStyle = '#1e3a5f';
    ctx.fillRect(82, 54, 220, 16);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(92, 46, 200, 10);
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(90, 70, 204, 52);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(90, 114, 204, 8);
    // Windows & glass entrance
    ctx.fillStyle = '#0284c7';
    for (let wx = 104; wx <= 264; wx += 32) {
      if (wx === 168 || wx === 200) continue;
      ctx.fillRect(wx, 78, 16, 16);
      ctx.fillStyle = '#7dd3fc';
      ctx.fillRect(wx + 2, 80, 5, 5);
      ctx.fillStyle = '#0284c7';
    }
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(170, 84, 44, 38);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(174, 88, 16, 34);
    ctx.fillRect(194, 88, 16, 34);

    // Side Pixel Trees
    const drawTree = (tx, ty) => {
      ctx.fillStyle = '#78350f';
      ctx.fillRect(tx + 14, ty + 32, 10, 24);
      ctx.fillStyle = '#166534';
      ctx.fillRect(tx + 2, ty + 8, 34, 28);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(tx + 6, ty, 26, 22);
    };
    drawTree(24, 72);
    drawTree(320, 72);

    // Full-body Dean Vera centered cleanly ABOVE the bottom dialogue zone!
    ctx.fillStyle = 'rgba(15, 23, 42, 0.42)';
    ctx.fillRect(172, 134, 40, 8);
    this.drawSpriteFront(ctx, 'npc_bob', 176, 74, 2);
  }

  // 384x216 Full-Screen Scene 2: Golden-Hour Neighborhood + Full-Body Player & Mika/Ren
  drawChildhoodArt(canvas, crush) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const W = canvas.width;
    const H = canvas.height;

    // Warm golden sunset sky
    ctx.fillStyle = '#ea580c';
    ctx.fillRect(0, 0, W, 38);
    ctx.fillStyle = '#fb923c';
    ctx.fillRect(0, 38, W, 38);
    ctx.fillStyle = '#fdba74';
    ctx.fillRect(0, 76, W, 36);
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(0, 106, W, 16);

    // Setting sun glowing between homes
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(174, 36, 36, 36);
    ctx.fillStyle = 'rgba(254, 240, 138, 0.25)';
    ctx.fillRect(164, 26, 56, 56);

    // Two cozy neighborhood homes framing the street
    ctx.fillStyle = '#9a3412';
    ctx.fillRect(18, 56, 98, 22);
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(26, 78, 82, 46);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(40, 88, 18, 16);
    ctx.fillRect(74, 88, 18, 16);

    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(268, 56, 98, 22);
    ctx.fillStyle = '#e0f2fe';
    ctx.fillRect(276, 78, 82, 46);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(290, 88, 18, 16);
    ctx.fillRect(324, 88, 18, 16);

    // Grassy neighborhood yards & stone sidewalk
    ctx.fillStyle = '#166534';
    ctx.fillRect(0, 122, W, 94);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, 136, W, 28);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(0, 134, W, 3);
    ctx.fillRect(0, 164, W, 3);

    // Both Player (customized!) and Childhood Friend standing full-body clearly above dialogue!
    ctx.fillStyle = 'rgba(15, 23, 42, 0.38)';
    ctx.fillRect(142, 136, 36, 8);
    ctx.fillRect(204, 136, 36, 8);
    const playerSheet = this.scene ? buildCustomizedCanvas(this.scene, this.buildAppearance()) : null;
    if (playerSheet) {
      ctx.drawImage(playerSheet, 48, 0, 16, 32, 144, 76, 32, 64);
    }
    this.drawSpriteFront(ctx, crush.spriteKey, 206, 76, 2);
  }

  // 384x216 Full-Screen Scene 3: Cozy Starry Night in Dorm #04
  drawNightArt(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const W = canvas.width;
    const H = canvas.height;

    // Deep cozy night dorm wall & warm wooden floor
    ctx.fillStyle = '#0b1426';
    ctx.fillRect(0, 0, W, 126);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 126, W, 90);
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, 124, W, 4);

    // Large Moonlit Dorm Window on Left
    ctx.fillStyle = '#020617';
    ctx.fillRect(28, 22, 136, 78);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 22, 136, 78);
    // Window muntins
    ctx.fillStyle = '#475569';
    ctx.fillRect(94, 22, 4, 78);
    ctx.fillRect(28, 59, 136, 4);
    // Crescent moon & twinkling pixel stars
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(126, 32, 18, 18);
    ctx.fillStyle = '#020617';
    ctx.fillRect(131, 29, 15, 15);
    ctx.fillStyle = '#bae6fd';
    [
      [42, 34], [64, 46], [82, 30], [50, 74], [116, 76], [146, 82], [72, 84]
    ].forEach(([sx, sy]) => ctx.fillRect(sx, sy, 3, 3));

    // Warm Wooden Dorm Desk + Glowing Smartphone on Center-Left
    ctx.fillStyle = '#78350f';
    ctx.fillRect(184, 108, 168, 46);
    ctx.fillStyle = '#92400e';
    ctx.fillRect(184, 108, 168, 7);
    // Laptop resting closed
    ctx.fillStyle = '#334155';
    ctx.fillRect(200, 98, 54, 10);
    ctx.fillStyle = '#475569';
    ctx.fillRect(204, 101, 46, 4);
    // Glowing Smartphone standing on desk
    ctx.fillStyle = '#334155';
    ctx.fillRect(274, 58, 42, 54);
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(278, 63, 34, 42);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
    ctx.fillRect(264, 48, 62, 74);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(283, 70, 24, 8);
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(287, 84, 20, 10);
  }

  // 384x216 Full-Screen Scene 4: Golden Morning Sunlight + Buzzing Phone in Dorm #04
  drawMorningArt(canvas, crush) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const W = canvas.width;
    const H = canvas.height;

    // Bright sunrise dorm room interior
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, W, 128);
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, 128, W, 88);

    // Sunlit window casting golden morning rays across the room
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(28, 20, 124, 78);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(108, 30, 24, 24);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 20, 124, 78);
    // Diagonal sunbeam glow
    ctx.fillStyle = 'rgba(254, 240, 138, 0.16)';
    ctx.beginPath();
    ctx.moveTo(28, 98);
    ctx.lineTo(152, 98);
    ctx.lineTo(226, 216);
    ctx.lineTo(84, 216);
    ctx.closePath();
    ctx.fill();

    // Desk PC & Buzzing Phone on Right
    ctx.fillStyle = '#78350f';
    ctx.fillRect(178, 104, 178, 48);
    ctx.fillStyle = '#92400e';
    ctx.fillRect(178, 104, 178, 7);

    // Monitor
    ctx.fillStyle = '#334155';
    ctx.fillRect(194, 52, 74, 48);
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(200, 58, 62, 36);
    ctx.fillStyle = '#7dd3fc';
    ctx.fillRect(206, 66, 36, 4);
    ctx.fillRect(206, 75, 48, 4);
    ctx.fillStyle = '#475569';
    ctx.fillRect(222, 100, 18, 6);

    // Buzzing Smartphone with bright alert badge & vibration waves!
    ctx.fillStyle = '#475569';
    ctx.fillRect(292, 64, 34, 44);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(296, 69, 26, 34);
    ctx.fillStyle = crush.accent;
    ctx.fillRect(299, 77, 20, 12);
    // Alert badge "1"
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(318, 60, 12, 12);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9px "Pixelify Sans", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('1', 324, 69);
    // Golden buzz lines on both sides!
    ctx.fillStyle = '#facc15';
    ctx.fillRect(284, 70, 4, 10);
    ctx.fillRect(280, 84, 4, 10);
    ctx.fillRect(330, 70, 4, 10);
    ctx.fillRect(334, 84, 4, 10);
  }
}

export const prologueOverlay = new PrologueOverlay();
