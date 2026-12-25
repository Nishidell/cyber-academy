// Android-Style Cadet Smartphone OS ("Cyber Phone")
// Home Screen + Instagram-style Messenger + Full-Screen Pokemon 3x2 World Map
// + Campus Music Radio + Seals/Mastery Stars + Notes + Field Guide + Settings (Controller, Haptics & Save)
import { soundManager } from '../systems/SoundManager.js';
import { touchControls } from './TouchControls.js';
import { getCrushProfile, normalizePlayerName } from '../systems/PlayerProfile.js';
import { FREE_ACCESS_SOUTH_PLAZA, ENABLE_QA_QUICK_JUMP } from '../systems/QuestManager.js';
import { updateChecker, APP_VERSION } from '../systems/UpdateChecker.js';

const UI_BASE = 'assets/ui_folder/UI%20banners';

const ALL_SEALS = [
  { id: 'identity_seal', name: 'Identity Seal', dept: 'Dept 1: Orientation Hall' },
  { id: 'shell_seal', name: 'Shell Seal', dept: 'Dept 2: Cafe & Linux Lab' },
  { id: 'web_seal', name: 'Web Seal', dept: 'Dept 3: Arcade & Merch Wing' },
  { id: 'guardrail_seal', name: 'Guardrail Seal', dept: 'Dept 4: AI & Robotics Studio' },
  { id: 'forensics_seal', name: 'Forensics Seal', dept: 'Dept 5: Forensics & Signals Tower' },
  { id: 'soc_seal', name: 'SOC Seal', dept: 'Dept 6: SOC Command' }
];

// Contacts metadata for Instagram-style Messenger with cropped pixel character portraits!
// Row 0 Col 3 (x=48, y=0 on 384x224 sheet) is the crisp front-facing head portrait!
const CONTACTS = {
  mika: {
    id: 'mika',
    name: 'Mika',
    handle: '@mika.sato',
    accent: '#f472b6',
    spriteUrl: 'assets/sprites/Amelia_16x16.png'
  },
  kai: {
    id: 'kai',
    name: 'Kai',
    handle: '@kai.chen',
    accent: '#4ade80',
    spriteUrl: 'assets/sprites/Adam_16x16.png'
  },
  dean: {
    id: 'dean',
    name: 'Dean Vera',
    handle: '@dean.vera',
    accent: '#facc15',
    spriteUrl: 'assets/sprites/Bob_16x16.png'
  },
  leo: {
    id: 'leo',
    name: 'Mentor Leo',
    handle: '@mentor.leo',
    accent: '#fb923c',
    spriteUrl: 'assets/sprites/npcs/npc_leo.png'
  },
  system: {
    id: 'system',
    name: 'Academy OS',
    handle: '@cyber.academy',
    accent: '#38bdf8',
    spriteUrl: null
  }
};

// 6-Sector Pokemon-Style World Map Grid:
//   [ 1 ] | [ 2: Campus Quad ] | [ 3 ]
//   [ 4 ] | [ 5: South Plaza ] | [ 6 ]
const WORLD_SECTORS = [
  {
    id: 1,
    gridCol: 0,
    gridRow: 0,
    short: 'SECTOR 1',
    name: 'Northwest Grounds',
    desc: 'Unexplored campus hills reserved for future cybersecurity expansions.',
    maps: [],
    isUnlocked: () => false
  },
  {
    id: 2,
    gridCol: 1,
    gridRow: 0,
    short: 'QUAD',
    name: 'Main Campus Quad',
    desc: 'North Hub: Cadet Dorm, Dept 1 (Orientation Hall), & Dept 2 (Cafe & Linux Lab).',
    maps: ['dorm_room', 'dorm_hallway', 'campus_quad', 'orientation_hall', 'academic_2f', 'academic_3f', 'cafe_linux_lab', 'cafe_2f'],
    mainTarget: { mapKey: 'campus_quad', spawn: 'player_spawn', label: 'MAIN QUAD' },
    subTargets: [
      { mapKey: 'dorm_room', spawn: 'from_hallway', label: 'DORM', isUnlocked: () => true },
      { mapKey: 'orientation_hall', spawn: 'from_quad', label: 'DEPT 1', isUnlocked: (f) => Boolean(f.metDeanVera) },
      {
        mapKey: 'cafe_linux_lab',
        spawn: 'from_quad',
        label: 'DEPT 2',
        isUnlocked: (f, s) => Boolean(f.reportedDept1Complete && s.includes('identity_seal'))
      }
    ],
    isUnlocked: () => true
  },
  {
    id: 3,
    gridCol: 2,
    gridRow: 0,
    short: 'SECTOR 3',
    name: 'Northeast Woods',
    desc: 'Unexplored eco-campus woods reserved for future cybersecurity expansions.',
    maps: [],
    isUnlocked: () => false
  },
  {
    id: 4,
    gridCol: 0,
    gridRow: 1,
    short: 'WEST ST',
    name: 'University West Street',
    desc: 'Off-Campus District: Gymnasium & Cyber Expo, Metro Archives (Library SQL), Defense Annex, & Byte Mart 24H.',
    maps: ['west_street', 'west_gymnasium', 'west_archives', 'west_annex', 'west_konbini'],
    mainTarget: { mapKey: 'west_street', spawn: 'from_south', label: 'WEST STREET' },
    subTargets: [
      { mapKey: 'west_gymnasium', spawn: 'from_street', label: 'GYM EXPO', isUnlocked: () => true },
      { mapKey: 'west_archives', spawn: 'from_street', label: 'ARCHIVES', isUnlocked: () => true },
      { mapKey: 'west_konbini', spawn: 'from_street', label: 'BYTE MART', isUnlocked: () => true },
      { mapKey: 'west_annex', spawn: 'from_street', label: 'ANNEX', isUnlocked: () => true }
    ],
    isUnlocked: (f, s) =>
      FREE_ACCESS_SOUTH_PLAZA || Boolean(f.reportedDept2Complete && s.includes('shell_seal'))
  },
  {
    id: 5,
    gridCol: 1,
    gridRow: 1,
    short: 'SOUTH',
    name: 'South Campus Plaza',
    desc: 'South Hub: BitBot Trivia, Pond Bridge, Dept 3 (Arcade), & Depts 4-6.',
    maps: [
      'south_campus',
      'arcade_merch_wing',
      'ai_robotics_studio',
      'ai_studio_2f',
      'forensics_tower',
      'forensics_2f',
      'soc_command',
      'soc_2f'
    ],
    mainTarget: { mapKey: 'south_campus', spawn: 'player_spawn', label: 'SOUTH PLAZA' },
    subTargets: [
      {
        mapKey: 'arcade_merch_wing',
        spawn: 'from_south',
        label: 'DEPT 3',
        isUnlocked: (f, s) =>
          FREE_ACCESS_SOUTH_PLAZA || Boolean(f.reportedDept2Complete && s.includes('shell_seal'))
      }
    ],
    isUnlocked: (f, s) =>
      FREE_ACCESS_SOUTH_PLAZA || Boolean(f.reportedDept2Complete && s.includes('shell_seal'))
  },
  {
    id: 6,
    gridCol: 2,
    gridRow: 1,
    short: 'EAST',
    name: 'East Expansion Plaza',
    desc: 'Post-Game Expansion Zone: Future home for Purple Team & CTF Arenas!',
    maps: [],
    isUnlocked: () => false
  }
];

