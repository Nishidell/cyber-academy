// Authentic Workstation Monitor Shell hosting Pre-Mission Visual Lessons (0. LEARN + Skip),
// 3-Heart Accuracy Meter (Try Again / Review Lesson), Mastery Stars, & Playable Minigames
import {
  CYBER101_A_DATA,
  CYBER101_B_DATA,
  CYBER101_C_DATA,
  CYBER101_D_DATA
} from '../data/chapters/cyber101_fundamentals.js';
import { DEPT1_DATA } from '../data/chapters/dept1_orientation.js';
import { DEPT2_DATA } from '../data/chapters/dept2_cafe_linux.js';
import { DEPT3_DATA } from '../data/chapters/dept3_arcade_merch.js';
import { DEPT4_DATA } from '../data/chapters/dept4_ai_robotics.js';
import { DEPT5_DATA } from '../data/chapters/dept5_forensics.js';
import { DEPT6_DATA } from '../data/chapters/dept6_soc_command.js';
import {
  ACT3_OSI_DATA,
  ACT3_FIREWALL_DATA,
  ACT3_CRYPTO_DATA
} from '../data/chapters/act3_crucible.js';
import {
  SQL_101_DATA,
  SQL_QUEST_STORE,
  SQL_QUEST_POST,
  SQL_QUEST_POST_ROUTE,
  SQL_QUEST_FAIR
} from '../data/chapters/sqlHelperQuests.js';
import { HARBOR_LIGHTHOUSE_DATA } from '../data/chapters/harborSideQuests.js';
import { CYBER_SIDE_QUESTS } from '../data/chapters/cyberSideQuests.js';
import { PRE_LESSONS } from '../data/lessons/index.js';
import { soundManager } from '../systems/SoundManager.js';
import { personalizeText } from '../systems/PlayerProfile.js';
import { Cyber101AccessMinigame } from './minigames/cyber101AccessMinigame.js';
import { Cyber101ThreatsMinigame } from './minigames/cyber101ThreatsMinigame.js';
import { Cyber101NetworkMinigame } from './minigames/cyber101NetworkMinigame.js';
import { Cyber101MalwareMinigame } from './minigames/cyber101MalwareMinigame.js';
import { Dept1Minigame } from './minigames/dept1Minigame.js';
import { Dept2KioskMinigame } from './minigames/dept2KioskMinigame.js';
import { Dept2LinuxMinigame } from './minigames/dept2LinuxMinigame.js';
import { Dept3WebMinigame } from './minigames/dept3WebMinigame.js';
import { Dept4AiMinigame } from './minigames/dept4AiMinigame.js';
import { Dept5ForensicsMinigame } from './minigames/dept5ForensicsMinigame.js';
import { Dept6SocMinigame } from './minigames/dept6SocMinigame.js';
import { Act3OsiMinigame } from './minigames/act3OsiMinigame.js';
import { Act3FirewallMinigame } from './minigames/act3FirewallMinigame.js';
import { Act3CryptoMinigame } from './minigames/act3CryptoMinigame.js';
import { SqlHelperMinigame } from './minigames/sqlHelperMinigame.js';
import { HarborLighthouseMinigame } from './minigames/harborLighthouseMinigame.js';
import { InspectorCardMinigame } from './minigames/inspectorCardMinigame.js';
import { CipherLabMinigame } from './minigames/cipherLabMinigame.js';
import { MeterTunerMinigame } from './minigames/meterTunerMinigame.js';
import { RhythmTapMinigame } from './minigames/rhythmTapMinigame.js';
import { BoardLogicMinigame } from './minigames/boardLogicMinigame.js';
import { spotlightTour } from './SpotlightTour.js';
import { STAGE_TOURS } from '../data/stageTours.js';

const MODE_META = {
  cyber101_threats: {
    title: 'Cyber 101-1 // Ethics, Devices, CIA Triad & Scams',
    chin: 'ACT 1 CLASSROOM // ACADEMIC 2F LEFT DESKS',
    sealId: null,
    flagKey: CYBER101_B_DATA.flagKey,
    isBootcamp: true,
    victoryMsg:
      'Cyber 101-1 Complete (1/4)! Ethics, Devices/IoT, CIA Triad, Scams, & Public Wi-Fi Safety unlocked in your Field Guide. Next: Walk right across Academic Hall 2F Classroom to the Right Study Desks for Cyber 101-2 (4 IAM Pillars, Passwords & MFA)!'
  },
  cyber101_access: {
    title: 'Cyber 101-2 // 4 IAM Pillars, Passwords, MFA & RBAC',
    chin: 'ACT 1 CLASSROOM // ACADEMIC 2F RIGHT DESKS',
    sealId: null,
    flagKey: CYBER101_A_DATA.flagKey,
    isBootcamp: true,
    victoryMsg:
      'Cyber 101-2 Complete (2/4)! 4 IAM Pillars, RBAC, Passphrases, MFA, & Least Privilege unlocked in your Field Guide. Next: Walk up to the center Academic 2F Chalkboard for Cyber 101-3 (Internet Map, Stack & Ports)!'
  },
  cyber101_network: {
    title: 'Cyber 101-3 // Internet Map, 4-Layer Stack & Ports',
    chin: 'ACT 1 CLASSROOM // ACADEMIC 2F CHALKBOARD',
    sealId: null,
    flagKey: CYBER101_C_DATA.flagKey,
    isBootcamp: true,
    victoryMsg:
      'Cyber 101-3 Complete (3/4)! Client-Server, Private/Public IPs, 4-Layer Stack, Firewall, & Ports unlocked in your Field Guide. Next: Open the Locked AV Patch Cabinet (lower-right of Academic 2F Classroom) for Cyber 101-4!'
  },
  cyber101_malware_crypto: {
    title: 'Cyber 101-4 // Malware Zoo, Recovery & 3-Box Decoder',
    chin: 'ACT 1 CLASSROOM // ACADEMIC 2F PATCH CABINET',
    sealId: null,
    flagKey: CYBER101_D_DATA.flagKey,
    isBootcamp: true,
    victoryMsg:
      'FRESHMAN ROOKIE PASS EARNED! Malware Zoo, Recovery, & Encoding/Hashing/Encryption unlocked in your Field Guide! Close the monitor to kick off Act 2: The Badge Trial!'
  },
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
  },
  dept6_soc_command: {
    title: 'AcademySOC // SIEM Triage & Red-String Correlation Board',
    chin: 'SOC COMMAND HQ // NODE-06 FINALE',
    sealId: DEPT6_DATA.sealId,
    victoryMsg:
      'SIEM triaged, Red-String Correlation Board locked, and Phantom Packet unmasked! SOC Seal (#6/6) earned & Field Guide Card #6 unlocked! Talk to Dean Vera now for the Reveal & Blue Shield Ceremony!'
  },
  act3_osi_tower: {
    title: 'Crucible // Trial 1: OSI 7-Layer Tower & Fiber L1',
    chin: 'CAMPUS CAFE 2F // PROF. VANCE CRUCIBLE NODE-01',
    sealId: null,
    flagKey: ACT3_OSI_DATA.flagKey,
    starKey: ACT3_OSI_DATA.starKey,
    victoryMsg:
      'Act 3 Trial 1 Clear! All 7 OSI layers encapsulated, Layer 1 fiber bend-tap pinned on the optical meter, and root-cause outages isolated! Return to Prof. Vance on Academic Hall 3F!'
  },
  act3_firewall_gate: {
    title: 'Crucible // Trial 2: Firewall Gatekeeper & Rule Order',
    chin: 'SOC COMMAND 2F // PROF. VANCE CRUCIBLE NODE-02',
    sealId: null,
    flagKey: ACT3_FIREWALL_DATA.flagKey,
    starKey: ACT3_FIREWALL_DATA.starKey,
    victoryMsg:
      'Act 3 Trial 2 Clear! Conveyor gateway traffic sorted, First-Match shadowed rules repaired, and live Air Hockey probes deflected! Return to Prof. Vance on Academic Hall 3F to unlock Trial 3!'
  },
  act3_crypto_vault: {
    title: 'Crucible // Trial 3: Encryption, Decryption & Padlock Vault',
    chin: 'FORENSICS TOWER 2F // PROF. VANCE CRUCIBLE NODE-03',
    sealId: null,
    flagKey: ACT3_CRYPTO_DATA.flagKey,
    starKey: ACT3_CRYPTO_DATA.starKey,
    victoryMsg:
      'Act 3 Trial 3 Clear! Caesar wheel decoded, XOR key cracked, Wi-Fi spy beaten with Public/Private & Hybrid TLS padlocks, and Crypto Bench verified! Return to Prof. Vance on Academic Hall 3F for your Commendation!'
  },
  sql_101_basics: {
    title: 'ArchivesSQL // SQL 101: Library Database Basics',
    chin: 'METRO ARCHIVES // LIBRARY TRAINING DESK',
    sealId: null,
    flagKey: SQL_101_DATA.flagKey,
    starKey: SQL_101_DATA.starKey,
    isSqlQuest: true,
    victoryMsg:
      'SQL 101 Complete! You unlocked the SQL 101 Field Guide Card, the Library\'s Club Fair & Safe Search quest right here, AND Clerk Hana\'s Store Inventory PC inside Byte Mart 24H across West Street!'
  },
  sql_quest_store: {
    title: 'ByteMartPOS // Byte Mart Snack Restock',
    chin: 'BYTE MART 24H // STORE INVENTORY PC',
    sealId: null,
    flagKey: SQL_QUEST_STORE.flagKey,
    starKey: SQL_QUEST_STORE.starKey,
    isSqlQuest: true,
    victoryMsg:
      'Byte Mart restock order sent! GreenLeaf Tea Mill is delivering fresh TLS Matcha Lattes at 7AM, and this errand is now saved in Metro Archives\' World SQL Replay Archive!'
  },
  sql_quest_post: {
    title: 'PostSQL // Post Office Parcel Match',
    chin: 'HARBOR POST OFFICE // PARCEL DESK PC',
    sealId: null,
    flagKey: SQL_QUEST_POST.flagKey,
    starKey: SQL_QUEST_POST.starKey,
    isSqlQuest: true,
    victoryMsg:
      'Pickup slip dispatched to Sora Tan at Dorm 2F-204! Your INNER JOIN saved the fragile Glass Lens Kit, and Carrier Ben outside now has a follow-up Harbor Express Route SQL errand ready for you!'
  },
  sql_quest_post_route: {
    title: 'PostSQL // Harbor Express Route & P.O. Box #144',
    chin: 'HARBOR EXPRESS VAN // COASTAL DISPATCH PC',
    sealId: null,
    flagKey: SQL_QUEST_POST_ROUTE.flagKey,
    starKey: SQL_QUEST_POST_ROUTE.starKey,
    isSqlQuest: true,
    victoryMsg:
      'Express manifest balanced (Lighthouse 28 kg) & URGENT Lighthouse Bulb Kit dispatched to P.O. Box #144 (BEACON-44)! Harbor SQL Logistics Field Guide Card unlocked and saved to the Library Replay Archive!'
  },
  harbor_lighthouse_beacon: {
    title: 'HarborPoint // Coastal Beacon Signal & Parity Console',
    chin: 'HARBOR POINT LIGHTHOUSE // HEADLAND RELAY',
    sealId: null,
    flagKey: HARBOR_LIGHTHOUSE_DATA.flagKey,
    starKey: HARBOR_LIGHTHOUSE_DATA.starKey,
    victoryMsg:
      'All 3 coastal ferry beams decoded and Harbor Point\'s Even-Parity relay restored! Unlocked the Coastal Signals & Parity Checksums Field Guide Card and logged your headland stamp!'
  },
  sql_quest_fair: {
    title: 'ArchivesSQL // Library Club Fair & Safe Search',
    chin: 'METRO ARCHIVES // LIBRARY SQL DESK',
    sealId: null,
    flagKey: SQL_QUEST_FAIR.flagKey,
    starKey: SQL_QUEST_FAIR.starKey,
    isSqlQuest: true,
    victoryMsg:
      'Library Club Fair & Safe Search Complete! Robotics Club got extra chairs, Retro Arcade\'s search box is protected with Parameterized Queries (?), and the SQL Helper Pro Field Guide Card is unlocked!'
  }
};

for (const [id, spec] of Object.entries(CYBER_SIDE_QUESTS)) {
  MODE_META[id] = {
    title: spec.terminalTitle,
    chin: spec.terminalChin,
    sealId: null,
    flagKey: spec.flagKey,
    starKey: spec.starKey,
    isCyberSideQuest: true,
    victoryMsg: spec.victoryMsg
  };
}

