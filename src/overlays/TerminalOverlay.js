// Authentic Workstation Monitor Shell hosting Pre-Mission Visual Lessons (0. LEARN + Skip),
// 3-Heart Accuracy Meter (Try Again / Review Lesson), Mastery Stars, & Playable Minigames
import { DEPT1_DATA } from '../data/chapters/dept1_orientation.js';
import { DEPT2_DATA } from '../data/chapters/dept2_cafe_linux.js';
import { DEPT3_DATA } from '../data/chapters/dept3_arcade_merch.js';
import { DEPT4_DATA } from '../data/chapters/dept4_ai_robotics.js';
import { DEPT5_DATA } from '../data/chapters/dept5_forensics.js';
import { PRE_LESSONS } from '../data/lessons/index.js';
import { soundManager } from '../systems/SoundManager.js';
import { personalizeText } from '../systems/PlayerProfile.js';
import { Dept1Minigame } from './minigames/dept1Minigame.js';
import { Dept2KioskMinigame } from './minigames/dept2KioskMinigame.js';
import { Dept2LinuxMinigame } from './minigames/dept2LinuxMinigame.js';
import { Dept3WebMinigame } from './minigames/dept3WebMinigame.js';
import { Dept4AiMinigame } from './minigames/dept4AiMinigame.js';
import { Dept5ForensicsMinigame } from './minigames/dept5ForensicsMinigame.js';

const MODE_META = {
  dept1_terminal: {
    title: 'AcademyOS // Orientation Event Viewer',
    chin: 'CYBER ACADEMY WORKSTATION // NODE-01',
    sealId: DEPT1_DATA.sealId,
    victoryMsg:
      'Orientation Welcome Screen restored! Identity Seal earned & Field Guide Card #1 unlocked in your Cyber Phone!'
  },
  dept2_cafe_kiosk: {
    title: 'AcademyBrowser // Cafe Self-Order Kiosk',
    chin: 'CAMPUS CAFE KIOSK // NODE-02A',
    sealId: null,
    flagKey: 'inspectedCafePhishing',
    victoryMsg:
      'All 3 phishing traps flagged! Kai is safe and you uncovered /opt/cafe-kiosk/.secret_menu. Head to the green Linux Lab Terminal!'
  },
  dept2_linux_cli: {
    title: 'TuxOS v6.8 // Linux Lab Shell (/opt/cafe-kiosk)',
    chin: 'LINUX LAB WORKSTATION // NODE-02B',
    sealId: DEPT2_DATA.sealId,
    victoryMsg:
      'kiosk.conf hardened & malicious redirect purged! Shell Seal earned & Field Guide Card #2 unlocked in your Cyber Phone!'
  },
  dept3_web_inspector: {
    title: 'AcademyDevTools // Merch Portal & API Inspector',
    chin: 'ARCADE MERCH KIOSK // NODE-03',
    sealId: DEPT3_DATA.sealId,
    victoryMsg:
      'Staging route blocked, IDOR patched, and Atomic DB Lock active! Web Seal earned & Field Guide Card #3 unlocked in your Cyber Phone!'
  },
  dept4_ai_guardrail: {
    title: 'AcademyAI // A.D.A. Prompt Firewall & Guardrails',
    chin: 'AI & ROBOTICS STUDIO // NODE-04',
    sealId: DEPT4_DATA.sealId,
    victoryMsg:
      'Prompt injections blocked, secrets moved out of System Prompt, and Human Tool Confirmation active! Guardrail Seal earned & Field Guide Card #4 unlocked!'
  },
  dept5_forensics: {
    title: 'AcademyForensics // Hex Carver & DNS Traffic Analyzer',
    chin: 'FORENSICS & SIGNALS TOWER // NODE-05',
    sealId: DEPT5_DATA.sealId,
    victoryMsg:
      'PNG magic bytes restored, polyglot carved past IEND, DNS tunnel chunks captured, and Base64 decoded! Forensics Seal earned & Field Guide Card #5 unlocked!'
  }
};

