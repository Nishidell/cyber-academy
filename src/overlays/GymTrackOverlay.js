// Academy Gymnasium & Cyber Expo Hall: 5-Track Tiered Single-Topic Study Console
// Hosts: Expo Overview Board + 5 Mentor Booths (Tier 1 -> Tier 2 -> Tier 3 Timed Sprint)
// 5 Tactile Mechanics: Sorter, Live Caesar/XOR Dial, Artifact Spotter, Shell Command Builder, Live chmod Octal Lock, & Firewall/IAM Switchboard
// One-screen mobile fit, Top notifications/hints, Bottom pinned action buttons, Zero border-left CSS!
import { GYM_TRACK_ORDER, GYM_TRACKS } from '../data/drills/gymTracks.js';
import { ENABLE_QA_QUICK_JUMP } from '../systems/QuestManager.js';
import { soundManager } from '../systems/SoundManager.js';
import { spotlightTour } from './SpotlightTour.js';

const GYM_TOURS = {
  sorter: [
    {
      selector: '.gym-goal-pill',
      prefer: 'bottom',
      title: 'DRILL OBJECTIVE',
      text: 'Read the goal here. Tap STUDY NOTES in the header anytime if you want a quick topic refresher!'
    },
    {
      selector: '.gym-card-stage',
      prefer: 'bottom',
      title: 'INSPECT EACH CASE',
      text: 'Read the artifact, header, or scenario carefully before choosing.'
    },
    {
      selector: '.gym-footer',
      prefer: 'top',
      title: 'PICK THE MATCHING CATEGORY',
      text: 'Tap the matching button down here to classify every item cleanly!'
    }
  ],
  cipher_dial: [
    {
      selector: '.gym-cipher-screen',
      prefer: 'bottom',
      title: 'LIVE SIGNAL DECODER',
      text: 'Watch the decoded text update live as you rotate the Caesar shift dial or test 1-byte XOR keys!'
    },
    {
      selector: '.gym-dial-controls',
      prefer: 'top',
      title: 'ADJUST SHIFT OR XOR KEY',
      text: 'Tap - / + (or tap a hex XOR key) until a real readable English word snaps into view!'
    },
    {
      selector: '.gym-footer',
      prefer: 'top',
      title: 'LOCK DECODED PLAINTEXT',
      text: 'Once the real English text is clear, tap LOCK PLAINTEXT down here to verify!'
    }
  ],
  spotter: [
    {
      selector: '.gym-spot-list',
      prefer: 'bottom',
      title: 'TAP RISKY ARTIFACTS',
      text: 'Tap directly on the exact 3 leaked/suspicious lines while leaving normal safe lines unselected.'
    },
    {
      selector: '.gym-footer',
      prefer: 'top',
      title: 'VERIFY YOUR FLAGS',
      text: 'Once you have marked the 3 target items, tap VERIFY SELECTION down here!'
    }
  ],
  cmd_builder: [
    {
      selector: '.gym-cmd-preview',
      prefer: 'bottom',
      title: 'LIVE LINUX SHELL LINE',
      text: 'Tap command chips below to assemble the exact Linux command in order. Tap UNDO to pop the last chip!'
    },
    {
      selector: '.gym-footer',
      prefer: 'top',
      title: 'RUN COMMAND',
      text: 'Tap RUN COMMAND down here to test your command against the live sandbox!'
    }
  ],
  chmod_lock: [
    {
      selector: '.gym-chmod-grid',
      prefer: 'bottom',
      title: 'R(4) W(2) X(1) BIT LOCK',
      text: 'Tap R, W, or X toggles under Owner, Group, and Other to dial the exact safest Linux permission!'
    },
    {
      selector: '.gym-footer',
      prefer: 'top',
      title: 'APPLY CHMOD PERMISSIONS',
      text: 'Watch the live octal number and rwx string at the top, then tap APPLY CHMOD down here!'
    }
  ],
  switchboard: [
    {
      selector: '.gym-sw-list',
      prefer: 'bottom',
      title: 'SECURITY POLICY SWITCHES',
      text: 'Tap each row switch to toggle ports or cloud guardrails between safe and blocked states.'
    },
    {
      selector: '.gym-footer',
      prefer: 'top',
      title: 'APPLY HARDENED POLICY',
      text: 'When every switch matches best practice, tap APPLY POLICY down here to verify!'
    }
  ]
};