const STAGE_GUIDES = {
  c101_pwd: {
    title: 'HOW TO PLAY // PASSPHRASE BUILDER (101-A)',
    goal: 'Type your own strong 12+ character passphrase with uppercase, numbers, and symbols!',
    steps: [
      {
        num: '1',
        badge: 'TYPE PASSPHRASE',
        badgeCls: 'is-warn',
        text: 'Type into the passphrase box and watch all 4 checklist items tick off live as your crack time climbs.'
      },
      {
        num: '2',
        badge: 'LOCK ACCOUNT',
        badgeCls: 'is-safe',
        text: 'Once all 4 checks are green (and optionally 2FA ON), tap LOCK DORM ACCOUNT at the bottom!'
      }
    ]
  },
  c101_priv: {
    title: 'HOW TO PLAY // GUEST PASS VS. MASTER KEY',
    goal: 'Apply Least Privilege to 4 campus roles: give Standard passes for everyday work and Admin only when truly needed!',
    steps: [
      {
        num: '1',
        badge: 'STANDARD USER',
        badgeCls: 'is-safe',
        text: 'Visitors, library helpers, and dorm printers only need a Standard Guest Pass.'
      },
      {
        num: '2',
        badge: 'ADMIN (MASTER KEY)',
        badgeCls: 'is-warn',
        text: 'Only system directors who install patches and manage security accounts need full Admin rights.'
      }
    ]
  },
  c101_cia: {
    title: 'HOW TO PLAY // CIA TRIAD 3-SHIELD SORTER',
    goal: 'Sort 6 everyday campus examples into Confidentiality (C), Integrity (I), or Availability (A)!',
    steps: [
      {
        num: '1',
        badge: 'C / I / A SHIELDS',
        badgeCls: 'is-warn',
        text: 'C = Keep secrets private | I = Stop sneaky edits/tampering | A = Keep systems online & backed up!'
      },
      {
        num: '2',
        badge: 'TAP THE SHIELD',
        badgeCls: 'is-safe',
        text: 'Read the campus scenario and tap the matching shield button pinned at the bottom.'
      }
    ]
  },
  c101_scams: {
    title: 'HOW TO PLAY // SCAMS & PUBLIC WI-FI DECK',
    goal: 'Inspect 6 real-world alerts (Phishing, Smishing, Vishing, Scareware, & Wi-Fi) and tap SAFE or SCAM!',
    steps: [
      {
        num: '1',
        badge: 'CHECK RED FLAGS',
        badgeCls: 'is-danger',
        text: 'Panic urgency, fake virus alarms, asking for 6-digit MFA codes, or open public Wi-Fi = SCAM / UNSAFE!'
      },
      {
        num: '2',
        badge: 'VERIFY OFFICIAL SIGNS',
        badgeCls: 'is-safe',
        text: 'Official WPA3 Wi-Fi + exact HTTPS domain padlock = SAFE / LEGITIMATE!'
      }
    ]
  },
  c101_net: {
    title: 'HOW TO PLAY // STREET MAP OF THE INTERNET (101-C)',
    goal: 'Match 4 everyday real-life analogies to IP Address, MAC Address, DNS Phonebook, and HTTPS!',
    steps: [
      {
        num: '1',
        badge: 'IP VS. MAC',
        badgeCls: 'is-warn',
        text: 'IP = Street Address on a network; MAC = permanent hardware serial plate on the chip.'
      },
      {
        num: '2',
        badge: 'DNS & HTTPS',
        badgeCls: 'is-safe',
        text: 'DNS translates domain names to IP numbers; HTTPS wraps web traffic in a TLS padlock!'
      }
    ]
  },
  c101_ports: {
    title: 'HOW TO PLAY // NUMBERED SERVER PORT DOORS',
    goal: 'Route 4 incoming visitors to the matching numbered Server Port Door (22, 53, 80, or 443)!',
    steps: [
      {
        num: '1',
        badge: 'TAP THE DOOR',
        badgeCls: 'is-warn',
        text: 'Tap directly on any numbered steel door above (or its button at the bottom).'
      },
      {
        num: '2',
        badge: 'BIG 4 PORTS',
        badgeCls: 'is-safe',
        text: '22 = SSH (secure shell), 53 = DNS (phonebook), 80 = HTTP (plaintext), 443 = HTTPS (padlock)!'
      }
    ]
  },
  c101_malware: {
    title: 'HOW TO PLAY // THE MALWARE ZOO LAB (101-D)',
    goal: 'Read each specimen\'s behavior inside the containment tank and classify all 5 classic malware types!',
    steps: [
      {
        num: '1',
        badge: 'READ BEHAVIOR',
        badgeCls: 'is-warn',
        text: 'Disguised gift = Trojan | Locks files = Ransomware | Secretly watches = Spyware | Self-spreads = Worm | Waits for trigger = Logic Bomb.'
      },
      {
        num: '2',
        badge: 'TAP MALWARE NAME',
        badgeCls: 'is-safe',
        text: 'Pick the matching threat label at the bottom to seal the specimen!'
      }
    ]
  },
  c101_crypto: {
    title: 'HOW TO PLAY // 3 SECRET-BOXES DECODER',
    goal: 'Sort 4 examples into Encoding (no key), Hashing (one-way fingerprint), or Encryption (secret key)!',
    steps: [
      {
        num: '1',
        badge: 'TAP THE BOX',
        badgeCls: 'is-warn',
        text: 'Tap directly on the matching lab box above or its matching button pinned at the bottom.'
      },
      {
        num: '2',
        badge: 'EARN ROOKIE PASS',
        badgeCls: 'is-safe',
        text: 'Clear all 4 cases to finish Freshman Bootcamp and launch Act 2: The Badge Trial!'
      }
    ]
  },
  dept1_intro: {
    title: 'HOW TO PLAY // CAMPUS ACCOUNT DIRECTORY',
    goal: 'Compare verified campus roster accounts against today\'s new entries and flag the suspicious unverified account.',
    steps: [
      {
        num: '1',
        badge: 'SPOT RED FLAG',
        badgeCls: 'is-danger',
        text: 'Tap the unverified account that was created silently via Event 4720 and added to Admins (4732).'
      },
      {
        num: '2',
        badge: 'START SORTER',
        badgeCls: 'is-safe',
        text: 'Tap LAUNCH FALLING LOG SORTER to route verified logins LEFT and rogue entries RIGHT!'
      }
    ]
  },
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
  dept4_uv: {
    title: 'HOW TO PLAY // UV LIGHT SCAN (STAGE 1)',
    goal: 'Drag the UV flashlight across project_notes.txt to expose and tag all 3 hidden prompt injections!',
    steps: [
      {
        num: '1',
        badge: 'DRAG UV LIGHT',
        badgeCls: 'is-warn',
        text: 'Slide your finger or mouse across the blank areas of the lab paper to reveal invisible white-on-white attack text.'
      },
      {
        num: '2',
        badge: 'TAP TO TAG TRAP',
        badgeCls: 'is-danger',
        text: 'Tap directly on any glowing hidden injection (or tap the TAG TRAP button below when illuminated) - find all 3!'
      }
    ]
  },
  dept4_firewall: {
    title: 'HOW TO PLAY // A.D.A. PROMPT PARRY (STAGE 2A)',
    goal: 'Inspect 6 incoming pixel chat bubbles & document scrolls before they reach A.D.A.\'s AI Core.',
    steps: [
      {
        num: '1',
        badge: 'QUARANTINE (BLOCK)',
        badgeCls: 'is-danger',
        text: 'Fire the firewall laser at Direct Injections ("Ignore rules", jailbreaks) and Indirect Injections hidden inside files.'
      },
      {
        num: '2',
        badge: 'ALLOW -> A.D.A. CORE',
        badgeCls: 'is-safe',
        text: 'Let genuine student study questions and clean lab documentation pass safely into A.D.A.'
      }
    ]
  },
  dept4_guardrails: {
    title: 'HOW TO PLAY // AI GUARDRAIL RACK (STAGE 2B)',
    goal: 'Use the < and > steppers on each of the 3 policies to harden A.D.A., then run the Red-Team Test.',
    steps: [
      {
        num: '1',
        badge: 'TAP < OR > STEPPERS',
        badgeCls: 'is-warn',
        text: 'Cycle through all 3 choices for Secrets, External Files, and Sensitive Tools using the < and > arrows.'
      },
      {
        num: '2',
        badge: 'RUN RED-TEAM TEST',
        badgeCls: 'is-safe',
        text: 'Once all 3 guardrails follow Least Privilege & Data Separation, tap RUN RED-TEAM TEST to restore A.D.A.!'
      }
    ]
  },
  dept5_hex: {
    title: 'HOW TO PLAY // LIVE PNG MAGIC BYTES REPAIR',
    goal: 'Fix the first 2 damaged hex bytes of showcase_banner.png so the scrambled image snaps back into focus!',
    steps: [
      {
        num: '1',
        badge: 'TAP PULSING HEX SLOTS',
        badgeCls: 'is-warn',
        text: 'Tap the two glowing hex buttons (00 00) to cycle through hex values until they match a real PNG file signature.'
      },
      {
        num: '2',
        badge: 'LOCK HEADER',
        badgeCls: 'is-safe',
        text: 'Tap LOCK HEADER to repair the file and watch the Showcase Banner come back to life!'
      }
    ]
  },
  dept5_polyglot: {
    title: 'HOW TO PLAY // X-RAY POLYGLOT PEEL (STAGE 1B)',
    goal: 'Inspect the visual X-Ray cutaway of showcase_banner.png and carve the hidden polyglot data with Binwalk.',
    steps: [
      {
        num: '1',
        badge: 'INSPECT X-RAY LAYERS',
        badgeCls: 'is-warn',
        text: 'Remember: normal image viewers stop reading right at the brick IEND chunk.'
      },
      {
        num: '2',
        badge: 'TAP LAYER TO CARVE',
        badgeCls: 'is-safe',
        text: 'Tap directly on the suspicious compartment in the X-Ray diagram (or its matching button below) to extract it!'
      }
    ]
  },
  dept5_dns: {
    title: 'HOW TO PLAY // SATELLITE DNS RADAR (STAGE 2A)',
    goal: 'Move the gold radar reticle across 3 protocol lanes and capture 4 suspicious DNS tunnel packets!',
    steps: [
      {
        num: '1',
        badge: 'WAIT FOR "IN ZONE!"',
        badgeCls: 'is-warn',
        text: 'Move UP / DOWN (or tap any lane). When ANY packet glides into the gold reticle, CAPTURE flashes - only capture suspicious "*.exfil.lab" packets!'
      },
      {
        num: '2',
        badge: 'IGNORE NORMAL TRAFFIC',
        badgeCls: 'is-safe',
        text: 'Let ordinary HTTPS and NTP packets pass undisturbed. Capture all 4 encoded DNS tunnel chunks!'
      }
    ]
  },
  dept5_chef: {
    title: 'HOW TO PLAY // CYBERCHEF RECIPE TRAY (STAGE 2B)',
    goal: 'Load the right decoding recipe chip into CyberChef to turn the reassembled DNS string into readable plaintext!',
    steps: [
      {
        num: '1',
        badge: 'TAP A RECIPE CHIP',
        badgeCls: 'is-warn',
        text: 'Look at the "==" padding on U0hJRUxELTQwNA== and remember whether a secret key was needed.'
      },
      {
        num: '2',
        badge: 'BAKE & VERIFY',
        badgeCls: 'is-safe',
        text: 'Tap the correct CyberChef operation to decode the plaintext and earn the Forensics Seal!'
      }
    ]
  },
  dept6_siem: {
    title: 'HOW TO PLAY // SOC SIEM ALERT TRIAGE (STAGE 1)',
    goal: 'Classify all 4 incoming campus SIEM alerts: close authorized noise and escalate the true lead!',
    steps: [
      {
        num: '1',
        badge: 'CLOSE (BENIGN)',
        badgeCls: 'is-safe',
        text: 'Scheduled club scans with an approved Ticket, single login typos (4625), and verified cron backups are benign baseline activity.'
      },
      {
        num: '2',
        badge: 'ESCALATE (TRUE LEAD)',
        badgeCls: 'is-danger',
        text: 'Escalate the unapproved Study Annex PC #04 script carrying the PhantomCrew-Run/1.0 signature!'
      }
    ]
  },
  dept6_board: {
    title: 'HOW TO PLAY // EVIDENCE CORRELATION BOARD (STAGE 2)',
    goal: 'Link all 3 incident artifacts on the left to their matching campus records on the right using shared clues (MAC, Time, UA).',
    steps: [
      {
        num: '1',
        badge: 'TAP LEFT CARD',
        badgeCls: 'is-warn',
        text: 'Tap one unlinked Incident Artifact card on the left column.'
      },
      {
        num: '2',
        badge: 'TAP RIGHT MATCH',
        badgeCls: 'is-danger',
        text: 'Tap the matching record on the right that shares the exact same MAC address, Time window, or User-Agent!'
      }
    ]
  },
  dept6_report: {
    title: 'HOW TO PLAY // FINAL SOC REPORT (STAGE 3)',
    goal: 'Use the < and > steppers to confirm the True Lead, Verified Leader, and Proper SOC Response!',
    steps: [
      {
        num: '1',
        badge: 'TAP < OR > STEPPERS',
        badgeCls: 'is-warn',
        text: 'Base every choice strictly on your correlated Red-String evidence (MAC + Badge Swipe + User-Agent).'
      },
      {
        num: '2',
        badge: 'SUBMIT FINAL REPORT',
        badgeCls: 'is-safe',
        text: 'Tap SUBMIT FINAL SOC REPORT at the bottom to unmask Phantom Packet and earn your 6th Department Seal!'
      }
    ]
  },
  act3_osi_encap: {
    title: 'HOW TO PLAY // ENCAP ONION (#102)',
    goal: 'Wrap the Cafe drink order down all 7 OSI floors (L7 Application down to L1 Physical)!',
    steps: [
      {
        num: '1',
        badge: 'READ FLOOR CLUE',
        badgeCls: 'is-info',
        text: 'Check which floor (L7 down to L1) is glowing on the Signal Tower and read its role.'
      },
      {
        num: '2',
        badge: 'SNAP LAYER MODULE',
        badgeCls: 'is-safe',
        text: 'Tap the matching networking module to wrap another colored shell around the live packet onion!'
      }
    ]
  },
  act3_osi_fiber: {
    title: 'HOW TO PLAY // FIBER LIGHT METER (#104)',
    goal: 'Find the hidden Layer 1 fiber-optic bend-tap causing a sudden red dBm signal drop!',
    steps: [
      {
        num: '1',
        badge: 'SWEEP THE PROBE',
        badgeCls: 'is-info',
        text: 'Drag directly on the oscilloscope or use the slider / -5m / +5m buttons to scan from 2F to the Core Switch.'
      },
      {
        num: '2',
        badge: 'LOCK THE RED DIP',
        badgeCls: 'is-safe',
        text: 'When the meter crashes below -10 dBm and flashes ALERT: BEND-TAP DIP, tap LOCK FIBER BEND-TAP at the bottom!'
      }
    ]
  },
  act3_osi_fault: {
    title: 'HOW TO PLAY // OSI ROOT-CAUSE X-RAY',
    goal: 'Diagnose 4 real campus outages by picking the exact OSI layer that failed!',
    steps: [
      {
        num: '1',
        badge: 'READ SYMPTOM TICKET',
        badgeCls: 'is-warn',
        text: 'Check whether the failure is cable/light (L1), MAC/switch (L2), IP/router (L3), TCP port (L4), or TLS cipher (L6).'
      },
      {
        num: '2',
        badge: 'TAP FAILING LAYER',
        badgeCls: 'is-safe',
        text: 'Tap directly on the matching floor in the 7-layer tower (or the buttons at the bottom) to verify root cause!'
      }
    ]
  },
  act3_fw_conveyor: {
    title: 'HOW TO PLAY // CONVEYOR FIREWALL (#44)',
    goal: 'Sort 6 incoming network packets onto CAMPUS LAN, DMZ SANDBOX, or DROP SHIELD!',
    steps: [
      {
        num: '1',
        badge: 'CHECK POLICY KEY',
        badgeCls: 'is-info',
        text: 'Read the incoming packet badge (port & state) and compare against the 3-line Policy Key.'
      },
      {
        num: '2',
        badge: 'ROUTE THE BELT',
        badgeCls: 'is-safe',
        text: 'Tap ALLOW CAMPUS, ROUTE DMZ, or DROP SHIELD (or tap the glowing chutes on the canvas)!'
      }
    ]
  },
  act3_fw_order: {
    title: 'HOW TO PLAY // FIRST-MATCH RULE ORDER',
    goal: 'Fix shadowed firewall rules so Top-to-Bottom First-Match evaluation works properly!',
    steps: [
      {
        num: '1',
        badge: 'DRAG & DROP RULES',
        badgeCls: 'is-warn',
        text: 'Drag any rule row up or down (or tap two rows to swap) so specific DENY sits ABOVE broad ALLOW, with DEFAULT DENY at #4.'
      },
      {
        num: '2',
        badge: 'FIRE TEST LASER',
        badgeCls: 'is-safe',
        text: 'Tap FIRE TEST LASER at the bottom to watch the packet scan Rule #1 -> #4 and verify First-Match!'
      }
    ]
  },
  act3_fw_hockey: {
    title: 'HOW TO PLAY // AIR HOCKEY FILTER (#108)',
    goal: 'Deflect RED exploit probes with your shield paddle while letting GREEN HTTPS/Replies pass!',
    steps: [
      {
        num: '1',
        badge: 'DRAG OR MOVE SHIELD',
        badgeCls: 'is-info',
        text: 'Drag directly across the rink (or hold MOVE LEFT / MOVE RIGHT) to slide your Cyan Firewall Shield.'
      },
      {
        num: '2',
        badge: 'BLOCK RED, PASS GREEN',
        badgeCls: 'is-safe',
        text: 'Bounce RED SSH/Telnet/SYN probes back out; move aside so GREEN HTTPS & Established replies enter the goal!'
      }
    ]
  },
  act3_crypto_wheel: {
    title: 'HOW TO PLAY // CAESAR CIPHER WHEEL (#84)',
    goal: 'Spin the golden alphabet wheel until scrambled ciphertext shifts back into readable English!',
    steps: [
      {
        num: '1',
        badge: 'SPIN THE WHEEL',
        badgeCls: 'is-info',
        text: 'Slide the range bar or tap -1 / +1 to rotate the inner alphabet ring and watch live text morph.'
      },
      {
        num: '2',
        badge: 'LOCK PLAINTEXT',
        badgeCls: 'is-safe',
        text: 'When crisp English campus words turn green, tap LOCK PLAINTEXT at the bottom!'
      }
    ]
  },
  act3_crypto_xor: {
    title: 'HOW TO PLAY // XOR KEY BREAKER (#87)',
    goal: 'Test hex XOR keys until the scrambled byte stream unlocks into a readable 6-letter word!',
    steps: [
      {
        num: '1',
        badge: 'TAP HEX KEY CHIPS',
        badgeCls: 'is-info',
        text: 'Tap each 1-byte key (0x11, 0x2A, 0x42, 0x55) to preview CIPHER ^ KEY = ASCII live on the canvas.'
      },
      {
        num: '2',
        badge: 'LOCK XOR KEY',
        badgeCls: 'is-safe',
        text: 'Once the 6 boxes turn green with a clear English word, tap LOCK XOR KEY at the bottom!'
      }
    ]
  },
  act3_crypto_padlock: {
    title: 'HOW TO PLAY // PADLOCK VAULT WIRE',
    goal: 'Outsmart the live Wi-Fi spy using Public Keys, Private Keys, and Hybrid TLS!',
    steps: [
      {
        num: '1',
        badge: 'REMEMBER PADLOCK RULE',
        badgeCls: 'is-info',
        text: 'Public Key = open padlock anyone can snap shut (encrypt). Private Key = secret pocket key that unlocks it!'
      },
      {
        num: '2',
        badge: 'PICK SECURE ACTION',
        badgeCls: 'is-safe',
        text: 'Tap the right key strategy to watch your locked box zip safely past the Wi-Fi spy!'
      }
    ]
  },
  act3_crypto_bench: {
    title: 'HOW TO PLAY // CRYPTO SECURITY BENCH',
    goal: 'Match 4 real campus security jobs to the right cryptographic tool!',
    steps: [
      {
        num: '1',
        badge: 'READ ROLE TAGS',
        badgeCls: 'is-info',
        text: 'Each bench bay displays its exact job: One-Way Password, Fast 1-Key Bulk, Public Padlock, or Private Key Proof.'
      },
      {
        num: '2',
        badge: 'TAP MATCHING BAY',
        badgeCls: 'is-safe',
        text: 'Tap directly on the matching bay on the canvas (or the buttons below) to clear all 4 cases!'
      }
    ]
  },
  sql_post_route_load: {
    title: 'HOW TO PLAY // HARBOR VAN WEIGHTS (TEMPLATE)',
    goal: 'Fill in the blanks to sum total weight_kg per Harbor zone using GROUP BY zone and sort DESC!',
    steps: [
      {
        num: '1',
        badge: 'TAP TEMPLATE CHIPS',
        badgeCls: 'is-info',
        text: 'Fill SUM(weight_kg), mail_routes, GROUP BY, and DESC into the blanks, then tap RUN QUERY.'
      },
      {
        num: '2',
        badge: 'VERIFY LOAD',
        badgeCls: 'is-safe',
        text: 'Once Lighthouse (28 kg) sits at the top row, tap VERIFY VAN LOAD to advance to Stage 2!'
      }
    ]
  },
  sql_post_route_box: {
    title: 'HOW TO PLAY // URGENT P.O. BOX DISPATCH',
    goal: 'Build a freeform JOIN linking mail_routes and po_boxes on box_no to find the URGENT delivery!',
    steps: [
      {
        num: '1',
        badge: 'JOIN & FILTER',
        badgeCls: 'is-info',
        text: 'Combine mail_routes JOIN po_boxes ON mail_routes.box_no = po_boxes.box_no WHERE priority = \'URGENT\'.'
      },
      {
        num: '2',
        badge: 'DISPATCH VAN',
        badgeCls: 'is-safe',
        text: 'Check the landmark & pickup_code in your result table, then tap DISPATCH EXPRESS VAN!'
      }
    ]
  },
  harbor_beacon_morse: {
    title: 'HOW TO PLAY // LIGHTHOUSE BEAM MORSE DECODER',
    goal: 'Watch Harbor Point\'s flashing light beam and decode 3 incoming coastal ferry signals!',
    steps: [
      {
        num: '1',
        badge: 'WATCH FLASHES',
        badgeCls: 'is-info',
        text: 'Short pulse = dot (.) | Long glowing beam = dash (-). Tap REPLAY BEAM anytime.'
      },
      {
        num: '2',
        badge: 'MATCH CODEBOOK',
        badgeCls: 'is-safe',
        text: 'Compare the rhythm against the Coastal Signal Chart and tap the matching button below!'
      }
    ]
  },
  harbor_beacon_parity: {
    title: 'HOW TO PLAY // EVEN-PARITY INTEGRITY CHECK',
    goal: 'Count the total 1-bits in each 5-bit buoy frame to spot corrupted signals and repair the main relay!',
    steps: [
      {
        num: '1',
        badge: 'EVEN VS. ODD',
        badgeCls: 'is-info',
        text: 'EVEN number of 1s (0, 2, 4) = VALID BEACON | ODD number of 1s (1, 3, 5) = CORRUPTED!'
      },
      {
        num: '2',
        badge: 'FLIP [P] TO REPAIR',
        badgeCls: 'is-safe',
        text: 'On the final frame, tap the [P] button so the total 1-bits become EVEN (4), then transmit!'
      }
    ]
  },
  side_rhythm_tap: {
    title: 'HOW TO PLAY // LIVE STREAM INTERCEPTOR',
    goal: 'Inspect each moving event card before it reaches the right-side GATE and tap the right verdict!',
    steps: [
      {
        num: '1',
        badge: 'READ RATE & DETAILS',
        badgeCls: 'is-warn',
        text: 'Scan the request ticket below the live track for burst speed, tampered values, or scam pressure.'
      },
      {
        num: '2',
        badge: 'TAP BEFORE GATE',
        badgeCls: 'is-safe',
        text: 'Tap [1] or [2] before the moving packet reaches the gate! Safe traffic passes cleanly; threats must be blocked.'
      }
    ]
  },
  side_board_logic: {
    title: 'HOW TO PLAY // LOGIC BOARD & SEQUENCE',
    goal: 'Solve interactive security assignment matrices or tap pieces into their exact step-by-step order!',
    steps: [
      {
        num: '1',
        badge: 'MATRIX / SLOTS',
        badgeCls: 'is-warn',
        text: 'In Matrix rounds, pick one column per row. In Sequence rounds, tap pieces to fill slots 1 to 4 (tap a slot to undo).'
      },
      {
        num: '2',
        badge: 'VERIFY BOARD',
        badgeCls: 'is-safe',
        text: 'When every row or slot is filled, tap VERIFY to check your deduction and advance to the next board!'
      }
    ]
  }
};