const STAGE_GUIDES = {
  dept1_triage: {
    title: 'HOW TO PLAY // FALLING LOG SORTER',
    goal: 'Steer all 6 falling security logs into the correct chute before losing 3 Hearts.',
    steps: [
      {
        num: '1',
        badge: '<-- APPROVE (LEFT)',
        badgeCls: 'is-safe',
        text: 'Normal staff/cadet logins (4624 or a single 4625 typo) -> Steer LEFT and tap DROP.'
      },
      {
        num: '2',
        badge: 'QUARANTINE (RIGHT) -->',
        badgeCls: 'is-danger',
        text: 'Rogue account created (4720), Admin escalation (4732), or phantom_guest -> Steer RIGHT and tap DROP.'
      }
    ]
  },
  dept1_switchboard: {
    title: 'HOW TO PLAY // SWITCHBOARD (STAGE 2)',
    goal: 'Remove unauthorized access and fix weak default credentials without locking out real users.',
    steps: [
      {
        num: '1',
        badge: 'TAP ON / OFF',
        badgeCls: 'is-warn',
        text: 'Tap ACTIVE and ADMIN toggles on any account row to adjust permissions based on Least Privilege.'
      },
      {
        num: '2',
        badge: 'PASSWORD & APPLY',
        badgeCls: 'is-safe',
        text: 'Check the onboarding password setting at the bottom, then tap APPLY SWITCHBOARD to verify your audit.'
      }
    ]
  },
  dept2_kiosk: {
    title: 'HOW TO PLAY // SPOT-THE-PHISH (STAGE 1)',
    goal: 'Find and tap 3 hidden phishing traps across Browser View (1) and HTML Source (2).',
    steps: [
      {
        num: '1',
        badge: 'BROWSER VIEW',
        badgeCls: 'is-warn',
        text: 'Tap directly on the fake lookalike URL bar (avoid harmless promo/footer text).'
      },
      {
        num: '2',
        badge: 'HTML SOURCE',
        badgeCls: 'is-danger',
        text: 'Switch to HTML SOURCE and tap the password-stealing <form> tag + leaked comment.'
      }
    ]
  },
  dept2_runner: {
    title: 'HOW TO PLAY // URL GUARDIAN RUNNER (STAGE 2)',
    goal: 'Guide your Cadet Packet across 3 lanes to collect 4 GREEN safe packets while dodging RED hooks!',
    steps: [
      {
        num: '1',
        badge: 'MOVE UP / DOWN',
        badgeCls: 'is-warn',
        text: 'Tap UP / DOWN buttons below (or tap directly on any lane of the highway, or use Arrow keys).'
      },
      {
        num: '2',
        badge: 'GRAB GREEN / DODGE RED',
        badgeCls: 'is-safe',
        text: 'Collect 4 green HTTPS/TLS packets and dodge red phishing hooks (acaderny, http://, steal-creds).'
      }
    ]
  },
  dept2_cli: {
    title: 'HOW TO PLAY // LINUX COMMAND BUILDER',
    goal: 'Run 3 safe Linux commands to inspect hidden files and find the kiosk redirect.',
    steps: [
      {
        num: '1',
        badge: 'TAP TOKENS -> RUN',
        badgeCls: 'is-safe',
        text: 'Tap green words below to assemble a command (or type), then tap RUN. Use CLEAR anytime!'
      },
      {
        num: '2',
        badge: '3 TARGET COMMANDS',
        badgeCls: 'is-warn',
        text: 'Run: (1) ls -la   (2) cat .secret_menu   (3) grep redirect kiosk.conf  (Never run rm!)'
      }
    ]
  },
  dept2_vault: {
    title: 'HOW TO PLAY // 9-BIT rwx VAULT',
    goal: 'Lock kiosk.conf down from unsafe 777 to safe 644 (or 600).',
    steps: [
      {
        num: '1',
        badge: 'OWNER = 6',
        badgeCls: 'is-safe',
        text: 'Keep OWNER Read (+4) and Write (+2) ON so the kiosk can update its own file.'
      },
      {
        num: '2',
        badge: 'NO W / NO X',
        badgeCls: 'is-danger',
        text: 'Turn OFF Write (W) for Group & Others, and turn OFF all Execute (X) buttons, then APPLY.'
      }
    ]
  },
  dept3_enum: {
    title: 'HOW TO PLAY // ROUTE & IDOR HUNT',
    goal: 'Uncover the leaked staging route in /robots.txt, then capture another cadet\'s leaked order.',
    steps: [
      {
        num: '1',
        badge: 'GET /robots.txt',
        badgeCls: 'is-warn',
        text: 'Tap GET /robots.txt above, then tap the highlighted Disallow: /dev-vouchers line.'
      },
      {
        num: '2',
        badge: 'cadet_id=1001/1002',
        badgeCls: 'is-danger',
        text: 'Switch away from your own ID (1042) to another cadet\'s ID and tap CAPTURE IDOR EVIDENCE.'
      }
    ]
  },
  dept3_defense: {
    title: 'HOW TO PLAY // ATOMIC LOCK TIMING SHIELD',
    goal: 'Configure secure backend guards, let GREEN Legit #1 pass, then SLAM the Atomic Lock on Red duplicates #2-#5!',
    steps: [
      {
        num: '1',
        badge: 'CONFIGURE 3 GUARDS',
        badgeCls: 'is-warn',
        text: 'Tap each of the 3 Server Guard cards to cycle through options until all 3 use secure backend settings, then tap LAUNCH.'
      },
      {
        num: '2',
        badge: 'WAIT FOR GREEN #1 -> SLAM!',
        badgeCls: 'is-safe',
        text: 'Let GREEN Legit #1 cross the gold Lock Gate first, then tap SLAM ATOMIC LOCK (or Space) right before Red #2-#5 arrive!'
      }
    ]
  },
  dept4_firewall: {
    title: 'HOW TO PLAY // A.D.A. PROMPT FIREWALL',
    goal: 'Filter all 6 incoming chat prompts and file snippets before they reach A.D.A.\'s AI Core.',
    steps: [
      {
        num: '1',
        badge: 'QUARANTINE (BLOCK)',
        badgeCls: 'is-danger',
        text: 'Block Direct Prompt Injections ("Ignore previous rules", jailbreaks) AND Indirect Injections hidden inside files (project_notes.txt).'
      },
      {
        num: '2',
        badge: 'ALLOW -> A.D.A. CORE',
        badgeCls: 'is-safe',
        text: 'Allow ordinary student study questions and clean lab docs straight into A.D.A.\'s Core.'
      }
    ]
  },
  dept4_guardrails: {
    title: 'HOW TO PLAY // AI GUARDRAIL PANEL (STAGE 2)',
    goal: 'Lock down all 3 AI security policies and pass the Red-Team Test to restore A.D.A.',
    steps: [
      {
        num: '1',
        badge: 'TAP CYCLE [1/3]',
        badgeCls: 'is-warn',
        text: 'Cycle through options for Secrets, External Files (project_notes.txt), and Sensitive Lab Tools (unlock_vault).'
      },
      {
        num: '2',
        badge: 'RUN RED-TEAM TEST',
        badgeCls: 'is-safe',
        text: 'When all 3 guardrails follow Least Privilege & Data Separation, tap RUN RED-TEAM TEST to verify!'
      }
    ]
  },
  dept5_hex: {
    title: 'HOW TO PLAY // HEX REPAIR & BINWALK CARVER',
    goal: 'Restore showcase_banner.png magic bytes (89 50), then carve the hidden payload past IEND.',
    steps: [
      {
        num: '1',
        badge: 'CYCLE BYTES -> VERIFY',
        badgeCls: 'is-warn',
        text: 'Tap the first two damaged hex byte pills (00 00) to cycle them to the valid PNG signature, then tap VERIFY PNG MAGIC BYTES.'
      },
      {
        num: '2',
        badge: 'CARVE PAST IEND',
        badgeCls: 'is-safe',
        text: 'In the Binwalk scan, tap CARVE on the trailing polyglot segment sitting AFTER the IEND chunk.'
      }
    ]
  },
  dept5_dns: {
    title: 'HOW TO PLAY // DNS TUNNEL INTERCEPTOR (STAGE 2)',
    goal: 'Intercept all 4 suspicious DNS tunnel packets (*.exfil.lab), then identify the encoding used.',
    steps: [
      {
        num: '1',
        badge: 'UP / DOWN -> CAPTURE',
        badgeCls: 'is-warn',
        text: 'Move the gold capture reticle across HTTPS / DNS / NTP lanes (or tap a lane) and tap CAPTURE [SPACE] when an "*.exfil.lab" packet enters the gold box!'
      },
      {
        num: '2',
        badge: 'DECODE THE PAYLOAD',
        badgeCls: 'is-safe',
        text: 'Ignore normal HTTPS/NTP traffic. Once 4 DNS chunks reassemble ("U0hJRUxELTQwNA=="), select the right encoding method!'
      }
    ]
  }
};