const PHONE_CSS = `
.ph-backdrop,
.ph-backdrop * {
  box-sizing: border-box;
}
.ph-backdrop {
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(6, 10, 20, 0.82);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 10px;
  font-family: var(--font-pixel);
  color: #ffffff;
}
.ph-backdrop.is-open {
  display: flex;
}
/* Fixed-size vertical Android smartphone hardware shell matching Stitch CyberPhoneOS */
.ph-device {
  position: relative;
  width: min(308px, calc(92vh * 0.62), 88vw);
  height: min(550px, 92vh);
  flex-shrink: 0;
  background: #1e293b;
  border: 2px solid #2b4c7e;
  border-radius: 26px;
  padding: 9px 9px 7px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 20px 42px rgba(2, 6, 23, 0.86);
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 5px;
}
.ph-side-btn {
  position: absolute;
  width: 3px;
  background: #2b4c7e;
  pointer-events: none;
}
.ph-side-btn.pwr { right: -4px; top: 94px; height: 42px; border-radius: 0 2px 2px 0; }
.ph-side-btn.vol1 { left: -4px; top: 82px; height: 32px; border-radius: 2px 0 0 2px; }
.ph-side-btn.vol2 { left: -4px; top: 122px; height: 32px; border-radius: 2px 0 0 2px; }
.ph-top-notch {
  height: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
}
.ph-sensor-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #060d19;
  border: 1px solid #2b4c7e;
}
.ph-earpiece {
  width: 48px;
  height: 5px;
  border-radius: 99px;
  background: #060d19;
  border: 1px solid #2b4c7e;
}
.ph-camera-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(56, 189, 248, 0.35);
  border: 1px solid #2b4c7e;
}
.ph-chin-bar {
  height: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.ph-chin-pill {
  width: 44px;
  height: 3px;
  border-radius: 99px;
  background: #2b4c7e;
}
.ph-screen {
  position: relative;
  flex: 1;
  min-height: 0;
  background: #060d19;
  border: 2px solid #2b4c7e;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.ph-screen::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 20;
  background: repeating-linear-gradient(
    to bottom,
    rgba(6, 13, 25, 0) 0px,
    rgba(6, 13, 25, 0) 3px,
    rgba(6, 13, 25, 0.1) 4px
  );
}
.ph-status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 10px;
  background: #0f172a;
  border-bottom: 1px solid #2b4c7e;
  font-family: var(--font-pixel-head);
  font-size: 8.5px;
  font-weight: 700;
  color: #ffffff;
  flex-shrink: 0;
}
.ph-status-left,
.ph-status-right {
  display: flex;
  align-items: center;
  gap: 5px;
}
.ph-os-brand {
  color: #38bdf8;
  letter-spacing: 0.4px;
}
.ph-bat-txt { color: #4ade80; }
.ph-mute-tag { color: #f87171; font-weight: 900; }
.ph-app-topbar {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 6px 9px;
  background: #0f172a;
  border-bottom: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.ph-back-pill {
  font-family: var(--font-pixel);
  font-size: 9.5px;
  font-weight: 900;
  color: #e0f2fe;
  background: #13223b;
  border: 1px solid #38bdf8;
  border-radius: 6px;
  padding: 2px 7px;
  cursor: pointer;
}
.ph-app-title {
  font-family: var(--font-pixel-head);
  font-size: 10px;
  font-weight: 700;
  color: #7dd3fc;
  letter-spacing: 0.4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ph-content {
  flex: 1;
  min-height: 0;
  padding: 10px;
  overflow-y: auto;
  font-size: 12.5px;
  line-height: 1.45;
  color: #ffffff;
}
.ph-content.is-map-mode {
  padding: 6px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
/* Stitch Cyber Phone Home Screen */
.ph-widget {
  width: 100%;
  text-align: left;
  font-family: var(--font-pixel);
  background: #13223b;
  border: 2px solid #2b4c7e;
  border-radius: 12px;
  padding: 10px 11px;
  margin-bottom: 13px;
  cursor: pointer;
  color: #f8fafc;
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: border-color 120ms ease;
}
.ph-widget:hover { border-color: #38bdf8; }
.ph-widget-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.ph-widget-lbl {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 9px;
  font-weight: 900;
  color: #facc15;
  letter-spacing: 0.6px;
}
.ph-widget-tag {
  font-size: 9px;
  font-weight: 900;
  color: #38bdf8;
  letter-spacing: 0.5px;
}
.ph-widget-val { font-size: 13px; font-weight: 700; color: #ffffff; }
.ph-widget-sub { font-size: 11px; color: #ffffff; line-height: 1.38; }
.ph-app-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px 8px;
}
.ph-launcher-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 2px;
  font-family: var(--font-pixel);
  color: #f8fafc;
}
.ph-launcher-item:hover .ph-app-icon { border-color: #38bdf8; }
.ph-launcher-item:active .ph-app-icon { transform: translateY(2px); }
.ph-app-icon {
  position: relative;
  width: 54px;
  height: 54px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #13223b;
  border: 2px solid #2b4c7e;
  box-shadow: 0 3px 0 #060d19;
  transition: transform 90ms ease, border-color 120ms ease;
}
.ph-app-icon svg {
  width: 28px;
  height: 28px;
  shape-rendering: crispEdges;
}
.ph-px-icon { shape-rendering: crispEdges; }
/* Spotify-Style Campus Music Player UI */
@keyframes spEqBounce {
  0%, 100% { height: 4px; }
  50% { height: 15px; }
}
@keyframes spBarPulse {
  0% { width: 18%; }
  50% { width: 84%; }
  100% { width: 18%; }
}
.ph-content.is-music-mode {
  padding: 7px 10px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}
.ph-sp-wrap {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 5px;
}
.ph-sp-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 8px;
  font-weight: 900;
  letter-spacing: 0.7px;
  color: #f1f5f9;
  flex-shrink: 0;
}
.ph-sp-art-box {
  position: relative;
  width: 100%;
  flex: 1 1 0;
  min-height: 76px;
  max-height: 146px;
  border-radius: 10px;
  overflow: hidden;
  border: 2px solid #2e4369;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.5);
  background: #081225;
}
.ph-sp-canvas {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
.ph-sp-eq {
  position: absolute;
  right: 7px;
  bottom: 7px;
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 16px;
  padding: 2px 5px;
  background: rgba(6, 11, 23, 0.78);
  border: 1px solid rgba(74, 222, 128, 0.45);
  border-radius: 5px;
}
.ph-sp-eq span {
  width: 3px;
  height: 4px;
  border-radius: 2px;
  background: #4ade80;
}
.ph-sp-eq.is-playing span:nth-child(1) { animation: spEqBounce 0.62s ease-in-out infinite; }
.ph-sp-eq.is-playing span:nth-child(2) { animation: spEqBounce 0.48s ease-in-out 0.14s infinite; }
.ph-sp-eq.is-playing span:nth-child(3) { animation: spEqBounce 0.56s ease-in-out 0.25s infinite; }
.ph-sp-eq.is-playing span:nth-child(4) { animation: spEqBounce 0.44s ease-in-out 0.08s infinite; }
.ph-sp-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex-shrink: 0;
}
.ph-sp-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.ph-sp-title {
  font-size: 13px;
  font-weight: 900;
  color: #f8fafc;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ph-sp-vibe {
  flex-shrink: 0;
  font-size: 8px;
  font-weight: 900;
  padding: 2px 7px;
  border-radius: 99px;
  background: rgba(34, 197, 94, 0.2);
  border: 1px solid #4ade80;
  color: #86efac;
}
.ph-sp-desc {
  font-size: 9px;
  color: #f1f5f9;
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ph-sp-bar-wrap {
  display: flex;
  flex-direction: column;
  gap: 3px;
  flex-shrink: 0;
}
.ph-sp-bar {
  width: 100%;
  height: 6px;
  border-radius: 99px;
  background: #1e293b;
  overflow: hidden;
  cursor: pointer;
}
.ph-sp-bar-fill {
  height: 100%;
  width: 0%;
  border-radius: 99px;
  background: linear-gradient(90deg, #22c55e, #4ade80);
  transition: width 0.25s linear;
}
.ph-sp-bar-meta {
  display: flex;
  justify-content: space-between;
  font-size: 8px;
  color: #e2e8f0;
  font-weight: 800;
}
.ph-sp-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  padding: 2px 0;
  flex-shrink: 0;
}
.ph-sp-skip {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #13223b;
  border: 1px solid #334155;
  color: #ffffff;
  font-family: var(--font-pixel);
  font-size: 13px;
  font-weight: 900;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ph-sp-skip:hover,
.ph-sp-skip:active {
  border-color: #38bdf8;
  color: #ffffff;
  background: #1e3357;
}
.ph-sp-play {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #22c55e;
  border: 2px solid #86efac;
  color: #052e16;
  font-family: var(--font-pixel);
  font-size: 16px;
  font-weight: 900;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 5px 14px rgba(34, 197, 94, 0.35);
}
.ph-sp-play.is-paused {
  background: #f8fafc;
  border-color: #cbd5e1;
  color: #0f172a;
  box-shadow: 0 5px 14px rgba(0, 0, 0, 0.4);
}
.ph-sp-play:active {
  transform: scale(0.94);
}
.ph-sp-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 4px;
  border-top: 1px solid #1e293b;
  flex-shrink: 0;
}
.ph-sp-dots {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: nowrap;
}
.ph-sp-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  border: none;
  padding: 0;
  background: #334155;
  cursor: pointer;
}
.ph-sp-dot.is-active {
  width: 14px;
  border-radius: 99px;
  background: #4ade80;
}
.ph-sp-sfx {
  font-family: var(--font-pixel);
  font-size: 8.5px;
  font-weight: 900;
  color: #93c5fd;
  background: #0f1b33;
  border: 1px solid #2b426a;
  border-radius: 99px;
  padding: 3px 8px;
  cursor: pointer;
}
.ph-sp-sfx.is-off {
  color: #f1f5f9;
  border-color: #334155;
}
/* Controller Sliders in Settings */
.ph-slider-card {
  background: #162238;
  border: 1px solid #2c3e5e;
  border-radius: 8px;
  padding: 8px 10px;
  margin-bottom: 7px;
}
.ph-slider-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10px;
  font-weight: 900;
  color: #f8fafc;
  margin-bottom: 6px;
}
.ph-slider-row {
  margin-bottom: 7px;
}
.ph-slider-row:last-child {
  margin-bottom: 0;
}
.ph-slider-lbl {
  display: flex;
  justify-content: space-between;
  font-size: 9px;
  color: #ffffff;
  margin-bottom: 3px;
}
.ph-slider-lbl strong { color: #38bdf8; }
.ph-range {
  width: 100%;
  accent-color: #38bdf8;
  cursor: pointer;
}
.ph-mini-reset {
  font-family: var(--font-pixel);
  font-size: 8.5px;
  font-weight: 900;
  color: #93c5fd;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 4px;
  padding: 2px 6px;
  cursor: pointer;
}
.ph-icon-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  font-size: 8.5px;
  font-weight: 900;
  background: #f43f5e;
  color: #ffffff;
  border: 1px solid #09101f;
  border-radius: 99px;
  padding: 1px 5px;
  line-height: 12px;
}
.ph-launcher-name {
  font-size: 8.5px;
  font-weight: 900;
  letter-spacing: 0.4px;
  color: #f8fafc;
  text-transform: uppercase;
}
/* Real Android Bottom 3-Button Navigation Bar */
.ph-android-nav {
  height: 36px;
  background: #0f172a;
  border-top: 1px solid #2b4c7e;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-items: center;
  flex-shrink: 0;
}
.ph-nav-btn {
  height: 100%;
  background: transparent;
  border: none;
  color: #f1f5f9;
  font-family: var(--font-pixel);
  font-size: 13px;
  font-weight: 900;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ph-nav-btn:hover,
.ph-nav-btn:active { color: #38bdf8; background: rgba(56, 189, 248, 0.12); }
/* Instagram-Style Messenger Inbox & Chat Bubbles */
.ph-dm-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ph-dm-row {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 9px;
  text-align: left;
  font-family: var(--font-pixel);
  background: rgba(19, 31, 54, 0.92);
  border: 1px solid #243656;
  border-radius: 10px;
  padding: 8px 9px;
  cursor: pointer;
  color: #f8fafc;
}
.ph-dm-row:hover {
  border-color: #38bdf8;
  background: #172745;
}
.ph-avatar {
  position: relative;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: #0b1326;
  border: 2px solid #38bdf8;
  flex-shrink: 0;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ph-avatar-face {
  width: 32px;
  height: 32px;
  background-repeat: no-repeat;
  /* 384x224 scaled 2x -> 768x448; Row 0 Col 3 front portrait starts at x=96px, y=14px */
  background-size: 768px 448px;
  background-position: -96px -14px;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
.ph-avatar-sys {
  font-size: 15px;
  font-weight: 900;
  color: #38bdf8;
}
.ph-dm-info {
  flex: 1;
  min-width: 0;
}
.ph-dm-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  margin-bottom: 2px;
}
.ph-dm-name {
  font-size: 11px;
  font-weight: 900;
  color: #f8fafc;
}
.ph-dm-time {
  font-size: 8.5px;
  color: #f1f5f9;
  flex-shrink: 0;
}
.ph-dm-preview {
  font-size: 9.5px;
  color: #f1f5f9;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ph-dm-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #38bdf8;
  flex-shrink: 0;
}
.ph-chat-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 7px;
  margin-bottom: 8px;
  border-bottom: 1px solid #1e293b;
}
.ph-chat-thread {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.ph-bubble-wrap {
  display: flex;
  flex-direction: column;
  max-width: 88%;
}
.ph-bubble-wrap.is-them { align-self: flex-start; }
.ph-bubble-wrap.is-me   { align-self: flex-end; align-items: flex-end; }
.ph-bubble {
  padding: 7px 9px;
  border-radius: 12px;
  font-size: 10.5px;
  line-height: 1.4;
}
.ph-bubble-wrap.is-them .ph-bubble {
  background: #172540;
  border: 1px solid #2b426a;
  border-bottom-left-radius: 3px;
  color: #ffffff;
}
.ph-bubble-wrap.is-me .ph-bubble {
  background: #2563eb;
  border: 1px solid #60a5fa;
  border-bottom-right-radius: 3px;
  color: #ffffff;
}
.ph-bubble-time {
  font-size: 8px;
  color: #e2e8f0;
  margin-top: 2px;
  padding: 0 3px;
}
/* Pokemon GBA Style Full-Screen 3x2 Top-Down Pixel World Map */
.ph-pkmn-wrap {
  flex: 1;
  min-height: 0;
  background: #071022;
  border: 2px solid #38bdf8;
  border-radius: 10px;
  padding: 5px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  box-shadow: inset 0 0 14px rgba(14, 165, 233, 0.22);
}
.ph-pkmn-stage {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: stretch;
  justify-content: center;
}
.ph-pkmn-canvas {
  width: 100%;
  height: 100%;
  display: block;
  border-radius: 6px;
  cursor: pointer;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
.ph-pkmn-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 4px 2px 1px;
  border-top: 1px solid #1e3a5f;
  flex-shrink: 0;
}
.ph-pkmn-meta {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.ph-pkmn-sel {
  font-size: 9.5px;
  font-weight: 900;
  color: #facc15;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ph-pkmn-keys {
  font-size: 8px;
  color: #f1f5f9;
  display: flex;
  gap: 6px;
}
.ph-pkmn-tp-btn {
  flex-shrink: 0;
  font-family: var(--font-pixel);
  font-size: 9.5px;
  font-weight: 900;
  letter-spacing: 0.4px;
  color: #ffffff;
  background: #16a34a;
  border: 1px solid #86efac;
  border-radius: 5px;
  padding: 5px 10px;
  cursor: pointer;
}
.ph-pkmn-tp-btn:hover:not(:disabled) {
  background: #22c55e;
}
.ph-pkmn-tp-btn.is-here {
  background: #0284c7;
  border-color: #7dd3fc;
  cursor: default;
}
.ph-pkmn-tp-btn:disabled:not(.is-here) {
  background: #1e293b;
  border-color: #334155;
  color: #e2e8f0;
  cursor: not-allowed;
}
/* Cards, Seals, Notes, Guide, Settings */
.ph-card {
  background: rgba(22, 34, 56, 0.92);
  border: 1px solid #2c3e5e;
  border-radius: 8px;
  padding: 8px 10px;
  margin-bottom: 7px;
  color: #ffffff;
}
.ph-card.is-quest { border-color: #4ade80; background: #112a24; }
.ph-card h4 { color: #4ade80; font-size: 10.5px; margin-bottom: 4px; }
.ph-card ul { padding-left: 15px; }
.ph-card li { margin-bottom: 4px; }
.ph-seal-grid { display: flex; flex-direction: column; gap: 6px; }
.ph-seal-card {
  display: flex;
  align-items: center;
  gap: 9px;
  background: #131d31;
  border: 1px solid #2b3a55;
  border-radius: 8px;
  padding: 7px 9px;
}
.ph-seal-card.is-earned { border-color: #4ade80; background: #0b2c25; }
.ph-seal-star {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
  background-image: url('${UI_BASE}/Buttons/CheckBoxStar.png');
}
.ph-seal-card.is-earned .ph-seal-star { background-image: url('${UI_BASE}/Buttons/CheckboxStarFill.png'); }
.ph-seal-name { font-weight: 900; font-size: 11px; color: #f8fafc; }
.ph-seal-dept { font-size: 9px; color: #f1f5f9; }
.ph-seal-status { font-size: 9px; font-weight: 900; margin-top: 1px; color: #e2e8f0; }
.ph-seal-card.is-earned .ph-seal-status { color: #4ade80; }
.ph-seal-stars { color: #facc15; letter-spacing: 1px; margin-left: 5px; }
.ph-setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  background: #162238;
  border: 1px solid #2c3e5e;
  border-radius: 8px;
  padding: 8px 10px;
  margin-bottom: 7px;
}
.ph-switch {
  font-family: var(--font-pixel);
  font-size: 10px;
  font-weight: 900;
  padding: 4px 10px;
  border-radius: 99px;
  cursor: pointer;
  border: 1px solid #4ade80;
  background: #15803d;
  color: #ffffff;
}
.ph-switch.is-off { border-color: #f87171; background: #991b1b; }
.ph-save-row { display: flex; justify-content: space-between; gap: 6px; margin-bottom: 4px; font-size: 10px; }
.ph-btn {
  width: 100%;
  font-family: var(--font-pixel);
  font-size: 10.5px;
  font-weight: 900;
  border-radius: 6px;
  padding: 8px 8px;
  cursor: pointer;
  margin-bottom: 6px;
  border: 2px solid transparent;
}
.ph-btn.is-blue { color: #ffffff; background: #2563eb; border-color: #60a5fa; }
.ph-btn.is-slate { color: #ffffff; background: #1e293b; border-color: #475569; }
.ph-btn.is-red { color: #ffffff; background: #b91c1c; border-color: #f87171; margin-bottom: 0; }
.ph-btn-row { display: flex; gap: 6px; }
.ph-qa-card {
  background: #0d192e;
  border: 1px solid #facc15;
  border-radius: 8px;
  padding: 8px 9px;
  margin-bottom: 7px;
}
.ph-qa-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 9.5px;
  font-weight: 900;
  color: #facc15;
  margin-bottom: 3px;
}
.ph-qa-sub {
  font-size: 8.5px;
  color: #f1f5f9;
  margin-bottom: 7px;
  line-height: 1.3;
}
.ph-qa-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 5px;
}
.ph-qa-btn {
  font-family: var(--font-pixel);
  font-size: 9px;
  font-weight: 900;
  color: #e0f2fe;
  background: #13223b;
  border: 1px solid #2b4c7e;
  border-radius: 6px;
  padding: 6px 5px;
  cursor: pointer;
}
.ph-qa-btn:hover { border-color: #38bdf8; color: #ffffff; }
.ph-qa-btn.is-wide { grid-column: span 2; border-color: #4ade80; color: #bbf7d0; }
.ph-feedback {
  margin-top: 7px;
  padding: 7px 8px;
  border-radius: 6px;
  border: 1px solid #facc15;
  background: rgba(120, 53, 15, 0.35);
  color: #fef08a;
  font-size: 10px;
  font-weight: 700;
}
.ph-feedback.is-ok { border-color: #4ade80; background: rgba(6, 78, 59, 0.45); color: #bbf7d0; }
/* Keep true portrait Android proportions on short landscape mobile screens */
@media (max-height: 460px) {
  .ph-backdrop { padding: 4px; }
  .ph-device {
    height: 95vh;
    width: clamp(242px, calc(95vh * 0.68), 286px);
    border-radius: 22px;
    padding: 6px 6px 5px;
    gap: 3px;
  }
  .ph-top-notch { height: 7px; }
  .ph-screen { border-radius: 13px; }
  .ph-status-bar { padding: 4px 8px; font-size: 8.5px; }
  .ph-content { padding: 7px 8px 6px; font-size: 10px; }
  .ph-clock-big { font-size: 18px; }
  .ph-home-clock { margin: 1px 0 5px; }
  .ph-widget { padding: 6px 8px; margin-bottom: 8px; gap: 2px; }
  .ph-widget-sub { font-size: 8.5px; line-height: 1.25; }
  .ph-app-grid { gap: 7px 6px; }
  .ph-app-icon { width: 42px; height: 42px; border-radius: 10px; }
  .ph-app-icon svg { width: 22px; height: 22px; }
  .ph-chin-bar { height: 3px; }
  .ph-android-nav { height: 28px; }
}
`;