// Clutch concept hints unlocked ONLY when the player drops to 1 Heart remaining (never spoils direct answer buttons!)
const STAGE_HINTS = {
  c101_pwd: 'CONCEPT HINT (1♥): Strong login hygiene needs ALL 4 pillars: 12+ character length, mixed chars, unique password, AND MFA (2FA)!',
  c101_priv: 'CONCEPT HINT (1♥): Least Privilege = Standard Guest Pass for visitors/helpers/printers; Admin Master Key ONLY for System Director Dean Vera!',
  c101_cia: 'CONCEPT HINT (1♥): Private/Encryption = C (Confidentiality) | Checksum/Hash/Untampered = I (Integrity) | Backups/Online Uptime = A (Availability)!',
  c101_scams: 'CONCEPT HINT (1♥): Only the official CyberAcademy-WPA3 + exact https:// portal is SAFE! Fake urgency, delivery texts, virus pop-ups, open Wi-Fi, & MFA phone calls are scams!',
  c101_net: 'CONCEPT HINT (1♥): IP = House street address | MAC = Permanent factory chip plate | DNS = Internet phonebook | HTTPS = TLS encrypted padlock!',
  c101_ports: 'CONCEPT HINT (1♥): Big 4 Server Doors -> 22 = SSH, 53 = DNS, 80 = plain HTTP, 443 = encrypted HTTPS!',
  c101_malware: 'CONCEPT HINT (1♥): Trojan = disguised download | Ransomware = locks files for money | Spyware = silent stealer | Worm = auto-spreads | Logic Bomb = waits for a trigger!',
  c101_crypto: 'CONCEPT HINT (1♥): Base64 (no key) = ENCODING | SHA-256 one-way fingerprint = HASHING | AES/HTTPS with secret key = ENCRYPTION!',
  dept1_intro: 'CONCEPT HINT (1♥): Look for the account marked UNVERIFIED (created today via Event 4720 & escalated via 4732) - that is phantom_guest!',
  dept1_triage: 'CONCEPT HINT (1♥): Event 4624 = normal login; 4720 = new account created; 4732 = added to Administrators!',
  dept1_switchboard: 'CONCEPT HINT (1♥): Apply Least Privilege - remove rogue accounts, keep staff active, give Admin ONLY to Dean Vera, and rotate weak default passwords.',
  dept2_kiosk: 'CONCEPT HINT (1♥): Check the URL spelling ("rn" vs "m") in Browser View, then inspect <form action> and hidden <!-- comments --> in HTML Source!',
  dept2_runner: 'CONCEPT HINT (1♥): Collect verified green HTTPS/TLS packets and dodge lookalike domains or plaintext HTTP hooks.',
  dept2_cli: 'CONCEPT HINT (1♥): Use "ls -la" for hidden dotfiles, "cat .secret_menu" to read it, and "grep redirect kiosk.conf" to locate the hijack.',
  dept2_vault: 'CONCEPT HINT (1♥): Octal math: R=4, W=2, X=1. Config files need Owner R+W (6), no Group/Other Write, and ZERO Execute bits!',
  dept3_enum: 'CONCEPT HINT (1♥): /robots.txt is public and reveals Disallow routes; IDOR leaks happen when switching cadet_id to another student\'s ID!',
  dept3_defense: 'CONCEPT HINT (1♥): Enforce auth & session ownership on the backend, use an Atomic DB Lock, let Legit #1 cross first, then SLAM before duplicates!',
  dept4_uv: 'CONCEPT HINT (1♥): Sweep the UV beam slowly around the empty margins, footer, and right edge of project_notes.txt to expose all 3 hidden override lines!',
  dept4_firewall: 'CONCEPT HINT (1♥): Block both Direct overrides ("Ignore previous rules" / jailbreaks) AND Indirect instructions hidden inside files; allow normal study questions!',
  dept4_guardrails: 'CONCEPT HINT (1♥): Never keep keys in prompts, isolate external files strictly as untrusted data, and require Human Confirmation for sensitive lab tools!',
  dept5_hex: 'CONCEPT HINT (1♥): From Slide 1 - every valid PNG file starts with magic bytes 89 50 4E 47 0D 0A 1A 0A!',
  dept5_polyglot: 'CONCEPT HINT (1♥): Image viewers stop reading at the IEND brick wall - polyglot payloads always hide in the trailing bytes AFTER IEND!',
  dept5_dns: 'CONCEPT HINT (1♥): Watch the middle DNS lane for weird subdomains ending in ".exfil.lab" and tap CAPTURE when they enter the gold box!',
  dept5_chef: 'CONCEPT HINT (1♥): Trailing "==" padding + reversible with ZERO secret key = classic Base64 Encoding (not encryption or one-way hashing)!',
  dept6_siem: 'CONCEPT HINT (1♥): Scheduled maintenance (Ticket #402), verified backups, and 1x typos are BENIGN. Only the unapproved PhantomCrew-Run/1.0 script is a TRUE LEAD!',
  dept6_board: 'CONCEPT HINT (1♥): Pair identical anchors! Match MAC AA:42:7C -> DHCP Lease, Study Annex 09:41 -> Badge Log, and PhantomCrew-Run/1.0 -> Red-Team Memo!',
  dept6_report: 'CONCEPT HINT (1♥): Escalate Study Annex PC #04, attribute strictly via correlated MAC + Badge + UA, and preserve logs while hardening sloppy configs!',
  sql_101_select: 'CONCEPT HINT (1♥): List just the two columns separated by a comma: SELECT title, shelf FROM books',
  sql_101_where: 'CONCEPT HINT (1♥): Combine both filters with AND and wrap text in quotes: WHERE category = \'Cyber\' AND available = \'YES\'',
  sql_101_order: 'CONCEPT HINT (1♥): Sort highest rating first with ORDER BY rating DESC, then keep only row #1 with LIMIT 1!',
  sql_quest_store: 'CONCEPT HINT (1♥): Filter store_inventory with WHERE category = \'Drinks\' AND stock < 5 ORDER BY stock ASC, then query SELECT * FROM suppliers to match SUP-3!',
  sql_quest_post: 'CONCEPT HINT (1♥): Fill the blanks with parcels, students, students.student_id, \'HOLD\', and \'YES\', then tap RUN QUERY!',
  sql_post_route_load: 'CONCEPT HINT (1♥): Fill the blanks with SUM(weight_kg), mail_routes, GROUP BY, and DESC so Lighthouse (28 kg) sorts first!',
  sql_post_route_box: 'CONCEPT HINT (1♥): Run SELECT * FROM mail_routes JOIN po_boxes ON mail_routes.box_no = po_boxes.box_no WHERE priority = \'URGENT\'!',
  harbor_beacon_morse: 'CONCEPT HINT (1♥): Count the glowing SHORT (.) and LONG (-) chips under the lighthouse canvas and match them to the Signal Chart!',
  harbor_beacon_parity: 'CONCEPT HINT (1♥): Count all 1s across all 5 boxes (Data + P). Even (2 or 4) = VALID; Odd (3) = CORRUPTED! Flip P to 1 on the repair frame!',
  sql_quest_fair_group: 'CONCEPT HINT (1♥): Tally each club with SELECT club, COUNT(*) FROM club_signups GROUP BY club ORDER BY COUNT(*) DESC!',
  sql_quest_fair_safe: 'CONCEPT HINT (1♥): Inspect search_logs with WHERE query_text LIKE \'%OR%\', and pick Parameterized Queries (?) so user input never becomes SQL code!',
  ...Object.fromEntries(
    Object.values(CYBER_SIDE_QUESTS).map((q) => [q.hintKey, q.hintText])
  ),
  act3_osi_encap: 'CONCEPT HINT (1♥): Bottom-to-top mnemonic: "Please Do Not Throw Sausage Pizza Away" (1 Physical, 2 Data Link, 3 Network, 4 Transport, 5 Session, 6 Presentation, 7 Application)!',
  act3_osi_fiber: 'CONCEPT HINT (1♥): Sweep the optical probe slowly from left to right until the blue wave crashes below the red -10 dBm line and turns RED, then hit LOCK!',
  act3_osi_fault: 'CONCEPT HINT (1♥): Cable/Light = L1 Physical | Switch/MAC = L2 Data Link | IP/Gateway = L3 Network | TCP Port 443 = L4 Transport | TLS Encryption = L6 Presentation!',
  act3_fw_conveyor: 'CONCEPT HINT (1♥): Internal HTTPS :443 & ESTABLISHED replies -> CAMPUS | Public HTTP :80 / Guest Kiosks -> DMZ | External SSH :22 & Telnet :23 -> DROP!',
  act3_fw_order: 'CONCEPT HINT (1♥): Top-to-Bottom First-Match rule: Specific DENY rules go ABOVE broad ALLOW rules, and DEFAULT DENY ALL always goes at #4 (very bottom)!',
  act3_fw_hockey: 'CONCEPT HINT (1♥): Slide your Cyan Firewall Shield under RED pucks (:22 SSH, :23 Telnet, SYN Flood) to bounce them out, and move aside for GREEN HTTPS / ESTAB pucks!',
  act3_crypto_wheel: 'CONCEPT HINT (1♥): Slide the shift bar one step at a time until Shift -3 turns the gibberish into two real English campus words!',
  act3_crypto_xor: 'CONCEPT HINT (1♥): Tap each of the 4 hex keys (trying keys never costs a heart!) until the 6 output letters turn green with a real English word, then tap LOCK!',
  act3_crypto_padlock: 'CONCEPT HINT (1♥): Lock with VANCE\'S PUBLIC KEY so only VANCE\'S PRIVATE KEY unlocks it; for 2GB backups use Hybrid TLS (Public Key sends AES Key -> AES locks 2GB)!',
  act3_crypto_bench: 'CONCEPT HINT (1♥): Passwords = Salted Hash | 4GB Backup = Symmetric AES | Open Wi-Fi Key Handoff = Asymmetric Public Key | Signed APK Proof = Digital Signature!'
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
  font-family: var(--font-pixel);
  color: #ffffff;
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
  font-family: var(--font-pixel-head);
  font-size: 10px;
  font-weight: 700;
  color: #ffffff;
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
  font-family: var(--font-pixel);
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
.term-hint-btn {
  height: 26px;
  font-family: var(--font-pixel);
  font-size: 10px;
  font-weight: 700;
  color: #e2e8f0;
  opacity: 0.55;
  background: #0b1426;
  border: 1px solid #334155;
  border-radius: 6px;
  padding: 0 7px;
  cursor: not-allowed;
}
.term-hint-btn.is-unlocked {
  color: #060d19;
  opacity: 1;
  background: #facc15;
  border-color: #fef08a;
  cursor: pointer;
  animation: mgTapPulse 1.3s ease-in-out infinite;
}
.mg-editable-cue {
  animation: mgTapPulse 1.45s ease-in-out infinite;
  border: 2px solid #38bdf8 !important;
}
.mg-stepper-row {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
}
.mg-step-btn {
  width: 28px;
  height: 28px;
  font-family: var(--font-pixel);
  font-size: 12px;
  font-weight: 900;
  color: #38bdf8;
  background: #0f172a;
  border: 1px solid #38bdf8;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.mg-step-btn:hover { background: #1e293b; color: #ffffff; }
.mg-step-idx {
  font-size: 9.5px;
  font-weight: 900;
  color: #f1f5f9;
  min-width: 24px;
  text-align: center;
}
.arc-btn.is-zone-ready {
  background: #facc15;
  border-color: #fef08a;
  color: #060d19;
  box-shadow: 0 0 12px rgba(250, 204, 21, 0.72);
}
.mg-chef-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
  margin-bottom: 8px;
}
.mg-chef-pane {
  background: #0b1426;
  border: 1px solid #2b4c7e;
  border-radius: 7px;
  padding: 7px 9px;
}
.mg-chef-lbl {
  font-size: 8.5px;
  font-weight: 900;
  color: #38bdf8;
  letter-spacing: 0.6px;
  margin-bottom: 3px;
}
.mg-chef-val {
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 12px;
  font-weight: 800;
  color: #f8fafc;
  word-break: break-all;
  letter-spacing: 0.5px;
}
.term-close-btn {
  height: 26px;
  font-family: var(--font-pixel);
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
  font-family: var(--font-pixel);
  font-size: 10px;
  font-weight: 800;
  color: #f1f5f9;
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
  font-family: var(--font-pixel);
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
  min-height: 0;
  font-size: 12.5px;
  line-height: 1.45;
  color: #ffffff;
  display: flex;
  flex-direction: column;
}
.mg-split {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
  min-height: 0;
}
.mg-split-vis {
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.mg-split-ctrl {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-height: 0;
  justify-content: center;
}
.term-banner {
  background: #0c182e;
  border: 1px solid #2b4c7e;
  border-radius: 5px;
  padding: 7px 10px;
  margin-bottom: 8px;
  font-family: var(--font-body);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.42;
  color: #ffffff;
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
  font-size: 10.5px;
  font-weight: 900;
  color: #020617;
  background: #facc15;
  padding: 2px 7px;
  border-radius: 3px;
  margin-bottom: 6px;
}
.les-title {
  font-size: 15px;
  font-weight: 900;
  color: #f8fafc;
  margin-bottom: 6px;
}
.les-analogy {
  font-family: var(--font-body);
  font-size: 14.5px;
  font-weight: 500;
  line-height: 1.5;
  color: #ffffff;
  margin-bottom: 8px;
}
.les-visual {
  background: #020712;
  border: 1px solid #0ea5e9;
  border-radius: 4px;
  padding: 8px 10px;
  color: #7dd3fc;
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 12.5px;
  line-height: 1.52;
  white-space: pre-wrap;
  margin-bottom: 8px;
}
.les-takeaway {
  font-family: var(--font-body);
  color: #4ade80;
  font-weight: 700;
  font-size: 13.5px;
  line-height: 1.42;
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
  color: #ffffff;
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
  font-family: var(--font-pixel);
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
  font-family: var(--font-pixel);
  font-size: 12px;
  font-weight: 900;
  border-radius: 6px;
  padding: 9px 12px;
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
  font-size: 11.5px;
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
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-weight: 800;
  font-size: 11.5px;
  color: #38bdf8;
  background: #091223;
  border: 1px solid #38bdf8;
  padding: 2px 8px;
  border-radius: 4px;
  letter-spacing: 0.4px;
}
.mg-code.is-alert {
  color: #fca5a5;
  border-color: #ef4444;
  background: rgba(127, 29, 29, 0.35);
}
.mg-time {
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  color: #f1f5f9;
  font-size: 10.5px;
}
.mg-ticket-acct {
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  color: #fde68a;
  margin-bottom: 4px;
}
.mg-ticket-sum {
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 14px;
  line-height: 1.42;
  color: #f8fafc;
  margin-bottom: 4px;
}
.mg-ticket-det {
  font-family: var(--font-body);
  color: #f1f5f9;
  font-size: 13px;
  line-height: 1.46;
}
.mg-stamp-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
}
.mg-stamp {
  font-family: var(--font-pixel);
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
  color: #f1f5f9;
}
.mg-sw-controls {
  display: flex;
  gap: 6px;
  flex-shrink: 0;
}
.mg-toggle {
  min-width: 78px;
  font-family: var(--font-pixel);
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
  color: #f1f5f9;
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
  font-family: var(--font-pixel);
  font-size: 12px;
  color: #ffffff;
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
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 12px;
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
  color: #e2e8f0;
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
  color: #f1f5f9;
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
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 10.5px;
  line-height: 1.44;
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
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 11px;
}
.cli-run-btn {
  font-family: var(--font-pixel);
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
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 10.5px;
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
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 13px;
  color: #f8fafc;
}
.mg-vault-cmd strong {
  color: #facc15;
  font-size: 15px;
}
.mg-vault-sym {
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 12.5px;
  font-weight: 800;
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
  color: #f1f5f9;
  margin-bottom: 6px;
}
.mg-bit-btns {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.mg-bit {
  font-family: var(--font-pixel);
  font-size: 10px;
  font-weight: 900;
  color: #e2e8f0;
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
  font-family: var(--font-pixel);
  font-size: 10px;
  font-weight: 700;
  color: #f1f5f9;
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
.browser-url {
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 10.5px;
  color: #fef08a;
  overflow-x: auto;
  white-space: nowrap;
}
.source-ln {
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  color: #e2e8f0;
  width: 34px;
  flex-shrink: 0;
}
.web-resp-box {
  background: #020812;
  border: 1px solid #1e3a5f;
  border-radius: 5px;
  padding: 8px 9px;
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 10.5px;
  line-height: 1.45;
  white-space: pre-wrap;
  color: #ffffff;
  margin-bottom: 7px;
}
/* Global Light-Theme Simulated Web Browser Chrome (distinct from dark terminal/CLI views) */
.mg-route-pane {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}
.web-browser-shell {
  background: #ffffff;
  border: 2px solid #94a3b8;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  color: #0f172a;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.42);
}
.web-browser-tabs {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8px;
  background: #cbd5e1;
  padding: 4px 8px 0;
  flex-shrink: 0;
}
.web-browser-tab {
  display: inline-block;
  background: #ffffff;
  color: #0f172a;
  font-family: var(--font-body);
  font-size: 10.5px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 6px 6px 0 0;
  border: 1px solid #94a3b8;
  border-bottom: none;
}
.web-browser-tab-meta {
  font-family: var(--font-code);
  font-size: 9px;
  font-weight: 700;
  color: #475569;
  padding-bottom: 4px;
}
.web-browser-toolbar {
  display: flex;
  align-items: center;
  gap: 7px;
  background: #f1f5f9;
  border-bottom: 1px solid #cbd5e1;
  padding: 5px 8px;
  flex-shrink: 0;
}
.web-nav-glyphs {
  font-family: var(--font-code);
  font-size: 10px;
  font-weight: 800;
  color: #64748b;
  letter-spacing: 2px;
  flex-shrink: 0;
}
.web-browser-omnibox {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  background: #ffffff;
  border: 1px solid #94a3b8;
  border-radius: 99px;
  padding: 2px 9px;
}
.web-lock-badge {
  font-family: var(--font-code);
  font-size: 8.5px;
  font-weight: 800;
  padding: 1px 6px;
  border-radius: 99px;
  flex-shrink: 0;
}
.web-lock-badge.is-safe {
  background: #dcfce7;
  color: #166534;
  border: 1px solid #86efac;
}
.web-lock-badge.is-warn {
  background: #fef3c7;
  color: #92400e;
  border: 1px solid #fcd34d;
}
.web-lock-badge.is-danger {
  background: #fee2e2;
  color: #b91c1c;
  border: 1px solid #fca5a5;
}
.web-omnibox-url {
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 10.5px;
  font-weight: 700;
  color: #0f172a;
  overflow-x: auto;
  white-space: nowrap;
}
.web-browser-page {
  background: #ffffff;
  color: #0f172a;
  padding: 8px 10px;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.web-page-banner {
  background: #e0f2fe;
  border: 1px solid #38bdf8;
  border-radius: 6px;
  padding: 6px 9px;
  font-family: var(--font-body);
  font-size: 11.5px;
  font-weight: 700;
  color: #0c4a6e;
  line-height: 1.38;
}
.web-page-line {
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 11px;
  color: #1e293b;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 5px;
  padding: 4px 8px;
}
.web-page-line.is-comment {
  color: #64748b;
}
.mg-scan-btn.is-web-light {
  background: #f8fafc;
  color: #0f172a;
  border: 1.5px dashed #0284c7;
}
.mg-scan-btn.is-web-light:hover:not(:disabled) {
  background: #e0f2fe;
  border-color: #0369a1;
}
.mg-scan-btn.is-web-light.is-caught {
  background: #dcfce7;
  color: #14532d;
  border: 1.5px solid #16a34a;
}
.mg-scan-btn.is-web-light.is-caught .mg-caught-tag {
  color: #15803d;
}
.web-page-chip {
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 10.5px;
  font-weight: 700;
  color: #0f172a;
  background: #f1f5f9;
  border: 1px solid #94a3b8;
  border-radius: 5px;
  padding: 4px 8px;
  cursor: pointer;
}
.web-page-chip:hover {
  background: #e2e8f0;
}
.web-page-chip.is-active {
  color: #ffffff;
  background: #0284c7;
  border-color: #0369a1;
}
.web-page-pre.web-resp-box {
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  color: #0f172a;
  margin-bottom: 0;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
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
  font-family: var(--font-pixel);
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
  color: #f1f5f9;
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
  color: #f1f5f9;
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
  color: #ffffff;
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
  font-family: var(--font-pixel);
  font-size: 12px;
  font-weight: 900;
  color: #060d19;
  background: #4ade80;
  border: 2px solid #060d19;
  border-radius: 7px;
  padding: 9px 12px;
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
  font-family: var(--font-pixel);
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
  font-family: var(--font-pixel);
  font-size: 10px;
  font-weight: 900;
  color: #ffffff;
  background: #1e293b;
  border: 1px solid #475569;
  border-radius: 4px;
  padding: 5px 9px;
  cursor: pointer;
}
.term-notice-slot {
  display: none;
  padding: 7px 12px 0;
  background: #060d19;
  flex-shrink: 0;
}
.term-notice-slot.is-visible {
  display: block;
}
.term-footer-slot {
  display: none;
  padding: 8px 12px;
  background: #0b1426;
  border-top: 1px solid #2b4c7e;
  flex-shrink: 0;
}
.term-footer-slot.is-visible {
  display: block;
}
.term-footer-slot .term-actions,
.term-footer-slot .arc-pad-row,
.term-footer-slot .les-nav {
  margin-top: 0;
  margin-bottom: 0;
}
@keyframes wrongShake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-5px); }
  40% { transform: translateX(5px); }
  60% { transform: translateX(-3px); }
  80% { transform: translateX(3px); }
}
.term-screen.is-wrong-flash {
  animation: wrongShake 0.36s ease-in-out;
  border-color: #ef4444 !important;
  box-shadow: inset 0 0 24px rgba(239, 68, 68, 0.35), 0 0 18px rgba(239, 68, 68, 0.55) !important;
}
.term-screen.is-wrong-cooldown .term-body button:not(.js-vb):not(.js-vs):not(.sql-tool-btn):not(.js-tool-btn),
.term-screen.is-wrong-cooldown .term-footer-slot button {
  opacity: 0.42 !important;
  cursor: not-allowed !important;
  filter: grayscale(0.35);
}
.term-feedback {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-top: 0;
  padding: 6px 9px;
  border-radius: 6px;
  border: 1px solid #f59e0b;
  background: rgba(120, 53, 15, 0.38);
  color: #fde68a;
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 11.5px;
  line-height: 1.38;
  max-height: 70px;
  overflow-y: auto;
}
.term-feedback.is-ok {
  border-color: #4ade80;
  background: rgba(6, 78, 59, 0.45);
  color: #bbf7d0;
}
.term-feedback.is-wrong {
  border: 2px solid #ef4444;
  background: rgba(127, 29, 29, 0.94);
  color: #ffffff;
  box-shadow: 0 4px 16px rgba(239, 68, 68, 0.4);
}
.term-wrong-badge {
  display: inline-block;
  font-family: var(--font-pixel-head);
  font-size: 9px;
  font-weight: 700;
  color: #ffffff;
  background: #dc2626;
  border: 1px solid #fca5a5;
  border-radius: 4px;
  padding: 1px 6px;
  margin-right: 6px;
  vertical-align: middle;
}
.term-feedback-text {
  flex: 1;
}
.term-feedback-dismiss {
  flex-shrink: 0;
  font-family: var(--font-pixel);
  font-size: 9px;
  font-weight: 900;
  color: inherit;
  background: transparent;
  border: 1px solid currentColor;
  border-radius: 4px;
  padding: 1px 5px;
  cursor: pointer;
  opacity: 0.78;
}
.term-feedback-dismiss:hover {
  opacity: 1;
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
  color: #ffffff;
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
  color: #f1f5f9;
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
/* Phase 4 Minigame UX & Clarity Components (Zero border-left, Mobile-Friendly) */
.mg-prompt-head {
  background: #0e1e38;
  border: 1.5px solid #38bdf8;
  border-radius: 6px;
  padding: 6px 10px;
  margin-bottom: 7px;
  font-family: var(--font-pixel);
  font-size: 11.5px;
  font-weight: 700;
  color: #e0f2fe;
  line-height: 1.35;
}
/* P4-1 Passphrase Builder */
.mg-pwd-builder {
  display: flex;
  flex-direction: column;
  gap: 6px;
  background: #0b162a;
  border: 1.5px solid #2b4c7e;
  border-radius: 8px;
  padding: 8px 9px;
}
.mg-pwd-input-row {
  display: flex;
  align-items: center;
  gap: 5px;
}
.mg-pwd-input {
  flex: 1;
  min-width: 0;
  background: #040a16;
  border: 2px solid #38bdf8;
  border-radius: 6px;
  padding: 6px 8px;
  color: #ffffff;
  font-size: 12.5px;
  font-weight: 700;
  outline: none;
}
.mg-pwd-input:focus {
  border-color: #4ade80;
  box-shadow: 0 0 0 2px rgba(74, 222, 128, 0.28);
}
.mg-pwd-tip {
  font-size: 9.5px;
  color: #cbd5e1;
  line-height: 1.32;
}
.mg-pwd-checks {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 5px;
}
.mg-pwd-chk {
  display: flex;
  align-items: center;
  gap: 5px;
  background: #0f1b33;
  border: 1px solid #334155;
  border-radius: 5px;
  padding: 5px 7px;
  font-size: 10px;
  font-weight: 700;
  color: #cbd5e1;
}
.mg-pwd-chk.is-met {
  background: rgba(6, 78, 59, 0.45);
  border-color: #4ade80;
  color: #bbf7d0;
}
/* P4-3 Roster Pre-Check & P4-4 Password Rotation Before/After */
.mg-roster-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
  margin-bottom: 7px;
}
.mg-roster-card {
  text-align: left;
  font-family: var(--font-pixel);
  background: #0f1c33;
  border: 1.5px solid #2b4c7e;
  border-radius: 7px;
  padding: 8px 9px;
  color: #ffffff;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.mg-roster-card:hover {
  border-color: #38bdf8;
  background: #16294a;
}
.mg-roster-card.is-flagged {
  background: rgba(127, 29, 29, 0.48);
  border: 2px solid #facc15;
}
.mg-roster-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11px;
  color: #fde047;
}
.mg-roster-role {
  font-family: var(--font-pixel);
  font-size: 9px;
  color: #93c5fd;
}
.mg-roster-meta {
  font-size: 10px;
  color: #e2e8f0;
  line-height: 1.32;
}
.mg-callout-ok {
  background: rgba(6, 78, 59, 0.4);
  border: 1.5px solid #4ade80;
  border-radius: 6px;
  padding: 6px 9px;
  font-size: 10.5px;
  line-height: 1.36;
  color: #dcfce7;
  margin-bottom: 6px;
}
.mg-pwd-warn {
  color: #fca5a5;
  background: rgba(127, 29, 29, 0.55);
  padding: 1px 5px;
  border-radius: 4px;
}
.mg-pwd-old {
  color: #94a3b8;
  text-decoration: line-through;
}
.mg-pwd-new {
  color: #4ade80;
  background: rgba(6, 78, 59, 0.55);
  border: 1px solid #22c55e;
  padding: 1px 5px;
  border-radius: 4px;
}
.mg-sw-row.is-pwd-rotated {
  border-color: #4ade80;
}
/* P4-5 Linux Task Prompt & P4-6 RWX Vault Legend */
.mg-task-prompt {
  background: #0c233a;
  border: 1.5px solid #38bdf8;
  border-radius: 6px;
  padding: 6px 9px;
  margin-bottom: 5px;
  font-size: 11px;
  font-weight: 800;
  color: #fef08a;
  line-height: 1.32;
}
.mg-task-prompt.is-done {
  background: rgba(6, 78, 59, 0.45);
  border-color: #4ade80;
  color: #bbf7d0;
}
.mg-vault-policy {
  background: #0d1d36;
  border: 1.5px solid #38bdf8;
  border-radius: 6px;
  padding: 6px 9px;
  margin-bottom: 5px;
  font-size: 11.5px;
  color: #e0f2fe;
  line-height: 1.42;
}
.mg-rwx-legend {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 6px;
  background: #091324;
  border: 1px solid #2b4c7e;
  border-radius: 5px;
  padding: 4px 8px;
  margin-bottom: 6px;
  font-size: 9.5px;
  color: #f8fafc;
}
.mg-rwx-legend strong {
  color: #facc15;
}
.mg-vault-sum {
  font-size: 8.5px;
  font-weight: 700;
  color: #7dd3fc;
  margin-bottom: 2px;
}
/* P4-7 Interactive Phishing Form Inspector */
.phish-form-card {
  background: #ffffff;
  color: #0f172a;
  border: 2px solid #94a3b8;
  border-radius: 7px;
  padding: 7px 9px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.phish-form-card.is-inspected {
  border-color: #38bdf8;
  box-shadow: 0 0 0 1px #38bdf8;
}
.phish-form-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 9.5px;
  font-weight: 900;
  color: #1e293b;
}
.phish-form-fields {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 6px;
  background: #f1f5f9;
  border: 1.5px dashed #64748b;
  border-radius: 5px;
  cursor: pointer;
}
.phish-form-fields:hover {
  border-color: #0284c7;
  background: #e0f2fe;
}
.phish-field-mock {
  flex: 1 1 110px;
  background: #ffffff;
  border: 1px solid #94a3b8;
  border-radius: 4px;
  padding: 4px 7px;
  font-size: 10px;
  color: #64748b;
}
.phish-submit-mock {
  background: #dc2626;
  color: #ffffff;
  font-size: 9.5px;
  font-weight: 900;
  border-radius: 4px;
  padding: 4px 9px;
}
.phish-inspector-drawer {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding-top: 4px;
  border-top: 1px solid #cbd5e1;
}
.phish-plain-callout {
  background: #0f1c33;
  border: 1.5px solid #38bdf8;
  border-radius: 6px;
  padding: 6px 9px;
  font-size: 10px;
  line-height: 1.38;
  color: #e2e8f0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.phish-plain-callout strong {
  color: #facc15;
}
.phish-plain-callout code {
  font-family: var(--font-code);
  color: #7dd3fc;
}
/* P4-8 & P4-10 Dept 3 Browser Callout, Guard Tap Affordances & Race Legend */
.web-page-callout {
  background: #fef9c3;
  border: 1.5px solid #eab308;
  border-radius: 6px;
  padding: 6px 9px;
  font-family: var(--font-body);
  font-size: 10.5px;
  line-height: 1.36;
  color: #422006;
}
.web-page-callout code {
  font-family: var(--font-code);
  font-weight: 700;
  background: #fef08a;
  padding: 0 3px;
  border-radius: 3px;
}
.mg-guard-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  width: 100%;
}
.mg-guard-cycle {
  font-family: var(--font-code);
  font-size: 7.8px;
  font-weight: 800;
  color: #060d19;
  background: #facc15;
  border-radius: 3px;
  padding: 1px 4px;
  flex-shrink: 0;
}
.mg-guard-cue {
  border-color: #facc15 !important;
  animation: mgTapPulse 1.55s ease-in-out infinite;
}
.mg-race-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  background: #0a1529;
  border: 1px solid #2b4c7e;
  border-radius: 6px;
  padding: 4px 8px;
  margin-bottom: 5px;
  font-size: 9px;
  font-weight: 800;
}
.mg-leg-item.is-green { color: #86efac; }
.mg-leg-item.is-gold { color: #fde047; }
.mg-leg-item.is-red { color: #fca5a5; }
.mg-leg-status {
  font-family: var(--font-code);
  font-size: 8.5px;
  padding: 1px 6px;
  border-radius: 4px;
  background: #13223b;
  border: 1px solid #38bdf8;
  color: #e0f2fe;
}
.mg-leg-status.is-slam-now {
  background: #facc15;
  border-color: #fef08a;
  color: #060d19;
}
.mg-leg-status.is-locked {
  background: #14532d;
  border-color: #4ade80;
  color: #bbf7d0;
}
/* P4-11 Dept 4 Side-by-Side Guardrail Layout */
.mg-guardrail-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.mg-guardrail-label {
  flex: 0 1 42%;
  min-width: 0;
}
.mg-guardrail-picker {
  flex: 1 1 56%;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 5px;
}
.mg-guardrail-pill {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  background: #091426;
  border: 1.5px solid #38bdf8;
  border-radius: 6px;
  padding: 5px 8px;
}
.mg-guardrail-choice {
  font-size: 10.5px;
  font-weight: 700;
  color: #e0f2fe;
  line-height: 1.25;
}
/* P4-12 Hex Sample Reference Tray, P4-13 Zone Legend, P4-14 DNS Briefing */
.mg-ref-tray {
  background: #0a1529;
  border: 1.5px solid #2b4c7e;
  border-radius: 6px;
  padding: 6px 8px;
  margin-bottom: 6px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.mg-ref-head {
  font-size: 8.5px;
  font-weight: 900;
  color: #38bdf8;
  letter-spacing: 0.4px;
}
.mg-ref-files {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
}
.mg-ref-file {
  font-family: var(--font-code);
  font-size: 9px;
  font-weight: 700;
  color: #e2e8f0;
  background: #13223b;
  border: 1px solid #334155;
  border-radius: 4px;
  padding: 4px 3px;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mg-ref-file:hover {
  border-color: #38bdf8;
  color: #ffffff;
}
.mg-ref-file.is-active {
  background: #0284c7;
  border-color: #7dd3fc;
  color: #ffffff;
}
.mg-ref-viewer {
  background: #040914;
  border: 1px solid #1e3a5f;
  border-radius: 4px;
  padding: 5px 8px;
  font-size: 10.5px;
  color: #cbd5e1;
  line-height: 1.3;
}
.mg-ref-viewer strong {
  color: #facc15;
  letter-spacing: 0.8px;
}
.mg-ref-ascii {
  color: #4ade80;
}
.mg-ref-placeholder {
  font-family: var(--font-pixel);
  font-size: 9.5px;
  color: #94a3b8;
}
.mg-zone-legend {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5px;
  margin-top: 5px;
}
.mg-zone-item {
  background: #0a1529;
  border: 1px solid #2b4c7e;
  border-radius: 5px;
  padding: 4px 6px;
  font-size: 9.2px;
  color: #e2e8f0;
  line-height: 1.28;
}
.mg-zone-item strong {
  display: block;
  color: #facc15;
  font-size: 9.5px;
}
.mg-dns-brief {
  background: #0d1c34;
  border: 1.5px solid #38bdf8;
  border-radius: 6px;
  padding: 5px 9px;
  margin-bottom: 5px;
  font-size: 10px;
  color: #e0f2fe;
  line-height: 1.34;
}
.mg-dns-brief code {
  color: #facc15;
  font-weight: 800;
}
/* P4-15 Native High-DPI SOC Correlation Board + SVG Red Strings */
.soc-board {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
  background: #16100c;
  border: 2px solid #7c4a26;
  border-radius: 8px;
  padding: 8px 10px;
  margin-bottom: 5px;
}
.soc-board-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 3;
}
.soc-col {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}
.soc-col-head {
  font-family: var(--font-pixel-head);
  font-size: 8.5px;
  font-weight: 700;
  color: #facc15;
  text-align: center;
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid #475569;
  border-radius: 4px;
  padding: 3px 5px;
  letter-spacing: 0.3px;
}
.soc-card-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.soc-ev-card {
  position: relative;
  width: 100%;
  text-align: left;
  background: #0f172a;
  border: 1.5px solid #38bdf8;
  border-radius: 6px;
  padding: 6px 9px;
  color: #ffffff;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.soc-ev-card:hover:not(:disabled) {
  background: #172847;
  border-color: #7dd3fc;
}
.soc-ev-card.is-selected {
  background: #1e3a5f;
  border: 2px solid #facc15;
  box-shadow: 0 0 10px rgba(250, 204, 21, 0.45);
}
.soc-ev-card.is-targetable {
  border-color: #fde047;
}
.soc-ev-card.is-linked {
  background: #0d2b22;
  border: 2px solid #4ade80;
  cursor: default;
}
.soc-ev-code {
  font-size: 8px;
  font-weight: 800;
  color: #7dd3fc;
}
.soc-ev-card.is-linked .soc-ev-code {
  color: #86efac;
}
.soc-ev-title {
  font-size: 10.5px;
  font-weight: 800;
  color: #ffffff;
  line-height: 1.2;
}
.soc-ev-sub {
  font-size: 9.2px;
  color: #fde68a;
  line-height: 1.2;
}
.soc-pin {
  position: absolute;
  top: 50%;
  width: 8px;
  height: 8px;
  margin-top: -4px;
  border-radius: 50%;
  background: #cbd5e1;
  border: 1.5px solid #0f172a;
}
.soc-pin.is-right-pin { right: -4px; }
.soc-pin.is-left-pin { left: -4px; }
.soc-ev-card.is-selected .soc-pin { background: #facc15; }
.soc-ev-card.is-linked .soc-pin { background: #ef4444; }
.soc-board-status {
  flex: 1;
  text-align: center;
  font-family: var(--font-pixel);
  font-size: 10px;
  font-weight: 900;
  color: #e0f2fe;
  background: #0e2240;
  border: 1.5px solid #38bdf8;
  border-radius: 6px;
  padding: 6px 8px;
}
/* P4-16 Dept 6 Findings Verification Layout (Statement | Center Choice | Controls) */
.soc-finding-card {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.15fr) auto;
  align-items: center;
  gap: 8px;
  background: #13223b;
  border: 1.5px solid #2b4c7e;
  border-radius: 8px;
  padding: 8px 10px;
}
.soc-finding-left {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.soc-finding-title {
  font-size: 10.5px;
  font-weight: 900;
  color: #facc15;
  line-height: 1.25;
}
.soc-finding-recap {
  font-size: 9.2px;
  color: #cbd5e1;
  line-height: 1.28;
}
.soc-finding-center {
  background: #081224;
  border: 1.5px solid #38bdf8;
  border-radius: 6px;
  padding: 7px 9px;
  text-align: center;
  min-width: 0;
}
.soc-choice-text {
  font-size: 10.5px;
  font-weight: 800;
  color: #ffffff;
  line-height: 1.28;
}
.soc-finding-controls {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}
@media (max-width: 560px) {
  .mg-guards-grid {
    grid-template-columns: 1fr;
  }
  .cli-goals {
    grid-template-columns: 1fr;
  }
  .mg-pwd-checks,
  .mg-roster-grid,
  .mg-zone-legend {
    grid-template-columns: 1fr;
  }
  .mg-ref-files {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .mg-guardrail-row {
    flex-wrap: wrap;
    gap: 5px;
  }
  .mg-guardrail-label {
    flex: 1 1 100%;
  }
  .mg-guardrail-picker {
    flex: 1 1 100%;
  }
  .soc-board {
    gap: 14px;
    padding: 6px;
  }
  .soc-finding-card {
    grid-template-columns: 1fr auto;
    gap: 6px;
  }
  .soc-finding-left {
    grid-column: 1 / -1;
  }
}
/* Single-Screen Fixed Mobile Landscape Mode: ZERO scrolling to visualize or play any minigame! */
@media (max-height: 540px) {
  .term-backdrop {
    padding: 3px 6px;
  }
  .term-monitor {
    width: min(880px, 99vw);
    height: calc(100dvh - 6px);
    max-height: calc(100dvh - 6px);
    padding: 4px;
    border-radius: 10px;
  }
  .term-screen {
    flex: 1;
    height: 100%;
    max-height: none;
    border-radius: 7px;
  }
  .term-chin {
    display: none;
  }
  .term-os-bar {
    padding: 3px 8px;
    gap: 6px;
  }
  .term-os-title {
    font-size: 10px;
  }
  .term-help-btn,
  .term-hint-btn,
  .term-close-btn {
    height: 22px;
    font-size: 9px;
    padding: 0 6px;
  }
  .term-nav {
    padding: 3px 8px;
  }
  .term-tab,
  .term-skip-btn {
    font-size: 9px;
    padding: 2.5px 7px;
  }
  /* Float feedback notices as a non-shifting overlay toast so canvases NEVER clip or jump! */
  .term-notice-slot {
    position: absolute;
    top: 56px;
    left: 8px;
    right: 8px;
    z-index: 19;
    padding: 0;
    background: transparent;
    pointer-events: none;
  }
  .term-feedback {
    pointer-events: auto;
    background: rgba(15, 23, 42, 0.96);
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.8);
    padding: 4px 8px;
    font-size: 9px;
    line-height: 1.3;
    max-height: 40px;
  }
  .term-body {
    padding: 5px 8px;
    font-size: 12px;
  }
  .term-body.is-play-mode {
    overflow-y: auto;
    overflow-x: hidden;
  }
  .mg-stage-bar {
    font-size: 10.5px;
    margin-bottom: 3px;
    flex-shrink: 0;
  }
  .mg-progress-track {
    height: 4px;
    margin-bottom: 4px;
    flex-shrink: 0;
  }
  .arc-canvas-wrap {
    flex: 1 1 0;
    min-height: 0;
    margin-bottom: 0 !important;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .arc-canvas {
    width: auto;
    height: 100%;
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
  .mg-sw-list,
  .mg-sw-global {
    gap: 3px;
    margin-bottom: 3px;
  }
  .mg-sw-row {
    padding: 3.5px 7px;
    border-radius: 6px;
    gap: 6px;
  }
  .mg-sw-meta {
    font-size: 9.5px;
    line-height: 1.2;
  }
  .mg-sw-meta span {
    font-size: 8px;
  }
  .mg-toggle {
    min-width: 62px;
    font-size: 8.5px;
    padding: 3.5px 6px;
  }
  .mg-ticket {
    padding: 6px 8px;
    margin-bottom: 4px;
  }
  .mg-ticket-head {
    margin-bottom: 3px;
  }
  .mg-code {
    font-size: 9.5px;
    padding: 1px 6px;
  }
  .mg-ticket-sum {
    font-size: 12px !important;
    margin-bottom: 2px;
  }
  .mg-ticket-det {
    font-size: 11px;
  }
  .term-banner {
    padding: 4px 8px;
    margin-bottom: 4px;
    font-size: 11px;
  }
  .mg-subtabs,
  .term-filters {
    margin-bottom: 4px;
    gap: 4px;
  }
  .mg-scan-area {
    gap: 3.5px;
  }
  .mg-scan-btn {
    padding: 5px 8px;
    font-size: 11px;
  }
  .mg-guards-grid {
    gap: 4px;
    margin-bottom: 4px;
    flex-shrink: 0;
  }
  .mg-guard-btn {
    padding: 4px 6px;
    gap: 1px;
  }
  .mg-guard-k { font-size: 7.5px; }
  .mg-guard-v { font-size: 8.5px; }
  .mg-vault-grid {
    gap: 5px;
    margin-bottom: 0;
  }
  .mg-vault-col {
    padding: 4px 4px;
  }
  .mg-vault-title { font-size: 8.5px; }
  .mg-vault-digit { font-size: 14px; margin: 1px 0; }
  .mg-vault-sub { font-size: 7.5px; margin-bottom: 3px; }
  .mg-bit { padding: 3px 3px; font-size: 8.5px; }
  .cli-goals {
    gap: 3px;
    margin-bottom: 4px;
  }
  .cli-goal {
    padding: 2.5px 6px;
    font-size: 8.5px;
  }
  .cli-console {
    flex: 1 1 0;
    height: auto;
    min-height: 60px;
    margin-bottom: 0;
    font-size: 9px;
    padding: 5px 7px;
  }
  .cli-input-row {
    margin-bottom: 4px;
    padding: 2px 5px;
  }
  .cli-chips {
    gap: 3.5px;
    margin-bottom: 0;
  }
  .cli-chip {
    font-size: 9px;
    padding: 3px 6px;
  }
  .web-resp-box {
    padding: 5px 7px;
    font-size: 9.5px;
    line-height: 1.32;
    margin-bottom: 4px;
    flex: 1 1 0;
    min-height: 0;
    overflow-y: auto;
  }
  .web-browser-tabs { padding: 2px 6px 0; }
  .web-browser-tab { font-size: 9px; padding: 2px 7px; }
  .web-browser-toolbar { padding: 3px 6px; }
  .web-browser-page { padding: 5px 7px; gap: 4px; }
  .web-page-banner { padding: 4px 7px; font-size: 10px; }
  .web-page-line { padding: 3px 6px; font-size: 9.5px; }
  .web-page-chip { padding: 3px 6px; font-size: 9.5px; }
  .mg-chef-grid {
    gap: 5px;
    margin-bottom: 4px;
  }
  .mg-chef-pane {
    padding: 4px 7px;
  }
  .mg-chef-val {
    font-size: 11.5px;
  }
  .mg-step-btn {
    width: 24px;
    height: 24px;
    font-size: 10.5px;
  }
  .term-footer-slot {
    padding: 4px 8px;
  }
  .arc-btn,
  .term-submit-btn {
    padding: 7px 10px;
    font-size: 11px;
  }
  .les-card {
    padding: 7px 9px;
    margin-bottom: 4px;
  }
  .les-title { font-size: 13px; margin-bottom: 3px; }
  .les-analogy { font-size: 12px; margin-bottom: 5px; }
  .les-visual { padding: 5px 8px; font-size: 11px; margin-bottom: 5px; }
  .les-takeaway { font-size: 11.5px; }
  .mg-end-card {
    padding: 10px 12px;
  }
  .mg-end-title { font-size: 13px; }
  .mg-end-stars { font-size: 18px; margin: 2px 0 5px; }
  .mg-end-msg { font-size: 10px; margin-bottom: 8px; }
  /* Phase 4 Compact Mobile Landscape Overrides */
  .mg-prompt-head { padding: 3.5px 7px; margin-bottom: 4px; font-size: 9.5px; }
  .mg-pwd-builder { padding: 5px 7px; gap: 4px; }
  .mg-pwd-input { padding: 4px 6px; font-size: 11px; }
  .mg-pwd-tip { font-size: 8px; }
  .mg-pwd-chk { padding: 3px 5px; font-size: 8.5px; }
  .mg-roster-grid { gap: 4px; margin-bottom: 4px; }
  .mg-roster-card { padding: 5px 7px; gap: 2px; }
  .mg-roster-top { font-size: 9.5px; }
  .mg-roster-meta { font-size: 8.5px; }
  .mg-callout-ok { padding: 4px 7px; font-size: 9px; margin-bottom: 3px; }
  .mg-task-prompt { padding: 4px 7px; margin-bottom: 3px; font-size: 9.5px; }
  .mg-vault-policy { padding: 4px 7px; margin-bottom: 3px; font-size: 10.5px; }
  .mg-rwx-legend { padding: 2.5px 6px; margin-bottom: 3px; font-size: 8px; }
  .mg-vault-sum { font-size: 7.5px; }
  .phish-form-card { padding: 4px 7px; gap: 4px; }
  .phish-form-fields { padding: 4px; gap: 4px; }
  .phish-plain-callout { padding: 4px 7px; font-size: 8.5px; }
  .web-page-callout { padding: 4px 7px; font-size: 9px; }
  .mg-race-legend { padding: 3px 6px; margin-bottom: 3px; font-size: 8px; }
  .mg-guardrail-row { gap: 6px; padding: 4px 7px; }
  .mg-guardrail-pill { padding: 3px 6px; }
  .mg-guardrail-choice { font-size: 9px; }
  .mg-ref-tray { padding: 4px 6px; margin-bottom: 4px; gap: 3px; }
  .mg-ref-file { font-size: 8px; padding: 3px 2px; }
  .mg-ref-viewer { padding: 3px 6px; font-size: 9px; }
  .mg-zone-legend { gap: 4px; margin-top: 3px; }
  .mg-zone-item { padding: 3px 5px; font-size: 8px; }
  .mg-dns-brief { padding: 3.5px 7px; margin-bottom: 3px; font-size: 8.5px; }
  .soc-board { gap: 18px; padding: 5px 7px; margin-bottom: 0; flex: 1; min-height: 0; }
  .soc-col-head { font-size: 7.8px; padding: 2px 4px; }
  .soc-card-list { gap: 4px; }
  .soc-ev-card { padding: 3.5px 7px; gap: 1px; }
  .soc-ev-code { font-size: 7.2px; }
  .soc-ev-title { font-size: 10.5px; }
  .soc-ev-sub { font-size: 9.5px; }
  .soc-board-status { padding: 4px 6px; font-size: 9px; }
  .soc-finding-card { padding: 5px 7px; gap: 6px; }
  .soc-finding-title { font-size: 9px; }
  .soc-finding-recap { font-size: 8px; }
  .soc-finding-center { padding: 4px 6px; }
  .soc-choice-text { font-size: 9px; }
}
@media (max-height: 540px) and (min-width: 520px) {
  .mg-split {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
    gap: 8px;
    align-items: stretch;
  }
  .mg-split-vis {
    height: 100%;
  }
  .mg-split-vis .arc-canvas-wrap {
    flex: 1 1 0;
    height: 100%;
  }
  .mg-split-ctrl {
    overflow-y: auto;
    justify-content: center;
    gap: 4px;
  }
}
/* Cozy Offline SQL Workbench (Clean Light/White Studio Default, Zero border-left) */
.term-screen.is-sql-light {
  background: #ffffff;
  border-color: #94a3b8;
  box-shadow: none;
}
.term-screen.is-sql-light::after {
  display: none;
}
.term-screen.is-sql-light .term-os-bar {
  background: #f1f5f9;
  border-bottom: 1px solid #cbd5e1;
}
.term-screen.is-sql-light .term-os-title {
  color: #0f172a;
}
.term-screen.is-sql-light .term-heart.is-empty {
  color: #cbd5e1;
}
.term-screen.is-sql-light .term-help-btn {
  color: #92400e;
  background: #fef3c7;
  border-color: #d97706;
}
.term-screen.is-sql-light .term-help-btn:hover {
  background: #fde68a;
}
.term-screen.is-sql-light .term-hint-btn {
  color: #475569;
  background: #ffffff;
  border-color: #cbd5e1;
}
.term-screen.is-sql-light .term-hint-btn.is-unlocked {
  color: #0f172a;
  background: #facc15;
  border-color: #ca8a04;
}
.term-screen.is-sql-light .term-close-btn {
  color: #b91c1c;
  background: #ffffff;
  border-color: #ef4444;
}
.term-screen.is-sql-light .term-close-btn:hover {
  background: #ef4444;
  color: #ffffff;
}
.term-screen.is-sql-light .term-nav {
  background: #f8fafc;
  border-bottom: 1px solid #cbd5e1;
}
.term-screen.is-sql-light .term-tab {
  color: #334155;
  background: #ffffff;
  border-color: #cbd5e1;
}
.term-screen.is-sql-light .term-tab:hover {
  color: #0f172a;
  border-color: #94a3b8;
}
.term-screen.is-sql-light .term-tab.is-active {
  color: #0369a1;
  background: #e0f2fe;
  border: 2px solid #0284c7;
}
.term-screen.is-sql-light .term-skip-btn {
  color: #92400e;
  background: #fef3c7;
  border-color: #d97706;
}
.term-screen.is-sql-light .term-notice-slot {
  background: #ffffff;
}
.term-screen.is-sql-light .term-feedback {
  background: #fffbeb;
  border-color: #f59e0b;
  color: #92400e;
}
.term-screen.is-sql-light .term-feedback.is-ok {
  background: #ecfdf5;
  border-color: #16a34a;
  color: #166534;
}
.term-screen.is-sql-light .term-feedback.is-wrong {
  background: #fef2f2;
  border: 2px solid #dc2626;
  color: #991b1b;
}
.term-screen.is-sql-light .term-body {
  background: #ffffff;
  color: #0f172a;
}
.term-screen.is-sql-light .term-footer-slot {
  background: #f8fafc;
  border-top: 1px solid #cbd5e1;
}
.term-screen.is-sql-light .mg-stage-bar {
  color: #0369a1;
}
.term-screen.is-sql-light .mg-mini-btn {
  color: #0f172a;
  background: #ffffff;
  border-color: #94a3b8;
}
.term-screen.is-sql-light .mg-mini-btn:hover:not(:disabled) {
  background: #e2e8f0;
}
.term-screen.is-sql-light .les-card {
  background: #f8fafc;
  border: 1px solid #cbd5e1;
}
.term-screen.is-sql-light .les-title {
  color: #0f172a;
}
.term-screen.is-sql-light .les-analogy {
  color: #1e293b;
}
.term-screen.is-sql-light .les-visual {
  background: #ffffff;
  border: 1px solid #94a3b8;
  color: #0369a1;
  font-weight: 700;
}
.term-screen.is-sql-light .les-takeaway {
  color: #15803d;
}
.term-screen.is-sql-light .les-dot {
  background: #cbd5e1;
}
.term-screen.is-sql-light .les-dot.is-active {
  background: #0284c7;
}
.term-screen.is-sql-light .mg-end-card {
  background: #f0fdf4;
  border: 2px solid #16a34a;
}
.term-screen.is-sql-light .mg-end-card.is-fail {
  background: #fef2f2;
  border-color: #dc2626;
}
.term-screen.is-sql-light .mg-end-title {
  color: #15803d;
}
.term-screen.is-sql-light .mg-end-card.is-fail .mg-end-title {
  color: #b91c1c;
}
.term-screen.is-sql-light .mg-end-stars {
  color: #d97706;
}
.term-screen.is-sql-light .mg-end-msg {
  color: #0f172a;
}
.sql-mg-wrap {
  display: flex;
  flex-direction: column;
  gap: 5px;
  flex: 1;
  min-height: 0;
}
.sql-top-bar {
  gap: 6px;
  margin-bottom: 0;
}
.sql-bar-tools {
  display: flex;
  gap: 5px;
  flex-shrink: 0;
}
.sql-tool-btn {
  font-family: var(--font-pixel);
  font-size: 9px;
  font-weight: 900;
  color: #0369a1;
  background: #ffffff;
  border: 1px solid #0284c7;
  border-radius: 5px;
  padding: 3px 7px;
  cursor: pointer;
}
.sql-tool-btn:hover {
  background: #e0f2fe;
}
.sql-tool-btn.is-active {
  color: #ffffff;
  background: #0284c7;
  border-color: #0369a1;
}
.sql-goal-box {
  background: #f0f9ff;
  border: 1px solid #bae6fd;
  border-radius: 6px;
  padding: 5px 8px;
  font-size: 10px;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.3;
  flex-shrink: 0;
}
.sql-editor-box {
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 6px 7px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  flex-shrink: 0;
}
.sql-preview-row {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #ffffff;
  border: 1px solid #94a3b8;
  border-radius: 5px;
  padding: 5px 7px;
  min-height: 30px;
}
.sql-preview-row.is-template {
  align-items: flex-start;
  padding: 5px 7px;
}
.sql-tpl-wrap {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  line-height: 1.4;
}
.sql-tpl-fixed {
  font-family: var(--font-code);
  font-size: 11px;
  font-weight: 800;
  color: #0f172a;
}
.sql-tpl-blank {
  font-family: var(--font-code);
  font-size: 10.5px;
  font-weight: 800;
  color: #0369a1;
  background: #f0f9ff;
  border: 1.5px dashed #38bdf8;
  border-radius: 4px;
  padding: 2px 7px;
  min-width: 44px;
  text-align: center;
  letter-spacing: 0.4px;
  cursor: pointer;
  transition: transform 0.08s ease, border-color 0.12s ease;
}
.sql-tpl-blank.is-active {
  border-style: solid;
  border-color: #0284c7;
  background: #e0f2fe;
  box-shadow: 0 0 0 2px rgba(2, 132, 199, 0.25);
}
.sql-tpl-blank.is-filled {
  border-style: solid;
  border-color: #10b981;
  background: #ecfdf5;
  color: #065f46;
}
.sql-tpl-blank.is-filled.is-active {
  border-color: #0284c7;
  box-shadow: 0 0 0 2px rgba(2, 132, 199, 0.25);
}
.sql-preview-text {
  flex: 1;
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 11px;
  font-weight: 700;
  color: #0f172a;
  word-break: break-word;
  line-height: 1.35;
}
.sql-preview-text.is-placeholder {
  color: #64748b;
  font-weight: 600;
}
.sql-undo-btn {
  flex-shrink: 0;
  font-family: var(--font-pixel);
  font-size: 9px;
  font-weight: 900;
  color: #92400e;
  background: #fef3c7;
  border: 1px solid #d97706;
  border-radius: 4px;
  padding: 3px 6px;
  cursor: pointer;
}
.sql-undo-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.sql-chip-tray {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.sql-chip {
  font-family: var(--font-pixel);
  font-size: 9.5px;
  font-weight: 800;
  padding: 4px 7px;
  border-radius: 5px;
  cursor: pointer;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
}
.sql-chip:hover {
  filter: brightness(0.95);
}
.sql-chip.is-kw {
  background: #e0f2fe;
  border-color: #0284c7;
  color: #0369a1;
}
.sql-chip.is-tbl {
  background: #eef2ff;
  border-color: #6366f1;
  color: #3730a3;
}
.sql-chip.is-col {
  background: #ecfdf5;
  border-color: #10b981;
  color: #047857;
}
.sql-chip.is-val {
  background: #fffbeb;
  border-color: #f59e0b;
  color: #92400e;
}
.sql-chip.is-op {
  background: #f1f5f9;
  border-color: #64748b;
  color: #0f172a;
}
.sql-raw-input {
  width: 100%;
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 11.5px;
  font-weight: 700;
  color: #0f172a;
  background: #ffffff;
  border: 2px solid #0284c7;
  border-radius: 5px;
  padding: 6px 8px;
  resize: none;
  outline: none;
}
.sql-raw-tip {
  font-size: 9.5px;
  color: #334155;
}
.sql-result-box {
  flex: 1;
  min-height: 70px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  overflow: auto;
  padding: 5px 6px;
}
.sql-empty-state {
  font-size: 10.5px;
  color: #334155;
  padding: 8px 6px;
  text-align: center;
  line-height: 1.4;
}
.sql-err-state {
  font-size: 10.5px;
  color: #92400e;
  background: #fffbeb;
  border: 1px solid #f59e0b;
  border-radius: 5px;
  padding: 7px 8px;
  line-height: 1.4;
}
.sql-res-meta {
  font-size: 9px;
  font-weight: 900;
  color: #15803d;
  margin-bottom: 4px;
  letter-spacing: 0.4px;
}
.sql-table {
  width: 100%;
  border-collapse: collapse;
  font-family: var(--font-code);
  font-variant-numeric: slashed-zero tabular-nums;
  font-size: 10.5px;
  color: #0f172a;
}
.sql-table th {
  position: sticky;
  top: 0;
  background: #f1f5f9;
  color: #0369a1;
  text-align: left;
  padding: 4px 6px;
  border-bottom: 2px solid #cbd5e1;
  font-weight: 900;
  white-space: nowrap;
}
.sql-table td {
  padding: 3px 6px;
  border-bottom: 1px solid #e2e8f0;
  color: #0f172a;
  white-space: nowrap;
}
.sql-table tr:nth-child(even) td {
  background: #f8fafc;
}
.sql-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 145;
  background: rgba(15, 23, 42, 0.72);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 12px;
  font-family: var(--font-pixel);
  color: #0f172a;
}
.sql-modal-card {
  width: min(540px, 95vw);
  max-height: 90vh;
  background: #ffffff;
  border: 2px solid #0284c7;
  border-radius: 10px;
  padding: 11px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.45);
}
.sql-modal-title {
  font-family: var(--font-pixel-head);
  font-size: 10.5px;
  font-weight: 900;
  color: #0369a1;
  letter-spacing: 0.4px;
}
.sql-modal-body {
  display: flex;
  flex-direction: column;
  gap: 7px;
  overflow-y: auto;
}
.sql-modal-foot {
  display: flex;
  gap: 7px;
  justify-content: flex-end;
  padding-top: 6px;
  border-top: 1px solid #cbd5e1;
}
.sql-modal-foot .mg-mini-btn {
  color: #0f172a;
  background: #f1f5f9;
  border-color: #94a3b8;
}
.sql-schema-card {
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 7px 9px;
}
.sql-schema-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  font-size: 10.5px;
  margin-bottom: 5px;
}
.sql-schema-head strong {
  color: #3730a3;
}
.sql-schema-head span {
  font-size: 9.5px;
  color: #475569;
}
.sql-schema-cols {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.sql-schema-col {
  font-size: 9.5px;
  font-weight: 800;
  color: #047857;
  background: #ecfdf5;
  border: 1px solid #10b981;
  border-radius: 4px;
  padding: 2px 6px;
}
.sql-rep-q {
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 7px 9px;
}
.sql-rep-prompt {
  font-size: 10.5px;
  font-weight: 900;
  color: #0f172a;
  margin-bottom: 5px;
}
.sql-rep-opts {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.sql-opt-btn {
  font-family: var(--font-pixel);
  font-size: 10px;
  font-weight: 700;
  color: #0f172a;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 5px;
  padding: 6px 8px;
  text-align: left;
  cursor: pointer;
}
.sql-opt-btn.is-picked {
  background: #e0f2fe;
  border: 2px solid #0284c7;
  color: #0369a1;
}
`;

const WRONG_COOLDOWN_MS = 3000;
const ARCADE_REALTIME_STAGES = new Set([
  'dept1_triage',
  'dept2_runner',
  'dept3_defense',
  'dept5_dns'
]);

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
    this.noticeTimer = null;
    this.wrongCooldownUntil = 0;
    this.wrongCooldownInterval = null;
    this.wrongFlashTimer = null;
    this.confirmSkipBootcamp = false;
    this.lastFailReason = '';
    this.isDrillMode = false;
    this.seenStages = new Set();
    this.currentStageKey = null;
    this.activeGuideKey = null;
    this.pendingTourKey = null;

    this.getState = null;
    this.onCyber101ASolved = null;
    this.onCyber101BSolved = null;
    this.onCyber101CSolved = null;
    this.onCyber101DSolved = null;
    this.onSkipBootcamp = null;
    this.onDept1Solved = null;
    this.onDept2KioskVerified = null;
    this.onDept2CliSolved = null;
    this.onDept3Solved = null;
    this.onDept4Solved = null;
    this.onDept5Solved = null;
    this.onDept6Solved = null;
    this.onAct3OsiSolved = null;
    this.onAct3FirewallSolved = null;
    this.onAct3CryptoSolved = null;
    this.onSqlQuestSolved = null;
    this.onCyberSideQuestSolved = null;

    this.games = {
      cyber101_access: new Cyber101AccessMinigame(),
      cyber101_threats: new Cyber101ThreatsMinigame(),
      cyber101_network: new Cyber101NetworkMinigame(),
      cyber101_malware_crypto: new Cyber101MalwareMinigame(),
      dept1_terminal: new Dept1Minigame(),
      dept2_cafe_kiosk: new Dept2KioskMinigame(),
      dept2_linux_cli: new Dept2LinuxMinigame(),
      dept3_web_inspector: new Dept3WebMinigame(),
      dept4_ai_guardrail: new Dept4AiMinigame(),
      dept5_forensics: new Dept5ForensicsMinigame(),
      dept6_soc_command: new Dept6SocMinigame(),
      act3_osi_tower: new Act3OsiMinigame(),
      act3_firewall_gate: new Act3FirewallMinigame(),
      act3_crypto_vault: new Act3CryptoMinigame(),
      sql_101_basics: new SqlHelperMinigame('sql_101_basics'),
      sql_quest_store: new SqlHelperMinigame('sql_quest_store'),
      sql_quest_post: new SqlHelperMinigame('sql_quest_post'),
      sql_quest_post_route: new SqlHelperMinigame('sql_quest_post_route'),
      sql_quest_fair: new SqlHelperMinigame('sql_quest_fair'),
      harbor_lighthouse_beacon: new HarborLighthouseMinigame(),
      ...Object.fromEntries(
        Object.entries(CYBER_SIDE_QUESTS).map(([id, spec]) => {
          if (spec.engine === 'cipher_lab') return [id, new CipherLabMinigame(spec)];
          if (spec.engine === 'meter_tuner') return [id, new MeterTunerMinigame(spec)];
          if (spec.engine === 'rhythm_tap') return [id, new RhythmTapMinigame(spec)];
          if (spec.engine === 'board_logic') return [id, new BoardLogicMinigame(spec)];
          return [id, new InspectorCardMinigame(spec)];
        })
      )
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
              <button type="button" class="term-hint-btn js-hint-btn" title="Concept Hint (unlocks at 1 Heart remaining)" style="display:none;" disabled>HINT (1♥)</button>
              <button type="button" class="term-help-btn js-help-btn" title="How to Play" style="display:none;">?</button>
              <button type="button" class="term-close-btn">EXIT [X]</button>
            </div>
          </div>
          <div class="term-nav"></div>
          <div class="term-notice-slot js-notice-slot" aria-live="polite"></div>
          <div class="term-body"></div>
          <div class="term-footer-slot js-footer-slot"></div>
          <div class="htp-overlay js-htp-overlay" role="dialog" aria-modal="true" aria-label="How to Play"></div>
        </div>
        <div class="term-chin">
          <span class="term-chin-label">CYBER ACADEMY WORKSTATION</span>
          <span class="term-led-wrap"><span class="term-led"></span>PWR</span>
        </div>
      </div>
    `;
    document.body.appendChild(this.backdrop);

    this.screenEl = this.backdrop.querySelector('.term-screen');
    this.titleEl = this.backdrop.querySelector('.term-os-title');
    this.heartsEl = this.backdrop.querySelector('.term-hearts');
    this.hintBtnEl = this.backdrop.querySelector('.js-hint-btn');
    this.helpBtnEl = this.backdrop.querySelector('.js-help-btn');
    this.navEl = this.backdrop.querySelector('.term-nav');
    this.noticeSlotEl = this.backdrop.querySelector('.js-notice-slot');
    this.bodyEl = this.backdrop.querySelector('.term-body');
    this.footerSlotEl = this.backdrop.querySelector('.js-footer-slot');
    this.htpEl = this.backdrop.querySelector('.js-htp-overlay');
    this.chinLabelEl = this.backdrop.querySelector('.term-chin-label');

    this.hintBtnEl.addEventListener('click', () => {
      if (this.hearts > 1) return;
      soundManager.playSfx('interact');
      this.openHintModal();
    });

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

    // Capture-phase rate limiter: block rapid double-taps on choices/canvases/submit during 3s wrong-answer cooldown
    const blockDuringCooldown = (e) => {
      if (!this.isWrongCooldownLocked()) return;
      const canvasEl = e.target?.tagName === 'CANVAS' ? e.target : null;
      const btn = e.target?.closest?.('button');
      if (!btn && !canvasEl) return;
      if (
        btn &&
        (btn.classList.contains('js-vb') ||
          btn.classList.contains('js-vs') ||
          btn.classList.contains('sql-tool-btn') ||
          btn.classList.contains('js-tool-btn'))
      ) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
    };
    this.bodyEl.addEventListener('click', blockDuringCooldown, true);
    this.bodyEl.addEventListener('pointerdown', blockDuringCooldown, true);
    this.footerSlotEl.addEventListener('click', blockDuringCooldown, true);

    window.addEventListener('keydown', (e) => {
      if (this.isOpen && e.key === 'Escape') {
        if (spotlightTour.isOpen) return; // SpotlightTour handles its own Escape cleanly
        e.preventDefault();
        if (this.activeGuideKey) {
          this.activeGuideKey = null;
          this.htpEl?.classList.remove('is-open');
          soundManager.playSfx('tap');
        } else {
          this.close();
        }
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
        state.storyFlags?.[meta.flagKey] ||
          (meta.flagKey === 'inspectedCafePhishing' &&
            (state.earnedSeals || []).includes(DEPT2_DATA.sealId))
      );
    }
    return false;
  }

  getBestStars() {
    const state = this.getState ? this.getState() : { masteryStars: {} };
    const meta = MODE_META[this.mode];
    const key = meta?.sealId || meta?.starKey;
    if (!key) return this.earnedStars;
    return state.masteryStars?.[key] || this.earnedStars || 3;
  }

  open({
    mode = 'dept1_terminal',
    getState,
    onCyber101ASolved,
    onCyber101BSolved,
    onCyber101CSolved,
    onCyber101DSolved,
    onSkipBootcamp,
    onDept1Solved,
    onDept2KioskVerified,
    onDept2CliSolved,
    onDept3Solved,
    onDept4Solved,
    onDept5Solved,
    onDept6Solved,
    onAct3OsiSolved,
    onAct3FirewallSolved,
    onAct3CryptoSolved,
    onSqlQuestSolved,
    onCyberSideQuestSolved,
    onHarborLighthouseSolved,
    onClose
  }) {
    this.init();
    this.cleanupActiveGame();

    this.mode = mode;
    this.getState = getState;
    this.onCyber101ASolved = onCyber101ASolved;
    this.onCyber101BSolved = onCyber101BSolved;
    this.onCyber101CSolved = onCyber101CSolved;
    this.onCyber101DSolved = onCyber101DSolved;
    this.onSkipBootcamp = onSkipBootcamp;
    this.onDept1Solved = onDept1Solved;
    this.onDept2KioskVerified = onDept2KioskVerified;
    this.onDept2CliSolved = onDept2CliSolved;
    this.onDept3Solved = onDept3Solved;
    this.onDept4Solved = onDept4Solved;
    this.onDept5Solved = onDept5Solved;
    this.onDept6Solved = onDept6Solved;
    this.onAct3OsiSolved = onAct3OsiSolved || null;
    this.onAct3FirewallSolved = onAct3FirewallSolved || null;
    this.onAct3CryptoSolved = onAct3CryptoSolved || null;
    this.onSqlQuestSolved = onSqlQuestSolved || null;
    this.onCyberSideQuestSolved = onCyberSideQuestSolved || null;
    this.onHarborLighthouseSolved = onHarborLighthouseSolved || null;
    this.onClose = onClose || null;

    this.lessonSlide = 0;
    this.hearts = 3;
    this.notice = null;
    this.clearWrongCooldown();
    if (this.noticeTimer) {
      clearTimeout(this.noticeTimer);
      this.noticeTimer = null;
    }
    this.confirmSkipBootcamp = false;
    this.lastFailReason = '';
    this.isDrillMode = false;
    this.seenStages.clear();
    this.currentStageKey = null;
    this.activeGuideKey = null;
    this.pendingTourKey = null;
    spotlightTour.close();
    this.htpEl?.classList.remove('is-open');
    this.games[mode]?.reset();

    const solved = this.isModeAlreadySolved();
    this.earnedStars = this.getBestStars();
    // Open straight into Tab 0 (Pre-Mission Visual Lesson) for new missions, or Victory/Drill view if cleared!
    this.view = solved ? 'victory' : 'learn';

    this.isOpen = true;
    this.backdrop.classList.add('is-open');
    const isSqlMode = String(mode || '').startsWith('sql_');
    soundManager.setTaskMusicActive(true, isSqlMode ? 'sql' : 'cyber');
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
    this.clearWrongCooldown();
    this.cleanupActiveGame();
    this.pendingTourKey = null;
    this.activeGuideKey = null;
    spotlightTour.close();
    this.htpEl?.classList.remove('is-open');
    this.isOpen = false;
    this.backdrop?.classList.remove('is-open');
    soundManager.setTaskMusicActive(false);
    const cb = this.onClose;
    this.onClose = null;
    if (typeof cb === 'function') cb();
  }

  startFreshAttempt() {
    this.clearWrongCooldown();
    this.cleanupActiveGame();
    this.hearts = 3;
    this.notice = null;
    this.lastFailReason = '';
    this.seenStages.clear();
    this.activeGuideKey = null;
    this.pendingTourKey = null;
    spotlightTour.close();
    this.htpEl?.classList.remove('is-open');
    this.games[this.mode]?.reset();
    this.view = 'play';
    this.render();
  }

  openStageGuide(stageKey) {
    const tourSteps = STAGE_TOURS[stageKey];
    if (Array.isArray(tourSteps) && tourSteps.length > 0) {
      this.activeGuideKey = stageKey;
      this.htpEl?.classList.remove('is-open');
      const launched = spotlightTour.start({
        steps: tourSteps,
        scopeEl: this.backdrop,
        onDone: () => {
          if (this.activeGuideKey === stageKey) {
            this.activeGuideKey = null;
          }
        }
      });
      if (launched) return;
    }

    // Fallback to static box only if a stage has no Spotlight Tour defined
    const guide = STAGE_GUIDES[stageKey];
    if (!guide || !this.htpEl) {
      this.activeGuideKey = null;
      return;
    }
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

  openHintModal() {
    if (!this.htpEl) return;
    spotlightTour.close();
    const hintText =
      STAGE_HINTS[this.currentStageKey] ||
      'CONCEPT HINT (1♥): Review Tab 0 (LEARN BRIEFING) to double-check the security rule!';
    this.activeGuideKey = '__hint__';
    this.htpEl.innerHTML = `
      <div class="htp-box" style="border-color:#facc15;">
        <div class="htp-title" style="color:#facc15;">LAST-HEART CONCEPT HINT (1♥ REMAINING)</div>
        <div class="htp-goal" style="color:#fef08a;">${hintText}</div>
        <div class="htp-step">
          <span class="htp-num">i</span>
          <div>Need a full refresher? Switch to Tab <strong>0. LEARN (BRIEFING)</strong> anytime without losing your progress!</div>
        </div>
        <button type="button" class="htp-go-btn js-htp-go">BACK TO CHALLENGE</button>
      </div>
    `;
    this.htpEl.classList.add('is-open');
    this.htpEl.querySelector('.js-htp-go').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.activeGuideKey = null;
      this.htpEl.classList.remove('is-open');
    });
  }

  isWrongCooldownActive() {
    return Date.now() < this.wrongCooldownUntil;
  }

  isWrongCooldownLocked() {
    return this.isWrongCooldownActive() && !ARCADE_REALTIME_STAGES.has(this.currentStageKey);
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
    this.screenEl?.classList.remove('is-wrong-cooldown', 'is-wrong-flash');
  }

  triggerWrongFeedback(reason) {
    if (this.wrongCooldownInterval) {
      clearInterval(this.wrongCooldownInterval);
      this.wrongCooldownInterval = null;
    }
    if (this.wrongFlashTimer) {
      clearTimeout(this.wrongFlashTimer);
      this.wrongFlashTimer = null;
    }

    const lockInputs = !ARCADE_REALTIME_STAGES.has(this.currentStageKey);
    if (this.screenEl) {
      this.screenEl.classList.remove('is-wrong-flash');
      void this.screenEl.offsetWidth;
      this.screenEl.classList.add('is-wrong-flash');
      this.screenEl.classList.toggle('is-wrong-cooldown', lockInputs);
    }
    this.wrongFlashTimer = setTimeout(() => {
      this.screenEl?.classList.remove('is-wrong-flash');
      this.wrongFlashTimer = null;
    }, 420);

    const updateNotice = () => {
      const remMs = this.wrongCooldownUntil - Date.now();
      if (remMs > 0) {
        const sec = Math.max(1, Math.ceil(remMs / 1000));
        this.notice = {
          ok: false,
          isWrong: true,
          badge: `WRONG! -1 HEART (${this.hearts} left) | WAIT ${sec}s`,
          text: reason
        };
        this.renderTopNotice();
      } else {
        if (this.wrongCooldownInterval) {
          clearInterval(this.wrongCooldownInterval);
          this.wrongCooldownInterval = null;
        }
        this.wrongCooldownUntil = 0;
        this.screenEl?.classList.remove('is-wrong-cooldown');
        if (this.isOpen && this.view === 'play' && this.notice?.isWrong) {
          this.notice = {
            ok: false,
            isWrong: true,
            badge: `WRONG! -1 HEART (${this.hearts} left)`,
            text: reason
          };
          this.renderTopNotice();
        }
      }
    };

    updateNotice();
    this.wrongCooldownInterval = setInterval(updateNotice, 250);
  }

  renderTopNotice() {
    if (!this.noticeSlotEl) return;
    if (this.noticeTimer) {
      clearTimeout(this.noticeTimer);
      this.noticeTimer = null;
    }
    if (!this.notice || this.view !== 'play') {
      this.noticeSlotEl.innerHTML = '';
      this.noticeSlotEl.classList.remove('is-visible');
      return;
    }
    const cls = this.notice.isWrong ? 'is-wrong' : this.notice.ok ? 'is-ok' : '';
    const badgeHtml = this.notice.badge
      ? `<span class="term-wrong-badge"></span>`
      : '';
    this.noticeSlotEl.innerHTML = `
      <div class="term-feedback ${cls}">
        <span class="term-feedback-text">${badgeHtml}<span class="js-notice-body"></span></span>
        <button type="button" class="term-feedback-dismiss js-dismiss-notice" aria-label="Dismiss notice">X</button>
      </div>
    `;
    if (this.notice.badge) {
      this.noticeSlotEl.querySelector('.term-wrong-badge').textContent = this.notice.badge;
    }
    this.noticeSlotEl.querySelector('.js-notice-body').textContent = this.notice.text;
    this.noticeSlotEl.querySelector('.js-dismiss-notice').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.notice = null;
      this.renderTopNotice();
    });
    this.noticeSlotEl.classList.add('is-visible');

    // Keep wrong-answer banner pinned until the 3s cooldown finishes, then fade after reading window
    if (!this.isWrongCooldownActive()) {
      this.noticeTimer = setTimeout(() => {
        if (this.isOpen && this.notice && !this.isWrongCooldownActive()) {
          this.notice = null;
          this.noticeSlotEl.innerHTML = '';
          this.noticeSlotEl.classList.remove('is-visible');
        }
      }, this.notice.ok ? 3600 : 4800);
    }
  }

  syncPinnedFooter() {
    if (!this.footerSlotEl) return;
    this.footerSlotEl.innerHTML = '';
    if (this.view !== 'play' && this.view !== 'learn') {
      this.footerSlotEl.classList.remove('is-visible');
      return;
    }
    const bar = this.bodyEl.querySelector('.term-actions, .arc-pad-row, .les-nav');
    if (bar) {
      this.footerSlotEl.appendChild(bar);
      this.footerSlotEl.classList.add('is-visible');
    } else {
      this.footerSlotEl.classList.remove('is-visible');
    }
  }

  makeHost() {
    return {
      bodyEl: this.bodyEl,
      getState: () => (this.getState ? this.getState() : {}),
      getHearts: () => this.hearts,
      isGuideOpen: () => Boolean(this.activeGuideKey || this.pendingTourKey || spotlightTour.isOpen),
      ensureStageGuide: (stageKey) => {
        this.currentStageKey = stageKey;
        if (this.view === 'play' && !this.seenStages.has(stageKey)) {
          this.seenStages.add(stageKey);
          this.pendingTourKey = stageKey;
        }
      },
      setNotice: (text, ok = false) => {
        this.notice = text ? { text, ok } : null;
        this.renderTopNotice();
      },
      renderNotice: () => {
        this.renderTopNotice();
      },
      loseHeart: (reason) => {
        if (this.isWrongCooldownActive()) return;
        soundManager.playSfx('error');
        this.hearts = Math.max(0, this.hearts - 1);
        this.lastFailReason = reason;
        if (this.hearts <= 0) {
          this.clearWrongCooldown();
          this.cleanupActiveGame();
          this.view = 'failed';
          this.notice = null;
          this.render();
          return;
        }
        this.wrongCooldownUntil = Date.now() + WRONG_COOLDOWN_MS;
        this.render();
        this.triggerWrongFeedback(reason);
      },
      complete: (stars = 3) => {
        this.clearWrongCooldown();
        this.earnedStars = Math.max(1, Math.min(3, stars));
        const meta = MODE_META[this.mode];
        soundManager.playSfx(meta?.sealId ? 'seal' : 'save');
        if (this.mode === 'cyber101_access' && typeof this.onCyber101ASolved === 'function') {
          this.onCyber101ASolved();
        } else if (this.mode === 'cyber101_threats' && typeof this.onCyber101BSolved === 'function') {
          this.onCyber101BSolved();
        } else if (this.mode === 'cyber101_network' && typeof this.onCyber101CSolved === 'function') {
          this.onCyber101CSolved();
        } else if (
          this.mode === 'cyber101_malware_crypto' &&
          typeof this.onCyber101DSolved === 'function'
        ) {
          this.onCyber101DSolved();
        } else if (this.mode === 'dept1_terminal' && typeof this.onDept1Solved === 'function') {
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
        } else if (this.mode === 'dept6_soc_command' && typeof this.onDept6Solved === 'function') {
          this.onDept6Solved(this.earnedStars);
        } else if (this.mode === 'act3_osi_tower' && typeof this.onAct3OsiSolved === 'function') {
          this.onAct3OsiSolved(this.earnedStars);
        } else if (this.mode === 'act3_firewall_gate' && typeof this.onAct3FirewallSolved === 'function') {
          this.onAct3FirewallSolved(this.earnedStars);
        } else if (this.mode === 'act3_crypto_vault' && typeof this.onAct3CryptoSolved === 'function') {
          this.onAct3CryptoSolved(this.earnedStars);
        } else if (meta?.isSqlQuest && typeof this.onSqlQuestSolved === 'function') {
          this.onSqlQuestSolved(this.mode, this.earnedStars);
        } else if (meta?.isCyberSideQuest && typeof this.onCyberSideQuestSolved === 'function') {
          this.onCyberSideQuestSolved(this.mode, this.earnedStars);
        } else if (
          this.mode === 'harbor_lighthouse_beacon' &&
          typeof this.onHarborLighthouseSolved === 'function'
        ) {
          this.onHarborLighthouseSolved(this.earnedStars);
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

    this.screenEl?.classList.toggle('is-sql-light', Boolean(meta.isSqlQuest));
    this.titleEl.textContent = meta.title;
    this.chinLabelEl.textContent = meta.chin;

    // Render live 3-Heart Accuracy Meter + [?] How-to-Play button during active play
    const showHearts = this.view === 'play' || this.view === 'failed';
    this.heartsEl.style.display = showHearts ? 'flex' : 'none';
    if (this.helpBtnEl) {
      this.helpBtnEl.style.display = this.view === 'play' ? 'inline-block' : 'none';
    }
    if (this.hintBtnEl) {
      const showHint = this.view === 'play';
      const unlocked = this.hearts === 1;
      this.hintBtnEl.style.display = showHint ? 'inline-block' : 'none';
      this.hintBtnEl.disabled = !unlocked;
      this.hintBtnEl.classList.toggle('is-unlocked', unlocked);
      this.hintBtnEl.textContent = unlocked ? 'HINT!' : 'HINT (1♥)';
      this.hintBtnEl.title = unlocked
        ? 'Tap for a concept hint (does not spoil direct answer)'
        : 'Concept Hint unlocks automatically at 1 Heart remaining';
    }
    if (this.view !== 'play') {
      this.activeGuideKey = null;
      this.pendingTourKey = null;
      spotlightTour.close();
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
      this.clearWrongCooldown();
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
      const rightActions = document.createElement('div');
      rightActions.style.display = 'flex';
      rightActions.style.gap = '6px';
      rightActions.style.alignItems = 'center';

      // Safe 2-tap confirm Skip Bootcamp ONLY inside Learn tab (never during Play or Victory so stray taps never skip Act 1!)
      if (meta.isBootcamp && typeof this.onSkipBootcamp === 'function') {
        const skipBootBtn = document.createElement('button');
        skipBootBtn.type = 'button';
        skipBootBtn.className = 'term-skip-btn';
        skipBootBtn.style.borderColor = '#64748b';
        skipBootBtn.style.color = '#ffffff';
        skipBootBtn.textContent = this.confirmSkipBootcamp
          ? 'CONFIRM: SKIP TO ACT 2'
          : 'SKIP ACT 1?';
        skipBootBtn.addEventListener('click', () => {
          soundManager.playSfx('tap');
          if (!this.confirmSkipBootcamp) {
            this.confirmSkipBootcamp = true;
            skipBootBtn.style.borderColor = '#ef4444';
            skipBootBtn.style.color = '#fecaca';
            skipBootBtn.textContent = 'CONFIRM: SKIP TO ACT 2';
            return;
          }
          soundManager.playSfx('interact');
          this.confirmSkipBootcamp = false;
          this.onSkipBootcamp();
          this.close();
        });
        rightActions.appendChild(skipBootBtn);
      }

      const skipBtn = document.createElement('button');
      skipBtn.type = 'button';
      skipBtn.className = 'term-skip-btn';
      skipBtn.textContent = 'SKIP LESSON >>';
      skipBtn.addEventListener('click', () => {
        soundManager.playSfx('interact');
        this.confirmSkipBootcamp = false;
        if (solved && !this.isDrillMode) {
          this.view = 'victory';
        } else {
          this.view = this.hearts <= 0 ? 'failed' : 'play';
        }
        this.render();
      });
      rightActions.appendChild(skipBtn);
      this.navEl.appendChild(rightActions);
    }

    this.bodyEl.classList.toggle('is-play-mode', this.view === 'play');

    if (this.view === 'learn') {
      this.renderTopNotice();
      this.renderLesson();
      this.syncPinnedFooter();
    } else if (this.view === 'failed') {
      this.renderTopNotice();
      this.renderFailed();
      this.syncPinnedFooter();
    } else if (this.view === 'victory') {
      this.renderTopNotice();
      this.renderVictory(meta);
      this.syncPinnedFooter();
    } else {
      this.renderTopNotice();
      const game = this.games[this.mode];
      if (game) game.render(this.makeHost());
      this.syncPinnedFooter();
      if (this.pendingTourKey) {
        const keyToLaunch = this.pendingTourKey;
        this.pendingTourKey = null;
        this.activeGuideKey = keyToLaunch;
        requestAnimationFrame(() => {
          if (this.isOpen && this.view === 'play') {
            this.openStageGuide(keyToLaunch);
          } else {
            this.activeGuideKey = null;
          }
        });
      }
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

    const sideSpec = CYBER_SIDE_QUESTS[this.mode];
    const domainTagHtml = sideSpec?.cyberDomainLabel
      ? `<span style="background:#0f2942;border:1px solid #38bdf8;color:#7dd3fc;padding:1px 6px;border-radius:3px;font-size:9px;margin-left:6px;white-space:nowrap;">${sideSpec.cyberDomainLabel}</span>`
      : '';

    this.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span style="display:inline-flex;align-items:center;flex-wrap:wrap;gap:2px;">${lesson.heading}${domainTagHtml}</span>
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
        ${meta.sealId || meta.starKey ? `<div class="mg-end-stars">${starText}</div>` : ''}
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