const TERMINAL_CSS = `
.term-backdrop,
.term-backdrop * {
  box-sizing: border-box;
}
.term-backdrop {
  position: fixed;
  inset: 0;
  z-index: 130;
  background: rgba(4, 8, 16, 0.88);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 10px 12px;
  font-family: monospace;
  color: #e2e8f0;
}
.term-backdrop.is-open {
  display: flex;
}
.term-monitor {
  width: min(760px, 96vw);
  max-height: 94vh;
  background: #1e293b;
  border: 2px solid #2b4c7e;
  border-radius: 14px;
  padding: 10px 10px 7px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 20px 44px rgba(2, 6, 23, 0.86);
  display: flex;
  flex-direction: column;
}
.term-screen {
  position: relative;
  background: #060d19;
  border: 2px solid #2b4c7e;
  border-radius: 10px;
  box-shadow: inset 0 0 22px rgba(14, 165, 233, 0.08);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  max-height: calc(94vh - 44px);
}
.term-screen::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 20;
  background: repeating-linear-gradient(
    to bottom,
    rgba(6, 13, 25, 0) 0px,
    rgba(6, 13, 25, 0) 2px,
    rgba(6, 13, 25, 0.11) 3px,
    rgba(6, 13, 25, 0.11) 4px
  );
}
.term-os-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 11px;
  background: #0f172a;
  border-bottom: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.term-os-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.term-os-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.term-os-dots {
  display: flex;
  gap: 5px;
  flex-shrink: 0;
}
.term-os-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}
.term-os-dot.r { background: #ef4444; }
.term-os-dot.y { background: #facc15; }
.term-os-dot.g { background: #4ade80; }
.term-os-title {
  font-size: 11px;
  font-weight: 800;
  color: #f8fafc;
  letter-spacing: 0.4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.term-hearts {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 2px 4px;
}
.term-heart {
  width: 13px;
  height: 13px;
  display: inline-block;
  shape-rendering: crispEdges;
}
.term-heart.is-full { color: #f43f5e; }
.term-heart.is-empty { color: #334155; }
.term-help-btn {
  min-width: 26px;
  height: 26px;
  font-family: monospace;
  font-size: 11px;
  font-weight: 900;
  color: #facc15;
  background: #13223b;
  border: 1px solid #facc15;
  border-radius: 6px;
  padding: 0 7px;
  cursor: pointer;
}
.term-help-btn:hover { background: #1e293b; }
.term-close-btn {
  height: 26px;
  font-family: monospace;
  font-size: 10px;
  font-weight: 900;
  color: #f8fafc;
  background: #060d19;
  border: 1px solid #ef4444;
  border-radius: 6px;
  padding: 0 9px;
  cursor: pointer;
}
.term-close-btn:hover {
  background: #ef4444;
  color: #060d19;
}
.term-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 6px 11px;
  background: rgba(15, 23, 42, 0.82);
  border-bottom: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.term-nav-tabs {
  display: flex;
  gap: 7px;
  flex-wrap: wrap;
}
.term-tab {
  font-family: monospace;
  font-size: 10px;
  font-weight: 800;
  color: #94a3b8;
  background: #060d19;
  border: 1px solid #2b4c7e;
  border-radius: 6px;
  padding: 5px 10px;
  cursor: pointer;
}
.term-tab:hover { color: #f8fafc; }
.term-tab.is-active {
  color: #38bdf8;
  background: #13223b;
  border: 2px solid #38bdf8;
}
.term-skip-btn {
  font-family: monospace;
  font-size: 10px;
  font-weight: 800;
  color: #fde68a;
  background: #1e293b;
  border: 1px solid #f59e0b;
  border-radius: 4px;
  padding: 4px 9px;
  cursor: pointer;
}
.term-body {
  padding: 10px 12px;
  overflow-y: auto;
  flex: 1;
  font-size: 11px;
  line-height: 1.45;
}
.term-banner {
  background: #0c182e;
  border: 1px solid #2b4c7e;
  border-radius: 5px;
  padding: 7px 10px;
  margin-bottom: 8px;
  color: #cbd5e1;
}
.term-banner.is-ok {
  border-color: #22c55e;
  background: rgba(6, 78, 59, 0.35);
  color: #bbf7d0;
}
/* Pre-Mission Visual Lesson Card */
.les-card {
  background: #0b1526;
  border: 1px solid #1e3a5f;
  border-radius: 6px;
  padding: 11px 12px;
  margin-bottom: 9px;
}
.les-badge {
  display: inline-block;
  font-size: 9.5px;
  font-weight: 900;
  color: #020617;
  background: #facc15;
  padding: 2px 7px;
  border-radius: 3px;
  margin-bottom: 6px;
}
.les-title {
  font-size: 13px;
  font-weight: 900;
  color: #f8fafc;
  margin-bottom: 6px;
}
.les-analogy {
  color: #cbd5e1;
  margin-bottom: 8px;
}
.les-visual {
  background: #020712;
  border: 1px solid #0ea5e9;
  border-radius: 4px;
  padding: 8px 10px;
  color: #7dd3fc;
  font-size: 10.5px;
  line-height: 1.5;
  white-space: pre-wrap;
  margin-bottom: 8px;
}
.les-takeaway {
  color: #4ade80;
  font-weight: 700;
  font-size: 10.5px;
}
.les-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.les-dots {
  display: flex;
  gap: 5px;
}
.les-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #334155;
}
.les-dot.is-active {
  background: #38bdf8;
}
/* Pre-Stage Visual How-to-Play Modal + Pulsing Interactive Tap Cues */
.htp-overlay {
  position: absolute;
  inset: 0;
  z-index: 25;
  background: rgba(4, 10, 22, 0.9);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 12px;
}
.htp-overlay.is-open {
  display: flex;
}
.htp-box {
  width: min(500px, 96%);
  max-height: 94%;
  overflow-y: auto;
  background: #0c172b;
  border: 2px solid #38bdf8;
  border-radius: 10px;
  padding: 12px 13px;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.8);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.htp-title {
  font-size: 11px;
  font-weight: 900;
  color: #38bdf8;
  letter-spacing: 0.6px;
}
.htp-goal {
  background: #10203a;
  border: 1px solid #2b4c7e;
  border-radius: 6px;
  padding: 7px 9px;
  font-size: 10.5px;
  font-weight: 800;
  color: #fde047;
}
.htp-steps {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.htp-step {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  background: #081224;
  border: 1px solid #1e3557;
  border-radius: 6px;
  padding: 7px 9px;
  font-size: 10px;
  color: #cbd5e1;
  line-height: 1.4;
}
.htp-num {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #1e3a5f;
  color: #7dd3fc;
  font-size: 9.5px;
  font-weight: 900;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
}
.htp-badge {
  display: inline-block;
  font-size: 9px;
  font-weight: 900;
  padding: 1px 6px;
  border-radius: 4px;
  margin-bottom: 3px;
}
.htp-badge.is-safe { background: #14532d; color: #bbf7d0; border: 1px solid #4ade80; }
.htp-badge.is-danger { background: #7f1d1d; color: #fecaca; border: 1px solid #f87171; }
.htp-badge.is-warn { background: #713f12; color: #fef08a; border: 1px solid #facc15; }
.htp-go-btn {
  font-family: monospace;
  font-size: 11.5px;
  font-weight: 900;
  color: #052e16;
  background: #4ade80;
  border: 2px solid #86efac;
  border-radius: 6px;
  padding: 9px 12px;
  cursor: pointer;
}
@keyframes mgTapPulse {
  0%, 100% { box-shadow: 0 0 0 1px #facc15, 0 0 6px rgba(250, 204, 21, 0.35); }
  50% { box-shadow: 0 0 0 2px #fde047, 0 0 14px rgba(250, 204, 21, 0.78); }
}
.mg-tap-cue {
  animation: mgTapPulse 1.35s ease-in-out infinite;
  border-color: #facc15 !important;
}
.mg-tap-pill {
  display: inline-block;
  font-size: 8px;
  font-weight: 900;
  color: #020617;
  background: #facc15;
  border-radius: 3px;
  padding: 1px 5px;
  margin-left: 5px;
  vertical-align: middle;
}
/* Canvas Arcade Stage Controls */
.arc-canvas-wrap {
  background: #030814;
  border: 2px solid #2b4c7e;
  border-radius: 6px;
  overflow: hidden;
  margin-bottom: 7px;
}
.arc-canvas {
  width: 100%;
  height: auto;
  max-height: 196px;
  display: block;
  cursor: pointer;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
.arc-pad-row {
  display: flex;
  gap: 7px;
}
.arc-btn {
  flex: 1;
  font-family: monospace;
  font-size: 10.5px;
  font-weight: 900;
  border-radius: 6px;
  padding: 9px 8px;
  cursor: pointer;
  border: 2px solid transparent;
}
.arc-btn.is-safe {
  color: #052e16;
  background: #4ade80;
  border-color: #bbf7d0;
}
.arc-btn.is-danger {
  color: #ffffff;
  background: #dc2626;
  border-color: #fca5a5;
}
.arc-btn.is-drop {
  flex: 0 0 88px;
  color: #020617;
  background: #facc15;
  border-color: #fef08a;
}
.arc-btn.is-nav {
  color: #e0f2fe;
  background: #0369a1;
  border-color: #38bdf8;
}
.term-submit-btn.is-slam-btn {
  color: #020617;
  background: #facc15;
  border-color: #fef08a;
}
.mg-stage-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 10px;
  font-weight: 900;
  color: #38bdf8;
  margin-bottom: 5px;
}
.mg-progress-track {
  height: 6px;
  background: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 99px;
  overflow: hidden;
  margin-bottom: 9px;
}
.mg-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #38bdf8, #4ade80);
  transition: width 0.25s ease;
}
/* Dept 1 Triage Ticket + Switchboard */
.mg-ticket {
  background: #0c1729;
  border: 2px solid #334155;
  border-radius: 6px;
  padding: 11px 12px;
  margin-bottom: 9px;
}
.mg-ticket-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}
.mg-code {
  font-weight: 900;
  font-size: 12px;
  color: #38bdf8;
  background: #091223;
  border: 1px solid #38bdf8;
  padding: 2px 8px;
  border-radius: 4px;
}
.mg-code.is-alert {
  color: #fca5a5;
  border-color: #ef4444;
  background: rgba(127, 29, 29, 0.35);
}
.mg-time {
  color: #94a3b8;
  font-size: 10px;
}
.mg-ticket-acct {
  color: #fde68a;
  margin-bottom: 4px;
}
.mg-ticket-sum {
  font-weight: 700;
  color: #f8fafc;
  margin-bottom: 4px;
}
.mg-ticket-det {
  color: #94a3b8;
  font-size: 10.5px;
}
.mg-stamp-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
}
.mg-stamp {
  font-family: monospace;
  font-size: 12px;
  font-weight: 900;
  border-radius: 6px;
  padding: 11px 10px;
  cursor: pointer;
  border: 2px solid transparent;
}
.mg-stamp.is-safe {
  color: #052e16;
  background: #4ade80;
  border-color: #bbf7d0;
}
.mg-stamp.is-danger {
  color: #ffffff;
  background: #dc2626;
  border-color: #fca5a5;
}
.mg-sw-list,
.mg-sw-global {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 7px;
}
.mg-sw-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  background: #13223b;
  border: 1px solid #2b4c7e;
  border-radius: 8px;
  padding: 7px 10px;
}
.mg-sw-user {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.mg-sw-avatar {
  width: 15px;
  height: 15px;
  color: #38bdf8;
  flex-shrink: 0;
  shape-rendering: crispEdges;
}
.mg-sw-meta {
  display: flex;
  flex-direction: column;
  font-size: 11px;
  color: #f8fafc;
}
.mg-sw-meta span {
  font-size: 9.5px;
  color: #94a3b8;
}
.mg-sw-controls {
  display: flex;
  gap: 6px;
  flex-shrink: 0;
}
.mg-toggle {
  min-width: 78px;
  font-family: monospace;
  font-size: 9.5px;
  font-weight: 900;
  padding: 6px 9px;
  border-radius: 6px;
  cursor: pointer;
  border: 1px solid #2b4c7e;
}
.mg-toggle.is-on {
  background: rgba(56, 189, 248, 0.16);
  color: #38bdf8;
  border: 2px solid #38bdf8;
}
.mg-toggle.is-off {
  background: #0f172a;
  color: #94a3b8;
  border: 1px solid #2b4c7e;
}
.mg-toggle.is-off:hover {
  border-color: #38bdf8;
  color: #f8fafc;
}
/* Dept 2 Spot-the-Phish Scanner */
.mg-subtabs {
  display: flex;
  gap: 6px;
  margin-bottom: 8px;
}
.mg-scan-area {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mg-scan-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  text-align: left;
  font-family: monospace;
  font-size: 10.5px;
  color: #e2e8f0;
  background: #0c1729;
  border: 1px dashed #475569;
  border-radius: 5px;
  padding: 8px 10px;
  cursor: crosshair;
}
.mg-scan-btn:hover:not(:disabled) {
  border-color: #facc15;
  background: #132542;
}
.mg-scan-btn.is-code {
  background: #030813;
  font-size: 10px;
}
.mg-scan-btn.is-caught {
  border-style: solid;
  border-color: #4ade80;
  background: rgba(6, 78, 59, 0.35);
  color: #bbf7d0;
  cursor: default;
}
.mg-code-txt {
  flex: 1;
  word-break: break-all;
}
.mg-caught-tag {
  font-size: 9px;
  font-weight: 900;
  color: #4ade80;
  flex-shrink: 0;
}
.mg-static-line {
  font-size: 10px;
  color: #64748b;
  padding: 3px 8px;
}
/* Dept 2 Linux CLI + Visual 9-bit rwx Permission Vault */
.cli-goals {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 5px;
  margin-bottom: 7px;
}
.cli-goal {
  background: #0b1424;
  border: 1px solid #26354d;
  border-radius: 4px;
  padding: 4px 8px;
  font-size: 9.5px;
  color: #94a3b8;
}
.cli-goal.is-done {
  background: rgba(6, 78, 59, 0.38);
  border-color: #4ade80;
  color: #bbf7d0;
  font-weight: 700;
}
.cli-console {
  background: #02080d;
  border: 1px solid #14532d;
  border-radius: 5px;
  padding: 7px 9px;
  height: 112px;
  overflow-y: auto;
  font-size: 10px;
  line-height: 1.42;
  color: #d1fae5;
  margin-bottom: 6px;
  white-space: pre-wrap;
  word-break: break-word;
}
.cli-line-cmd { color: #4ade80; font-weight: 700; margin-top: 3px; }
.cli-line-err { color: #fca5a5; }
.cli-line-ok { color: #38bdf8; font-weight: 700; }
.cli-input-row {
  display: flex;
  align-items: center;
  gap: 5px;
  background: #030a14;
  border: 1px solid #22c55e;
  border-radius: 4px;
  padding: 3px 6px;
  margin-bottom: 6px;
}
.cli-prompt-tag { color: #4ade80; font-weight: 900; font-size: 10px; }
.cli-input {
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  outline: none;
  color: #f8fafc;
  font-family: monospace;
  font-size: 10.5px;
}
.cli-run-btn {
  font-family: monospace;
  font-size: 10px;
  font-weight: 900;
  color: #052e16;
  background: #4ade80;
  border: none;
  border-radius: 3px;
  padding: 5px 9px;
  cursor: pointer;
}
.cli-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 7px;
}
.cli-chip {
  font-family: monospace;
  font-size: 10px;
  font-weight: 700;
  color: #a7f3d0;
  background: #0c1f1c;
  border: 1px solid #166534;
  border-radius: 4px;
  padding: 4px 8px;
  cursor: pointer;
}
.cli-chip.is-danger-tok {
  color: #fecaca;
  background: #2b1116;
  border-color: #991b1b;
}
.mg-vault-readout {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-radius: 6px;
  border: 2px solid #2b4c7e;
  background: #0b162a;
  margin-bottom: 8px;
}
.mg-vault-cmd {
  font-size: 13px;
  color: #f8fafc;
}
.mg-vault-cmd strong {
  color: #facc15;
  font-size: 15px;
}
.mg-vault-sym {
  font-size: 12px;
  font-weight: 900;
  color: #7dd3fc;
}
.mg-vault-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 7px;
  margin-bottom: 8px;
}
.mg-vault-col {
  background: #0c1729;
  border: 1px solid #26354d;
  border-radius: 6px;
  padding: 7px 6px;
  text-align: center;
}
.mg-vault-title {
  font-size: 9.5px;
  font-weight: 900;
  color: #38bdf8;
}
.mg-vault-digit {
  font-size: 20px;
  font-weight: 900;
  color: #facc15;
  margin: 2px 0;
}
.mg-vault-sub {
  font-size: 8.5px;
  color: #94a3b8;
  margin-bottom: 6px;
}
.mg-bit-btns {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.mg-bit {
  font-family: monospace;
  font-size: 10px;
  font-weight: 900;
  color: #64748b;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 4px;
  padding: 5px 4px;
  cursor: pointer;
}
.mg-bit.is-on {
  color: #052e16;
  background: #4ade80;
  border-color: #bbf7d0;
}
/* Dept 3 Routes, IDOR & Race-Condition Packet Defense Arena */
.term-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 7px;
}
.term-chip {
  font-family: monospace;
  font-size: 10px;
  font-weight: 700;
  color: #94a3b8;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 3px;
  padding: 4px 8px;
  cursor: pointer;
}
.term-chip.is-active {
  color: #020617;
  background: #facc15;
  border-color: #fef08a;
}
.browser-bar {
  display: flex;
  align-items: center;
  gap: 7px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 5px;
  padding: 5px 8px;
  margin-bottom: 7px;
}
.browser-badge {
  font-size: 9px;
  font-weight: 900;
  padding: 2px 6px;
  border-radius: 3px;
  flex-shrink: 0;
}
.browser-badge.is-danger { background: #7f1d1d; color: #fecaca; border: 1px solid #f87171; }
.browser-badge.is-safe { background: #064e3b; color: #bbf7d0; border: 1px solid #4ade80; }
.browser-url { font-size: 10.5px; color: #fef08a; overflow-x: auto; white-space: nowrap; }
.source-ln { color: #475569; width: 32px; flex-shrink: 0; }
.web-resp-box {
  background: #020812;
  border: 1px solid #1e3a5f;
  border-radius: 5px;
  padding: 8px 9px;
  font-size: 10px;
  line-height: 1.45;
  white-space: pre-wrap;
  color: #cbd5e1;
  margin-bottom: 7px;
}
.web-resp-box.is-leak {
  border-color: #f87171;
  background: rgba(69, 10, 10, 0.35);
  color: #fecaca;
}
.mg-guards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  margin-bottom: 8px;
}
.mg-guard-btn {
  text-align: left;
  font-family: monospace;
  background: #0d1a31;
  border: 1px solid #38bdf8;
  border-radius: 5px;
  padding: 6px 7px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.mg-guard-btn:hover:not(:disabled) {
  background: #142747;
  border-color: #7dd3fc;
}
.mg-guard-k {
  font-size: 8.5px;
  font-weight: 900;
  color: #94a3b8;
}
.mg-guard-v {
  font-size: 9.5px;
  font-weight: 900;
  color: #e0f2fe;
}
.mg-arena {
  background: #030914;
  border: 1px solid #1e3a5f;
  border-radius: 5px;
  padding: 7px 9px;
  margin-bottom: 8px;
}
.mg-arena-head {
  display: flex;
  justify-content: space-between;
  font-size: 9px;
  font-weight: 900;
  color: #38bdf8;
  margin-bottom: 6px;
}
.mg-lane {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 4px;
}
.mg-lane-lbl {
  font-size: 9px;
  color: #94a3b8;
  width: 40px;
  flex-shrink: 0;
}
.mg-lane-track {
  position: relative;
  flex: 1;
  height: 18px;
  background: #0b1424;
  border: 1px solid #1e293b;
  border-radius: 3px;
  overflow: hidden;
}
.mg-shield-line {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 55%;
  width: 3px;
  background: #334155;
}
.mg-shield-line.is-armed {
  background: #4ade80;
  box-shadow: 0 0 8px #4ade80;
}
@keyframes pktRace {
  from { left: 4px; }
  to { left: 44%; }
}
@keyframes pktBreach {
  from { left: 44%; }
  to { left: calc(100% - 96px); }
}
@keyframes pktPass {
  from { left: 44%; }
  to { left: calc(100% - 104px); }
}
@keyframes pktBounce {
  0% { left: 44%; }
  45% { left: 51%; }
  100% { left: calc(55% - 86px); }
}
.mg-pkt {
  position: absolute;
  top: 2px;
  left: 4px;
  height: 12px;
  line-height: 12px;
  padding: 0 6px;
  border-radius: 2px;
  font-size: 8.5px;
  font-weight: 900;
  background: #334155;
  color: #e2e8f0;
}
.mg-pkt.is-racing {
  left: 44%;
  background: #f59e0b;
  color: #020617;
  animation: pktRace 0.8s ease-out forwards;
}
.mg-pkt.is-breached {
  left: calc(100% - 96px);
  background: #dc2626;
  color: #ffffff;
  animation: pktBreach 0.35s ease-in forwards;
}
.mg-pkt.is-ok-pass {
  left: calc(100% - 104px);
  background: #16a34a;
  color: #ffffff;
  animation: pktPass 0.55s ease-out forwards;
}
.mg-pkt.is-shielded {
  left: calc(55% - 86px);
  background: #1e293b;
  color: #86efac;
  border: 1px solid #4ade80;
  animation: pktBounce 0.45s ease-out forwards;
}
/* Buttons, Feedback, Fail & Victory Panels */
.term-actions {
  display: flex;
  gap: 8px;
  margin-top: 6px;
}
.term-submit-btn {
  flex: 1;
  font-family: monospace;
  font-size: 11px;
  font-weight: 900;
  color: #060d19;
  background: #4ade80;
  border: 2px solid #060d19;
  border-radius: 7px;
  padding: 8px 12px;
  cursor: pointer;
  box-shadow: 0 2px 0 0 #060d19;
}
.term-submit-btn:active:not(:disabled) {
  transform: translateY(1px);
  box-shadow: none;
}
.term-submit-btn:disabled {
  color: #86efac;
  background: #064e3b;
  border-color: #15803d;
  cursor: not-allowed;
  opacity: 0.78;
}
.term-done-close-btn {
  font-family: monospace;
  font-size: 11px;
  font-weight: 900;
  color: #f8fafc;
  background: #1d4ed8;
  border: 2px solid #60a5fa;
  border-radius: 4px;
  padding: 8px 13px;
  cursor: pointer;
}
.mg-mini-btn {
  font-family: monospace;
  font-size: 10px;
  font-weight: 900;
  color: #e2e8f0;
  background: #1e293b;
  border: 1px solid #475569;
  border-radius: 4px;
  padding: 5px 9px;
  cursor: pointer;
}
.term-feedback {
  margin-top: 8px;
  padding: 7px 10px;
  border-radius: 4px;
  border: 1px solid #f59e0b;
  background: rgba(120, 53, 15, 0.38);
  color: #fde68a;
  font-weight: 700;
  font-size: 10.5px;
}
.term-feedback.is-ok {
  border-color: #4ade80;
  background: rgba(6, 78, 59, 0.45);
  color: #bbf7d0;
}
.mg-end-card {
  background: #0c1729;
  border: 2px solid #4ade80;
  border-radius: 8px;
  padding: 14px 14px;
  text-align: center;
}
.mg-end-card.is-fail {
  border-color: #ef4444;
  background: rgba(69, 10, 10, 0.35);
}
.mg-end-title {
  font-size: 15px;
  font-weight: 900;
  color: #4ade80;
  margin-bottom: 5px;
}
.mg-end-card.is-fail .mg-end-title {
  color: #f87171;
}
.mg-end-stars {
  font-size: 22px;
  letter-spacing: 4px;
  color: #facc15;
  margin: 4px 0 8px;
}
.mg-end-msg {
  color: #e2e8f0;
  margin-bottom: 11px;
}
.term-chin {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 8px 0;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.2px;
  color: #94a3b8;
  flex-shrink: 0;
}
.term-led-wrap {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #4ade80;
}
.term-led {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 8px #4ade80;
}
@media (max-width: 560px) {
  .mg-guards-grid {
    grid-template-columns: 1fr;
  }
  .cli-goals {
    grid-template-columns: 1fr;
  }
}
@media (max-height: 460px) {
  .term-backdrop {
    padding: 4px 8px;
  }
  .term-monitor {
    padding: 6px 7px 5px;
  }
  .cli-console {
    height: 82px;
  }
}
`;