// Build grouped Instagram-style DM threads ordered by most recent message
function buildThreads(state) {
  const flags = state.storyFlags || {};
  const seals = state.earnedSeals || [];
  const playerName = normalizePlayerName(state.playerName);
  const crush = getCrushProfile(state.playerGender);
  const crushContact = {
    id: 'crush',
    name: crush.name,
    handle: crush.handle,
    accent: crush.accent,
    spriteUrl: crush.spriteUrl
  };

  const contactLookup = {
    crush: crushContact,
    kai: CONTACTS.kai,
    dean: CONTACTS.dean,
    leo: CONTACTS.leo,
    system: CONTACTS.system
  };

  const rawByContact = { crush: [], kai: [], dean: [], leo: [], system: [] };

  // Night-before childhood friend / upperclassman message is always in Messenger history from Day 1!
  rawByContact.crush.push({
    from: 'me',
    time: '22:48',
    order: 5,
    text: `Hey ${crush.name}! I finally made it to Cyber Academy too! Want to grab iced coffee after Orientation tomorrow? Just the two of us?`
  });

  if (flags.readRejectionText) {
    rawByContact.crush.push({
      from: 'them',
      time: '08:01',
      order: 10,
      text: `Hey ${playerName}! You're really nice and I'm so proud you made it in, I just want to focus on myself right now. Good luck with the Badge Trial though!`
    });
    rawByContact.crush.push({
      from: 'me',
      time: '08:02',
      order: 11,
      text: `Thanks ${crush.name}, good luck to you too! Locking in for the Badge Trial.`
    });
  }

  if (flags.metDeanVera) {
    rawByContact.dean.push({
      from: 'them',
      time: '08:15',
      order: 20,
      text: 'Trial Rule #1: Prove everything with real evidence. Check the Notice Board and Roster Book inside Orientation Hall first.'
    });
    rawByContact.kai.push({
      from: 'them',
      time: '08:16',
      order: 21,
      text: 'Bet I snag the Identity Seal before you!! Wait... what does Windows Event ID 4720 mean again??'
    });
  }

  if (seals.includes('identity_seal')) {
    rawByContact.system.push({
      from: 'them',
      time: '08:22',
      order: 30,
      text: 'Identity Seal verified! Report back to Dean Vera in the Main Campus Quad.'
    });
  }

  if (flags.reportedDept1Complete) {
    rawByContact.kai.push({
      from: 'them',
      time: '08:25',
      order: 40,
      text: 'Yo!! Free iced latte portal at the Campus Cafe right now! Meet me inside Dept 2 before they run out!!'
    });
  }

  if (flags.inspectedCafePhishing) {
    rawByContact.kai.push({
      from: 'them',
      time: '08:31',
      order: 50,
      text: 'WHOA!! "cyber-acaderny" with an R-N instead of an M?! You literally saved my Academy login! Good luck on that Linux terminal!'
    });
    rawByContact.kai.push({
      from: 'me',
      time: '08:32',
      order: 51,
      text: 'Always check the URL bar first! Locking down /opt/cafe-kiosk now.'
    });
  }

  if (seals.includes('shell_seal')) {
    rawByContact.system.push({
      from: 'them',
      time: '08:39',
      order: 60,
      text: 'Shell Seal verified! Report your Chapter 2 Linux audit to Dean Vera.'
    });
  }

  if (flags.reportedDept2Complete) {
    rawByContact.crush.push({
      from: 'them',
      time: '08:42',
      order: 70,
      text: `Heard you saved Kai from that fake coffee site and fixed the Linux kiosk, ${playerName}! Pretty impressive. Catch you around campus!`
    });
    rawByContact.dean.push({
      from: 'them',
      time: '08:44',
      order: 71,
      text: 'South Gate unlocked! Head south into South Campus Plaza and report to Mentor Leo in Dept 3: Arcade & Merch Wing.'
    });
  }

  if (seals.includes('web_seal')) {
    rawByContact.system.push({
      from: 'them',
      time: '09:02',
      order: 80,
      text: 'Web Seal verified! Talk to Mentor Leo inside Arcade & Merch Wing.'
    });
  }

  if (flags.reportedDept3Complete) {
    rawByContact.leo.push({
      from: 'them',
      time: '09:05',
      order: 90,
      text: '3 of 6 Seals down! Our merch API is finally safe from IDOR & race conditions. Dr. Solis needs you inside Dept 4: AI & Robotics Studio next!'
    });
  }

  if (seals.includes('guardrail_seal')) {
    rawByContact.system.push({
      from: 'them',
      time: '09:24',
      order: 100,
      text: 'Guardrail Seal verified! Report back to Dr. Solis inside Dept 4: AI & Robotics Studio.'
    });
  }

  if (flags.reportedDept4Complete) {
    rawByContact.crush.push({
      from: 'them',
      time: '09:27',
      order: 110,
      text: `Wait, you fixed A.D.A. after that pirate prompt injection, ${playerName}?! Dr. Solis was bragging about your Guardrail Seal all across campus!`
    });
    rawByContact.dean.push({
      from: 'them',
      time: '09:29',
      order: 111,
      text: '4 of 6 Seals earned! Outstanding work on Prompt Injection & AI Guardrails. Report to Prof. Kael inside Dept 5: Forensics & Signals Tower next!'
    });
  }

  if (seals.includes('forensics_seal')) {
    rawByContact.system.push({
      from: 'them',
      time: '09:44',
      order: 120,
      text: 'Forensics Seal verified! Report your hex & DNS findings to Prof. Kael inside Dept 5: Forensics & Signals Tower.'
    });
  }

  if (flags.reportedDept5Complete) {
    rawByContact.dean.push({
      from: 'them',
      time: '09:48',
      order: 130,
      text: '5 of 6 Seals earned! Only ONE Wing remains: Dept 6 (SOC Command) for your Blue Shield License and the final SIEM correlation trial!'
    });
  }

  if (seals.includes('soc_seal')) {
    rawByContact.system.push({
      from: 'them',
      time: '10:04',
      order: 140,
      text: 'SOC Seal (#6/6) verified & Phantom Packet unmasked! Talk to Dean Vera inside SOC Command for the Reveal & Blue Shield License Ceremony!'
    });
  }

  if (flags.completedBlueShieldCeremony) {
    rawByContact.crush.push({
      from: 'them',
      time: '10:12',
      order: 150,
      text: 'Okay, tracing MAC AA:42:7C AND my 09:41 Annex badge swipe was seriously next-level. Congrats on earning your Blue Shield License, Cadet - official Purple Team partners?'
    });
    rawByContact.dean.push({
      from: 'them',
      time: '10:15',
      order: 155,
      text: 'BLUE SHIELD LICENSE CERTIFIED! All 6 campus wings are locked down for the Grand Showcase. Explore SOC 2F Ceremony Hall and Post-Game Free Roam anytime!'
    });
  }

  return Object.entries(rawByContact)
    .filter(([, msgs]) => msgs.length > 0)
    .map(([contactId, msgs]) => ({
      contact: contactLookup[contactId],
      messages: msgs,
      latest: msgs[msgs.length - 1]
    }))
    .sort((a, b) => b.latest.order - a.latest.order);
}

function renderAvatarHtml(contact) {
  const inner = contact.spriteUrl
    ? `<div class="ph-avatar-face" style="background-image:url('${contact.spriteUrl}')"></div>`
    : `<span class="ph-avatar-sys">A</span>`;
  return `<div class="ph-avatar" style="border-color:${contact.accent}">${inner}</div>`;
}

const APP_TITLES = {
  seals: 'SEALS & QUEST',
  messages: 'MESSENGER',
  music: 'CAMPUS RADIO',
  journal: 'CADET NOTES',
  guide: 'FIELD GUIDE',
  map: 'WORLD MAP',
  settings: 'SETTINGS & SAVE'
};