const GYM_CSS = `
.gym-backdrop,
.gym-backdrop * {
  box-sizing: border-box;
}
.gym-backdrop {
  position: fixed;
  inset: 0;
  z-index: 132;
  background: rgba(4, 8, 16, 0.9);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 8px 10px;
  font-family: var(--font-pixel);
  color: #ffffff;
}
.gym-backdrop.is-open {
  display: flex;
}
.gym-shell {
  width: min(740px, 96vw);
  max-height: 94vh;
  background: #0c172b;
  border: 2px solid var(--gym-accent, #38bdf8);
  border-radius: 12px;
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.88);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.gym-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 11px;
  background: #0f172a;
  border-bottom: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.gym-head-left {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}
.gym-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--gym-accent, #38bdf8);
  flex-shrink: 0;
}
.gym-title {
  font-family: var(--font-pixel-head);
  font-size: 10.5px;
  font-weight: 900;
  color: #ffffff;
  letter-spacing: 0.4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gym-head-right {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
}
.gym-timer {
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 10.5px;
  font-weight: 800;
  color: #fde047;
  background: #13223b;
  border: 1px solid #facc15;
  border-radius: 5px;
  padding: 3px 7px;
}
.gym-hearts {
  display: flex;
  align-items: center;
  gap: 3px;
}
.gym-heart {
  width: 13px;
  height: 13px;
  display: inline-block;
}
.gym-heart.is-full { color: #f43f5e; }
.gym-heart.is-empty { color: #334155; }
.gym-hdr-btn {
  height: 25px;
  font-family: var(--font-pixel);
  font-size: 9.5px;
  font-weight: 900;
  color: #ffffff;
  background: #13223b;
  border: 1px solid #38bdf8;
  border-radius: 5px;
  padding: 0 7px;
  cursor: pointer;
}
.gym-hdr-btn:hover { background: #1e293b; }
.gym-hdr-btn.is-warn {
  color: #fde68a;
  border-color: #f59e0b;
}
.gym-hdr-btn.is-warn.is-on {
  color: #060d19;
  background: #facc15;
  border-color: #fef08a;
}
.gym-close-btn {
  height: 25px;
  font-family: var(--font-pixel);
  font-size: 9.5px;
  font-weight: 900;
  color: #ffffff;
  background: #060d19;
  border: 1px solid #ef4444;
  border-radius: 5px;
  padding: 0 8px;
  cursor: pointer;
}
.gym-close-btn:hover {
  background: #ef4444;
  color: #060d19;
}
.gym-notice-slot {
  display: none;
  padding: 6px 11px 0;
  background: #071020;
  flex-shrink: 0;
}
.gym-notice-slot.is-visible {
  display: block;
}
@keyframes gymWrongShake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-5px); }
  40% { transform: translateX(5px); }
  60% { transform: translateX(-3px); }
  80% { transform: translateX(3px); }
}
.gym-shell.is-wrong-flash {
  animation: gymWrongShake 0.36s ease-in-out;
  border-color: #ef4444 !important;
  box-shadow: 0 0 22px rgba(239, 68, 68, 0.55) !important;
}
.gym-shell.is-wrong-cooldown .gym-body button,
.gym-shell.is-wrong-cooldown .gym-footer button {
  opacity: 0.42 !important;
  cursor: not-allowed !important;
  filter: grayscale(0.35);
}
.gym-notice {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 9px;
  border-radius: 6px;
  border: 1px solid #f59e0b;
  background: rgba(120, 53, 15, 0.42);
  color: #fef3c7;
  font-family: var(--font-body);
  font-size: 11.5px;
  font-weight: 700;
  line-height: 1.38;
}
.gym-notice.is-ok {
  border-color: #4ade80;
  background: rgba(6, 78, 59, 0.48);
  color: #dcfce7;
}
.gym-notice.is-wrong {
  border: 2px solid #ef4444;
  background: rgba(127, 29, 29, 0.94);
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(239, 68, 68, 0.38);
}
.gym-wrong-badge {
  display: inline-block;
  font-family: var(--font-pixel-head);
  font-size: 8.5px;
  font-weight: 700;
  background: #dc2626;
  color: #ffffff;
  border: 1px solid #fca5a5;
  border-radius: 4px;
  padding: 1px 6px;
  margin-right: 6px;
  vertical-align: middle;
}
.gym-body {
  padding: 9px 11px;
  background: #071020;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 7px;
  overflow-y: auto;
}
.gym-footer {
  display: none;
  padding: 8px 11px;
  background: #0b1426;
  border-top: 1px solid #2b4c7e;
  gap: 7px;
  flex-shrink: 0;
}
.gym-footer.is-visible {
  display: flex;
}
.gym-subbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  font-size: 10px;
  color: #e2e8f0;
  background: #0c182e;
  border: 1px solid #1e3a5f;
  border-radius: 6px;
  padding: 6px 9px;
  flex-shrink: 0;
}
.gym-subbar strong {
  color: var(--gym-accent, #38bdf8);
}
.gym-goal-pill {
  background: #0c182e;
  border: 1px solid #2b4c7e;
  border-radius: 6px;
  padding: 6px 9px;
  font-family: var(--font-body);
  font-size: 11.5px;
  font-weight: 700;
  color: #fef08a;
  line-height: 1.38;
  flex-shrink: 0;
}
.gym-track-grid {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.gym-tier-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background: #0c172b;
  border: 2px solid #2b4c7e;
  border-radius: 8px;
  padding: 8px 10px;
  width: 100%;
  text-align: left;
  font-family: var(--font-pixel);
  color: #ffffff;
  cursor: pointer;
}
.gym-tier-card:hover:not(:disabled) {
  border-color: var(--gym-accent, #38bdf8);
  background: #122340;
}
.gym-tier-card.is-cleared {
  border-color: #22c55e;
  background: #082019;
}
.gym-tier-card.is-locked {
  border-color: #334155;
  background: #09101d;
  opacity: 0.72;
  cursor: not-allowed;
}
.gym-tier-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.gym-tier-badges {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.gym-badge {
  font-size: 8.5px;
  font-weight: 900;
  padding: 1px 6px;
  border-radius: 4px;
  background: #13223b;
  color: #7dd3fc;
  border: 1px solid #38bdf8;
}
.gym-tier-card.is-cleared .gym-badge {
  background: #14532d;
  color: #bbf7d0;
  border-color: #4ade80;
}
.gym-tier-card.is-locked .gym-badge {
  background: #1e293b;
  color: #e2e8f0;
  border-color: #475569;
}
.gym-stars {
  font-size: 11px;
  color: #facc15;
  letter-spacing: 1px;
}
.gym-best-time {
  font-size: 9px;
  font-weight: 900;
  color: #fde047;
}
.gym-tier-title {
  font-size: 11.5px;
  font-weight: 900;
  color: #ffffff;
}
.gym-tier-sub {
  font-size: 9.5px;
  color: #e2e8f0;
}
.gym-cta {
  flex-shrink: 0;
  font-size: 10px;
  font-weight: 900;
  padding: 6px 10px;
  border-radius: 6px;
  border: 1px solid #38bdf8;
  background: #0369a1;
  color: #ffffff;
}
.gym-tier-card.is-cleared .gym-cta {
  border-color: #4ade80;
  background: #15803d;
}
.gym-tier-card.is-locked .gym-cta {
  border-color: #475569;
  background: #1e293b;
  color: #e2e8f0;
}
/* Sorter Card */
.gym-card-stage {
  background: #0c172b;
  border: 2px solid #2b4c7e;
  border-radius: 8px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
  justify-content: center;
}
.gym-prog-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 9.5px;
  font-weight: 900;
  color: #7dd3fc;
}
.gym-item-title {
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 13px;
  font-weight: 800;
  color: #ffffff;
  background: #050c19;
  border: 1px solid #1e3a5f;
  border-radius: 6px;
  padding: 8px 10px;
  word-break: break-word;
}
.gym-item-det {
  font-family: var(--font-body);
  font-size: 12px;
  color: #f1f5f9;
  line-height: 1.44;
}
/* Cipher Dial */
.gym-cipher-screen {
  background: #050c19;
  border: 2px solid #2b4c7e;
  border-radius: 8px;
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.gym-cipher-lbl {
  font-size: 9px;
  font-weight: 900;
  color: #7dd3fc;
}
.gym-cipher-raw {
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 11.5px;
  color: #cbd5e1;
  letter-spacing: 1px;
}
.gym-cipher-out {
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 16px;
  font-weight: 800;
  color: #ffffff;
  background: #0c182e;
  border: 1px solid #38bdf8;
  border-radius: 6px;
  padding: 8px 10px;
  text-align: center;
  letter-spacing: 2px;
}
.gym-dial-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
}
.gym-dial-btn {
  font-family: var(--font-pixel);
  font-size: 11px;
  font-weight: 900;
  color: #ffffff;
  background: #13223b;
  border: 2px solid #38bdf8;
  border-radius: 6px;
  padding: 7px 14px;
  cursor: pointer;
}
.gym-dial-btn.is-active {
  color: #060d19;
  background: #38bdf8;
}
.gym-dial-readout {
  font-size: 12px;
  font-weight: 900;
  color: #fef08a;
  min-width: 110px;
  text-align: center;
}
/* Artifact Spotter */
.gym-spot-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 9.5px;
  font-weight: 900;
  color: #7dd3fc;
}
.gym-spot-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.gym-spot-btn {
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 10.5px;
  font-weight: 700;
  color: #ffffff;
  background: #0c172b;
  border: 1px solid #2b4c7e;
  border-radius: 6px;
  padding: 6px 8px;
  text-align: left;
  cursor: pointer;
}
.gym-spot-btn.is-picked {
  background: #102a49;
  border: 2px solid #38bdf8;
  color: #ffffff;
}
/* Shell Command Builder */
.gym-cmd-preview {
  display: flex;
  align-items: center;
  gap: 7px;
  background: #040914;
  border: 2px solid #2b4c7e;
  border-radius: 6px;
  padding: 7px 9px;
}
.gym-cmd-line {
  flex: 1;
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 12px;
  font-weight: 800;
  color: #4ade80;
}
.gym-chip-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.gym-chip-btn {
  font-family: var(--font-pixel);
  font-size: 10.5px;
  font-weight: 800;
  color: #ffffff;
  background: #13223b;
  border: 1px solid #38bdf8;
  border-radius: 5px;
  padding: 5px 9px;
  cursor: pointer;
}
.gym-chip-btn:hover { background: #1e3a5f; }
/* Live chmod Octal Lock */
.gym-chmod-banner {
  background: #050c19;
  border: 1px solid #2b4c7e;
  border-radius: 6px;
  padding: 6px 9px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.gym-chmod-file {
  font-size: 10.5px;
  font-weight: 900;
  color: #ffffff;
}
.gym-chmod-live {
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 11.5px;
  font-weight: 800;
  color: #4ade80;
}
.gym-chmod-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 7px;
}
.gym-chmod-col {
  background: #0c172b;
  border: 1px solid #2b4c7e;
  border-radius: 7px;
  padding: 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}
.gym-chmod-who {
  font-size: 9px;
  font-weight: 900;
  color: #7dd3fc;
}
.gym-chmod-digit {
  font-family: var(--font-pixel-head);
  font-size: 18px;
  font-weight: 900;
  color: #fef08a;
}
.gym-bit-row {
  display: flex;
  gap: 4px;
  width: 100%;
}
.gym-bit-btn {
  flex: 1;
  font-family: var(--font-pixel);
  font-size: 9.5px;
  font-weight: 900;
  padding: 5px 2px;
  border-radius: 5px;
  border: 1px solid #475569;
  background: #0f172a;
  color: #cbd5e1;
  cursor: pointer;
}
.gym-bit-btn.is-on {
  background: #15803d;
  border-color: #4ade80;
  color: #ffffff;
}
/* Policy Switchboard */
.gym-sw-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.gym-sw-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  background: #0c172b;
  border: 1px solid #2b4c7e;
  border-radius: 6px;
  padding: 5px 8px;
}
.gym-sw-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.gym-sw-text strong {
  font-size: 10px;
  color: #ffffff;
}
.gym-sw-text span {
  font-size: 8.5px;
  color: #cbd5e1;
}
.gym-sw-btn {
  min-width: 72px;
  font-family: var(--font-pixel);
  font-size: 9.5px;
  font-weight: 900;
  padding: 5px 8px;
  border-radius: 5px;
  cursor: pointer;
  border: 1px solid #475569;
  background: #1e293b;
  color: #ffffff;
  flex-shrink: 0;
}
.gym-sw-btn.is-on {
  background: #0369a1;
  border-color: #38bdf8;
  color: #ffffff;
}
/* Buttons */
.gym-btn-primary {
  flex: 1;
  font-family: var(--font-pixel);
  font-size: 11px;
  font-weight: 900;
  color: #060d19;
  background: #4ade80;
  border: 2px solid #86efac;
  border-radius: 6px;
  padding: 8px 10px;
  cursor: pointer;
}
.gym-btn-choice {
  flex: 1;
  font-family: var(--font-pixel);
  font-size: 10.5px;
  font-weight: 900;
  color: #ffffff;
  background: #0c2a4a;
  border: 2px solid #38bdf8;
  border-radius: 6px;
  padding: 8px 6px;
  cursor: pointer;
}
.gym-btn-choice:hover {
  background: #0284c7;
}
.gym-btn-sec {
  flex: 0 0 auto;
  font-family: var(--font-pixel);
  font-size: 10px;
  font-weight: 900;
  color: #ffffff;
  background: #1e293b;
  border: 1px solid #64748b;
  border-radius: 6px;
  padding: 8px 11px;
  cursor: pointer;
}
/* End & Study Notes Modal */
.gym-end-card {
  background: #0c172b;
  border: 2px solid #4ade80;
  border-radius: 8px;
  padding: 14px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.gym-end-card.is-fail {
  border-color: #ef4444;
  background: rgba(69, 10, 10, 0.42);
}
.gym-end-title {
  font-size: 14px;
  font-weight: 900;
  color: #4ade80;
}
.gym-end-card.is-fail .gym-end-title { color: #f87171; }
.gym-end-stars {
  font-size: 22px;
  color: #facc15;
  letter-spacing: 4px;
}
.gym-notes-modal {
  position: fixed;
  inset: 0;
  z-index: 150;
  background: rgba(4, 9, 18, 0.88);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 12px;
  font-family: var(--font-pixel);
  color: #ffffff;
}
.gym-notes-box {
  width: min(540px, 95vw);
  max-height: 88vh;
  background: #0c172b;
  border: 2px solid #38bdf8;
  border-radius: 10px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.gym-notes-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  overflow-y: auto;
}
.gym-note-item {
  background: #081224;
  border: 1px solid #1e3a5f;
  border-radius: 6px;
  padding: 7px 9px;
  font-family: var(--font-body);
  font-size: 12px;
  color: #ffffff;
  line-height: 1.46;
}
`;

