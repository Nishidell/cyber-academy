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
  SQL_101_DATA,
  SQL_QUEST_STORE,
  SQL_QUEST_POST,
  SQL_QUEST_FAIR
} from '../data/chapters/sqlHelperQuests.js';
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
import { SqlHelperMinigame } from './minigames/sqlHelperMinigame.js';
import { spotlightTour } from './SpotlightTour.js';
import { STAGE_TOURS } from '../data/stageTours.js';

const MODE_META = {
  cyber101_access: {
    title: 'Cyber 101-A // Passwords, MFA & Least Privilege',
    chin: 'FRESHMAN BOOTCAMP // DORM DESK PC',
    sealId: null,
    flagKey: CYBER101_A_DATA.flagKey,
    isBootcamp: true,
    victoryMsg:
      'Cyber 101-A Complete (1/4)! Passphrases, MFA, & Least Privilege unlocked in your Field Guide. Next: Enter Academic Hall 1F -> take Stairs (top-right) or Elevator (top-left) to 2F -> Study Desk for Cyber 101-B!'
  },
  cyber101_threats: {
    title: 'Cyber 101-B // CIA Triad, Scams & Public Wi-Fi',
    chin: 'FRESHMAN BOOTCAMP // ACADEMIC HALL 2F',
    sealId: null,
    flagKey: CYBER101_B_DATA.flagKey,
    isBootcamp: true,
    victoryMsg:
      'Cyber 101-B Stamp earned! CIA Triad, Scam Spotting, & Public Wi-Fi Safety unlocked in your Field Guide. Walk across Academic 2F to the Port Whiteboard for Cyber 101-C!'
  },
  cyber101_network: {
    title: 'Cyber 101-C // How the Internet Works (IP, MAC, DNS & Ports)',
    chin: 'FRESHMAN BOOTCAMP // ACADEMIC 2F WHITEBOARD',
    sealId: null,
    flagKey: CYBER101_C_DATA.flagKey,
    isBootcamp: true,
    victoryMsg:
      'Cyber 101-C Stamp earned! IP/MAC, DNS, HTTPS, & the Big 4 Ports unlocked in your Field Guide. Take the stairs/elevator up to Academic Hall 3F Radar Console for Cyber 101-D!'
  },
  cyber101_malware_crypto: {
    title: 'Cyber 101-D // Malware Zoo & 3-Box Decoder',
    chin: 'FRESHMAN BOOTCAMP // ACADEMIC 3F RADAR',
    sealId: null,
    flagKey: CYBER101_D_DATA.flagKey,
    isBootcamp: true,
    victoryMsg:
      'FRESHMAN ROOKIE PASS EARNED! Malware Zoo & Encoding/Hashing/Encryption unlocked in your Field Guide! Close the monitor to kick off Act 2: The Badge Trial!'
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
    chin: 'CAMPUS POST OFFICE // PARCEL DESK PC',
    sealId: null,
    flagKey: SQL_QUEST_POST.flagKey,
    starKey: SQL_QUEST_POST.starKey,
    isSqlQuest: true,
    victoryMsg:
      'Pickup slip dispatched to Sora Tan at Dorm 2F-204! Your INNER JOIN saved the fragile Glass Lens Kit, and this quest is now saved in Metro Archives\' World SQL Replay Archive!'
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

const STAGE_GUIDES = {
  c101_pwd: {
    title: 'HOW TO PLAY // PASSWORD & MFA FORGE (101-A)',
    goal: 'Turn ON all 4 security upgrades to transform weak "123456" into an MFA-protected stronghold!',
    steps: [
      {
        num: '1',
        badge: 'FLIP UPGRADES ON',
        badgeCls: 'is-warn',
        text: 'Tap each OFF switch to enable Length, Mixed Characters, Unique Password, and MFA (2FA).'
      },
      {
        num: '2',
        badge: 'LOCK ACCOUNT',
        badgeCls: 'is-safe',
        text: 'Watch the crack-time meter climb to CENTURIES, then tap LOCK DORM ACCOUNT at the bottom!'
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
    title: 'HOW TO PLAY // RED-STRING EVIDENCE BOARD (STAGE 2)',
    goal: 'Link all 3 host, badge, and network artifacts on the corkboard to prove attribution without guessing!',
    steps: [
      {
        num: '1',
        badge: 'TAP LEFT PIN',
        badgeCls: 'is-warn',
        text: 'Tap any unlinked evidence Polaroid card on the LEFT column (Host MAC, Door Sensor, or 5-Wing Signature).'
      },
      {
        num: '2',
        badge: 'TAP RIGHT MATCH',
        badgeCls: 'is-danger',
        text: 'Tap its matching corroborating record on the RIGHT column to snap a crimson Red String between the two brass push-pins!'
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
  sql_quest_post: 'CONCEPT HINT (1♥): Combine tables with FROM parcels JOIN students ON parcels.student_id = students.student_id WHERE status = \'HOLD\' AND fragile = \'YES\'!',
  sql_quest_fair_group: 'CONCEPT HINT (1♥): Tally each club with SELECT club, COUNT(*) FROM club_signups GROUP BY club ORDER BY COUNT(*) DESC!',
  sql_quest_fair_safe: 'CONCEPT HINT (1♥): Inspect search_logs with WHERE query_text LIKE \'%OR%\', and pick Parameterized Queries (?) so user input never becomes SQL code!'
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
  font-size: 11.5px;
  font-weight: 900;
  color: #f8fafc;
  word-break: break-all;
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
  color: #ffffff;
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
  color: #f1f5f9;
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
  color: #f1f5f9;
  font-size: 10.5px;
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
  font-size: 10.5px;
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
  font-family: var(--font-pixel);
  font-size: 10.5px;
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
  font-family: var(--font-pixel);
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
.browser-url { font-size: 10.5px; color: #fef08a; overflow-x: auto; white-space: nowrap; }
.source-ln { color: #e2e8f0; width: 32px; flex-shrink: 0; }
.web-resp-box {
  background: #020812;
  border: 1px solid #1e3a5f;
  border-radius: 5px;
  padding: 8px 9px;
  font-size: 10px;
  line-height: 1.45;
  white-space: pre-wrap;
  color: #ffffff;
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
  font-weight: 700;
  font-size: 10px;
  line-height: 1.38;
  max-height: 62px;
  overflow-y: auto;
}
.term-feedback.is-ok {
  border-color: #4ade80;
  background: rgba(6, 78, 59, 0.45);
  color: #bbf7d0;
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
@media (max-width: 560px) {
  .mg-guards-grid {
    grid-template-columns: 1fr;
  }
  .cli-goals {
    grid-template-columns: 1fr;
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
    font-size: 11px;
  }
  .term-body.is-play-mode {
    overflow: hidden;
  }
  .mg-stage-bar {
    font-size: 9px;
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
    font-size: 10.5px !important;
    margin-bottom: 2px;
  }
  .mg-ticket-det {
    font-size: 9.5px;
  }
  .term-banner {
    padding: 4px 8px;
    margin-bottom: 4px;
    font-size: 9.5px;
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
    padding: 4.5px 8px;
    font-size: 9.5px;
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
    font-size: 9px;
    line-height: 1.3;
    margin-bottom: 4px;
    flex: 1 1 0;
    min-height: 0;
    overflow-y: auto;
  }
  .mg-chef-grid {
    gap: 5px;
    margin-bottom: 4px;
  }
  .mg-chef-pane {
    padding: 4px 7px;
  }
  .mg-chef-val {
    font-size: 10px;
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
    padding: 6px 8px;
    font-size: 9.5px;
  }
  .les-card {
    padding: 7px 9px;
    margin-bottom: 4px;
  }
  .les-title { font-size: 11.5px; margin-bottom: 3px; }
  .les-analogy { font-size: 10px; margin-bottom: 5px; }
  .les-visual { padding: 5px 8px; font-size: 9.5px; margin-bottom: 5px; }
  .les-takeaway { font-size: 9.5px; }
  .mg-end-card {
    padding: 10px 12px;
  }
  .mg-end-title { font-size: 13px; }
  .mg-end-stars { font-size: 18px; margin: 2px 0 5px; }
  .mg-end-msg { font-size: 10px; margin-bottom: 8px; }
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
.sql-preview-text {
  flex: 1;
  font-size: 10.5px;
  font-weight: 800;
  color: #0f172a;
  word-break: break-word;
  line-height: 1.3;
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
  font-family: var(--font-pixel);
  font-size: 11px;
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
  font-size: 10px;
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
    this.onSqlQuestSolved = null;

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
      sql_101_basics: new SqlHelperMinigame('sql_101_basics'),
      sql_quest_store: new SqlHelperMinigame('sql_quest_store'),
      sql_quest_post: new SqlHelperMinigame('sql_quest_post'),
      sql_quest_fair: new SqlHelperMinigame('sql_quest_fair')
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
    onSqlQuestSolved,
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
    this.onSqlQuestSolved = onSqlQuestSolved || null;
    this.onClose = onClose || null;

    this.lessonSlide = 0;
    this.hearts = 3;
    this.notice = null;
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
    this.noticeSlotEl.innerHTML = `
      <div class="term-feedback ${this.notice.ok ? 'is-ok' : ''}">
        <span class="term-feedback-text"></span>
        <button type="button" class="term-feedback-dismiss js-dismiss-notice" aria-label="Dismiss notice">X</button>
      </div>
    `;
    this.noticeSlotEl.querySelector('.term-feedback-text').textContent = this.notice.text;
    this.noticeSlotEl.querySelector('.js-dismiss-notice').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.notice = null;
      this.renderTopNotice();
    });
    this.noticeSlotEl.classList.add('is-visible');
    this.noticeTimer = setTimeout(() => {
      if (this.isOpen && this.notice) {
        this.notice = null;
        this.noticeSlotEl.innerHTML = '';
        this.noticeSlotEl.classList.remove('is-visible');
      }
    }, this.notice.ok ? 3600 : 4800);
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
        } else if (meta?.isSqlQuest && typeof this.onSqlQuestSolved === 'function') {
          this.onSqlQuestSolved(this.mode, this.earnedStars);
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