class CyberDeckOverlay {
  constructor() {
    this.isOpen = false;
    this.initialized = false;
    this.openedAt = 0;
    this.backdropDown = false;
    this.activeApp = 'home';
    this.standaloneSettings = false;
    this.activeThreadId = null;
    this.selectedSectorId = 2;
    this.musicProgressTimer = null;
    this.saveMessage = null;
    this.confirmReset = false;
    this.getState = null;
    this.onManualSave = null;
    this.onResetSave = null;
    this.onOpenTutorial = null;
    this.onReturnTitle = null;
    this.onFastTravel = null;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('cyber-deck-overlay-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'cyber-deck-overlay-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = PHONE_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'ph-backdrop';
    this.backdrop.innerHTML = `
      <div class="ph-device" role="dialog" aria-modal="true" aria-label="Cadet Android Cyber Phone">
        <span class="ph-side-btn pwr" aria-hidden="true"></span>
        <span class="ph-side-btn vol1" aria-hidden="true"></span>
        <span class="ph-side-btn vol2" aria-hidden="true"></span>
        <div class="ph-top-notch" aria-hidden="true">
          <span class="ph-sensor-dot"></span>
          <span class="ph-earpiece"></span>
          <span class="ph-camera-dot"></span>
        </div>
        <div class="ph-screen">
          <div class="ph-status-bar">
            <div class="ph-status-left">
              <svg class="ph-px-icon" width="13" height="11" viewBox="0 0 14 12" fill="#38bdf8" aria-hidden="true">
                <rect x="0" y="9" width="2" height="3"/><rect x="3" y="7" width="2" height="5"/>
                <rect x="6" y="4" width="2" height="8"/><rect x="9" y="1" width="2" height="11"/>
              </svg>
              <span class="ph-os-brand">CYBER-OS 5G</span>
            </div>
            <span class="ph-sb-time">08:45</span>
            <div class="ph-status-right">
              <span class="ph-mute-tag js-sb-mute" style="display:none;">MUTE</span>
              <span class="ph-bat-txt">98%</span>
              <svg class="ph-px-icon" width="15" height="9" viewBox="0 0 16 10" fill="#4ade80" aria-hidden="true">
                <rect x="0" y="1" width="13" height="8" fill="none" stroke="#4ade80" stroke-width="1.5"/>
                <rect x="13" y="3" width="2" height="4"/><rect x="2" y="3" width="8" height="4"/>
              </svg>
            </div>
          </div>
          <div class="ph-app-topbar js-topbar" style="display:none;">
            <button type="button" class="ph-back-pill js-top-back">&lt;- HOME</button>
            <span class="ph-app-title js-top-title"></span>
          </div>
          <div class="ph-content"></div>
          <div class="ph-android-nav" aria-label="Android Navigation Bar">
            <button type="button" class="ph-nav-btn js-nav-back" title="Back" aria-label="Back">&lt;</button>
            <button type="button" class="ph-nav-btn js-nav-home" title="Home Screen" aria-label="Home">O</button>
            <button type="button" class="ph-nav-btn js-nav-close" title="Close Phone" aria-label="Close Phone">[]</button>
          </div>
        </div>
        <div class="ph-chin-bar" aria-hidden="true"><span class="ph-chin-pill"></span></div>
      </div>
    `;
    document.body.appendChild(this.backdrop);

    this.timeEl = this.backdrop.querySelector('.ph-sb-time');
    this.muteTagEl = this.backdrop.querySelector('.js-sb-mute');
    this.topBarEl = this.backdrop.querySelector('.js-topbar');
    this.topBackEl = this.backdrop.querySelector('.js-top-back');
    this.topTitleEl = this.backdrop.querySelector('.js-top-title');
    this.contentEl = this.backdrop.querySelector('.ph-content');

    const handleBack = () => {
      soundManager.playSfx('tap');
      if (this.standaloneSettings) {
        this.close();
      } else if (this.activeApp === 'messages' && this.activeThreadId) {
        this.activeThreadId = null;
        this.contentEl.scrollTop = 0;
        this.render();
      } else if (this.activeApp !== 'home') {
        this.activeApp = 'home';
        this.activeThreadId = null;
        this.confirmReset = false;
        this.contentEl.scrollTop = 0;
        this.render();
      } else {
        this.close();
      }
    };

    this.topBackEl.addEventListener('click', handleBack);
    this.backdrop.querySelector('.js-nav-back').addEventListener('click', handleBack);
    this.backdrop.querySelector('.js-nav-home').addEventListener('click', () => {
      soundManager.playSfx('tap');
      if (this.standaloneSettings) {
        this.close();
        return;
      }
      this.activeApp = 'home';
      this.activeThreadId = null;
      this.confirmReset = false;
      this.contentEl.scrollTop = 0;
      this.render();
    });
    this.backdrop.querySelector('.js-nav-close').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
    });

    this.backdrop.addEventListener('pointerdown', (e) => {
      this.backdropDown = e.target === this.backdrop;
    });
    this.backdrop.addEventListener('click', (e) => {
      if (
        this.backdropDown &&
        e.target === this.backdrop &&
        performance.now() - this.openedAt > 380
      ) {
        this.close();
      }
      this.backdropDown = false;
    });

