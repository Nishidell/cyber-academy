// Phase 2 Pilot + Phase 3 Full Scale: JSON-Driven Cybersecurity Side Quests (Reusable Template Catalog)
// Every entry plugs directly into InspectorCardMinigame, CipherLabMinigame, MeterTunerMinigame, TerminalOverlay, Field Guide, & Quest Book!
import {
  CYBER_SIDE_QUESTS_PHASE3,
  CYBER_SIDE_QUEST_ORDER_PHASE3,
  CYBER_SIDE_LESSONS_PHASE3
} from './cyberSideQuestsPhase3.js';

export const CYBER_DOMAINS = {
  iam: { id: 'iam', label: 'IDENTITY & ACCESS', short: 'IAM', cls: 'is-dom-iam' },
  forensics: { id: 'forensics', label: 'CRYPTO & FORENSICS', short: 'CRYPTO & FORENSICS', cls: 'is-dom-forensics' },
  network: { id: 'network', label: 'NETWORK & DEFENSE', short: 'NETWORK', cls: 'is-dom-network' },
  web_ai: { id: 'web_ai', label: 'WEB & AI SECURITY', short: 'WEB & AI', cls: 'is-dom-web' },
  soc_gov: { id: 'soc_gov', label: 'SOC & GOVERNANCE', short: 'SOC & GOV', cls: 'is-dom-soc' }
};