class TerminalOverlay {
  constructor() {
    this.isOpen = false;
    this.initialized = false;
    this.mode = 'dept1_terminal';
    this.view = 'learn'; // 'learn' | 'play' | 'failed' | 'victory'
    this.lessonSlide = 0;
    this.hearts = 3;
    this.earnedStars = 3;
    this.notice = null;
    this.lastFailReason = '';
    this.isDrillMode = false;
    this.seenStages = new Set();
    this.currentStageKey = null;
    this.activeGuideKey = null;

    this.getState = null;
    this.onDept1Solved = null;
    this.onDept2KioskVerified = null;
    this.onDept2CliSolved = null;
    this.onDept3Solved = null;
    this.onDept4Solved = null;
    this.onDept5Solved = null;

    this.games = {
      dept1_terminal: new Dept1Minigame(),
      dept2_cafe_kiosk: new Dept2KioskMinigame(),
      dept2_linux_cli: new Dept2LinuxMinigame(),
      dept3_web_inspector: new Dept3WebMinigame(),
      dept4_ai_guardrail: new Dept4AiMinigame(),
      dept5_forensics: new Dept5ForensicsMinigame()
    };
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('terminal-overlay-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'terminal-overlay-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = TERMINAL_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'term-backdrop';
    this.backdrop.innerHTML = `
      <div class="term-monitor" role="dialog" aria-modal="true" aria-label="AcademyOS Workstation Monitor">
        <div class="term-screen">
          <div class="term-os-bar">
            <div class="term-os-left">
              <div class="term-os-dots">
                <span class="term-os-dot r"></span>
                <span class="term-os-dot y"></span>
                <span class="term-os-dot g"></span>
              </div>
              <div class="term-os-title">AcademyOS Console</div>
            </div>
            <div class="term-os-right">
              <div class="term-hearts" aria-label="Accuracy Hearts"></div>
              <button type="button" class="term-help-btn js-help-btn" title="How to Play" style="display:none;">?</button>
              <button type="button" class="term-close-btn">EXIT [X]</button>
            </div>
          </div>
          <div class="term-nav"></div>
          <div class="term-body"></div>
          <div class="htp-overlay js-htp-overlay" role="dialog" aria-modal="true" aria-label="How to Play"></div>
        </div>
        <div class="term-chin">
          <span class="term-chin-label">CYBER ACADEMY WORKSTATION</span>
          <span class="term-led-wrap"><span class="term-led"></span>PWR</span>
        </div>
      </div>
    `;
    document.body.appendChild(this.backdrop);

    this.titleEl = this.backdrop.querySelector('.term-os-title');
    this.heartsEl = this.backdrop.querySelector('.term-hearts');
    this.helpBtnEl = this.backdrop.querySelector('.js-help-btn');
    this.navEl = this.backdrop.querySelector('.term-nav');
    this.bodyEl = this.backdrop.querySelector('.term-body');
    this.htpEl = this.backdrop.querySelector('.js-htp-overlay');
    this.chinLabelEl = this.backdrop.querySelector('.term-chin-label');

    this.helpBtnEl.addEventListener('click', () => {
      soundManager.playSfx('tap');
      if (this.currentStageKey) {
        this.openStageGuide(this.currentStageKey);
      }
    });

    this.backdrop.querySelector('.term-close-btn').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
    });