    window.addEventListener('keydown', (e) => {
      if (this.isOpen && e.key === 'Escape') {
        e.preventDefault();
        handleBack();
      }
    });
  }

  open({
    initialApp = 'home',
    standaloneSettings = false,
    getState,
    onManualSave,
    onResetSave,
    onOpenTutorial,
    onReturnTitle,
    onFastTravel,
    onQuickJumpChapter
  }) {
    this.init();
    this.getState = getState;
    this.onManualSave = onManualSave;
    this.onResetSave = onResetSave;
    this.onOpenTutorial = onOpenTutorial;
    this.onReturnTitle = onReturnTitle;
    this.onFastTravel = onFastTravel;
    this.onQuickJumpChapter = onQuickJumpChapter;
    this.activeApp = initialApp;
    this.standaloneSettings = Boolean(standaloneSettings);
    this.activeThreadId = null;
    this.saveMessage = null;
    this.isCheckingUpdate = false;
    this.confirmReset = false;

    const st = this.getState ? this.getState() : {};
    const curSector = WORLD_SECTORS.find((s) => s.maps.includes(st.currentMap));
    this.selectedSectorId = curSector ? curSector.id : 2;

    this.openedAt = performance.now();
    this.backdropDown = false;
    this.isOpen = true;
    this.backdrop.classList.add('is-open');
    this.render();
  }

  close() {
    this.stopMusicTimer();
    this.isOpen = false;
    this.backdrop?.classList.remove('is-open');
  }

  stopMusicTimer() {
    if (this.musicProgressTimer) {
      window.clearInterval(this.musicProgressTimer);
      this.musicProgressTimer = null;
    }
  }

  openApp(appId) {
    soundManager.playSfx(appId === 'guide' || appId === 'journal' ? 'page' : 'tap');
    this.activeApp = appId;
    this.activeThreadId = null;
    this.confirmReset = false;
    this.contentEl.scrollTop = 0;
    this.render();
  }

  render() {
    const state = this.getState
      ? this.getState()
      : { earnedSeals: [], journalEntries: [], guideCards: [], storyFlags: {} };
    const threads = buildThreads(state);

    const now = new Date();
    this.timeEl.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    this.muteTagEl.style.display = soundManager.muted ? 'inline' : 'none';

    const isHome = this.activeApp === 'home';
    this.topBarEl.style.display = isHome ? 'none' : 'flex';
    if (!isHome) {
      if (this.activeApp === 'messages' && this.activeThreadId) {
        const activeThread = threads.find((t) => t.contact.id === this.activeThreadId);
        this.topBackEl.textContent = '<- CHATS';
        this.topTitleEl.textContent = activeThread ? activeThread.contact.name.toUpperCase() : 'CHAT';
      } else if (this.standaloneSettings) {
        this.topBackEl.textContent = 'CLOSE';
        this.topTitleEl.textContent = 'SETTINGS & SAVE';
      } else {
        this.topBackEl.textContent = '<- HOME';
        this.topTitleEl.textContent = APP_TITLES[this.activeApp] || 'CYBER PHONE';
      }
    }

    this.contentEl.classList.toggle('is-map-mode', this.activeApp === 'map');
    this.contentEl.classList.toggle('is-music-mode', this.activeApp === 'music');
    if (this.activeApp !== 'music') this.stopMusicTimer();

    if (isHome) this.renderHome(state, threads);
    else if (this.activeApp === 'seals') this.renderSeals(state);
    else if (this.activeApp === 'messages') this.renderMessages(threads);
    else if (this.activeApp === 'music') this.renderMusic();
    else if (this.activeApp === 'journal') this.renderJournal(state);
    else if (this.activeApp === 'guide') this.renderGuide(state);
    else if (this.activeApp === 'map') this.renderPokemonMap(state);
    else this.renderSettings(state);
  }

  renderHome(state, threads) {
    const sealsCount = state.earnedSeals.length;
    const cadetName = normalizePlayerName(state.playerName);

    this.contentEl.innerHTML = `
      <div class="ph-widget" style="cursor:default;">
        <div class="ph-widget-head">
          <span class="ph-widget-lbl">
            <svg class="ph-px-icon" width="12" height="12" viewBox="0 0 16 16" fill="#38bdf8" aria-hidden="true">
              <rect x="4" y="1" width="8" height="14" rx="1"/>
              <rect x="6" y="3" width="4" height="8" fill="#060d19"/>
            </svg>
            CADET PHONE OS
          </span>
          <span class="ph-widget-tag">${sealsCount}/6 SEALS</span>
        </div>
        <div class="ph-widget-val">${cadetName} // ${state.mapTitle || 'CYBER ACADEMY'}</div>
        <div class="ph-widget-sub">Messages, Map, Radio, Seals, Notes &amp; Field Guide</div>
      </div>
      <div class="ph-app-grid"></div>
    `;

    const PIXEL_ICONS = {
      seals: `<svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M8 1L2 3.5V7.5C2 11.2 4.5 14.2 8 15C11.5 14.2 14 11.2 14 7.5V3.5L8 1Z" fill="#facc15"/>
        <path d="M8 3L4 4.7V7.4C4 10 5.7 12.1 8 12.8C10.3 12.1 12 10 12 7.4V4.7L8 3Z" fill="#13223b"/>
        <rect x="7" y="5" width="2" height="5" fill="#4ade80"/><rect x="5.5" y="6.5" width="5" height="2" fill="#4ade80"/>
      </svg>`,
      messages: `<svg viewBox="0 0 16 16" aria-hidden="true">
        <rect x="2" y="3" width="12" height="8" rx="1" fill="#38bdf8"/>
        <polygon points="4,11 4,14 8,11" fill="#38bdf8"/>
        <rect x="4" y="6" width="2" height="2" fill="#060d19"/>
        <rect x="7" y="6" width="2" height="2" fill="#060d19"/>
        <rect x="10" y="6" width="2" height="2" fill="#060d19"/>
      </svg>`,
      music: `<svg viewBox="0 0 16 16" aria-hidden="true">
        <rect x="4" y="2" width="1.5" height="4" fill="#facc15"/>
        <rect x="2" y="6" width="12" height="8" fill="#475569"/>
        <rect x="3" y="7" width="6" height="6" fill="#0f172a"/>
        <rect x="4" y="8" width="4" height="4" fill="#38bdf8"/>
        <rect x="10" y="8" width="3" height="2" fill="#4ade80"/>
        <rect x="10" y="11" width="3" height="1" fill="#cbd5e1"/>
      </svg>`,
      journal: `<svg viewBox="0 0 16 16" aria-hidden="true">
        <rect x="3" y="2" width="10" height="12" fill="#cbd5e1"/>
        <rect x="3" y="2" width="10" height="3" fill="#38bdf8"/>
        <rect x="5" y="7" width="6" height="1.5" fill="#0f172a"/>
        <rect x="5" y="10" width="5" height="1.5" fill="#0f172a"/>
      </svg>`,
      guide: `<svg viewBox="0 0 16 16" aria-hidden="true">
        <rect x="2" y="2" width="12" height="12" fill="#4ade80"/>
        <rect x="4" y="2" width="8" height="12" fill="#13223b"/>
        <rect x="6" y="4" width="4" height="3" fill="#facc15"/>
        <rect x="5" y="9" width="6" height="1.5" fill="#cbd5e1"/>
      </svg>`,
      map: `<svg viewBox="0 0 16 16" aria-hidden="true">
        <rect x="2" y="2" width="12" height="12" fill="#0f172a"/>
        <rect x="3" y="3" width="10" height="10" fill="#38bdf8" opacity="0.25"/>
        <rect x="4" y="4" width="4" height="3" fill="#4ade80"/>
        <rect x="9" y="8" width="3" height="4" fill="#4ade80"/>
        <rect x="7" y="6" width="2" height="2" fill="#ef4444"/>
      </svg>`,
      settings: `<svg viewBox="0 0 16 16" aria-hidden="true">
        <rect x="6" y="1" width="4" height="14" fill="#94a3b8"/>
        <rect x="1" y="6" width="14" height="4" fill="#94a3b8"/>
        <rect x="3" y="3" width="10" height="10" fill="#cbd5e1"/>
        <rect x="5.5" y="5.5" width="5" height="5" fill="#13223b"/>
        <rect x="7" y="7" width="2" height="2" fill="#38bdf8"/>
      </svg>`
    };

    const apps = [
      { id: 'seals', name: 'SEALS', badge: `${sealsCount}/6` },
      { id: 'messages', name: 'MESSENGER', badge: threads.length ? `${threads.length}` : '' },
      { id: 'music', name: 'RADIO', badge: soundManager.isBgmPlaying() ? '' : '||' },
      { id: 'journal', name: 'NOTES', badge: '' },
      { id: 'guide', name: 'GUIDE', badge: state.guideCards.length ? `${state.guideCards.length}` : '' },
      { id: 'map', name: 'WORLD MAP', badge: '' }
    ];

    const grid = this.contentEl.querySelector('.ph-app-grid');
    for (const app of apps) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ph-launcher-item';
      btn.innerHTML = `
        <div class="ph-app-icon">
          ${PIXEL_ICONS[app.id]}
          ${app.badge ? `<span class="ph-icon-badge">${app.badge}</span>` : ''}
        </div>
        <span class="ph-launcher-name">${app.name}</span>
      `;
      btn.addEventListener('click', () => this.openApp(app.id));
      grid.appendChild(btn);
    }
  }

  // --- INSTAGRAM-STYLE MESSENGER (INBOX + CHAT BUBBLE THREADS) ---
  renderMessages(threads) {
    if (!threads.length) {
      this.contentEl.innerHTML =
        '<div class="ph-card">No conversations yet. Check your buzzing Dorm Desk PC!</div>';
      return;
    }

    if (this.activeThreadId) {
      const thread = threads.find((t) => t.contact.id === this.activeThreadId);
      if (!thread) {
        this.activeThreadId = null;
      } else {
        this.contentEl.innerHTML = `
          <div class="ph-chat-head">
            ${renderAvatarHtml(thread.contact)}
            <div>
              <div class="ph-dm-name">${thread.contact.name}</div>
              <div class="ph-dm-time">${thread.contact.handle}</div>
            </div>
          </div>
          <div class="ph-chat-thread"></div>
        `;
        const wrap = this.contentEl.querySelector('.ph-chat-thread');
        for (const m of thread.messages) {
          const item = document.createElement('div');
          item.className = `ph-bubble-wrap ${m.from === 'me' ? 'is-me' : 'is-them'}`;
          item.innerHTML = `
            <div class="ph-bubble"></div>
            <span class="ph-bubble-time">${m.time}</span>
          `;
          item.querySelector('.ph-bubble').textContent = m.text;
          wrap.appendChild(item);
        }
        this.contentEl.scrollTop = this.contentEl.scrollHeight;
        return;
      }
    }

    this.contentEl.innerHTML = '<div class="ph-dm-list"></div>';
    const listEl = this.contentEl.querySelector('.ph-dm-list');
    for (const thread of threads) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ph-dm-row';
      const prefix = thread.latest.from === 'me' ? 'You: ' : '';
      btn.innerHTML = `
        ${renderAvatarHtml(thread.contact)}
        <div class="ph-dm-info">
          <div class="ph-dm-top">
            <span class="ph-dm-name">${thread.contact.name}</span>
            <span class="ph-dm-time">${thread.latest.time}</span>
          </div>
          <div class="ph-dm-preview"></div>
        </div>
        <span class="ph-dm-dot"></span>
      `;
      btn.querySelector('.ph-dm-preview').textContent = `${prefix}${thread.latest.text}`;
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.activeThreadId = thread.contact.id;
        this.contentEl.scrollTop = 0;
        this.render();
      });
      listEl.appendChild(btn);
    }
  }

  // --- POKEMON GBA STYLE FULL-SCREEN 3x2 TOP-DOWN PIXEL WORLD MAP (1|2|3 over 4|5|6) ---
  renderPokemonMap(state) {
    const flags = state.storyFlags || {};
    const seals = state.earnedSeals || [];
    const sector =
      WORLD_SECTORS.find((s) => s.id === this.selectedSectorId) || WORLD_SECTORS[1];
    const unlocked = sector.isUnlocked(flags, seals);
    const target = sector.mainTarget || null;
    const isHere = Boolean(target && state.currentMap === target.mapKey);
    const canTeleport = Boolean(unlocked && target && !isHere);

    const btnLabel = !unlocked ? 'LOCKED' : isHere ? 'HERE' : 'TELEPORT';
    const subHint = !unlocked
      ? sector.id === 5
        ? 'Clear Dept 2 Shell Seal'
        : 'Future Expansion Area'
      : 'CYAN: YOU  |  GREEN !: QUEST';

    this.contentEl.innerHTML = `
      <div class="ph-pkmn-wrap">
        <div class="ph-pkmn-stage">
          <canvas class="ph-pkmn-canvas js-pkmn-map" width="240" height="336"></canvas>
        </div>
        <div class="ph-pkmn-footer">
          <div class="ph-pkmn-meta">
            <div class="ph-pkmn-sel">${sector.id}: ${sector.name.toUpperCase()}</div>
            <div class="ph-pkmn-keys">${subHint}</div>
          </div>
          <button type="button" class="ph-pkmn-tp-btn ${isHere ? 'is-here' : ''} js-tp-btn" ${
            canTeleport ? '' : 'disabled'
          }>${btnLabel}</button>
        </div>
      </div>
    `;

    const canvas = this.contentEl.querySelector('.js-pkmn-map');
    this.drawPokemonWorldCanvas(canvas, state);

    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;
      const col = Math.min(2, Math.max(0, Math.floor(relX * 3)));
      const row = Math.min(1, Math.max(0, Math.floor(relY * 2)));
      const pickedId = row * 3 + col + 1;
      if (pickedId !== this.selectedSectorId) {
        soundManager.playSfx('tap');
        this.selectedSectorId = pickedId;
        this.render();
      }
    });

    const tpBtn = this.contentEl.querySelector('.js-tp-btn');
    if (canTeleport) {
      tpBtn.addEventListener('click', () => {
        soundManager.playSfx('door');
        this.close();
        if (typeof this.onFastTravel === 'function') {
          this.onFastTravel(target.mapKey, target.spawn);
        }
      });
    }
  }

  drawPokemonWorldCanvas(canvas, state) {
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const W = canvas.width; // 240
    const H = canvas.height; // 336
    const cellW = 76;
    const cellH = 163;
    const padX = 4;
    const padY = 4;
    const gap = 2;

    const flags = state.storyFlags || {};
    const seals = state.earnedSeals || [];
    const questTargets = state.activeQuest?.targetsByMap || {};

    // Deep navy world grid frame
    ctx.fillStyle = '#071326';
    ctx.fillRect(0, 0, W, H);

    const drawPixelBuilding = (x, y, w, h, roofDark, roofLight) => {
      // Roof
      ctx.fillStyle = roofDark;
      ctx.fillRect(x, y, w, h - 5);
      ctx.fillStyle = roofLight;
      ctx.fillRect(x + 2, y + 2, w - 4, h - 9);
      // Front wall + door
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(x + 1, y + h - 5, w - 2, 5);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(x + Math.floor(w / 2) - 2, y + h - 4, 4, 4);
    };

    const drawPadlock = (cx, cy) => {
      // Shackle
      ctx.fillStyle = '#475569';
      ctx.fillRect(cx - 4, cy - 8, 8, 2);
      ctx.fillRect(cx - 4, cy - 6, 2, 4);
      ctx.fillRect(cx + 2, cy - 6, 2, 4);
      // Body
      ctx.fillStyle = '#334155';
      ctx.fillRect(cx - 6, cy - 2, 12, 9);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(cx - 5, cy - 1, 10, 7);
      // Keyhole
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(cx - 1, cy + 1, 2, 3);
    };

    const drawBox = (s) => {
      const bx = padX + s.gridCol * (cellW + gap);
      const by = padY + s.gridRow * (cellH + gap);
      const isUnlocked = s.isUnlocked(flags, seals);
      const isSelected = s.id === this.selectedSectorId;
      const isPlayerHere = s.maps.includes(state.currentMap);

      const hasQuest = s.maps.some((m) => {
        const tgt = questTargets[m];
        return (
          Boolean(tgt) &&
          ![
            'door_to_quad',
            'door_to_hallway',
            'door_to_mc_room',
            'door_to_south',
            'door_to_dorm',
            'door_to_dept1',
            'door_to_dept2',
            'door_to_dept3',
            'door_to_west_street',
            'door_to_archives',
            'door_to_gymnasium',
            'door_to_annex',
            'west_expansion_gate',
            'south_gate',
            'stairs_to_1f',
            'stairs_to_2f'
          ].includes(tgt)
        );
      });

      if (!isUnlocked) {
        // Misty unexplored GBA town-map sector
        ctx.fillStyle = '#0d192e';
        ctx.fillRect(bx, by, cellW, cellH);
        ctx.fillStyle = '#152745';
        for (let py = by + 10; py < by + cellH - 14; py += 16) {
          for (let px = bx + 6; px < bx + cellW - 10; px += 18) {
            ctx.fillRect(px + ((py / 16) % 2) * 4, py, 10, 4);
          }
        }
        // Subtle dashed expansion roads hinting at Box 4 & Box 6 gates
        if (s.id === 4) {
          ctx.fillStyle = '#263a5c';
          for (let px = bx + cellW - 22; px < bx + cellW; px += 6) {
            ctx.fillRect(px, by + 54, 4, 4);
          }
        } else if (s.id === 6) {
          ctx.fillStyle = '#263a5c';
          for (let px = bx + 2; px < bx + 22; px += 6) {
            ctx.fillRect(px, by + 54, 4, 4);
          }
        }
        drawPadlock(bx + Math.floor(cellW / 2), by + Math.floor(cellH / 2) - 8);
        ctx.fillStyle = '#f1f5f9';
        ctx.font = 'bold 9px "Pixelify Sans", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`[${s.id}] ${s.short}`, bx + cellW / 2, by + Math.floor(cellH / 2) + 14);
        ctx.fillStyle = '#475569';
        ctx.font = 'bold 8px "Pixelify Sans", monospace';
        ctx.fillText('LOCKED', bx + cellW / 2, by + Math.floor(cellH / 2) + 26);
      } else if (s.id === 2) {
        // BOX 2: MAIN CAMPUS QUAD (Rich top-down Pokemon pixel art!)
        ctx.fillStyle = '#2d8a4e';
        ctx.fillRect(bx, by, cellW, cellH);
        // Subtle grass flecks
        ctx.fillStyle = '#38a15d';
        for (let gy = by + 22; gy < by + cellH - 22; gy += 14) {
          ctx.fillRect(bx + 10 + ((gy * 3) % 52), gy, 3, 2);
        }
        // Lush north & side treelines
        ctx.fillStyle = '#164e2e';
        ctx.fillRect(bx, by, cellW, 18);
        ctx.fillRect(bx, by, 6, cellH);
        ctx.fillRect(bx + cellW - 6, by, 6, cellH);
        ctx.fillStyle = '#1f7040';
        for (let tx = bx + 4; tx < bx + cellW - 8; tx += 12) {
          ctx.fillRect(tx, by + 4, 9, 10);
        }
        // Cobblestone upper walkway + central quad plaza + south boulevard
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(bx + 7, by + 49, cellW - 14, 11);
        ctx.fillRect(bx + 21, by + 60, 34, 42);
        ctx.fillRect(bx + 32, by + 102, 12, 61);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(bx + 8, by + 50, cellW - 16, 9);
        ctx.fillRect(bx + 22, by + 61, 32, 40);
        ctx.fillRect(bx + 33, by + 101, 10, 62);
        // Courtyard fountain/plaza centerpiece
        ctx.fillStyle = '#64748b';
        ctx.fillRect(bx + 33, by + 76, 10, 10);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(bx + 35, by + 78, 6, 6);
        // 3 detailed pixel buildings: Dorm (brick), Dept 1 (slate), Dept 2 (mint)
        drawPixelBuilding(bx + 8, by + 25, 18, 22, '#9a3412', '#ea580c');
        drawPixelBuilding(bx + 29, by + 23, 18, 24, '#475569', '#94a3b8');
        drawPixelBuilding(bx + 50, by + 25, 18, 22, '#0f766e', '#2dd4bf');
        // West Eco-Pond + flowers
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(bx + 8, by + 70, 12, 24);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(bx + 9, by + 72, 10, 20);
        ctx.fillStyle = '#bae6fd';
        ctx.fillRect(bx + 11, by + 75, 4, 2);
        ctx.fillRect(bx + 13, by + 84, 3, 2);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(bx + 9, by + 97, 3, 3);
        ctx.fillStyle = '#f472b6';
        ctx.fillRect(bx + 15, by + 100, 3, 3);
        // East cafe patio tables
        ctx.fillStyle = '#92400e';
        ctx.fillRect(bx + 58, by + 74, 8, 6);
        ctx.fillRect(bx + 58, by + 86, 8, 6);
        ctx.fillStyle = '#d97706';
        ctx.fillRect(bx + 59, by + 75, 6, 4);
        ctx.fillRect(bx + 59, by + 87, 6, 4);
        // Crisp label tag
        ctx.fillStyle = 'rgba(7, 13, 28, 0.86)';
        ctx.fillRect(bx + 5, by + cellH - 16, cellW - 10, 12);
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 8px "Pixelify Sans", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('2: QUAD', bx + cellW / 2, by + cellH - 7);
      } else if (s.id === 4) {
        // BOX 4: UNIVERSITY WEST STREET (Off-Campus Urban Asphalt Avenue + 4 Architectural Landmarks!)
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(bx, by, cellW, cellH);
        // Sidewalk concrete pavers
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(bx + 3, by + 10, cellW - 6, cellH - 24);
        // Civic brick plaza NW
        ctx.fillStyle = '#b87966';
        ctx.fillRect(bx + 4, by + 10, 34, 42);
        // Dark slate tech patio SW
        ctx.fillStyle = '#475569';
        ctx.fillRect(bx + 4, by + 78, 28, 42);
        // Pocket park lawn center-south
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(bx + 34, by + 84, 14, 24);
        // North stone overpass stub -> Sector 1
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(bx + 32, by, 12, 16);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(bx + 33, by + 8, 10, 3);
        // Urban East-West Asphalt Avenue + yellow center dashes + zebra crosswalks!
        ctx.fillStyle = '#334155';
        ctx.fillRect(bx, by + 56, cellW, 18);
        ctx.fillStyle = '#facc15';
        for (let rx = bx + 4; rx < bx + cellW - 4; rx += 10) {
          ctx.fillRect(rx, by + 64, 5, 2);
        }
        ctx.fillStyle = '#f8fafc';
        for (let cy = by + 58; cy <= by + 70; cy += 4) {
          ctx.fillRect(bx + 18, cy, 7, 2);
          ctx.fillRect(bx + 50, cy, 7, 2);
        }
        // 4 Distinct Architectural Landmarks:
        // NW: Terracotta-Roof Metro Archives Library
        drawPixelBuilding(bx + 6, by + 18, 22, 22, '#dc2626', '#fef3c7');
        // NE: Domed Blue-Steel Gymnasium & Expo
        drawPixelBuilding(bx + 44, by + 18, 26, 22, '#475569', '#38bdf8');
        // SW: Dark Glass Security Defense Annex
        drawPixelBuilding(bx + 6, by + 82, 22, 24, '#0f172a', '#14b8a6');
        // SE: Green-Roof Byte Mart 24H Konbini
        drawPixelBuilding(bx + 50, by + 84, 20, 20, '#4d7c0f', '#ef4444');
        // Label tag
        ctx.fillStyle = 'rgba(7, 13, 28, 0.86)';
        ctx.fillRect(bx + 5, by + cellH - 16, cellW - 10, 12);
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 8px "Pixelify Sans", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('4: WEST ST', bx + cellW / 2, by + cellH - 7);
      } else if (s.id === 5) {
        // BOX 5: SOUTH CAMPUS PLAZA (2x2 wings + reflecting pond bridge + E/W promenade!)
        ctx.fillStyle = '#2d8a4e';
        ctx.fillRect(bx, by, cellW, cellH);
        ctx.fillStyle = '#38a15d';
        for (let gy = by + 14; gy < by + cellH - 22; gy += 15) {
          ctx.fillRect(bx + 10 + ((gy * 5) % 52), gy, 3, 2);
        }
        // Wooded lower & outer borders
        ctx.fillStyle = '#164e2e';
        ctx.fillRect(bx, by + cellH - 16, cellW, 16);
        ctx.fillRect(bx, by, 5, cellH);
        ctx.fillRect(bx + cellW - 5, by, 5, cellH);
        // North gate connector + upper/lower avenues + E/W expansion promenade
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(bx + 32, by, 12, 54);
        ctx.fillRect(bx + 6, by + 39, cellW - 12, 8);
        ctx.fillRect(bx, by + 53, cellW, 9);
        ctx.fillRect(bx + 20, by + 46, 36, 22);
        ctx.fillRect(bx + 6, by + 101, cellW - 12, 8);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(bx + 33, by, 10, 54);
        ctx.fillRect(bx + 7, by + 40, cellW - 14, 6);
        ctx.fillRect(bx, by + 54, cellW, 7);
        ctx.fillRect(bx + 21, by + 47, 34, 20);
        ctx.fillRect(bx + 7, by + 102, cellW - 14, 6);
        // Upper 2 buildings: Dept 3 Arcade (amber) & Dept 4 AI Studio (blue)
        drawPixelBuilding(bx + 7, by + 18, 20, 20, '#a16207', '#facc15');
        drawPixelBuilding(bx + 49, by + 18, 20, 20, '#1d4ed8', '#60a5fa');
        // Reflecting Duck Pond + Golden Wooden Footbridge
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(bx + 22, by + 73, 32, 23);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(bx + 24, by + 75, 28, 19);
        ctx.fillStyle = '#bae6fd';
        ctx.fillRect(bx + 27, by + 77, 6, 2);
        ctx.fillRect(bx + 41, by + 89, 6, 2);
        // Footbridge spanning across the pond
        ctx.fillStyle = '#92400e';
        ctx.fillRect(bx + 19, by + 81, 38, 7);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(bx + 20, by + 82, 36, 4);
        // Lower 2 buildings: Dept 5 Forensics (crimson) & Dept 6 SOC (teal)
        drawPixelBuilding(bx + 7, by + 112, 20, 21, '#991b1b', '#ef4444');
        drawPixelBuilding(bx + 49, by + 112, 20, 21, '#0f766e', '#2dd4bf');
        // Label tag
        ctx.fillStyle = 'rgba(7, 13, 28, 0.86)';
        ctx.fillRect(bx + 5, by + cellH - 16, cellW - 10, 12);
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 8px "Pixelify Sans", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('5: SOUTH', bx + cellW / 2, by + cellH - 7);
      }

      // Sector border (bold gold selection frame + corner ticks!)
      ctx.strokeStyle = isSelected ? '#facc15' : isUnlocked ? '#38bdf8' : '#1e293b';
      ctx.lineWidth = isSelected ? 2 : 1;
      ctx.strokeRect(bx + 0.5, by + 0.5, cellW - 1, cellH - 1);
      if (isSelected) {
        ctx.fillStyle = '#facc15';
        ctx.fillRect(bx, by, 7, 3);
        ctx.fillRect(bx, by, 3, 7);
        ctx.fillRect(bx + cellW - 7, by, 7, 3);
        ctx.fillRect(bx + cellW - 3, by, 3, 7);
        ctx.fillRect(bx, by + cellH - 3, 7, 3);
        ctx.fillRect(bx, by + cellH - 7, 3, 7);
        ctx.fillRect(bx + cellW - 7, by + cellH - 3, 7, 3);
        ctx.fillRect(bx + cellW - 3, by + cellH - 7, 3, 7);
      }

      // Player "YOU" beacon (cyan pixel pin)
      if (isPlayerHere) {
        ctx.fillStyle = '#020617';
        ctx.fillRect(bx + 5, by + 5, 22, 11);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(bx + 6, by + 6, 20, 9);
        ctx.fillStyle = '#020617';
        ctx.font = 'bold 7px "Pixelify Sans", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('YOU', bx + 16, by + 13);
      }

      // Active Quest rounded green "!" beacon
      if (hasQuest) {
        ctx.fillStyle = '#16a34a';
        ctx.fillRect(bx + cellW - 16, by + 5, 11, 12);
        ctx.strokeStyle = '#86efac';
        ctx.lineWidth = 1;
        ctx.strokeRect(bx + cellW - 15.5, by + 5.5, 10, 11);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9px "Pixelify Sans", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('!', bx + cellW - 10.5, by + 14);
      }
    };

    for (const s of WORLD_SECTORS) drawBox(s);

    // Connecting road highlights bridging Box 2 -> Box 5 AND Box 5 -> Box 4!
    const s5Unlocked = WORLD_SECTORS[4].isUnlocked(flags, seals);
    const s4Unlocked = WORLD_SECTORS[3].isUnlocked(flags, seals);
    ctx.fillStyle = s5Unlocked ? '#facc15' : '#475569';
    ctx.fillRect(padX + cellW + gap + 32, padY + cellH - 1, 12, gap + 2);
    // Horizontal avenue bridge linking Box 4 (West Street) <-> Box 5 (South Plaza)
    ctx.fillStyle = s4Unlocked ? '#facc15' : '#475569';
    ctx.fillRect(padX + cellW - 1, padY + cellH + gap + 58, gap + 2, 12);
  }

  renderSeals(state) {
    const masteryStars = state.masteryStars || {};
    this.contentEl.innerHTML = `<div class="ph-seal-grid"></div>`;
    const grid = this.contentEl.querySelector('.ph-seal-grid');
    for (const seal of ALL_SEALS) {
      const earned = state.earnedSeals.includes(seal.id);
      const stars = earned ? Math.max(1, Math.min(3, masteryStars[seal.id] || 3)) : 0;
      const starStr = earned ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '';
      const card = document.createElement('div');
      card.className = `ph-seal-card ${earned ? 'is-earned' : ''}`;
      card.innerHTML = `
        <div class="ph-seal-star"></div>
        <div>
          <div class="ph-seal-name">${seal.name}</div>
          <div class="ph-seal-dept">${seal.dept}</div>
          <div class="ph-seal-status">${earned ? 'EARNED' : 'LOCKED'}${
            earned ? `<span class="ph-seal-stars">${starStr}</span>` : ''
          }</div>
        </div>
      `;
      grid.appendChild(card);
    }
  }

  renderJournal(state) {
    this.contentEl.innerHTML = '';
    const entries = state.journalEntries.length
      ? state.journalEntries
      : ['No notes saved yet. Check your Dorm Desk PC to start!'];
    for (const entry of entries) {
      const card = document.createElement('div');
      card.className = 'ph-card';
      card.textContent = entry;
      this.contentEl.appendChild(card);
    }
  }

  renderGuide(state) {
    this.contentEl.innerHTML = '';
    if (!state.guideCards.length) {
      const empty = document.createElement('div');
      empty.className = 'ph-card';
      empty.textContent =
        'No Field Guide cards unlocked yet. Clear Orientation Hall to unlock Card #1 (or review Tab 0. LEARN at any workstation)!';
      this.contentEl.appendChild(empty);
      return;
    }

    for (const cardData of state.guideCards) {
      const card = document.createElement('div');
      card.className = 'ph-card';
      const items = cardData.bullets.map((b) => `<li>${b}</li>`).join('');
      card.innerHTML = `<h4>${cardData.title}</h4><ul>${items}</ul>`;
      this.contentEl.appendChild(card);
    }
  }

  renderMusic() {
    this.stopMusicTimer();
    const activeTrack = soundManager.getSelectedTrack();
    const tracks = soundManager.getTracks();
    const idx = soundManager.getTrackIndex();
    const playing = soundManager.isBgmPlaying();

    const formatClock = (sec) => {
      if (!Number.isFinite(sec) || sec <= 0) return '0:00';
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${m}:${String(s).padStart(2, '0')}`;
    };

    const dotsHtml = tracks
      .map(
        (t) =>
          `<button type="button" class="ph-sp-dot ${t.id === activeTrack.id ? 'is-active' : ''}" data-tid="${
            t.id
          }" aria-label="${t.name}"></button>`
      )
      .join('');

    const initProg = soundManager.getPlaybackProgress();

    this.contentEl.innerHTML = `
      <div class="ph-sp-wrap">
        <div class="ph-sp-head">
          <span>PLAYING FROM CAMPUS RADIO</span>
          <span>${idx + 1} / ${tracks.length}</span>
        </div>
        <div class="ph-sp-art-box">
          <canvas class="ph-sp-canvas js-sp-art" width="160" height="120"></canvas>
          <div class="ph-sp-eq ${playing ? 'is-playing' : ''}" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
        </div>
        <div class="ph-sp-info">
          <div class="ph-sp-title-row">
            <span class="ph-sp-title">${activeTrack.name}</span>
            <span class="ph-sp-vibe">${activeTrack.vibe}</span>
          </div>
          <div class="ph-sp-desc">${activeTrack.desc}</div>
        </div>
        <div class="ph-sp-bar-wrap">
          <div class="ph-sp-bar js-sp-bar" title="Tap to seek">
            <div class="ph-sp-bar-fill js-sp-fill" style="width:${initProg.pct.toFixed(1)}%"></div>
          </div>
          <div class="ph-sp-bar-meta">
            <span class="js-sp-cur">${playing ? formatClock(initProg.currentTime) : 'PAUSED'}</span>
            <span class="js-sp-dur">${initProg.duration > 0 ? formatClock(initProg.duration) : activeTrack.tag}</span>
          </div>
        </div>
        <div class="ph-sp-controls">
          <button type="button" class="ph-sp-skip js-sp-prev" aria-label="Previous track">&lt;</button>
          <button type="button" class="ph-sp-play ${playing ? '' : 'is-paused'} js-sp-play" aria-label="${
            playing ? 'Pause music' : 'Play music'
          }">${playing ? '||' : '▶'}</button>
          <button type="button" class="ph-sp-skip js-sp-next" aria-label="Next track">&gt;</button>
        </div>
        <div class="ph-sp-footer">
          <div class="ph-sp-dots js-sp-dots">${dotsHtml}</div>
          <button type="button" class="ph-sp-sfx ${soundManager.muted ? 'is-off' : ''} js-sp-sfx">
            SFX: ${soundManager.muted ? 'OFF' : 'ON'}
          </button>
        </div>
      </div>
    `;

    this.drawAlbumArt(this.contentEl.querySelector('.js-sp-art'), activeTrack.id);

    const fillEl = this.contentEl.querySelector('.js-sp-fill');
    const curEl = this.contentEl.querySelector('.js-sp-cur');
    const durEl = this.contentEl.querySelector('.js-sp-dur');
    const barEl = this.contentEl.querySelector('.js-sp-bar');

    const updateBar = () => {
      if (!this.isOpen || this.activeApp !== 'music') {
        this.stopMusicTimer();
        return;
      }
      const p = soundManager.getPlaybackProgress();
      fillEl.style.width = `${p.pct.toFixed(1)}%`;
      curEl.textContent = soundManager.isBgmPlaying() ? formatClock(p.currentTime) : 'PAUSED';
      if (p.duration > 0) durEl.textContent = formatClock(p.duration);
    };
    this.musicProgressTimer = window.setInterval(updateBar, 450);

    barEl.addEventListener('click', (e) => {
      const rect = barEl.getBoundingClientRect();
      const ratio = (e.clientX - rect.left) / rect.width;
      soundManager.seekToRatio(ratio);
      updateBar();
    });

    this.contentEl.querySelector('.js-sp-prev').addEventListener('click', () => {
      soundManager.stepTrack(-1);
      soundManager.playSfx('tap');
      this.render();
    });

    this.contentEl.querySelector('.js-sp-next').addEventListener('click', () => {
      soundManager.stepTrack(1);
      soundManager.playSfx('tap');
      this.render();
    });

    this.contentEl.querySelector('.js-sp-play').addEventListener('click', () => {
      soundManager.toggleBgmPaused();
      soundManager.playSfx('tap');
      this.render();
    });

    this.contentEl.querySelector('.js-sp-sfx').addEventListener('click', () => {
      soundManager.toggleMute();
      this.render();
    });

    this.contentEl.querySelectorAll('.ph-sp-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        soundManager.selectTrack(dot.dataset.tid, true);
        soundManager.playSfx('tap');
        this.render();
      });
    });
  }

  drawAlbumArt(canvas, trackId) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const W = canvas.width; // 160
    const H = canvas.height; // 120

    if (trackId === 'backyard') {
      // Soothing Backyard: peaceful sunlit pixel hometown sky, 3-storey Academic Hall, lush layered trees & wildflowers
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(0, 0, W, 38);
      ctx.fillStyle = '#7dd3fc';
      ctx.fillRect(0, 32, W, 26);
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(0, 54, W, 16);
      // Warm morning sun & soft clouds
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(116, 12, 22, 22);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(120, 16, 14, 14);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(16, 16, 28, 7);
      ctx.fillRect(22, 11, 16, 5);
      ctx.fillRect(62, 22, 20, 5);
      // Lush meadow backyard & cobblestone walkway
      ctx.fillStyle = '#15803d';
      ctx.fillRect(0, 70, W, 50);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(0, 78, W, 42);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(68, 86, 24, 34);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(72, 92, 6, 4);
      ctx.fillRect(82, 100, 6, 4);
      ctx.fillRect(74, 110, 8, 4);
      // Cozy multi-storey Cyber Academy building silhouette
      ctx.fillStyle = '#9a3412';
      ctx.fillRect(54, 34, 52, 8);
      ctx.fillStyle = '#ea580c';
      ctx.fillRect(58, 30, 44, 5);
      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(58, 42, 44, 44);
      ctx.fillStyle = '#0284c7';
      [48, 60].forEach((wy) => {
        ctx.fillRect(64, wy, 7, 7);
        ctx.fillRect(76, wy, 8, 7);
        ctx.fillRect(89, wy, 7, 7);
      });
      ctx.fillStyle = '#334155';
      ctx.fillRect(75, 72, 10, 14);
      // Layered pixel backyard trees + flowers
      ctx.fillStyle = '#14532d';
      ctx.fillRect(12, 48, 26, 24);
      ctx.fillRect(122, 50, 26, 22);
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(16, 44, 18, 12);
      ctx.fillRect(126, 46, 18, 12);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(22, 72, 6, 12);
      ctx.fillRect(132, 72, 6, 12);
      ctx.fillStyle = '#fde047';
      [
        [14, 96],
        [34, 106],
        [48, 92],
        [114, 94],
        [136, 104]
      ].forEach(([fx, fy]) => ctx.fillRect(fx, fy, 4, 4));
      ctx.fillStyle = '#f472b6';
      ctx.fillRect(26, 100, 4, 4);
      ctx.fillRect(124, 108, 4, 4);
    } else if (trackId === 'the_cafe') {
      // The Cafe: warm afternoon campus coffee shop awning, glowing amber window, steaming pixel mug & music notes
      ctx.fillStyle = '#451a03';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(0, 26, W, 62);
      // Striped cafe awning across the top
      for (let x = 0; x < W; x += 20) {
        ctx.fillStyle = (x / 20) % 2 === 0 ? '#dc2626' : '#fef3c7';
        ctx.fillRect(x, 0, 20, 22);
        ctx.fillStyle = (x / 20) % 2 === 0 ? '#991b1b' : '#fde68a';
        ctx.fillRect(x, 22, 20, 5);
      }
      // Warm backlit cafe window
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(22, 34, 116, 48);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(26, 38, 108, 40);
      ctx.fillStyle = '#fde68a';
      ctx.fillRect(32, 42, 96, 32);
      // Cozy steaming pixel coffee mug centered on counter
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(66, 54, 24, 18);
      ctx.fillRect(90, 58, 6, 10);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(90, 60, 3, 6);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(69, 57, 18, 4);
      // Rising steam wisps
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(72, 45, 3, 6);
      ctx.fillRect(79, 43, 3, 8);
      ctx.fillRect(85, 46, 3, 5);
      // Wooden counter & warm pendant note accents
      ctx.fillStyle = '#291508';
      ctx.fillRect(0, 88, W, 32);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(0, 88, W, 6);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(14, 72, 12, 16);
      ctx.fillRect(134, 72, 12, 16);
      ctx.fillStyle = '#92400e';
      ctx.fillRect(16, 82, 8, 6);
      ctx.fillRect(136, 82, 8, 6);
      // Pixel music notes floating inside the cafe glow
      ctx.fillStyle = '#7c2d12';
      ctx.fillRect(42, 50, 3, 12);
      ctx.fillRect(39, 58, 6, 4);
      ctx.fillRect(42, 50, 8, 3);
      ctx.fillRect(110, 48, 3, 12);
      ctx.fillRect(107, 56, 6, 4);
      ctx.fillRect(110, 48, 8, 3);
    } else if (trackId === 'sprint') {
      // Whiteboard Sprint: neon cyber lab grid + glowing terminal spectrum
      ctx.fillStyle = '#0f0728';
      ctx.fillRect(0, 0, W, 68);
      ctx.fillStyle = '#31105c';
      ctx.fillRect(0, 36, W, 32);
      for (let i = 0; i < 6; i += 1) {
        ctx.fillStyle = i < 2 ? '#fde047' : i < 4 ? '#fb7185' : '#e879f9';
        ctx.fillRect(56, 16 + i * 7, 48, 5);
      }
      ctx.fillStyle = '#12082e';
      ctx.fillRect(0, 68, W, 52);
      ctx.fillStyle = '#ec4899';
      ctx.fillRect(0, 68, W, 2);
      ctx.fillStyle = '#38bdf8';
      for (let y = 78; y < H; y += 10) ctx.fillRect(0, y, W, 1);
      for (let x = 10; x < W; x += 22) ctx.fillRect(x, 70, 2, 50);
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(12, 24, 24, 3);
      ctx.fillRect(124, 34, 24, 3);
      ctx.fillRect(18, 48, 18, 2);
    } else if (trackId === 'slow_ride') {
      // Slow Ride: sunset boardwalk coast, warm peach sky, ocean reflections & palm silhouette
      ctx.fillStyle = '#312e81';
      ctx.fillRect(0, 0, W, 28);
      ctx.fillStyle = '#be185d';
      ctx.fillRect(0, 28, W, 22);
      ctx.fillStyle = '#fb923c';
      ctx.fillRect(0, 50, W, 18);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(64, 36, 32, 32);
      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(0, 68, W, 26);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(68, 72, 24, 3);
      ctx.fillRect(72, 79, 16, 3);
      ctx.fillRect(76, 86, 8, 2);
      // Wooden boardwalk railing
      ctx.fillStyle = '#451a03';
      ctx.fillRect(0, 94, W, 26);
      ctx.fillStyle = '#92400e';
      ctx.fillRect(0, 94, W, 4);
      for (let px = 8; px < W; px += 20) ctx.fillRect(px, 98, 4, 22);
      // Palm tree silhouette on left
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(20, 44, 6, 52);
      ctx.fillRect(8, 36, 28, 6);
      ctx.fillRect(14, 30, 18, 6);
      ctx.fillRect(26, 40, 14, 5);
    } else if (trackId === 'panorama') {
      // Panorama: campus rooftop dusk skyline, twinkling pixel towers, crescent moon & bridge lights
      ctx.fillStyle = '#090d24';
      ctx.fillRect(0, 0, W, 44);
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(0, 44, W, 34);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(126, 14, 14, 14);
      ctx.fillStyle = '#090d24';
      ctx.fillRect(131, 12, 11, 11);
      // Stars
      ctx.fillStyle = '#e0f2fe';
      [
        [18, 12],
        [44, 20],
        [82, 10],
        [104, 24],
        [62, 28]
      ].forEach(([sx, sy]) => ctx.fillRect(sx, sy, 2, 2));
      // Distant skyline towers
      const towers = [
        [8, 48, 22, 50],
        [34, 36, 26, 62],
        [64, 52, 20, 46],
        [88, 30, 28, 68],
        [120, 44, 32, 54]
      ];
      towers.forEach(([tx, ty, tw, th]) => {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(tx, ty, tw, th);
        ctx.fillStyle = '#38bdf8';
        for (let wy = ty + 6; wy < 90; wy += 9) {
          for (let wx = tx + 4; wx < tx + tw - 5; wx += 7) {
            if ((wx + wy) % 3 !== 0) ctx.fillRect(wx, wy, 4, 4);
          }
        }
      });
      // Rooftop terrace rail
      ctx.fillStyle = '#334155';
      ctx.fillRect(0, 96, W, 24);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(0, 96, W, 2);
    } else if (trackId === 'lets_go') {
      // Let's Go: sunny Route 1 adventure sky, rolling hills, trail & fluttering academy pennant
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(0, 0, W, 42);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(0, 38, W, 32);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(16, 14, 30, 8);
      ctx.fillRect(22, 9, 18, 5);
      ctx.fillRect(102, 18, 34, 8);
      ctx.fillRect(110, 12, 18, 6);
      // Rolling pixel hills
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(0, 66, 92, 54);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(46, 56, 114, 64);
      ctx.fillStyle = '#4ade80';
      ctx.fillRect(0, 84, W, 36);
      // Winding adventure trail
      ctx.fillStyle = '#fde68a';
      ctx.fillRect(62, 84, 36, 36);
      ctx.fillRect(72, 74, 20, 12);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(62, 84, 3, 36);
      ctx.fillRect(95, 84, 3, 36);
      // Fluttering pennant flag on the crest
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(110, 34, 3, 32);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(113, 34, 24, 12);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(117, 38, 12, 4);
    } else if (trackId === 'traffic_lights') {
      // Traffic Lights: cheeky pixel crosswalk street with glowing 3-color signal box & night headlights
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, W, 76);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(10, 18, 34, 58);
      ctx.fillRect(116, 14, 34, 62);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(16, 26, 8, 8);
      ctx.fillRect(28, 26, 8, 8);
      ctx.fillRect(122, 22, 8, 8);
      ctx.fillRect(134, 22, 8, 8);
      // Centered pixel Traffic Signal box
      ctx.fillStyle = '#334155';
      ctx.fillRect(64, 10, 32, 64);
      ctx.fillStyle = '#020617';
      ctx.fillRect(68, 14, 24, 56);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(73, 18, 14, 14);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(73, 36, 14, 14);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(73, 54, 14, 14);
      // Asphalt avenue + crisp crosswalk stripes
      ctx.fillStyle = '#111827';
      ctx.fillRect(0, 76, W, 44);
      ctx.fillStyle = '#f8fafc';
      for (let cx = 14; cx < W; cx += 24) ctx.fillRect(cx, 92, 14, 18);
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(6, 82, 28, 3);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(124, 82, 30, 3);
    } else if (trackId === 'party_tonight') {
      // Party Tonight: retro arcade disco hall with pixel mirror ball, neon beams & checkered dance floor
      ctx.fillStyle = '#1e0b36';
      ctx.fillRect(0, 0, W, 74);
      // Diagonal neon spotlight beams
      ctx.fillStyle = 'rgba(236, 72, 153, 0.25)';
      ctx.fillRect(18, 0, 26, 74);
      ctx.fillStyle = 'rgba(34, 211, 238, 0.25)';
      ctx.fillRect(116, 0, 26, 74);
      // Hanging pixel disco mirror ball
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(79, 0, 2, 18);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(64, 18, 32, 32);
      for (let dy = 20; dy < 48; dy += 7) {
        for (let dx = 66; dx < 94; dx += 7) {
          ctx.fillStyle = (dx + dy) % 2 === 0 ? '#38bdf8' : '#f472b6';
          ctx.fillRect(dx, dy, 5, 5);
        }
      }
      // Sparkles
      ctx.fillStyle = '#fef08a';
      [
        [24, 24],
        [44, 42],
        [114, 28],
        [136, 46]
      ].forEach(([sx, sy]) => ctx.fillRect(sx, sy, 4, 4));
      // Glowing checkered dancefloor
      const colors = ['#ec4899', '#8b5cf6', '#06b6d4', '#facc15'];
      for (let fy = 74; fy < H; fy += 12) {
        for (let fx = 0; fx < W; fx += 20) {
          ctx.fillStyle = colors[(Math.floor(fx / 20) + Math.floor(fy / 12)) % colors.length];
          ctx.fillRect(fx, fy, 18, 10);
        }
      }
    } else {
      // Bus Shelter Jazz: cozy evening twilight, warm streetlamp glow, shelter roof & rain shimmer
      ctx.fillStyle = '#0b1126';
      ctx.fillRect(0, 0, W, 68);
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(0, 34, W, 34);
      // Warm streetlamp glow halo
      ctx.fillStyle = 'rgba(250, 204, 21, 0.16)';
      ctx.fillRect(92, 16, 48, 48);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(110, 28, 12, 10);
      ctx.fillStyle = '#475569';
      ctx.fillRect(114, 38, 4, 48);
      // Bus shelter silhouette + warm backlit bench
      ctx.fillStyle = '#334155';
      ctx.fillRect(18, 44, 78, 6);
      ctx.fillRect(22, 50, 4, 36);
      ctx.fillRect(88, 50, 4, 36);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(26, 52, 62, 26);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(32, 74, 50, 6);
      // Wet evening street & golden reflections
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 86, W, 34);
      ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
      ctx.fillRect(102, 92, 28, 4);
      ctx.fillRect(108, 102, 18, 3);
      // Soft diagonal rain streaks
      ctx.fillStyle = '#7dd3fc';
      [
        [14, 14],
        [44, 18],
        [74, 12],
        [140, 20],
        [36, 36],
        [136, 56],
        [62, 28]
      ].forEach(([rx, ry]) => ctx.fillRect(rx, ry, 2, 7));
    }
  }

  renderSettings(state) {
    const formattedTime = state.savedAt
      ? new Date(state.savedAt).toLocaleString()
      : 'Not saved yet';
    const padCfg = touchControls.getSettings();

    this.contentEl.innerHTML = `
      <div class="ph-setting-row">
        <div>
          <div style="font-weight:900;font-size:10.5px;">Vibration (Interact)</div>
          <div style="font-size:9px;color:#f1f5f9;">Only pulses on talk/use (never walking)</div>
        </div>
        <button type="button" class="ph-switch ${soundManager.hapticsEnabled ? '' : 'is-off'} js-hap-toggle">
          ${soundManager.hapticsEnabled ? 'ON' : 'OFF'}
        </button>
      </div>
      <div class="ph-slider-card">
        <div class="ph-slider-head">
          <span>ARROW CONTROLLER</span>
          <button type="button" class="ph-mini-reset js-pad-reset">RESET</button>
        </div>
        <div class="ph-slider-row">
          <div class="ph-slider-lbl">
            <span>Controller Size</span>
            <strong class="js-sz-val">${padCfg.sizePct}%</strong>
          </div>
          <input type="range" class="ph-range js-sz-range" min="70" max="145" step="5" value="${padCfg.sizePct}" />
        </div>
        <div class="ph-slider-row">
          <div class="ph-slider-lbl">
            <span>Controller Opacity</span>
            <strong class="js-op-val">${padCfg.opacityPct}%</strong>
          </div>
          <input type="range" class="ph-range js-op-range" min="20" max="100" step="5" value="${padCfg.opacityPct}" />
        </div>
      </div>
      <div class="ph-card">
        <div class="ph-save-row"><span>Cadet:</span><strong>${normalizePlayerName(state.playerName)}</strong></div>
        <div class="ph-save-row"><span>Location:</span><strong>${state.mapTitle || 'CADET DORM'}</strong></div>
        <div class="ph-save-row"><span>Seals:</span><strong>${state.earnedSeals.length} / 6</strong></div>
        <div class="ph-save-row"><span>BitBot Best:</span><strong>${state.triviaBestScore || 0} / 5 (Streak ${state.triviaBestStreak || 0})</strong></div>
        <div class="ph-save-row"><span>Saved:</span><strong>${formattedTime}</strong></div>
        <div class="ph-save-row"><span>Integrity:</span><strong>${state.saveStatus || 'READY'}</strong></div>
      </div>
      ${(() => {
        const upd = updateChecker.getCachedResult();
        let statusTxt = 'TAP TO CHECK';
        let statusCol = '#94a3b8';
        if (this.isCheckingUpdate) {
          statusTxt = 'CHECKING...';
          statusCol = '#38bdf8';
        } else if (upd?.status === 'update_available') {
          statusTxt = `UPDATE v${upd.latestVersion} READY!`;
          statusCol = '#4ade80';
        } else if (upd?.status === 'up_to_date') {
          statusTxt = 'UP TO DATE';
          statusCol = '#4ade80';
        } else if (upd?.status === 'no_releases') {
          statusTxt = 'UP TO DATE (v' + APP_VERSION + ')';
          statusCol = '#7dd3fc';
        } else if (upd?.status === 'offline') {
          statusTxt = 'OFFLINE (LOCAL MODE)';
          statusCol = '#facc15';
        }
        return `
          <div class="ph-card" style="display:flex;flex-direction:column;gap:6px;">
            <div class="ph-save-row">
              <span>App Version:</span>
              <strong style="color:#38bdf8;">v${APP_VERSION}</strong>
            </div>
            <div class="ph-save-row">
              <span>Update Status:</span>
              <strong style="color:${statusCol};">${statusTxt}</strong>
            </div>
            ${
              upd?.status === 'update_available'
                ? `<button type="button" class="ph-qa-btn is-wide js-dl-update" style="background:#4ade80;color:#052e16;border-color:#86efac;">
                     DOWNLOAD v${upd.latestVersion} APK (IN-PLACE)
                   </button>`
                : ''
            }
            <button type="button" class="ph-qa-btn is-wide js-check-update" ${this.isCheckingUpdate ? 'disabled' : ''}>
              ${this.isCheckingUpdate ? 'CHECKING GITHUB RELEASES...' : 'CHECK FOR UPDATES'}
            </button>
          </div>
        `;
      })()}
      ${
        ENABLE_QA_QUICK_JUMP
          ? `<div class="ph-qa-card">
               <div class="ph-qa-head">
                 <span>QA CHAPTER QUICK-JUMP</span>
                 <span>TEST ONLY</span>
               </div>
               <div class="ph-qa-sub">Sets Seals &amp; story flags and warps straight to a chapter while keeping your Cadet look!</div>
               <div class="ph-qa-grid">
                 <button type="button" class="ph-qa-btn is-wide js-qa-jump" data-preset="act1">ACT 1: CYBER 101 BOOTCAMP (DORM)</button>
                 <button type="button" class="ph-qa-btn js-qa-jump" data-preset="ch1">CH 1: DEPT 1</button>
                 <button type="button" class="ph-qa-btn js-qa-jump" data-preset="ch2">CH 2: DEPT 2</button>
                 <button type="button" class="ph-qa-btn js-qa-jump" data-preset="ch3">CH 3: DEPT 3</button>
                 <button type="button" class="ph-qa-btn js-qa-jump" data-preset="ch4">CH 4: DEPT 4</button>
                 <button type="button" class="ph-qa-btn js-qa-jump" data-preset="ch5">CH 5: DEPT 5</button>
                 <button type="button" class="ph-qa-btn js-qa-jump" data-preset="ch6">CH 6: SOC FINALE</button>
                 <button type="button" class="ph-qa-btn is-wide js-qa-jump" data-preset="all6">ALL CLEAR (6/6 BLUE SHIELD) -&gt; SOC 2F</button>
                 <button type="button" class="ph-qa-btn is-wide js-qa-jump" data-preset="act3">ACT 3: PROF. VANCE CRUCIBLE (ACADEMIC 3F)</button>
                 <button type="button" class="ph-qa-btn js-qa-jump" data-preset="act3_t2">ACT 3 T2: FIREWALLS</button>
                 <button type="button" class="ph-qa-btn js-qa-jump" data-preset="act3_t3">ACT 3 T3: CRYPTO</button>
               </div>
             </div>`
          : ''
      }
    `;

    this.contentEl.querySelector('.js-check-update')?.addEventListener('click', () => {
      if (this.isCheckingUpdate) return;
      soundManager.playSfx('tap');
      this.isCheckingUpdate = true;
      this.render();
      updateChecker.check({ force: true }).then((res) => {
        this.isCheckingUpdate = false;
        if (res?.status === 'update_available') {
          soundManager.playSfx('chime');
        }
        if (this.isOpen && this.activeApp === 'settings') {
          this.render();
        }
      });
    });

    this.contentEl.querySelector('.js-dl-update')?.addEventListener('click', () => {
      soundManager.playSfx('interact');
      const upd = updateChecker.getCachedResult();
      if (upd?.downloadUrl) {
        updateChecker.openDownload(upd.downloadUrl);
      }
    });

    this.contentEl.querySelectorAll('.js-qa-jump').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundManager.playSfx('door');
        const presetId = btn.dataset.preset;
        this.close();
        if (typeof this.onQuickJumpChapter === 'function') {
          this.onQuickJumpChapter(presetId);
        }
      });
    });

    this.contentEl.querySelector('.js-hap-toggle').addEventListener('click', () => {
      soundManager.toggleHaptics();
      soundManager.playSfx('tap');
      this.render();
    });

    const szVal = this.contentEl.querySelector('.js-sz-val');
    const opVal = this.contentEl.querySelector('.js-op-val');
    this.contentEl.querySelector('.js-sz-range').addEventListener('input', (e) => {
      const val = Number(e.target.value);
      touchControls.setSize(val);
      szVal.textContent = `${val}%`;
    });
    this.contentEl.querySelector('.js-op-range').addEventListener('input', (e) => {
      const val = Number(e.target.value);
      touchControls.setOpacity(val);
      opVal.textContent = `${val}%`;
    });
    this.contentEl.querySelector('.js-pad-reset').addEventListener('click', () => {
      soundManager.playSfx('tap');
      touchControls.resetSettings();
      this.render();
    });

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'ph-btn is-blue';
    saveBtn.textContent = 'SAVE PROGRESS NOW';
    saveBtn.addEventListener('click', () => {
      this.confirmReset = false;
      if (typeof this.onManualSave === 'function') {
        const ok = this.onManualSave();
        this.saveMessage = ok
          ? { ok: true, text: 'Offline save verified! Reloading will resume right here.' }
          : { ok: false, text: 'Could not write to local storage.' };
      }
      this.render();
    });
    this.contentEl.appendChild(saveBtn);

    const row = document.createElement('div');
    row.className = 'ph-btn-row';

    const howBtn = document.createElement('button');
    howBtn.type = 'button';
    howBtn.className = 'ph-btn is-slate';
    howBtn.textContent = 'HOW TO PLAY';
    howBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
      if (typeof this.onOpenTutorial === 'function') this.onOpenTutorial();
    });

    const titleBtn = document.createElement('button');
    titleBtn.type = 'button';
    titleBtn.className = 'ph-btn is-slate';
    titleBtn.textContent = 'TITLE';
    titleBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
      if (typeof this.onReturnTitle === 'function') this.onReturnTitle();
    });

    row.appendChild(howBtn);
    row.appendChild(titleBtn);
    this.contentEl.appendChild(row);

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'ph-btn is-red';
    resetBtn.textContent = this.confirmReset
      ? 'TAP AGAIN TO CONFIRM RESET'
      : 'RESET SAVE DATA';
    resetBtn.addEventListener('click', () => {
      if (!this.confirmReset) {
        soundManager.playSfx('error');
        this.confirmReset = true;
        this.saveMessage = {
          ok: false,
          text: 'Warning: Clears all Seals, Texts, Notes, Wardrobe, and Guide cards. Tap Reset again to confirm.'
        };
        this.render();
        return;
      }
      soundManager.playSfx('tap');
      this.confirmReset = false;
      this.close();
      if (typeof this.onResetSave === 'function') this.onResetSave();
    });
    this.contentEl.appendChild(resetBtn);

    if (this.saveMessage) {
      const msg = document.createElement('div');
      msg.className = `ph-feedback ${this.saveMessage.ok ? 'is-ok' : ''}`;
      msg.textContent = this.saveMessage.text;
      this.contentEl.appendChild(msg);
    }
  }
}

export const cyberDeck = new CyberDeckOverlay();