function caesarDecrypt(text, shift) {
  const s = ((shift % 26) + 26) % 26;
  return text.replace(/[A-Z]/g, (ch) => {
    const code = ch.charCodeAt(0) - 65;
    return String.fromCharCode(((code - s + 26) % 26) + 65);
  });
}

function xorDecodeBytes(bytes, key) {
  return bytes
    .map((b) => {
      const v = b ^ key;
      return v >= 32 && v <= 126 ? String.fromCharCode(v) : '.';
    })
    .join('');
}

function formatMs(ms) {
  if (!Number.isFinite(ms) || ms <= 0) return '';
  return `${(ms / 1000).toFixed(1)}s`;
}

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

class GymTrackOverlay {
  constructor() {
    this.initialized = false;
    this.isOpen = false;
    this.view = 'overview'; // 'overview' | 'track' | 'play' | 'victory' | 'failed'
    this.trackId = 'crypto';
    this.activeTier = null;
    this.qaUnlockAll = false;
    this.seenMechanics = new Set();

    this.hearts = 3;
    this.notice = null;
    this.noticeTimer = null;
    this.wrongCooldownUntil = 0;
    this.wrongCooldownInterval = null;
    this.wrongFlashTimer = null;
    this.lastFailReason = '';
    this.runStartMs = 0;
    this.runElapsedMs = 0;
    this.isNewBestTime = false;
    this.clockInterval = null;
    this.notesModalEl = null;

    // Active mechanic state
    this.stepIdx = 0;
    this.caesarShift = 0;
    this.xorKeyIdx = 0;
    this.spotPicked = new Set();
    this.cmdTokens = [];
    this.chmodBits = [];
    this.swState = {};

    this.getState = null;
    this.onDrillCleared = null;
    this.backdrop = null;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('gym-track-overlay-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'gym-track-overlay-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = GYM_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'gym-backdrop';
    document.body.appendChild(this.backdrop);

    // Block accidental double-taps inside drill body/footer during 3s wrong-answer cooldown
    this.backdrop.addEventListener(
      'click',
      (e) => {
        if (Date.now() >= this.wrongCooldownUntil) return;
        const inLockZone = Boolean(e.target?.closest?.('.gym-body button, .gym-footer button'));
        if (!inLockZone) return;
        e.preventDefault();
        e.stopPropagation();
      },
      true
    );

    window.addEventListener('keydown', (e) => {
      if (!this.isOpen || e.key !== 'Escape') return;
      if (spotlightTour.isOpen) return;
      e.preventDefault();
      soundManager.playSfx('tap');
      if (this.notesModalEl) {
        this.closeNotesModal();
      } else {
        this.close();
      }
    });
  }

  open({ trackId = null, getState, onDrillCleared }) {
    this.init();
    this.clearWrongCooldown();
    this.stopClock();
    this.closeNotesModal();
    spotlightTour.close();
    this.getState = getState;
    this.onDrillCleared = onDrillCleared;
    this.notice = null;
    this.activeTier = null;

    if (trackId && GYM_TRACKS[trackId]) {
      this.trackId = trackId;
      this.view = 'track';
    } else {
      this.view = 'overview';
    }

    this.isOpen = true;
    this.backdrop.classList.add('is-open');
    soundManager.setTaskMusicActive(true);
    this.render();
  }

  close() {
    if (!this.isOpen) return;
    this.clearWrongCooldown();
    this.stopClock();
    this.closeNotesModal();
    spotlightTour.close();
    if (this.noticeTimer) {
      clearTimeout(this.noticeTimer);
      this.noticeTimer = null;
    }
    this.isOpen = false;
    this.backdrop?.classList.remove('is-open');
    soundManager.setTaskMusicActive(false);
  }

  stopClock() {
    if (this.clockInterval) {
      clearInterval(this.clockInterval);
      this.clockInterval = null;
    }
  }

  closeNotesModal() {
    if (this.notesModalEl) {
      this.notesModalEl.remove();
      this.notesModalEl = null;
    }
  }

  setNotice(text, ok = false) {
    if (this.noticeTimer) {
      clearTimeout(this.noticeTimer);
      this.noticeTimer = null;
    }
    this.notice = text ? { text, ok } : null;
    this.syncNoticeDom();
    if (text) {
      this.noticeTimer = setTimeout(() => {
        if (this.isOpen && this.notice) {
          this.notice = null;
          this.syncNoticeDom();
        }
      }, ok ? 3200 : 4600);
    }
  }

  clearWrongCooldown() {
    this.wrongCooldownUntil = 0;
    if (this.wrongCooldownInterval) {
      clearInterval(this.wrongCooldownInterval);
      this.wrongCooldownInterval = null;
    }
    if (this.wrongFlashTimer) {
      clearTimeout(this.wrongFlashTimer);
      this.wrongFlashTimer = null;
    }
    const shell = this.backdrop?.querySelector('.gym-shell');
    shell?.classList.remove('is-wrong-cooldown', 'is-wrong-flash');
  }

  syncNoticeDom() {
    const slot = this.backdrop?.querySelector('.gym-notice-slot');
    if (!slot) return;
    if (!this.notice || this.view !== 'play') {
      slot.innerHTML = '';
      slot.classList.remove('is-visible');
      return;
    }
    const cls = this.notice.isWrong ? 'is-wrong' : this.notice.ok ? 'is-ok' : '';
    const badgeHtml = this.notice.badge
      ? `<span class="gym-wrong-badge">${escapeHtml(this.notice.badge)}</span>`
      : '';
    slot.innerHTML = `<div class="gym-notice ${cls}"><span>${badgeHtml}${escapeHtml(
      this.notice.text
    )}</span></div>`;
    slot.classList.add('is-visible');
  }

  isDrillDone(drillId, state) {
    return Boolean(
      (state.completedPuzzles || []).includes(drillId) || (state.masteryStars?.[drillId] || 0) > 0
    );
  }

  startTier(tierObj) {
    this.clearWrongCooldown();
    this.stopClock();
    this.activeTier = tierObj;
    this.hearts = 3;
    this.notice = null;
    this.lastFailReason = '';
    this.stepIdx = 0;
    this.caesarShift = 0;
    this.xorKeyIdx = 0;
    this.spotPicked = new Set();
    this.cmdTokens = [];
    this.isNewBestTime = false;
    this.runStartMs = Date.now();
    this.runElapsedMs = 0;

    if (tierObj.mechanic === 'chmod_lock') {
      this.chmodBits = [...tierObj.files[0].startBits];
    }
    if (tierObj.mechanic === 'switchboard') {
      this.swState = {};
      for (const sw of tierObj.switches) {
        this.swState[sw.id] = sw.startOn;
      }
    }

    this.view = 'play';
    if (tierObj.timed) {
      this.clockInterval = setInterval(() => {
        if (!this.isOpen || this.view !== 'play') return;
        const tEl = this.backdrop?.querySelector('.js-gym-timer');
        if (tEl) tEl.textContent = formatMs(Date.now() - this.runStartMs);
      }, 150);
    }

    this.render();

    if (!this.seenMechanics.has(tierObj.mechanic)) {
      this.seenMechanics.add(tierObj.mechanic);
      requestAnimationFrame(() => {
        if (this.isOpen && this.view === 'play') {
          this.launchTour(tierObj.mechanic);
        }
      });
    }
  }

  launchTour(mechanicKey) {
    const steps = GYM_TOURS[mechanicKey];
    if (!steps || !steps.length) return;
    spotlightTour.start({
      steps,
      scopeEl: this.backdrop,
      onDone: () => {}
    });
  }

  loseHeart(reason) {
    if (Date.now() < this.wrongCooldownUntil) return;
    soundManager.playSfx('error');
    this.hearts = Math.max(0, this.hearts - 1);
    this.lastFailReason = reason;
    if (this.hearts <= 0) {
      this.clearWrongCooldown();
      this.stopClock();
      this.view = 'failed';
      this.notice = null;
      this.render();
      return;
    }

    this.wrongCooldownUntil = Date.now() + 3000;
    this.renderHeartsOnly();

    const shell = this.backdrop?.querySelector('.gym-shell');
    if (shell) {
      shell.classList.remove('is-wrong-flash');
      void shell.offsetWidth;
      shell.classList.add('is-wrong-flash', 'is-wrong-cooldown');
    }
    if (this.wrongFlashTimer) clearTimeout(this.wrongFlashTimer);
    this.wrongFlashTimer = setTimeout(() => {
      this.backdrop?.querySelector('.gym-shell')?.classList.remove('is-wrong-flash');
      this.wrongFlashTimer = null;
    }, 420);

    if (this.wrongCooldownInterval) clearInterval(this.wrongCooldownInterval);
    if (this.noticeTimer) {
      clearTimeout(this.noticeTimer);
      this.noticeTimer = null;
    }

    const tick = () => {
      const remMs = this.wrongCooldownUntil - Date.now();
      if (remMs > 0) {
        const sec = Math.max(1, Math.ceil(remMs / 1000));
        this.notice = {
          ok: false,
          isWrong: true,
          badge: `WRONG! -1 HEART (${this.hearts} left) | WAIT ${sec}s`,
          text: reason
        };
        this.syncNoticeDom();
      } else {
        clearInterval(this.wrongCooldownInterval);
        this.wrongCooldownInterval = null;
        this.wrongCooldownUntil = 0;
        this.backdrop?.querySelector('.gym-shell')?.classList.remove('is-wrong-cooldown');
        if (this.isOpen && this.view === 'play' && this.notice?.isWrong) {
          this.notice = {
            ok: false,
            isWrong: true,
            badge: `WRONG! -1 HEART (${this.hearts} left)`,
            text: reason
          };
          this.syncNoticeDom();
          this.noticeTimer = setTimeout(() => {
            if (this.isOpen && this.notice && Date.now() >= this.wrongCooldownUntil) {
              this.notice = null;
              this.syncNoticeDom();
            }
          }, 2600);
        }
      }
    };

    tick();
    this.wrongCooldownInterval = setInterval(tick, 250);
  }

  renderHeartsOnly() {
    const hEl = this.backdrop?.querySelector('.gym-hearts');
    if (!hEl) return;
    hEl.innerHTML = [1, 2, 3]
      .map(
        (n) =>
          `<svg class="gym-heart ${n <= this.hearts ? 'is-full' : 'is-empty'}" viewBox="0 0 16 16" fill="currentColor"><path d="M8 14L2.2 8.4C0.9 7.1 0.9 5 2.2 3.7C3.5 2.4 5.6 2.4 6.9 3.7L8 4.8L9.1 3.7C10.4 2.4 12.5 2.4 13.8 3.7C15.1 5 15.1 7.1 13.8 8.4L8 14Z"/></svg>`
      )
      .join('');
  }

  completeTier() {
    this.clearWrongCooldown();
    this.stopClock();
    this.runElapsedMs = Math.max(500, Date.now() - this.runStartMs);
    const tier = this.activeTier;
    const track = GYM_TRACKS[this.trackId];
    const state = this.getState ? this.getState() : {};
    const prevBest = state.drillBestTimesMs?.[tier.id];
    this.isNewBestTime = Boolean(tier.timed && (!prevBest || this.runElapsedMs < prevBest));

    soundManager.playSfx(tier.tier === 3 ? 'seal' : 'save');
    if (typeof this.onDrillCleared === 'function') {
      this.onDrillCleared({
        trackId: track.id,
        drillId: tier.id,
        tierNum: tier.tier,
        stars: Math.max(1, Math.min(3, this.hearts)),
        elapsedMs: tier.timed ? this.runElapsedMs : null,
        guideCardId: tier.tier === 3 ? track.guideCard.id : null,
        journalEntry:
          tier.tier === 3
            ? `Mastered all 3 tiers of the ${track.title} at the Academy Gymnasium Expo (${formatMs(
                this.runElapsedMs
              )}) & unlocked the ${track.guideCard.title} Field Guide Card!`
            : null
      });
    }
    this.notice = null;
    this.view = 'victory';
    this.render();
  }

  openStudyNotes(track) {
    this.closeNotesModal();
    const modal = document.createElement('div');
    modal.className = 'gym-notes-modal';
    const itemsHtml = track.studyNotes
      .map((line) => `<div class="gym-note-item">${escapeHtml(line)}</div>`)
      .join('');
    modal.innerHTML = `
      <div class="gym-notes-box" role="dialog" aria-modal="true" aria-label="Track Study Notes">
        <div class="gym-title" style="color:${track.accent};">${escapeHtml(track.title)} // STUDY NOTES</div>
        <div class="gym-notes-list">${itemsHtml}</div>
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" class="gym-btn-primary js-close-notes" style="flex:0 0 auto;padding:7px 14px;">GOT IT</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    this.notesModalEl = modal;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        soundManager.playSfx('tap');
        this.closeNotesModal();
      }
    });
    modal.querySelector('.js-close-notes').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.closeNotesModal();
    });
  }

  render() {
    const state = this.getState ? this.getState() : { completedPuzzles: [], masteryStars: {}, drillBestTimesMs: {} };
    const track = GYM_TRACKS[this.trackId] || GYM_TRACKS.crypto;
    const accent = this.view === 'overview' ? '#38bdf8' : track.accent;

    let headTitle = 'GYMNASIUM CYBER EXPO // 5 SPECIALIST STUDY TRACKS';
    if (this.view === 'track') headTitle = `${track.mentorName} // ${track.title}`;
    else if (this.view === 'play' && this.activeTier) {
      headTitle = `TIER ${this.activeTier.tier} // ${this.activeTier.title.toUpperCase()}`;
    } else if (this.view === 'victory') headTitle = `${track.title} // DRILL CLEARED`;
    else if (this.view === 'failed') headTitle = `${track.title} // RESET`;

    const rightControls = [];
    if (this.view === 'play') {
      if (this.activeTier?.timed) {
        rightControls.push(`<span class="gym-timer js-gym-timer">${formatMs(Date.now() - this.runStartMs)}</span>`);
      }
      rightControls.push('<div class="gym-hearts"></div>');
      rightControls.push('<button type="button" class="gym-hdr-btn js-gym-notes">NOTES</button>');
      rightControls.push('<button type="button" class="gym-hdr-btn is-warn js-gym-tour">?</button>');
    } else if (this.view === 'track') {
      rightControls.push('<button type="button" class="gym-hdr-btn js-gym-notes">STUDY NOTES</button>');
      if (ENABLE_QA_QUICK_JUMP) {
        rightControls.push(
          `<button type="button" class="gym-hdr-btn is-warn ${
            this.qaUnlockAll ? 'is-on' : ''
          } js-gym-qa">${this.qaUnlockAll ? 'QA: ALL' : 'QA: UNLOCK'}</button>`
        );
      }
    } else if (this.view === 'overview' && ENABLE_QA_QUICK_JUMP) {
      rightControls.push(
        `<button type="button" class="gym-hdr-btn is-warn ${
          this.qaUnlockAll ? 'is-on' : ''
        } js-gym-qa">${this.qaUnlockAll ? 'QA: ALL' : 'QA: UNLOCK'}</button>`
      );
    }
    rightControls.push('<button type="button" class="gym-close-btn js-gym-close">EXIT [X]</button>');

    this.backdrop.innerHTML = `
      <div class="gym-shell" style="--gym-accent:${accent};" role="dialog" aria-modal="true" aria-label="${escapeHtml(headTitle)}">
        <div class="gym-head">
          <div class="gym-head-left">
            <span class="gym-dot"></span>
            <div class="gym-title">${escapeHtml(headTitle)}</div>
          </div>
          <div class="gym-head-right">${rightControls.join('')}</div>
        </div>
        <div class="gym-notice-slot"></div>
        <div class="gym-body js-gym-body"></div>
        <div class="gym-footer js-gym-footer"></div>
      </div>
    `;

    this.backdrop.querySelector('.js-gym-close').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
    });
    const notesBtn = this.backdrop.querySelector('.js-gym-notes');
    if (notesBtn) {
      notesBtn.addEventListener('click', () => {
        soundManager.playSfx('page');
        this.openStudyNotes(track);
      });
    }
    const tourBtn = this.backdrop.querySelector('.js-gym-tour');
    if (tourBtn && this.activeTier) {
      tourBtn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.launchTour(this.activeTier.mechanic);
      });
    }
    const qaBtn = this.backdrop.querySelector('.js-gym-qa');
    if (qaBtn) {
      qaBtn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.qaUnlockAll = !this.qaUnlockAll;
        this.render();
      });
    }

    const bodyEl = this.backdrop.querySelector('.js-gym-body');
    const footEl = this.backdrop.querySelector('.js-gym-footer');

    if (this.view === 'overview') {
      this.renderOverview(bodyEl, footEl, state);
    } else if (this.view === 'track') {
      this.renderTrackMenu(bodyEl, footEl, track, state);
    } else if (this.view === 'play') {
      this.renderHeartsOnly();
      this.syncNoticeDom();
      this.renderActiveDrill(bodyEl, footEl);
    } else if (this.view === 'victory') {
      this.renderVictory(bodyEl, footEl, track);
    } else if (this.view === 'failed') {
      this.renderFailed(bodyEl, footEl);
    }
  }

  renderOverview(bodyEl, footEl, state) {
    let totalDone = 0;
    const rowsHtml = GYM_TRACK_ORDER.map((id) => {
      const tr = GYM_TRACKS[id];
      const done = tr.tiers.filter((t) => this.isDrillDone(t.id, state)).length;
      totalDone += done;
      const t3Best = state.drillBestTimesMs?.[tr.tiers[2].id];
      const allDone = done === 3;
      return `
        <button type="button" class="gym-tier-card ${allDone ? 'is-cleared' : ''} js-pick-track" data-tid="${id}">
          <div class="gym-tier-meta">
            <div class="gym-tier-badges">
              <span class="gym-badge" style="border-color:${tr.accent};color:${tr.accent};">${escapeHtml(tr.courtSpot)}</span>
              <span class="gym-badge">${done} / 3 TIERS</span>
              ${t3Best ? `<span class="gym-best-time">BEST: ${formatMs(t3Best)}</span>` : ''}
            </div>
            <div class="gym-tier-title">${escapeHtml(tr.title)}</div>
            <div class="gym-tier-sub">${escapeHtml(tr.tagline)}</div>
          </div>
          <span class="gym-cta">${allDone ? 'MASTERED' : 'OPEN ->'}</span>
        </button>
      `;
    }).join('');

    bodyEl.innerHTML = `
      <div class="gym-subbar">
        <span>Pick any Specialist Track to study ONE cybersecurity category deeply from Tier 1 to Tier 3!</span>
        <strong>${totalDone} / 15 CLEARED</strong>
      </div>
      <div class="gym-track-grid">${rowsHtml}</div>
    `;
    footEl.classList.remove('is-visible');

    bodyEl.querySelectorAll('.js-pick-track').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundManager.playSfx('interact');
        this.trackId = btn.dataset.tid;
        this.view = 'track';
        this.render();
      });
    });
  }

  renderTrackMenu(bodyEl, footEl, track, state) {
    const doneCount = track.tiers.filter((t) => this.isDrillDone(t.id, state)).length;

    const cardsHtml = track.tiers
      .map((tier) => {
        const cleared = this.isDrillDone(tier.id, state);
        const prereqOk = !tier.prereqId || this.isDrillDone(tier.prereqId, state) || this.qaUnlockAll;
        const stars = cleared ? Math.max(1, Math.min(3, state.masteryStars?.[tier.id] || 3)) : 0;
        const starStr = cleared ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '';
        const bestMs = state.drillBestTimesMs?.[tier.id];
        const cls = cleared ? 'is-cleared' : prereqOk ? '' : 'is-locked';
        const cta = cleared ? 'REPLAY' : prereqOk ? 'START ->' : 'LOCKED';
        const sub = prereqOk ? tier.subtitle : `LOCKED: Clear Tier ${tier.tier - 1} first!`;

        return `
          <button type="button" class="gym-tier-card ${cls} js-start-tier" data-idx="${tier.tier - 1}" ${
            prereqOk ? '' : 'disabled'
          }>
            <div class="gym-tier-meta">
              <div class="gym-tier-badges">
                <span class="gym-badge">TIER ${tier.tier}${tier.timed ? ' // TIMED' : ''}</span>
                ${starStr ? `<span class="gym-stars">${starStr}</span>` : ''}
                ${bestMs ? `<span class="gym-best-time">BEST: ${formatMs(bestMs)}</span>` : ''}
              </div>
              <div class="gym-tier-title">${escapeHtml(tier.title)}</div>
              <div class="gym-tier-sub">${escapeHtml(sub)}</div>
            </div>
            <span class="gym-cta">${cta}</span>
          </button>
        `;
      })
      .join('');

    bodyEl.innerHTML = `
      <div class="gym-subbar">
        <span>${escapeHtml(track.tagline)}</span>
        <strong>${doneCount} / 3 TIERS</strong>
      </div>
      <div class="gym-track-grid">${cardsHtml}</div>
    `;

    footEl.innerHTML = `
      <button type="button" class="gym-btn-sec js-all-tracks">&lt;- ALL 5 EXPO TRACKS</button>
      <button type="button" class="gym-btn-primary js-open-notes-foot">READ TRACK STUDY NOTES</button>
    `;
    footEl.classList.add('is-visible');

    bodyEl.querySelectorAll('.js-start-tier').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundManager.playSfx('interact');
        const tier = track.tiers[Number(btn.dataset.idx)];
        if (tier) this.startTier(tier);
      });
    });
    footEl.querySelector('.js-all-tracks').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.view = 'overview';
      this.render();
    });
    footEl.querySelector('.js-open-notes-foot').addEventListener('click', () => {
      soundManager.playSfx('page');
      this.openStudyNotes(track);
    });
  }

  renderActiveDrill(bodyEl, footEl) {
    const tier = this.activeTier;
    if (!tier) return;

    if (tier.mechanic === 'sorter') this.renderSorter(bodyEl, footEl, tier);
    else if (tier.mechanic === 'cipher_dial') this.renderCipherDial(bodyEl, footEl, tier);
    else if (tier.mechanic === 'spotter') this.renderSpotter(bodyEl, footEl, tier);
    else if (tier.mechanic === 'cmd_builder') this.renderCmdBuilder(bodyEl, footEl, tier);
    else if (tier.mechanic === 'chmod_lock') this.renderChmodLock(bodyEl, footEl, tier);
    else if (tier.mechanic === 'switchboard') this.renderSwitchboard(bodyEl, footEl, tier);
  }

  // --- MECHANIC 1: RAPID CLASSIFIER / SPRINT SORTER ---
  renderSorter(bodyEl, footEl, tier) {
    const item = tier.items[this.stepIdx];
    bodyEl.innerHTML = `
      <div class="gym-goal-pill">${escapeHtml(tier.goal)}</div>
      <div class="gym-card-stage">
        <div class="gym-prog-row">
          <span>${escapeHtml(item.badge)}</span>
          <span>PROGRESS: ${this.stepIdx + 1} / ${tier.items.length}</span>
        </div>
        <div class="gym-item-title">${escapeHtml(item.title)}</div>
        <div class="gym-item-det">${escapeHtml(item.detail)}</div>
      </div>
    `;

    footEl.innerHTML = tier.buckets
      .map(
        (b) =>
          `<button type="button" class="gym-btn-choice js-sort-pick" data-bid="${escapeHtml(b.id)}">${escapeHtml(
            b.label
          )}</button>`
      )
      .join('');
    footEl.classList.add('is-visible');

    footEl.querySelectorAll('.js-sort-pick').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.bid !== item.answer) {
          this.loseHeart(item.wrongHint);
          return;
        }
        soundManager.playSfx('interact');
        if (this.stepIdx >= tier.items.length - 1) {
          this.completeTier();
        } else {
          this.stepIdx += 1;
          this.setNotice(item.okMsg, true);
          this.render();
        }
      });
    });
  }

  // --- MECHANIC 2: LIVE CAESAR SHIFT DIAL & XOR BYTE KEY DECODER ---
  renderCipherDial(bodyEl, footEl, tier) {
    const round = tier.rounds[this.stepIdx];
    const isCaesar = round.kind === 'caesar';
    const liveOut = isCaesar
      ? caesarDecrypt(round.ciphertext, this.caesarShift)
      : xorDecodeBytes(round.hexBytes, round.keys[this.xorKeyIdx]);
    const rawLine = isCaesar
      ? `CIPHERTEXT: ${round.ciphertext}`
      : `RAW HEX: ${round.hexBytes.map((b) => '0x' + b.toString(16).toUpperCase().padStart(2, '0')).join(' ')}`;

    const controlsHtml = isCaesar
      ? `
        <button type="button" class="gym-dial-btn js-shift" data-d="-1">&lt;- SHIFT -1</button>
        <div class="gym-dial-readout">SHIFT: -${this.caesarShift}</div>
        <button type="button" class="gym-dial-btn js-shift" data-d="1">SHIFT +1 -&gt;</button>
      `
      : round.keys
          .map(
            (k, i) =>
              `<button type="button" class="gym-dial-btn ${
                i === this.xorKeyIdx ? 'is-active' : ''
              } js-xor-key" data-ki="${i}">KEY 0x${k.toString(16).toUpperCase()}</button>`
          )
          .join('');

    bodyEl.innerHTML = `
      <div class="gym-goal-pill">${escapeHtml(tier.goal)}</div>
      <div class="gym-cipher-screen">
        <div class="gym-cipher-lbl">${escapeHtml(round.label)}</div>
        <div class="gym-cipher-raw">${escapeHtml(rawLine)}</div>
        <div class="gym-cipher-out">${escapeHtml(liveOut)}</div>
        <div class="gym-item-det">${escapeHtml(round.clue)}</div>
      </div>
      <div class="gym-dial-controls">${controlsHtml}</div>
    `;

    footEl.innerHTML = `
      <button type="button" class="gym-btn-sec js-back-track">BACK</button>
      <button type="button" class="gym-btn-primary js-lock-plain">LOCK PLAINTEXT -&gt;</button>
    `;
    footEl.classList.add('is-visible');

    bodyEl.querySelectorAll('.js-shift').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.caesarShift = (this.caesarShift + Number(btn.dataset.d) + 26) % 26;
        this.render();
      });
    });
    bodyEl.querySelectorAll('.js-xor-key').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.xorKeyIdx = Number(btn.dataset.ki);
        this.render();
      });
    });
    footEl.querySelector('.js-back-track').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.view = 'track';
      this.render();
    });
    footEl.querySelector('.js-lock-plain').addEventListener('click', () => {
      const ok = isCaesar
        ? this.caesarShift === round.targetShift
        : round.keys[this.xorKeyIdx] === round.targetKey;
      if (!ok) {
        this.loseHeart(
          isCaesar
            ? 'Still looks scrambled! Keep stepping the Caesar dial until real English campus words appear!'
            : 'That XOR key produced garbled characters! Try another hex key until a real English word appears!'
        );
        return;
      }
      soundManager.playSfx('interact');
      if (this.stepIdx >= tier.rounds.length - 1) {
        this.completeTier();
      } else {
        this.stepIdx += 1;
        this.xorKeyIdx = 0;
        this.setNotice(`Decoded "${round.plaintext}"! Now crack Signal 2 using single-byte XOR!`, true);
        this.render();
      }
    });
  }

  // --- MECHANIC 3: INTERACTIVE ARTIFACT SPOTTER (OSINT & FORENSICS) ---
  renderSpotter(bodyEl, footEl, tier) {
    const linesHtml = tier.lines
      .map((ln) => {
        const picked = this.spotPicked.has(ln.id);
        return `
          <button type="button" class="gym-spot-btn ${picked ? 'is-picked' : ''} js-spot-line" data-lid="${escapeHtml(
            ln.id
          )}">
            ${picked ? '[X] ' : '[ ] '}${escapeHtml(ln.text)}
          </button>
        `;
      })
      .join('');

    bodyEl.innerHTML = `
      <div class="gym-goal-pill">${escapeHtml(tier.goal)}</div>
      <div class="gym-spot-head">
        <span>${escapeHtml(tier.artifactTitle)}</span>
        <span>MARKED: ${this.spotPicked.size} / ${tier.targetCount}</span>
      </div>
      <div class="gym-spot-list">${linesHtml}</div>
    `;

    footEl.innerHTML = `
      <button type="button" class="gym-btn-sec js-spot-clear">CLEAR</button>
      <button type="button" class="gym-btn-primary js-spot-verify">VERIFY SELECTION</button>
    `;
    footEl.classList.add('is-visible');

    bodyEl.querySelectorAll('.js-spot-line').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        const id = btn.dataset.lid;
        if (this.spotPicked.has(id)) this.spotPicked.delete(id);
        else this.spotPicked.add(id);
        this.render();
      });
    });
    footEl.querySelector('.js-spot-clear').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.spotPicked.clear();
      this.render();
    });
    footEl.querySelector('.js-spot-verify').addEventListener('click', () => {
      const expected = tier.lines.filter((l) => l.isTarget).map((l) => l.id).sort();
      const got = [...this.spotPicked].sort();
      if (JSON.stringify(expected) !== JSON.stringify(got)) {
        this.loseHeart(tier.wrongHint);
        return;
      }
      this.completeTier();
    });
  }

  // --- MECHANIC 4: SHELL COMMAND CHIP BUILDER (LINUX TIER 1) ---
  renderCmdBuilder(bodyEl, footEl, tier) {
    const task = tier.tasks[this.stepIdx];
    const built = this.cmdTokens.join(' ');

    const chipsHtml = task.chips
      .map(
        (ch, idx) =>
          `<button type="button" class="gym-chip-btn js-cmd-chip" data-ci="${idx}">${escapeHtml(ch)}</button>`
      )
      .join('');

    bodyEl.innerHTML = `
      <div class="gym-goal-pill">${escapeHtml(task.label)}: ${escapeHtml(task.prompt)}</div>
      <div class="gym-cmd-preview">
        <div class="gym-cmd-line">$ ${built ? escapeHtml(built) : '_'}</div>
        <button type="button" class="gym-hdr-btn is-warn js-cmd-undo" ${
          this.cmdTokens.length ? '' : 'disabled'
        }>&lt;- UNDO</button>
      </div>
      <div class="gym-chip-wrap">${chipsHtml}</div>
    `;

    footEl.innerHTML = `
      <button type="button" class="gym-btn-sec js-cmd-clear">CLEAR</button>
      <button type="button" class="gym-btn-primary js-cmd-run">RUN COMMAND -&gt;</button>
    `;
    footEl.classList.add('is-visible');

    bodyEl.querySelectorAll('.js-cmd-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        const tok = task.chips[Number(btn.dataset.ci)];
        if (tok) {
          this.cmdTokens.push(tok);
          this.render();
        }
      });
    });
    const undo = bodyEl.querySelector('.js-cmd-undo');
    if (undo) {
      undo.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.cmdTokens.pop();
        this.render();
      });
    }
    footEl.querySelector('.js-cmd-clear').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.cmdTokens = [];
      this.render();
    });
    footEl.querySelector('.js-cmd-run').addEventListener('click', () => {
      if (JSON.stringify(this.cmdTokens) !== JSON.stringify(task.expected)) {
        this.loseHeart(task.wrongHint);
        return;
      }
      soundManager.playSfx('interact');
      if (this.stepIdx >= tier.tasks.length - 1) {
        this.completeTier();
      } else {
        this.stepIdx += 1;
        this.cmdTokens = [];
        this.setNotice(`Output: ${task.simOutput}`, true);
        this.render();
      }
    });
  }

  // --- MECHANIC 5: LIVE CHMOD OCTAL BIT LOCK (LINUX TIER 2) ---
  renderChmodLock(bodyEl, footEl, tier) {
    const file = tier.files[this.stepIdx];
    const b = this.chmodBits;
    const d0 = (b[0] ? 4 : 0) + (b[1] ? 2 : 0) + (b[2] ? 1 : 0);
    const d1 = (b[3] ? 4 : 0) + (b[4] ? 2 : 0) + (b[5] ? 1 : 0);
    const d2 = (b[6] ? 4 : 0) + (b[7] ? 2 : 0) + (b[8] ? 1 : 0);
    const octal = `${d0}${d1}${d2}`;
    const rwx = [
      b[0] ? 'r' : '-', b[1] ? 'w' : '-', b[2] ? 'x' : '-',
      b[3] ? 'r' : '-', b[4] ? 'w' : '-', b[5] ? 'x' : '-',
      b[6] ? 'r' : '-', b[7] ? 'w' : '-', b[8] ? 'x' : '-'
    ].join('');

    const groups = [
      { who: 'OWNER', digit: d0, offset: 0 },
      { who: 'GROUP', digit: d1, offset: 3 },
      { who: 'OTHER', digit: d2, offset: 6 }
    ];

    const colsHtml = groups
      .map(
        (g) => `
          <div class="gym-chmod-col">
            <div class="gym-chmod-who">${g.who}</div>
            <div class="gym-chmod-digit">${g.digit}</div>
            <div class="gym-bit-row">
              <button type="button" class="gym-bit-btn ${b[g.offset] ? 'is-on' : ''} js-bit" data-bi="${g.offset}">R(4)</button>
              <button type="button" class="gym-bit-btn ${b[g.offset + 1] ? 'is-on' : ''} js-bit" data-bi="${g.offset + 1}">W(2)</button>
              <button type="button" class="gym-bit-btn ${b[g.offset + 2] ? 'is-on' : ''} js-bit" data-bi="${g.offset + 2}">X(1)</button>
            </div>
          </div>
        `
      )
      .join('');

    bodyEl.innerHTML = `
      <div class="gym-goal-pill">FILE ${this.stepIdx + 1} / ${tier.files.length}: ${escapeHtml(file.desc)}</div>
      <div class="gym-chmod-banner">
        <span class="gym-chmod-file">${escapeHtml(file.name)}</span>
        <span class="gym-chmod-live">chmod ${octal} (-${rwx})</span>
      </div>
      <div class="gym-chmod-grid">${colsHtml}</div>
    `;

    footEl.innerHTML = `
      <button type="button" class="gym-btn-sec js-back-track">BACK</button>
      <button type="button" class="gym-btn-primary js-apply-chmod">APPLY chmod ${octal}</button>
    `;
    footEl.classList.add('is-visible');

    bodyEl.querySelectorAll('.js-bit').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        const idx = Number(btn.dataset.bi);
        this.chmodBits[idx] = !this.chmodBits[idx];
        this.render();
      });
    });
    footEl.querySelector('.js-back-track').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.view = 'track';
      this.render();
    });
    footEl.querySelector('.js-apply-chmod').addEventListener('click', () => {
      if (octal !== file.targetOctal) {
        this.loseHeart(file.wrongHint);
        return;
      }
      soundManager.playSfx('interact');
      if (this.stepIdx >= tier.files.length - 1) {
        this.completeTier();
      } else {
        this.stepIdx += 1;
        this.chmodBits = [...tier.files[this.stepIdx].startBits];
        this.setNotice(`Locked ${file.name} cleanly to chmod ${octal}!`, true);
        this.render();
      }
    });
  }

  // --- MECHANIC 6: POLICY SWITCHBOARD (FIREWALL PORTS & CLOUD S3/IAM) ---
  renderSwitchboard(bodyEl, footEl, tier) {
    const rowsHtml = tier.switches
      .map((sw) => {
        const isOn = Boolean(this.swState[sw.id]);
        return `
          <div class="gym-sw-row">
            <div class="gym-sw-text">
              <strong>${escapeHtml(sw.title)}</strong>
              <span>${escapeHtml(sw.desc)}</span>
            </div>
            <button type="button" class="gym-sw-btn ${isOn ? 'is-on' : ''} js-sw-tog" data-sid="${escapeHtml(sw.id)}">
              ${isOn ? escapeHtml(tier.onLabel) : escapeHtml(tier.offLabel)}
            </button>
          </div>
        `;
      })
      .join('');

    bodyEl.innerHTML = `
      <div class="gym-goal-pill">${escapeHtml(tier.goal)}</div>
      <div class="gym-sw-list">${rowsHtml}</div>
    `;

    footEl.innerHTML = `
      <button type="button" class="gym-btn-sec js-back-track">BACK</button>
      <button type="button" class="gym-btn-primary js-apply-sw">APPLY POLICY -&gt;</button>
    `;
    footEl.classList.add('is-visible');

    bodyEl.querySelectorAll('.js-sw-tog').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        const id = btn.dataset.sid;
        this.swState[id] = !this.swState[id];
        this.render();
      });
    });
    footEl.querySelector('.js-back-track').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.view = 'track';
      this.render();
    });
    footEl.querySelector('.js-apply-sw').addEventListener('click', () => {
      for (const sw of tier.switches) {
        if (Boolean(this.swState[sw.id]) !== sw.targetOn) {
          this.loseHeart(sw.wrongHint);
          return;
        }
      }
      this.completeTier();
    });
  }

  renderVictory(bodyEl, footEl, track) {
    const tier = this.activeTier;
    const stars = Math.max(1, Math.min(3, this.hearts));
    const starStr = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    const nextTier = track.tiers[tier.tier] || null;
    const timeLine = tier.timed
      ? `<div style="font-size:12px;font-weight:900;color:#fde047;">TIME: ${formatMs(this.runElapsedMs)}${
          this.isNewBestTime ? ' (NEW BEST RECORD!)' : ''
        }</div>`
      : '';
    const extraMsg =
      tier.tier === 3
        ? `Track Mastered! Unlocked "${track.guideCard.title}" in your Cyber Phone Field Guide!`
        : `Tier ${tier.tier + 1} (${nextTier.title}) is now unlocked on this booth!`;

    bodyEl.innerHTML = `
      <div class="gym-end-card">
        <div class="gym-end-title">TIER ${tier.tier} CLEARED: ${escapeHtml(tier.title.toUpperCase())}</div>
        <div class="gym-end-stars">${starStr}</div>
        ${timeLine}
        <div style="font-size:11px;color:#ffffff;line-height:1.45;">${escapeHtml(extraMsg)}</div>
      </div>
    `;

    footEl.innerHTML = `
      <button type="button" class="gym-btn-sec js-v-hub">TRACK MENU</button>
      ${
        nextTier
          ? `<button type="button" class="gym-btn-primary js-v-next">START TIER ${nextTier.tier} -&gt;</button>`
          : `<button type="button" class="gym-btn-primary js-v-replay">BEAT BEST TIME</button>`
      }
    `;
    footEl.classList.add('is-visible');

    footEl.querySelector('.js-v-hub').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.view = 'track';
      this.render();
    });
    const nextBtn = footEl.querySelector('.js-v-next');
    if (nextBtn && nextTier) {
      nextBtn.addEventListener('click', () => {
        soundManager.playSfx('interact');
        this.startTier(nextTier);
      });
    }
    const repBtn = footEl.querySelector('.js-v-replay');
    if (repBtn) {
      repBtn.addEventListener('click', () => {
        soundManager.playSfx('interact');
        this.startTier(tier);
      });
    }
  }

  renderFailed(bodyEl, footEl) {
    bodyEl.innerHTML = `
      <div class="gym-end-card is-fail">
        <div class="gym-end-title">DRILL RESET - 0 / 3 HEARTS</div>
        <div style="font-size:11px;color:#ffffff;line-height:1.45;">
          <strong>Tip from your Mentor:</strong><br/>
          ${escapeHtml(this.lastFailReason || 'Review Track Study Notes and give it another clean run!')}
        </div>
      </div>
    `;
    footEl.innerHTML = `
      <button type="button" class="gym-btn-sec js-f-hub">TRACK MENU</button>
      <button type="button" class="gym-btn-primary js-f-retry">TRY AGAIN (3 HEARTS)</button>
    `;
    footEl.classList.add('is-visible');

    footEl.querySelector('.js-f-hub').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.view = 'track';
      this.render();
    });
    footEl.querySelector('.js-f-retry').addEventListener('click', () => {
      soundManager.playSfx('interact');
      this.startTier(this.activeTier);
    });
  }
}

export const gymTrackOverlay = new GymTrackOverlay();