const CYBER_SIDE_QUESTS_PILOT = {
  side_cafe_extension_lens: {
    id: 'side_cafe_extension_lens',
    category: 'cyber_case',
    cyberDomain: 'web_ai',
    cyberDomainLabel: 'WEB & AI SECURITY',
    engine: 'inspector_card',
    flagKey: 'clearedSideExtensionLens',
    starKey: 'side_cafe_extension_lens',
    prereqType: 'seal',
    prereqValue: 'shell_seal',
    prereqLabel: 'Unlocks after Dept 2 (Shell Seal)',
    shortTitle: 'Cafe 2F: Browser Extension Lens (#55)',
    subtitle:
      "Errand: Grab Ben's printed list from the 2F Study Notes table, then audit 5 extensions on his laptop.",
    locationLabel: 'Campus Cafe 2F (Ben -> Study Notes -> Laptop)',
    destMap: 'cafe_2f',
    destTarget: 'npc_cafe_2f_ben',
    terminalTitle: 'BrowserLens // Study Lounge Extension Auditor (#55)',
    terminalChin: 'CAMPUS CAFE 2F // CYBER CASE #55',
    stageLabel: 'STAGE 1 / 1: EXTENSION MANIFEST LENS (#55)',
    tourKey: 'side_cafe_extension_lens',
    hintKey: 'side_cafe_extension_lens',
    hintText:
      'CONCEPT HINT (1♥): Apply Least Privilege! Safe study tools ask only for minimal permissions (like activeTab or alarms). Remove extensions demanding <all_urls> + cookies, clipboardRead, or external data sending!',
    visualKind: 'extension',
    themeAccent: '#38bdf8',
    verdicts: [
      { id: 'safe', label: 'SAFE / KEEP EXTENSION', cls: 'is-safe' },
      { id: 'block', label: 'MALICIOUS / REMOVE', cls: 'is-danger' }
    ],
    cards: [
      {
        id: 'ext_darkpdf',
        badge: 'EXTENSION v1.4 // VERIFIED PUBLISHER',
        title: 'DarkPDF Reader Lite',
        subtitle: 'Applies dark colors to open PDF study slides',
        visualTitle: 'DarkPDF Reader Lite',
        visualStatus: 'LOCAL ONLY',
        visualRows: [
          ['PERMS', 'activeTab'],
          ['HOSTS', 'None (click only)'],
          ['NETWORK', '0 outbound calls']
        ],
        summary:
          'Only activates when you click its toolbar icon to invert colors on the current PDF tab. Zero cookie, clipboard, or background access.',
        answer: 'safe',
        okMsg:
          'Safe! activeTab only runs on click with zero background network calls or cookie access.',
        wrongHint:
          'Look closely: DarkPDF Reader Lite only uses activeTab when clicked and makes 0 outbound calls. That follows Least Privilege!'
      },
      {
        id: 'ext_gpacalc',
        badge: 'EXTENSION v2.1 // UNKNOWN DEV',
        title: 'CampusGPA Auto-Fill',
        subtitle: 'Claims to calculate GPA automatically',
        visualTitle: 'CampusGPA Auto-Fill',
        visualStatus: 'RISK CHECK',
        visualRows: [
          ['PERMS', 'cookies, webRequest'],
          ['HOSTS', '<all_urls>'],
          ['NETWORK', 'POST stats-grab.example']
        ],
        summary:
          'Requests full access to every website, reads login cookies, intercepts web requests, and silently POSTs data to an external server.',
        answer: 'block',
        okMsg:
          'Removed! <all_urls> + cookies + webRequest can hijack active login sessions and ship them to stats-grab.example!',
        wrongHint:
          'A simple GPA calculator never needs <all_urls>, cookies, webRequest, or outbound POSTs to an unknown host!'
      },
      {
        id: 'ext_coupon',
        badge: 'EXTENSION v0.9 // SIDELOADED',
        title: 'Free Latte Coupon Hunter',
        subtitle: 'Promises instant campus coffee discounts',
        visualTitle: 'Latte Coupon Hunter',
        visualStatus: 'RISK CHECK',
        visualRows: [
          ['PERMS', 'clipboardRead, cookies'],
          ['HOSTS', '*/login*, */bank*'],
          ['NETWORK', 'GET/POST promo-hub.net']
        ],
        summary:
          'Reads whatever passwords or OTPs you copy to the clipboard and inspects cookies specifically on login and banking pages.',
        answer: 'block',
        okMsg:
          'Removed! Reading your clipboard and cookies on login/banking pages is classic info-stealer behavior!',
        wrongHint:
          'Coffee coupons have zero business reading your clipboard or session cookies on login and banking pages!'
      },
      {
        id: 'ext_pomo',
        badge: 'EXTENSION v3.0 // OPEN SOURCE',
        title: 'Pomodoro Study Bell',
        subtitle: '25-minute focus timer & break chime',
        visualTitle: 'Pomodoro Study Bell',
        visualStatus: 'LOCAL ONLY',
        visualRows: [
          ['PERMS', 'alarms, notifications'],
          ['HOSTS', 'None (0 sites)'],
          ['NETWORK', '0 outbound calls']
        ],
        summary:
          'Uses only the browser timer API and desktop notifications. It cannot read any webpage, cookie, history, or clipboard text.',
        answer: 'safe',
        okMsg:
          'Safe! alarms + notifications with zero website access is textbook Least Privilege.',
        wrongHint:
          'Pomodoro Study Bell requests zero site access, zero cookies, and zero outbound calls. It is safe to keep!'
      },
      {
        id: 'ext_font',
        badge: 'EXTENSION v1.0 // NEW ACCOUNT',
        title: 'FontFixer Utility 2026',
        subtitle: 'Claims to smooth fonts across websites',
        visualTitle: 'FontFixer Utility 2026',
        visualStatus: 'RISK CHECK',
        visualRows: [
          ['PERMS', 'scripting, tabs'],
          ['HOSTS', '<all_urls>'],
          ['NETWORK', 'Beacon key-log.test']
        ],
        summary:
          'Injects background JavaScript into every page you visit, listens to keydown events inside password fields, and beacons them out.',
        answer: 'block',
        okMsg:
          'Removed! Injecting keydown listeners on <all_urls> turns a fake font tool into a full browser keylogger!',
        wrongHint:
          'Font smoothing never needs to hook keydown events on <all_urls> or send beacons to key-log.test!'
      }
    ],
    victoryMsg:
      "All 5 browser extensions audited! You removed the cookie-stealing and keylogging add-ons from Ben's study laptop and unlocked the Browser Extension Hygiene Field Guide Card!",
    guideCard: {
      id: 'card_side_extension_lens',
      title: 'Side Case: Browser Extension Hygiene (#55)',
      bullets: [
        'Manifest Least Privilege: Safe extensions request minimal scopes like activeTab, alarms, or notifications instead of broad access to every site.',
        'Red-Flag Combos: <all_urls> paired with cookies, webRequest, clipboardRead, or scripting lets a rogue add-on steal active sessions or log keystrokes.',
        'Session Theft Link: Just like Dept 2 info stealers, malicious extensions steal live browser session cookies so attackers bypass passwords and MFA.',
        'Stay Lean: Remove unused extensions, avoid sideloaded coupon tools, and check publisher reputation before installing.'
      ]
    },
    journalEntry:
      "Cafe 2F Cyber Case Clear! Audited Ben's study laptop with Extension Lens (#55), stripped over-privileged cookie/keylogger add-ons, and unlocked Browser Extension Hygiene in the Field Guide."
  },

  side_harbor_fido2_check: {
    id: 'side_harbor_fido2_check',
    category: 'cyber_case',
    cyberDomain: 'iam',
    cyberDomainLabel: 'IDENTITY & ACCESS',
    engine: 'inspector_card',
    flagKey: 'clearedSideFido2Check',
    starKey: 'side_harbor_fido2_check',
    prereqType: 'bootcamp',
    prereqLabel: 'Unlocks after Act 1 (Cyber 101)',
    shortTitle: 'Harbor Precinct: FIDO2 Key Check (#100)',
    subtitle:
      'Errand: Capture the spoofed Beach Bar hotspot for Officer Lin, then test FIDO2 origin binding at the Precinct Kiosk.',
    locationLabel: 'Harbor Police Precinct (Officer Lin -> Beach Bar -> Kiosk)',
    destMap: 'harbor_police_station',
    destTarget: 'npc_officer_lin',
    terminalTitle: 'PrecinctKiosk // FIDO2 Key & Origin Binding Check (#100)',
    terminalChin: 'HARBOR POLICE PRECINCT // CYBER CASE #100',
    stageLabel: 'STAGE 1 / 1: FIDO2 ORIGIN-BINDING CHECK (#100)',
    tourKey: 'side_harbor_fido2_check',
    hintKey: 'side_harbor_fido2_check',
    hintText:
      'CONCEPT HINT (1♥): FIDO2 hardware passkeys cryptographically bind to the exact HTTPS domain (RP ID). Allow ONLY exact matched HTTPS origins; block HTTP, typosquats, AiTM proxy domains, and SMS OTP downgrades!',
    visualKind: 'fido2',
    themeAccent: '#4ade80',
    verdicts: [
      { id: 'allow', label: 'TAP KEY (ALLOW SIGN-IN)', cls: 'is-safe' },
      { id: 'block', label: 'BLOCK (PHISH / MISMATCH)', cls: 'is-danger' }
    ],
    cards: [
      {
        id: 'fido_campus',
        badge: 'PASSKEY CHECK // EXACT ORIGIN',
        title: 'Campus Student Portal',
        subtitle: 'Official Cyber Academy sign-in',
        visualTitle: 'portal.cyber-academy.local',
        visualStatus: 'MATCH CHECK',
        visualRows: [
          ['SCHEME', 'HTTPS (CA Cert OK)'],
          ['RP ID', 'cyber-academy.local'],
          ['ORIGIN', 'Exact match']
        ],
        summary:
          'Verified HTTPS certificate and exact RP ID match for cyber-academy.local. Your hardware FIDO2 key recognizes the authentic origin.',
        answer: 'allow',
        okMsg:
          'Approved! Exact HTTPS origin + matched RP ID confirms you are signing in to the real Campus Portal.',
        wrongHint:
          'Check the fields: valid HTTPS cert, exact domain cyber-academy.local, and RP ID match! This sign-in is authentic.'
      },
      {
        id: 'fido_eviltwin',
        badge: 'PASSKEY CHECK // EVIL TWIN WIFI',
        title: 'Cloned Beach Wi-Fi Login',
        subtitle: 'Popped up on open boardwalk hotspot',
        visualTitle: 'portal-cyber-acaderny.local',
        visualStatus: 'MISMATCH',
        visualRows: [
          ['SCHEME', 'HTTP (NO TLS!)'],
          ['RP ID', 'cyber-acaderny.local'],
          ['ORIGIN', 'rn typo != m']
        ],
        summary:
          'Plain HTTP portal spoofing "cyber-academy" with "r"+"n" mimicking "m". The FIDO2 key refuses to sign a challenge for the wrong origin!',
        answer: 'block',
        okMsg:
          'Blocked! Lookalike "acaderny" over plain HTTP fails FIDO2 origin binding automatically.',
        wrongHint:
          'Spot the "r"+"n" typosquat ("acaderny") and plain HTTP! Never approve a login on a mismatched or unencrypted origin.'
      },
      {
        id: 'fido_library',
        badge: 'PASSKEY CHECK // REGISTERED KEY',
        title: 'Harbor Public Library SSO',
        subtitle: 'Reading room passkey sign-in',
        visualTitle: 'sso.harbor-library.local',
        visualStatus: 'MATCH CHECK',
        visualRows: [
          ['SCHEME', 'HTTPS (CA Cert OK)'],
          ['RP ID', 'harbor-library.local'],
          ['ORIGIN', 'Exact match']
        ],
        summary:
          'Valid TLS certificate, expected RP ID harbor-library.local, and normal login challenge registered earlier to your hardware key.',
        answer: 'allow',
        okMsg:
          'Approved! Both the HTTPS certificate and cryptographic RP ID match the registered Harbor Library origin.',
        wrongHint:
          'This login uses verified HTTPS, exact domain sso.harbor-library.local, and a matched RP ID. It is safe to tap your key!'
      },
      {
        id: 'fido_aitm',
        badge: 'PASSKEY CHECK // REVERSE PROXY',
        title: 'Free Boardwalk Wi-Fi Proxy',
        subtitle: 'Fake mirror of Academy Portal',
        visualTitle: 'free-beach-wifi.net/academy-proxy',
        visualStatus: 'MISMATCH',
        visualRows: [
          ['SCHEME', 'HTTPS (Wrong host!)'],
          ['RP ID', 'free-beach-wifi.net'],
          ['ORIGIN', 'AiTM Proxy']
        ],
        summary:
          'An Adversary-in-the-Middle (AiTM) proxy mirrors the real portal page under free-beach-wifi.net. Even with HTTPS, FIDO2 catches the fake host!',
        answer: 'block',
        okMsg:
          'Blocked! Remember Dept 2: HTTPS alone does not mean trustworthy. FIDO2 origin binding stops AiTM reverse proxies cold!',
        wrongHint:
          'Look at the root domain: free-beach-wifi.net is an AiTM proxy trying to mirror the portal, NOT cyber-academy.local!'
      },
      {
        id: 'fido_downgrade',
        badge: 'PASSKEY CHECK // MFA DOWNGRADE',
        title: 'Urgent MFA Fallback Prompt',
        subtitle: 'Asks to skip FIDO2 & type SMS code',
        visualTitle: 'verify-academy.evil.test',
        visualStatus: 'DOWNGRADE',
        visualRows: [
          ['SCHEME', 'HTTPS (Fake host)'],
          ['METHOD', '6-Digit SMS OTP'],
          ['ORIGIN', 'evil.test mismatch']
        ],
        summary:
          'Claims your hardware key is "temporarily broken" and urgently asks you to enter a 6-digit SMS code on verify-academy.evil.test instead.',
        answer: 'block',
        okMsg:
          'Blocked! Classic MFA downgrade trap. Attackers push you off FIDO2 onto phishable SMS codes on evil domains!',
        wrongHint:
          'Urgent "skip your FIDO2 key, type your SMS code here" prompts on an unknown domain are MFA downgrade phishing traps!'
      }
    ],
    victoryMsg:
      'All 5 FIDO2 origin checks passed! You proved why hardware passkeys defeat cloned Evil Twin portals & AiTM proxies, unlocking the FIDO2 Keys Field Guide Card!',
    guideCard: {
      id: 'card_side_fido2_check',
      title: 'Side Case: FIDO2 Keys & Origin Binding (#100)',
      bullets: [
        'Origin Binding (RP ID): A FIDO2/WebAuthn passkey signs challenges only for the exact registered HTTPS domain, stopping lookalike typosquats automatically.',
        'Stops Evil Twin & AiTM Proxies: Even if an attacker clones a login page with its own HTTPS padlock, the wrong root domain makes the FIDO2 check fail.',
        'Phishing-Resistant MFA: Typed 6-digit SMS or app codes can be relayed by phishing pages, whereas FIDO2 cryptographic assertions cannot.',
        'Beware MFA Downgrades: Treat urgent prompts asking you to "skip your security key and enter an SMS code" as a major phishing red flag!'
      ]
    },
    journalEntry:
      "Harbor Precinct Cyber Case Clear! Completed Officer Lin's FIDO2 Key Check (#100) on the Coastal Safety Kiosk and unlocked FIDO2 Origin Binding in the Field Guide."
  }
};

export const CYBER_SIDE_QUESTS = {
  ...CYBER_SIDE_QUESTS_PILOT,
  ...CYBER_SIDE_QUESTS_PHASE3
};

export const CYBER_SIDE_QUEST_ORDER = [
  'side_cafe_extension_lens',
  'side_harbor_fido2_check',
  ...CYBER_SIDE_QUEST_ORDER_PHASE3
];

export const CYBER_SIDE_LESSONS = CYBER_SIDE_LESSONS_PHASE3;

export const ALL_CYBER_SIDE_GUIDE_CARDS = CYBER_SIDE_QUEST_ORDER.map(
  (id) => CYBER_SIDE_QUESTS[id].guideCard
);