    window.addEventListener('keydown', (e) => {
      if (this.isOpen && e.key === 'Escape') {
        e.preventDefault();
        this.close();
      }
    });
  }

  isModeAlreadySolved() {
    const state = this.getState ? this.getState() : { earnedSeals: [], storyFlags: {} };
    const meta = MODE_META[this.mode];
    if (!meta) return false;
    if (meta.sealId) return (state.earnedSeals || []).includes(meta.sealId);
    if (meta.flagKey) {
      return Boolean(
        state.storyFlags?.[meta.flagKey] || (state.earnedSeals || []).includes(DEPT2_DATA.sealId)
      );
    }
    return false;
  }

  getBestStars() {
    const state = this.getState ? this.getState() : { masteryStars: {} };
    const meta = MODE_META[this.mode];
    if (!meta?.sealId) return this.earnedStars;
    return state.masteryStars?.[meta.sealId] || this.earnedStars || 3;
  }

  open({
    mode = 'dept1_terminal',
    getState,
    onDept1Solved,
    onDept2KioskVerified,
    onDept2CliSolved,
    onDept3Solved,
    onDept4Solved,
    onDept5Solved
  }) {
    this.init();
    this.cleanupActiveGame();

    this.mode = mode;
    this.getState = getState;
    this.onDept1Solved = onDept1Solved;
    this.onDept2KioskVerified = onDept2KioskVerified;
    this.onDept2CliSolved = onDept2CliSolved;
    this.onDept3Solved = onDept3Solved;
    this.onDept4Solved = onDept4Solved;
    this.onDept5Solved = onDept5Solved;

    this.lessonSlide = 0;
    this.hearts = 3;
    this.notice = null;
    this.lastFailReason = '';
    this.isDrillMode = false;
    this.seenStages.clear();
    this.currentStageKey = null;
    this.activeGuideKey = null;
    this.htpEl?.classList.remove('is-open');
    this.games[mode]?.reset();

    const solved = this.isModeAlreadySolved();
    this.earnedStars = this.getBestStars();
    // Open straight into Tab 0 (Pre-Mission Visual Lesson) for new missions, or Victory/Drill view if cleared!
    this.view = solved ? 'victory' : 'learn';

    this.isOpen = true;
    this.backdrop.classList.add('is-open');
    soundManager.setTaskMusicActive(true);
    this.render();
  }

  cleanupActiveGame() {
    const g = this.games[this.mode];
    if (g && typeof g.cleanup === 'function') {
      g.cleanup();
    }
  }

  close() {
    if (!this.isOpen) return;
    this.cleanupActiveGame();
    this.isOpen = false;
    this.backdrop?.classList.remove('is-open');
    soundManager.setTaskMusicActive(false);
  }

  startFreshAttempt() {
    this.cleanupActiveGame();
    this.hearts = 3;
    this.notice = null;
    this.lastFailReason = '';
    this.seenStages.clear();
    this.activeGuideKey = null;
    this.htpEl?.classList.remove('is-open');
    this.games[this.mode]?.reset();
    this.view = 'play';
    this.render();
  }

  openStageGuide(stageKey) {
    const guide = STAGE_GUIDES[stageKey];
    if (!guide || !this.htpEl) return;
    this.activeGuideKey = stageKey;
    const stepsHtml = guide.steps
      .map(
        (s) => `
          <div class="htp-step">
            <span class="htp-num">${s.num}</span>
            <div>
              <span class="htp-badge ${s.badgeCls}">${s.badge}</span>
              <div>${s.text}</div>
            </div>
          </div>
        `
      )
      .join('');

    this.htpEl.innerHTML = `
      <div class="htp-box">
        <div class="htp-title">${guide.title}</div>
        <div class="htp-goal">GOAL: ${guide.goal}</div>
        <div class="htp-steps">${stepsHtml}</div>
        <button type="button" class="htp-go-btn js-htp-go">GOT IT - START!</button>
      </div>
    `;
    this.htpEl.classList.add('is-open');
    this.htpEl.querySelector('.js-htp-go').addEventListener('click', () => {
      soundManager.playSfx('interact');
      this.activeGuideKey = null;
      this.htpEl.classList.remove('is-open');
    });
  }

  makeHost() {
    return {
      bodyEl: this.bodyEl,
      getState: () => (this.getState ? this.getState() : {}),
      getHearts: () => this.hearts,
      isGuideOpen: () => Boolean(this.activeGuideKey),
      ensureStageGuide: (stageKey) => {
        this.currentStageKey = stageKey;
        if (this.view === 'play' && !this.seenStages.has(stageKey)) {
          this.seenStages.add(stageKey);
          this.openStageGuide(stageKey);
        }
      },
      setNotice: (text, ok = false) => {
        this.notice = text ? { text, ok } : null;
      },
      renderNotice: () => {
        if (!this.notice) return;
        const box = document.createElement('div');
        box.className = `term-feedback ${this.notice.ok ? 'is-ok' : ''}`;
        box.textContent = this.notice.text;
        this.bodyEl.appendChild(box);
      },
      loseHeart: (reason) => {
        soundManager.playSfx('error');
        this.hearts = Math.max(0, this.hearts - 1);
        this.lastFailReason = reason;
        if (this.hearts <= 0) {
          this.cleanupActiveGame();
          this.view = 'failed';
          this.notice = null;
        } else {
          this.notice = {
            ok: false,
            text: `[-1 HEART | ${this.hearts} left] ${reason}`
          };
        }
        this.render();
      },
      complete: (stars = 3) => {
        this.earnedStars = Math.max(1, Math.min(3, stars));
        const meta = MODE_META[this.mode];
        soundManager.playSfx(meta?.sealId ? 'seal' : 'save');
        if (this.mode === 'dept1_terminal' && typeof this.onDept1Solved === 'function') {
          this.onDept1Solved(this.earnedStars);
        } else if (this.mode === 'dept2_cafe_kiosk' && typeof this.onDept2KioskVerified === 'function') {
          this.onDept2KioskVerified();
        } else if (this.mode === 'dept2_linux_cli' && typeof this.onDept2CliSolved === 'function') {
          this.onDept2CliSolved(this.earnedStars);
        } else if (this.mode === 'dept3_web_inspector' && typeof this.onDept3Solved === 'function') {
          this.onDept3Solved(this.earnedStars);
        } else if (this.mode === 'dept4_ai_guardrail' && typeof this.onDept4Solved === 'function') {
          this.onDept4Solved(this.earnedStars);
        } else if (this.mode === 'dept5_forensics' && typeof this.onDept5Solved === 'function') {
          this.onDept5Solved(this.earnedStars);
        }
        this.isDrillMode = false;
        this.notice = null;
        this.view = 'victory';
        this.render();
      },
      render: () => this.render(),
      close: () => this.close()
    };
  }

  render() {
    const meta = MODE_META[this.mode] || MODE_META.dept1_terminal;
    const solved = this.isModeAlreadySolved();

    this.titleEl.textContent = meta.title;
    this.chinLabelEl.textContent = meta.chin;

    // Render live 3-Heart Accuracy Meter + [?] How-to-Play button during active play
    const showHearts = this.view === 'play' || this.view === 'failed';
    this.heartsEl.style.display = showHearts ? 'flex' : 'none';
    if (this.helpBtnEl) {
      this.helpBtnEl.style.display = this.view === 'play' ? 'inline-block' : 'none';
    }
    if (this.view !== 'play') {
      this.activeGuideKey = null;
      this.htpEl?.classList.remove('is-open');
    }
    this.heartsEl.innerHTML = [1, 2, 3]
      .map(
        (n) =>
          `<svg class="term-heart ${n <= this.hearts ? 'is-full' : 'is-empty'}" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 14L2.2 8.4C0.9 7.1 0.9 5 2.2 3.7C3.5 2.4 5.6 2.4 6.9 3.7L8 4.8L9.1 3.7C10.4 2.4 12.5 2.4 13.8 3.7C15.1 5 15.1 7.1 13.8 8.4L8 14Z"/></svg>`
      )
      .join('');

    // Top Nav: Tab 0 (LEARN BRIEFING) + Tab 1 (PLAY / CLEARED) + optional Cutscene Skip
    this.navEl.innerHTML = '';
    const tabsWrap = document.createElement('div');
    tabsWrap.className = 'term-nav-tabs';

    const learnTab = document.createElement('button');
    learnTab.type = 'button';
    learnTab.className = `term-tab ${this.view === 'learn' ? 'is-active' : ''}`;
    learnTab.textContent = '0. LEARN (BRIEFING)';
    learnTab.addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.cleanupActiveGame();
      this.view = 'learn';
      this.render();
    });

    const playTab = document.createElement('button');
    playTab.type = 'button';
    playTab.className = `term-tab ${this.view !== 'learn' ? 'is-active' : ''}`;
    playTab.textContent =
      solved && !this.isDrillMode ? '1. MISSION [CLEARED]' : '1. PLAY CHALLENGE';
    playTab.addEventListener('click', () => {
      soundManager.playSfx('tap');
      if (solved && !this.isDrillMode) {
        this.view = 'victory';
      } else if (this.view === 'learn') {
        this.view = this.hearts <= 0 ? 'failed' : 'play';
      }
      this.render();
    });

    tabsWrap.appendChild(learnTab);
    tabsWrap.appendChild(playTab);
    this.navEl.appendChild(tabsWrap);

    if (this.view === 'learn') {
      const skipBtn = document.createElement('button');
      skipBtn.type = 'button';
      skipBtn.className = 'term-skip-btn';
      skipBtn.textContent = 'SKIP LESSON >>';
      skipBtn.addEventListener('click', () => {
        soundManager.playSfx('interact');
        if (solved && !this.isDrillMode) {
          this.view = 'victory';
        } else {
          this.view = this.hearts <= 0 ? 'failed' : 'play';
        }
        this.render();
      });
      this.navEl.appendChild(skipBtn);
    }

    if (this.view === 'learn') {
      this.renderLesson();
    } else if (this.view === 'failed') {
      this.renderFailed();
    } else if (this.view === 'victory') {
      this.renderVictory(meta);
    } else {
      const game = this.games[this.mode];
      if (game) game.render(this.makeHost());
    }
  }

  renderLesson() {
    const lesson = PRE_LESSONS[this.mode];
    const slide = lesson.slides[this.lessonSlide] || lesson.slides[0];
    const isFirst = this.lessonSlide === 0;
    const isLast = this.lessonSlide >= lesson.slides.length - 1;
    const solved = this.isModeAlreadySolved();

    const dotsHtml = lesson.slides
      .map((_, i) => `<span class="les-dot ${i === this.lessonSlide ? 'is-active' : ''}"></span>`)
      .join('');

    const st = this.getState ? this.getState() : {};
    const pName = st.playerName || 'Cadet';
    const pGender = st.playerGender || 'male';

    this.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>${lesson.heading}</span>
        <span>SLIDE ${this.lessonSlide + 1} / ${lesson.slides.length}</span>
      </div>
      <div class="les-card">
        <div class="les-badge">${slide.badge}</div>
        <div class="les-title">${slide.title}</div>
        <div class="les-analogy">${personalizeText(slide.analogy, pName, pGender)}</div>
        <div class="les-visual"></div>
        <div class="les-takeaway">KEY TAKEAWAY: ${personalizeText(slide.takeaway, pName, pGender)}</div>
      </div>
      <div class="les-nav">
        <button type="button" class="mg-mini-btn js-prev" ${isFirst ? 'disabled' : ''}>&lt;- BACK</button>
        <div class="les-dots">${dotsHtml}</div>
        <button type="button" class="term-submit-btn js-next" style="flex:0 0 auto;padding:7px 14px;">
          ${isLast ? (solved && !this.isDrillMode ? 'VIEW RESULT ->' : 'START CHALLENGE ->') : 'NEXT ->'}
        </button>
      </div>
    `;

    this.bodyEl.querySelector('.les-visual').textContent = personalizeText(
      slide.visual.join('\n'),
      pName,
      pGender
    );

    this.bodyEl.querySelector('.js-prev').addEventListener('click', () => {
      if (isFirst) return;
      soundManager.playSfx('tap');
      this.lessonSlide -= 1;
      this.render();
    });

    this.bodyEl.querySelector('.js-next').addEventListener('click', () => {
      if (!isLast) {
        soundManager.playSfx('tap');
        this.lessonSlide += 1;
        this.render();
      } else {
        soundManager.playSfx('interact');
        if (solved && !this.isDrillMode) {
          this.view = 'victory';
        } else {
          this.view = this.hearts <= 0 ? 'failed' : 'play';
        }
        this.render();
      }
    });
  }

  renderFailed() {
    this.bodyEl.innerHTML = `
      <div class="mg-end-card is-fail">
        <div class="mg-end-title">SYSTEM LOCKOUT - 0 / 3 HEARTS</div>
        <div class="mg-end-msg">
          <strong>Why the run failed:</strong><br/>
          ${this.lastFailReason || 'Too many inaccurate actions triggered the lab safety reset!'}
        </div>
        <div class="term-actions" style="justify-content:center;">
          <button type="button" class="term-submit-btn js-retry">TRY AGAIN (3 HEARTS)</button>
          <button type="button" class="term-done-close-btn js-review">REVIEW LESSON</button>
        </div>
      </div>
    `;

    this.bodyEl.querySelector('.js-retry').addEventListener('click', () => {
      soundManager.playSfx('interact');
      this.startFreshAttempt();
    });

    this.bodyEl.querySelector('.js-review').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.lessonSlide = 0;
      this.hearts = 3;
      this.games[this.mode]?.reset();
      this.view = 'learn';
      this.render();
    });
  }

  renderVictory(meta) {
    const stars = Math.max(1, Math.min(3, this.getBestStars()));
    const starText = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    const rankLabel =
      stars === 3 ? 'MASTER ANALYST (FLAWLESS!)' : stars === 2 ? 'SHARP DEFENDER' : 'MISSION PASSED';

    this.bodyEl.innerHTML = `
      <div class="mg-end-card">
        <div class="mg-end-title">MISSION VERIFIED - ${rankLabel}</div>
        ${meta.sealId ? `<div class="mg-end-stars">${starText}</div>` : ''}
        <div class="mg-end-msg">${meta.victoryMsg}</div>
        <div class="term-actions" style="justify-content:center;">
          <button type="button" class="term-done-close-btn js-close">CLOSE MONITOR</button>
          <button type="button" class="mg-mini-btn js-drill">REPLAY (DRILL MODE)</button>
        </div>
      </div>
    `;

    this.bodyEl.querySelector('.js-close').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close();
    });

    this.bodyEl.querySelector('.js-drill').addEventListener('click', () => {
      soundManager.playSfx('interact');
      this.isDrillMode = true;
      this.startFreshAttempt();
    });
  }
}

export const terminalOverlay = new TerminalOverlay();
