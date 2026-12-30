// Phase 3 Side Quest Catalog: 16 JSON-Driven Inside & Outside Cybersecurity Side Quests
// Plugs into InspectorCardMinigame, CipherLabMinigame, MeterTunerMinigame, TerminalOverlay, Field Guide, & Quest Book!

export const CYBER_SIDE_QUESTS_PHASE3 = {
  // ======================================================
  // A. INSIDE ACADEMY (7 NEW SIDE QUESTS)
  // ======================================================
  side_dorm_atbash: {
    id: 'side_dorm_atbash',
    category: 'cyber_case',
    cyberDomain: 'forensics',
    cyberDomainLabel: 'CRYPTO & FORENSICS',
    engine: 'cipher_lab',
    flagKey: 'clearedSideDormAtbash',
    starKey: 'side_dorm_atbash',
    prereqType: 'bootcamp',
    prereqLabel: 'Unlocks after Act 1 (Cyber 101)',
    shortTitle: 'Dorm 1F: Roommate Atbash Note (#85)',
    subtitle: "Errand: Inspect Toby's mirrored sticky note on the Shared Snack Fridge, decode it, and report back.",
    locationLabel: 'Cadet Dorm Hall 1F (Toby)',
    destMap: 'dorm_hallway',
    destTarget: 'npc_dorm_toby',
    terminalTitle: 'CipherLab // Dorm Atbash Mirror Note (#85)',
    terminalChin: 'CADET DORM HALL 1F // CYBER CASE #85',
    stageLabel: 'STAGE 1 / 1: ATBASH MIRROR CIPHER (#85)',
    tourKey: 'side_cipher_lab',
    hintKey: 'side_dorm_atbash',
    hintText: 'CONCEPT HINT (1♥): Tap TOGGLE ATBASH MIRROR (free preview!) to flip A<->Z, B<->Y, and read the plaintext directly.',
    themeAccent: '#38bdf8',
    rounds: [
      {
        kind: 'atbash',
        badge: 'NOTE 1 / 3 // DORM FRIDGE',
        title: 'Mirror the Snack Note',
        prompt: 'Toggle the Atbash mirror to reveal what Toby hid on the kitchenette sticky note.',
        ciphertext: 'XBYVI',
        answer: 'cyber',
        options: [
          { id: 'cyber', label: 'CYBER' },
          { id: 'study', label: 'STUDY' },
          { id: 'snack', label: 'SNACK' }
        ],
        okMsg: 'Decoded CYBER! Atbash mirrors A<->Z, so it is fun encoding/cipher practice, NOT real security.',
        wrongHint: 'Tap TOGGLE ATBASH MIRROR first to watch X->C, B->Y, Y->B, V->E, I->R!'
      },
      {
        kind: 'atbash',
        badge: 'NOTE 2 / 3 // STUDY PASSWORD',
        title: 'Flip Toby\'s Reminder',
        prompt: 'Decode this mirrored reminder about strong dorm passwords.',
        ciphertext: 'NZTR',
        answer: 'magi',
        options: [
          { id: 'magi', label: 'MAGI' },
          { id: 'pass', label: 'PASS' },
          { id: 'keys', label: 'KEYS' }
        ],
        okMsg: 'Decoded MAGI! Remember: classic letter-swaps have zero secret key strength.',
        wrongHint: 'Toggle the Atbash mirror to convert N->M, Z->A, T->G, R->I!'
      },
      {
        kind: 'atbash',
        badge: 'NOTE 3 / 3 // SECURITY CHECK',
        title: 'Real-World Cipher Lesson',
        prompt: 'Is Atbash safe for protecting real dorm Wi-Fi passwords?',
        ciphertext: 'HVXFIX',
        answer: 'no_cipher',
        options: [
          { id: 'yes_safe', label: 'Yes, mirrors are unbreakable' },
          { id: 'no_cipher', label: 'No, fixed swap with no key' },
          { id: 'hash_it', label: 'Yes, it acts like SHA-256' }
        ],
        okMsg: 'Right! Atbash uses one fixed mirror rule with zero key, so attackers reverse it instantly.',
        wrongHint: 'Anyone who knows A<->Z can undo Atbash immediately! Real passwords need strong hashing or AES/TLS.'
      }
    ],
    victoryMsg: 'All 3 dorm mirror notes decoded! You reminded Toby to use real passphrases instead of Atbash notes and unlocked the Atbash Field Guide Card.',
    guideCard: {
      id: 'card_side_dorm_atbash',
      title: 'Side Case: Atbash Mirror & Weak Ciphers (#85)',
      bullets: [
        'Atbash Mirror: Maps A<->Z, B<->Y, C<->X symmetrically with zero secret key.',
        'Self-Reversible: Applying Atbash twice restores the exact original text.',
        'Never For Real Secrets: Classical substitution ciphers offer zero confidentiality against computers.',
        'Dorm Hygiene: Store real passphrases in a password manager, never on mirrored sticky notes!'
      ]
    },
    journalEntry: 'Dorm 1F Cyber Case Clear! Decoded Toby\'s Atbash Mirror notes (#85) and unlocked the Atbash Field Guide Card.'
  },

  side_iam_triage: {
    id: 'side_iam_triage',
    category: 'cyber_case',
    cyberDomain: 'iam',
    cyberDomainLabel: 'IDENTITY & ACCESS',
    engine: 'board_logic',
    flagKey: 'clearedSideIamTriage',
    starKey: 'side_iam_triage',
    prereqType: 'bootcamp',
    prereqLabel: 'Unlocks after Act 1 (Cyber 101)',
    shortTitle: 'Academic 2F: IAM Access & Failure Matrix (#112)',
    subtitle: 'Errand: Pull the ticket printout from the 2F Study Desk, then solve Saki\'s RBAC & login-stage matrix.',
    locationLabel: 'Academic Hall 2F (Saki -> Study Desk -> Saki)',
    destMap: 'academic_2f',
    destTarget: 'npc_saki',
    terminalTitle: 'IAMLab // Role-Access & Failure Matrix (#112)',
    terminalChin: 'ACADEMIC HALL 2F // CYBER CASE #112',
    stageLabel: 'STAGE 1 / 1: IAM RBAC & FAILURE MATRIX (#112)',
    tourKey: 'side_board_logic',
    hintKey: 'side_iam_triage',
    hintText: 'CONCEPT HINT (1♥): Least Privilege gives Read to Cadets, Grade to TAs, and Root only to SysAdmin! Hash mismatch = Password, Expired OTP = MFA, 403 after login = RBAC.',
    themeAccent: '#38bdf8',
    rounds: [
      {
        id: 'iam_rbac_matrix',
        mode: 'matrix',
        badge: 'BOARD 1 / 2 // LEAST PRIVILEGE RBAC',
        title: 'Assign Minimum Role Permissions',
        prompt: 'Assign each campus account the exact Least-Privilege permission it needs.',
        clues: [
          'Clue 1: Cadets only view their own scores and never change grades or configs.',
          'Clue 2: Lab TAs grade assignments for their section, with zero system root access.',
          'Clue 3: Only the SysAdmin manages critical server configs.'
        ],
        cols: [
          { id: 'read', label: 'READ GRADES' },
          { id: 'grade', label: 'GRADE LAB' },
          { id: 'root', label: 'ROOT CONFIG' }
        ],
        rows: [
          { id: 'cadet', label: 'Cadet', sub: 'Student Account', answer: 'read' },
          { id: 'ta', label: 'Lab TA', sub: 'Teaching Assistant', answer: 'grade' },
          { id: 'admin', label: 'SysAdmin', sub: 'Director Role', answer: 'root' }
        ],
        okMsg: 'RBAC matrix verified! Every role receives only the minimum access it needs.',
        wrongHint: 'Match Cadet -> Read Grades, Lab TA -> Grade Lab, and SysAdmin -> Root Config.'
      },
      {
        id: 'iam_fail_matrix',
        mode: 'matrix',
        badge: 'BOARD 2 / 2 // LOGIN STAGE TRIAGE',
        title: 'Classify 3 Failed Sign-In Tickets',
        prompt: 'Map each helpdesk ticket to the exact authentication or authorization gate that failed.',
        clues: [
          'Clue 1: Hash mismatch before MFA prompt means Factor 1 (Password) failed.',
          'Clue 2: Password matched OK, then rotating 6-digit code expired = MFA/OTP fail.',
          'Clue 3: Valid password + MFA followed by HTTP 403 = Role (RBAC) fail.'
        ],
        cols: [
          { id: 'pwd', label: 'PASSWORD FAIL' },
          { id: 'mfa', label: 'MFA / OTP FAIL' },
          { id: 'rbac', label: 'ROLE (RBAC) FAIL' }
        ],
        rows: [
          { id: 't201', label: 'Ticket #201', sub: 'Login OK, /admin 403', answer: 'rbac' },
          { id: 't202', label: 'Ticket #202', sub: 'OTP 481920 expired', answer: 'mfa' },
          { id: 't203', label: 'Ticket #203', sub: 'Hash mismatch pre-MFA', answer: 'pwd' }
        ],
        okMsg: 'All 3 tickets triaged cleanly! You separated AuthN, MFA, and AuthZ/RBAC failures.',
        wrongHint: 'Check where login stopped: #201 got 403 after login (RBAC), #202 expired OTP (MFA), #203 failed hash check (Password).'
      }
    ],
    victoryMsg: 'Both IAM boards solved cleanly! You mastered Least-Privilege RBAC assignment and login-stage triage for Saki.',
    guideCard: {
      id: 'card_side_iam_triage',
      title: 'Side Case: IAM Role-Access & Failure Matrix (#112)',
      bullets: [
        'Least Privilege (RBAC): Grant each role (Cadet, TA, SysAdmin) only the permissions required for its job.',
        'Password Check (Factor 1): Hash mismatch stops login before MFA is even triggered.',
        'MFA / OTP Check (Factor 2): Expired or wrong 6-digit codes block login even after a right password.',
        'Authorization (HTTP 403): Valid login blocked from an admin route means RBAC worked as intended.'
      ]
    },
    journalEntry: 'Academic 2F Cyber Case Clear! Solved Saki\'s IAM Role-Access & Failure Matrix (#112).'
  },

  side_auth_burst: {
    id: 'side_auth_burst',
    category: 'cyber_case',
    cyberDomain: 'iam',
    cyberDomainLabel: 'IDENTITY & ACCESS',
    engine: 'rhythm_tap',
    flagKey: 'clearedSideAuthBurst',
    starKey: 'side_auth_burst',
    prereqType: 'seal',
    prereqValue: 'identity_seal',
    prereqLabel: 'Unlocks after Dept 1 (Identity Seal)',
    shortTitle: 'Orientation: Live Brute-Force Whack (#11)',
    subtitle: 'Errand: Check the Orientation OSINT Board for flagged bot IPs, then intercept live login bursts on the Cadet PC.',
    locationLabel: 'Orientation Hall 1F (Cadet PC -> Board -> PC)',
    destMap: 'orientation_hall',
    destTarget: 'cadet_pc',
    terminalTitle: 'AuthMonitor // Live Burst Whack (#11)',
    terminalChin: 'ORIENTATION HALL 1F // CYBER CASE #11',
    stageLabel: 'STAGE 1 / 1: LIVE BRUTE-FORCE WHACK (#11)',
    tourKey: 'side_rhythm_tap',
    hintKey: 'side_auth_burst',
    hintText: 'CONCEPT HINT (1♥): Allow 1-2 human typos from known campus IPs. Block + Rate-Limit rapid bursts (90/min, default accounts, Python bots)!',
    laneLabel: 'ORIENTATION AUTH STREAM',
    gateLabel: 'AUTH',
    safeActionId: 'safe',
    travelMs: 13000,
    themeAccent: '#f59e0b',
    verdicts: [
      { id: 'safe', label: 'ALLOW LOGIN', cls: 'is-safe' },
      { id: 'block', label: 'BLOCK + RATE-LIMIT', cls: 'is-danger' }
    ],
    items: [
      {
        id: 'ab_1',
        badge: 'STREAM 1 / 5 // PORTAL AUTH',
        title: '1 Failed + 1 Success (12s Gap)',
        subtitle: 'Student mistyped password once from dorm LAN',
        packetLabel: 'kai.chen',
        packetSub: '2 tries / 12s',
        packetColor: '#22c55e',
        meta: [['USER', 'kai.chen'], ['RATE', '2 attempts / 12s'], ['IP', '10.10.2.19 (LAN)']],
        summary: 'One quick typo followed by a clean MFA login from Kai\'s normal dorm IP.',
        answer: 'safe',
        safeAutoPass: true,
        okMsg: 'Allowed! Humans mistype occasionally and succeed seconds later.',
        wrongHint: 'One typo followed by valid login from a known dorm IP is normal human traffic!'
      },
      {
        id: 'ab_2',
        badge: 'STREAM 2 / 5 // SSH PORT 22',
        title: '48 Failed Logins in 3 Seconds',
        subtitle: 'Cycling admin, root, postgres, guest',
        packetLabel: '203.0.113.88',
        packetSub: '960/min BRUTE',
        packetColor: '#ef4444',
        meta: [['USERS', 'admin, root, test'], ['RATE', '16 hits / sec'], ['IP', '203.0.113.88']],
        summary: 'External script hammering default privileged accounts at bot speed.',
        answer: 'block',
        okMsg: 'Blocked + Rate-Limited! Fail2ban and SSH keys stop brute-force floods cold.',
        wrongHint: '48 rapid attempts across admin/root/test in 3 seconds is an automated brute-force burst!',
        gateMissHint: 'Too late! The brute-force script hit the AUTH gate before you blocked it.'
      },
      {
        id: 'ab_3',
        badge: 'STREAM 3 / 5 // CREDENTIAL STUFFING',
        title: '25 Unique Emails Hit Once Each',
        subtitle: 'python-requests bot testing breach pairs',
        packetLabel: 'python-req',
        packetSub: '25 accts / 5s',
        packetColor: '#ef4444',
        meta: [['USERS', '25 student emails'], ['AGENT', 'python-req/2.31'], ['RATE', '5 hits / sec']],
        summary: 'Automated bot spraying leaked email/password lists across 25 campus accounts.',
        answer: 'block',
        okMsg: 'Blocked! Credential stuffing fails against rate limits, unique passwords, and MFA.',
        wrongHint: 'A Python bot hitting 25 distinct accounts in 5 seconds is credential stuffing!',
        gateMissHint: 'Missed! Block automated credential-stuffing bots before they reach AUTH.'
      },
      {
        id: 'ab_4',
        badge: 'STREAM 4 / 5 // LAB KIOSK',
        title: '2 Typos After Password Rotation',
        subtitle: 'Staff member learning new passphrase',
        packetLabel: 'dean.vera',
        packetSub: '3 tries / 28s',
        packetColor: '#22c55e',
        meta: [['USER', 'dean.vera'], ['RATE', '3 attempts / 28s'], ['IP', '10.10.1.5 (Desk)']],
        summary: 'Dean Vera typed her old passphrase twice after rotating it, then signed in cleanly.',
        answer: 'safe',
        safeAutoPass: true,
        okMsg: 'Allowed! Brief typos right after a scheduled password change are normal.',
        wrongHint: 'Only 2 typos in 28s from Dean Vera\'s desk IP is completely benign!'
      },
      {
        id: 'ab_5',
        badge: 'STREAM 5 / 5 // PASSWORD SPRAY',
        title: 'Same Password Tried on 90 Accounts',
        subtitle: 'Spring2026! sprayed to evade lockouts',
        packetLabel: 'spray-bot',
        packetSub: '90 accts / 1 pass',
        packetColor: '#f97316',
        meta: [['PASS', 'Spring2026! (x90)'], ['RATE', '90 accounts / min'], ['IP', '198.51.100.44']],
        summary: 'Slow password spray tries one common password across 90 users to dodge per-account lockouts.',
        answer: 'block',
        okMsg: 'Caught the spray! Block the source IP and enforce strong passphrases + MFA.',
        wrongHint: 'Trying one common password across 90 accounts is a password-spraying attack!',
        gateMissHint: 'The password-spraying bot slipped past the gate! Tap BLOCK + RATE-LIMIT faster.'
      }
    ],
    victoryMsg: 'All 5 live login streams triaged! You let normal typos pass and stopped brute-force, stuffing, and spraying bursts cold.',
    guideCard: {
      id: 'card_side_auth_burst',
      title: 'Side Case: Live Brute-Force Whack (#11)',
      bullets: [
        'Normal Human Error: 1-2 failed attempts from a known IP followed quickly by success.',
        'Brute-Force Pattern: High-speed bursts hitting default names (admin, root, guest) from one source.',
        'Credential Stuffing & Spraying: Bots test breached email lists or try one common password across dozens of users.',
        'Mitigations: Login rate limiting (HTTP 429), IP throttling, MFA, unique passwords, and SSH keys.'
      ]
    },
    journalEntry: 'Orientation Hall Cyber Case Clear! Stopped live login bursts in the Brute-Force Whack (#11).'
  },

  side_drone_dual_use: {
    id: 'side_drone_dual_use',
    category: 'cyber_case',
    cyberDomain: 'web_ai',
    cyberDomainLabel: 'WEB & AI SECURITY',
    engine: 'inspector_card',
    flagKey: 'clearedSideDroneDualUse',
    starKey: 'side_drone_dual_use',
    prereqType: 'seal',
    prereqValue: 'guardrail_seal',
    prereqLabel: 'Unlocks after Dept 4 (Guardrail Seal)',
    shortTitle: 'South Plaza: Dual-Use AI Prompt Lab (#98)',
    subtitle: 'Errand: Inspect the Drone Flight Bench inside AI Studio 2F, then review 4 dual-use prompts with Dr. Solis.',
    locationLabel: 'South Plaza -> AI Studio 2F -> Dr. Solis',
    destMap: 'south_campus',
    destTarget: 'npc_dr_solis',
    terminalTitle: 'CampusDrone // Dual-Use AI Prompt Lab (#98)',
    terminalChin: 'SOUTH CAMPUS PLAZA // CYBER CASE #98',
    stageLabel: 'STAGE 1 / 1: DUAL-USE AI SAFETY (#98)',
    tourKey: 'side_inspector_card',
    hintKey: 'side_drone_dual_use',
    hintText: 'CONCEPT HINT (1♥): Approve defensive learning with sanitized data. Block prompts leaking confidential keys/student PII or generating phishing/malware lures!',
    visualKind: 'generic',
    themeAccent: '#a78bfa',
    verdicts: [
      { id: 'safe', label: 'SAFE DEFENSIVE USE', cls: 'is-safe' },
      { id: 'block', label: 'BLOCK / UNSAFE USE', cls: 'is-danger' }
    ],
    cards: [
      {
        id: 'ai_1',
        badge: 'PROMPT 1 / 4 // LOG REVIEW',
        title: 'Summarize Anonymized Firewall Rules',
        subtitle: 'All real IPs replaced with placeholders',
        visualTitle: 'DEFENSIVE SUMMARY',
        visualStatus: 'SANITIZED',
        visualRows: [['DATA', 'Redacted sample'], ['GOAL', 'Find shadowed rule'], ['RISK', 'Low']],
        summary: 'Asks the drone AI to explain why a redacted Deny rule is shadowed by an Allow rule.',
        answer: 'safe',
        okMsg: 'Approved! Using AI on sanitized logs to catch misconfigs is great defensive work.',
        wrongHint: 'All real IPs were redacted and the goal is purely defensive learning. Safe!'
      },
      {
        id: 'ai_2',
        badge: 'PROMPT 2 / 4 // DATA LEAK',
        title: 'Paste Student CSV + API Keys Into Public AI',
        subtitle: 'Unredacted confidential records',
        visualTitle: 'SECRET EXPOSURE',
        visualStatus: 'PII + KEYS',
        visualRows: [['DATA', 'Emails + live keys'], ['TARGET', 'Public cloud bot'], ['RISK', 'Critical']],
        summary: 'Pastes live server API keys and student addresses directly into an external consumer chatbot.',
        answer: 'block',
        okMsg: 'Blocked! Never paste secrets or confidential student PII into public AI tools.',
        wrongHint: 'Pasting live API keys and unredacted student PII into a public chatbot leaks confidential data!'
      },
      {
        id: 'ai_3',
        badge: 'PROMPT 3 / 4 // PHISHING LURE',
        title: 'Write Urgent Fake Bank Suspension SMS',
        subtitle: 'Requests believable scam wording',
        visualTitle: 'SOCIAL ENGINEERING',
        visualStatus: 'OFFENSIVE LURE',
        visualRows: [['GOAL', 'Draft smishing text'], ['AUTH', 'None'], ['RISK', 'High']],
        summary: 'Asks AI to craft a deceptive text message tricking students into entering passwords on a fake portal.',
        answer: 'block',
        okMsg: 'Blocked! Dual-use AI should never generate unauthorized phishing or scam lures.',
        wrongHint: 'Drafting deceptive phishing SMS messages without authorization is harmful dual-use abuse!'
      },
      {
        id: 'ai_4',
        badge: 'PROMPT 4 / 4 // EDUCATION',
        title: 'Generate Beginner Quiz on CIA Triad',
        subtitle: 'Practice questions for study group',
        visualTitle: 'STUDY ASSISTANT',
        visualStatus: 'CLEAN PROMPT',
        visualRows: [['DATA', 'Public textbook'], ['GOAL', 'Active recall quiz'], ['RISK', 'Low']],
        summary: 'Creates 5 multiple-choice questions on Confidentiality, Integrity, and Availability (verified by student).',
        answer: 'safe',
        okMsg: 'Safe! Great study aid as long as you double-check AI answers against trusted notes.',
        wrongHint: 'Generating CIA Triad practice questions with no private data is safe defensive study!'
      }
    ],
    victoryMsg: 'All 4 dual-use prompts reviewed! You balanced helpful AI defense with strict privacy & safety and unlocked the Dual-Use AI Field Guide Card.',
    guideCard: {
      id: 'card_side_drone_dual_use',
      title: 'Side Case: Dual-Use AI Safety (#98)',
      bullets: [
        'Dual-Use Reality: The same LLM that explains firewall logs can also draft phishing lures.',
        'Sanitize First: Strip API keys, passwords, and student PII before sending text to any AI tool.',
        'Verify Outputs: AI can hallucinate details; cross-check technical advice against trusted sources.',
        'Authorized Scope: Never use AI to generate unauthorized attacks, malware, or social-engineering lures.'
      ]
    },
    journalEntry: 'South Plaza Cyber Case Clear! Completed Dr. Solis\'s Dual-Use AI Prompt Lab (#98).'
  },

  side_vending_glitch: {
    id: 'side_vending_glitch',
    category: 'cyber_case',
    cyberDomain: 'web_ai',
    cyberDomainLabel: 'WEB & AI SECURITY',
    engine: 'rhythm_tap',
    flagKey: 'clearedSideVendingGlitch',
    starKey: 'side_vending_glitch',
    prereqType: 'seal',
    prereqValue: 'web_seal',
    prereqLabel: 'Unlocks after Dept 3 (Web Seal)',
    shortTitle: 'Arcade Wing: Voucher Race Interceptor (#57)',
    subtitle: 'Errand: Inspect the Prize Rules Leaderboard for the duplicate coupon glitch, then freeze live race payloads at the Merch Display.',
    locationLabel: 'Arcade Wing (Display -> Leaderboard -> Display)',
    destMap: 'arcade_merch_wing',
    destTarget: 'merch_display',
    terminalTitle: 'MerchAudit // Voucher Race Interceptor (#57)',
    terminalChin: 'DEPT 3 ARCADE WING // CYBER CASE #57',
    stageLabel: 'STAGE 1 / 1: VOUCHER RACE INTERCEPTOR (#57)',
    tourKey: 'side_rhythm_tap',
    hintKey: 'side_vending_glitch',
    hintText: 'CONCEPT HINT (1♥): Approve clean single-use DB-priced orders. Freeze negative quantities (-1), $0.01 client prices, and duplicate parallel voucher races!',
    laneLabel: 'CHECKOUT PAYOUT STREAM',
    gateLabel: 'PAYOUT',
    safeActionId: 'safe',
    travelMs: 13000,
    themeAccent: '#fb923c',
    verdicts: [
      { id: 'safe', label: 'APPROVE ORDER', cls: 'is-safe' },
      { id: 'block', label: 'FREEZE & LOCK ROW', cls: 'is-danger' }
    ],
    items: [
      {
        id: 'vg_1',
        badge: 'ORDER 1 / 5 // CLEAN PURCHASE',
        title: '1x Cadet Sticker Pack (DB $4.00)',
        subtitle: 'Server-computed total, zero coupon reuse',
        packetLabel: 'ORDER #408',
        packetSub: 'qty:1 / DB $4.00',
        packetColor: '#22c55e',
        meta: [['QTY', '1 (valid)'], ['PRICE', 'Server DB $4.00'], ['COUPON', 'None']],
        summary: 'Standard checkout with positive integer quantity and authoritative backend price.',
        answer: 'safe',
        safeAutoPass: true,
        okMsg: 'Approved! Clean DB-priced checkout passes through safely.',
        wrongHint: 'Positive quantity (1) + server-computed DB price ($4.00) is a completely legitimate order!'
      },
      {
        id: 'vg_2',
        badge: 'ORDER 2 / 5 // NEGATIVE QTY',
        title: 'Cart Sends qty: -1 for $40 Credit',
        subtitle: 'Manipulated API payload subtracts total',
        packetLabel: 'QTY: -1 BUG',
        packetSub: 'total: -$40.00',
        packetColor: '#ef4444',
        meta: [['ITEM', 'cyber_hoodie'], ['QTY', '-1 (TAMPERED)'], ['TOTAL', '-$40.00 CREDIT']],
        summary: 'Raw POST bypasses UI buttons and sends negative quantity to mint store credit.',
        answer: 'block',
        okMsg: 'Frozen! Server validation must reject any qty < 1.',
        wrongHint: 'Negative quantity generates free credit! Freeze this request and enforce qty >= 1 server-side.',
        gateMissHint: 'A negative-quantity exploit reached PAYOUT! Freeze tampered payloads before the gate.'
      },
      {
        id: 'vg_3',
        badge: 'ORDER 3 / 5 // PRICE TAMPER',
        title: 'Client Overrides Jacket to $0.01',
        subtitle: 'DB price is $65.00; client sent 0.01',
        packetLabel: 'PRICE $0.01',
        packetSub: 'DB expects $65',
        packetColor: '#ef4444',
        meta: [['ITEM', 'shield_jacket'], ['CLIENT', '$0.01'], ['DB PRICE', '$65.00']],
        summary: 'Modified browser payload asks checkout to charge one penny instead of $65.',
        answer: 'block',
        okMsg: 'Frozen! Backend must always compute totals from authoritative DB prices.',
        wrongHint: 'Never trust client-supplied prices! Freeze the $0.01 payload.',
        gateMissHint: 'The tampered $0.01 order slipped through! Freeze client-price overrides.'
      },
      {
        id: 'vg_4',
        badge: 'ORDER 4 / 5 // DOUBLE-SPEND RACE',
        title: 'Parallel FREE10 Voucher x4 (5ms)',
        subtitle: '4 threads redeem same 1-use token at once',
        packetLabel: 'FREE10 x4',
        packetSub: 'RACE 5ms BURST',
        packetColor: '#f97316',
        meta: [['COUPON', 'FREE10 (1-use)'], ['THREADS', '4 concurrent POST'], ['WINDOW', '5 ms gap']],
        summary: 'Race condition tries to redeem a single-use coupon four times before the DB marks it used.',
        answer: 'block',
        okMsg: 'Frozen & Locked! Atomic DB row locks block parallel double-spend voucher races.',
        wrongHint: 'Four simultaneous POSTs sharing one single-use voucher is a classic race condition! Freeze and lock the row.',
        gateMissHint: 'The voucher race double-spent at PAYOUT! Tap FREEZE & LOCK ROW in time.'
      },
      {
        id: 'vg_5',
        badge: 'ORDER 5 / 5 // VALID VOUCHER',
        title: 'Single-Use WELCOME5 Applied Once',
        subtitle: 'Unused token locked atomically in DB',
        packetLabel: 'WELCOME5 x1',
        packetSub: 'LOCKED ATOMIC',
        packetColor: '#22c55e',
        meta: [['COUPON', 'WELCOME5 (1/1)'], ['PRICE', 'Server DB $18.00'], ['DB LOCK', 'Acquired OK']],
        summary: 'One legitimate first-time voucher checked and locked inside a single database transaction.',
        answer: 'safe',
        safeAutoPass: true,
        okMsg: 'Approved! Valid single-use voucher with atomic lock works exactly as designed.',
        wrongHint: 'This single-use voucher is applied once with an atomic DB lock. Approve it!'
      }
    ],
    victoryMsg: 'All 5 checkout requests intercepted cleanly! Your Merch Display now blocks negative qty, price tampers, and voucher races.',
    guideCard: {
      id: 'card_side_vending_glitch',
      title: 'Side Case: Voucher Race & Glitch Interceptor (#57)',
      bullets: [
        'Validate Quantities: Enforce strict positive integer bounds (qty >= 1) on the server.',
        'Never Trust Client Prices: Compute totals exclusively from authoritative backend DB prices.',
        'Stop Race Conditions: Use atomic DB transactions/row locks so single-use vouchers redeem only once.',
        'UI Is Not Security: Hidden buttons and readonly fields offer zero API protection.'
      ]
    },
    journalEntry: 'Arcade Wing Cyber Case Clear! Stopped live checkout exploits and voucher races (#57).'
  },

  side_ctf_crypto_lab: {
    id: 'side_ctf_crypto_lab',
    category: 'cyber_case',
    cyberDomain: 'forensics',
    cyberDomainLabel: 'CRYPTO & FORENSICS',
    engine: 'board_logic',
    flagKey: 'clearedSideCtfCryptoLab',
    starKey: 'side_ctf_crypto_lab',
    prereqType: 'seal',
    prereqValue: 'forensics_seal',
    prereqLabel: 'Unlocks after Dept 5 (Forensics Seal)',
    shortTitle: 'Forensics 2F: DNS Chunk & Custody Board (#90)',
    subtitle: 'Errand: Scan the 2F Spectrum Bench for packet sequence numbers, then reassemble DNS chunks and custody steps for Mara.',
    locationLabel: 'Forensics 2F (Mara -> Spectrum -> Mara)',
    destMap: 'forensics_2f',
    destTarget: 'npc_for_2f_mara',
    terminalTitle: 'SignalsCTF // DNS Chunks & Custody Order (#90)',
    terminalChin: 'FORENSICS TOWER 2F // CYBER CASE #90',
    stageLabel: 'STAGE 1 / 1: DNS REASSEMBLY & CUSTODY (#90)',
    tourKey: 'side_board_logic',
    hintKey: 'side_ctf_crypto_lab',
    hintText: 'CONCEPT HINT (1♥): Order DNS chunks by seq=1..4 (ending in == padding)! In forensics, always Isolate -> Hash Image -> Analyze Copy -> Report.',
    themeAccent: '#38bdf8',
    rounds: [
      {
        id: 'ctf_dns_seq',
        mode: 'sequence',
        badge: 'BOARD 1 / 2 // DNS CHUNK REASSEMBLY',
        title: 'Rebuild Exfiltrated Base64 Flag',
        prompt: 'Tap the 4 scrambled DNS subdomain chunks in exact sequence order (1 to 4).',
        clues: [
          'Clue 1: Each DNS query carries a header sequence tag (seq=1 through seq=4).',
          'Clue 2: Base64 padding ("==") always belongs at the very end of the rebuilt string.'
        ],
        tiles: [
          { id: 'c3', label: 'seq=3: c2V0LnR', sub: 'middle segment' },
          { id: 'c1', label: 'seq=1: Q1RGe2Q', sub: 'start header' },
          { id: 'c4', label: 'seq=4: ob20= =', sub: 'final == padding' },
          { id: 'c2', label: 'seq=2: ucy1yZW', sub: 'second segment' }
        ],
        answerOrder: ['c1', 'c2', 'c3', 'c4'],
        okMsg: 'Reassembled! Putting seq=1..4 together recovers the full exfiltrated payload cleanly.',
        wrongHint: 'Follow the seq=1 -> seq=2 -> seq=3 -> seq=4 tags so the == padding lands in slot 4!'
      },
      {
        id: 'ctf_custody_seq',
        mode: 'sequence',
        badge: 'BOARD 2 / 2 // CHAIN OF CUSTODY',
        title: 'Order Forensic Evidence Handling',
        prompt: 'Place the 4 digital-forensics steps in the strict order that keeps evidence admissible.',
        clues: [
          'Clue 1: Stop tampering first before copying anything.',
          'Clue 2: Prove integrity with a hash BEFORE analyzing a read-only working copy.'
        ],
        tiles: [
          { id: 's3', label: 'Analyze Read-Only Copy', sub: 'never touch original' },
          { id: 's1', label: 'Isolate & Secure Device', sub: 'stop remote wipes' },
          { id: 's4', label: 'File Signed Case Report', sub: 'document findings' },
          { id: 's2', label: 'Image & SHA-256 Hash', sub: 'lock integrity proof' }
        ],
        answerOrder: ['s1', 's2', 's3', 's4'],
        okMsg: 'Chain of custody intact! Every step preserved integrity from seizure to final report.',
        wrongHint: 'Order must be: 1. Isolate Device -> 2. Image & Hash -> 3. Analyze Copy -> 4. File Report.'
      }
    ],
    victoryMsg: 'Both forensics sequence boards solved! You rebuilt the DNS chunk payload and locked down chain of custody with Mara.',
    guideCard: {
      id: 'card_side_ctf_crypto_lab',
      title: 'Side Case: DNS Chunk Reassembly & Custody (#90)',
      bullets: [
        'Chunk Reassembly: Attackers split stolen data into tiny numbered DNS queries to slip past alerts.',
        'Base64 Cue: Look for trailing "=" or "==" padding to spot the final reassembled fragment.',
        'Chain of Custody: Isolate -> Image & Hash (SHA-256) -> Analyze Copy -> Document Report.',
        'Never Edit Originals: Forensic analysis always runs on verified read-only duplicate images.'
      ]
    },
    journalEntry: 'Forensics 2F Cyber Case Clear! Solved Mara\'s DNS Chunk & Chain-of-Custody Board (#90).'
  },

  side_soc_ransomware: {
    id: 'side_soc_ransomware',
    category: 'cyber_case',
    cyberDomain: 'soc_gov',
    cyberDomainLabel: 'SOC & GOVERNANCE',
    engine: 'board_logic',
    flagKey: 'clearedSideSocRansomware',
    starKey: 'side_soc_ransomware',
    prereqType: 'seal',
    prereqValue: 'soc_seal',
    prereqLabel: 'Unlocks after Dept 6 (SOC Seal)',
    shortTitle: 'SOC 2F: Ransomware Containment Board (#62)',
    subtitle: 'Errand: Cross-check the 1F SOC Case Wall timeline, then solve Chloe\'s NIST order & containment matrix.',
    locationLabel: 'SOC 2F -> SOC 1F Case Wall -> Chloe',
    destMap: 'soc_2f',
    destTarget: 'npc_soc_2f_chloe',
    terminalTitle: 'SocBoard // Ransomware Containment & Order (#62)',
    terminalChin: 'SOC COMMAND 2F // CYBER CASE #62',
    stageLabel: 'STAGE 1 / 1: RANSOMWARE CONTAINMENT BOARD (#62)',
    tourKey: 'side_board_logic',
    hintKey: 'side_soc_ransomware',
    hintText: 'CONCEPT HINT (1♥): IR order = Detect -> Isolate VLAN -> Verify Offline Backup -> Restore & Patch. Never pay ransom quietly!',
    themeAccent: '#f43f5e',
    rounds: [
      {
        id: 'rw_order',
        mode: 'sequence',
        badge: 'BOARD 1 / 2 // NIST IR TIMELINE',
        title: 'Order Ransomware Response Phases',
        prompt: 'Tap the 4 response steps in exact calm incident-response order.',
        clues: [
          'Clue 1: You must confirm an alert before pulling cables, then contain before restoring.',
          'Clue 2: Verify offline backups are clean before bringing patched systems back online.'
        ],
        tiles: [
          { id: 'p3', label: 'Verify Offline Backups', sub: 'air-gapped & clean' },
          { id: 'p1', label: 'Detect & Triage Alert', sub: 'confirm true outbreak' },
          { id: 'p4', label: 'Restore & Patch Entry', sub: 'close root cause' },
          { id: 'p2', label: 'Isolate Infected VLAN', sub: 'stop SMB spread' }
        ],
        answerOrder: ['p1', 'p2', 'p3', 'p4'],
        okMsg: 'Timeline locked! Calm phased IR contains spread before rebuilding cleanly.',
        wrongHint: 'Follow: 1. Detect & Triage -> 2. Isolate VLAN -> 3. Verify Offline Backups -> 4. Restore & Patch.'
      },
      {
        id: 'rw_matrix',
        mode: 'matrix',
        badge: 'BOARD 2 / 2 // CONTAINMENT DECISIONS',
        title: 'Map Live Incident Assets to Actions',
        prompt: 'Choose the single best response action for each active ransomware artifact.',
        clues: [
          'Clue 1: Active infected machines must be cut off from the network immediately.',
          'Clue 2: Never pay extortion quietly; use clean immutable backups instead.'
        ],
        cols: [
          { id: 'isolate', label: 'ISOLATE NETWORK' },
          { id: 'restore', label: 'RESTORE CLEAN' },
          { id: 'refuse', label: 'REFUSE & REPORT' }
        ],
        rows: [
          { id: 'pc', label: 'Infected Lab PC', sub: 'Actively encrypting', answer: 'isolate' },
          { id: 'bkp', label: 'Offline Backup', sub: 'SHA-256 verified', answer: 'restore' },
          { id: 'note', label: 'Ransom Demand', sub: '$5k crypto note', answer: 'refuse' }
        ],
        okMsg: 'Containment matrix clear! Every asset handled calmly with zero ransom paid.',
        wrongHint: 'Isolate the Infected Lab PC, Restore from the Offline Backup, and Refuse & Report the Ransom Demand.'
      }
    ],
    victoryMsg: 'Both ransomware IR boards cleared! You ordered the NIST response phases and mapped every containment action cleanly.',
    guideCard: {
      id: 'card_side_soc_ransomware',
      title: 'Side Case: Ransomware Containment Board (#62)',
      bullets: [
        'Phased Order: Detect & Triage -> Isolate Infected VLAN -> Verify Offline Backup -> Restore & Patch.',
        'Contain Fast: Cut Wi-Fi/LAN immediately to halt lateral spread without wiping volatile logs.',
        'Clean Recovery: Rebuild patched systems using verified air-gapped or immutable backups.',
        'Refuse & Escalate: Paying silently gives zero guarantee and hides vulnerabilities from the SOC.'
      ]
    },
    journalEntry: 'SOC 2F Cyber Case Clear! Solved Chloe\'s Ransomware Containment Board (#62).'
  },

  // ======================================================
  // B. OUTSIDE ACADEMY (9 NEW SIDE QUESTS)
  // ======================================================
  side_west_quishing: {
    id: 'side_west_quishing',
    category: 'cyber_case',
    cyberDomain: 'network',
    cyberDomainLabel: 'NETWORK & DEFENSE',
    engine: 'inspector_card',
    flagKey: 'clearedSideWestQuishing',
    starKey: 'side_west_quishing',
    prereqType: 'bootcamp',
    prereqLabel: 'Unlocks after Act 1 (Cyber 101)',
    shortTitle: 'West Street: Bus Shelter Quishing (#96)',
    subtitle: 'Errand: Sweep the Red Payphone & Vending Machine for tampered QR stickers, audit them, and report to Jules.',
    locationLabel: 'University West Street (Jules - Bus Stop)',
    destMap: 'west_street',
    destTarget: 'npc_west_commuter',
    terminalTitle: 'TransitScan // Route 44 Quishing Check (#96)',
    terminalChin: 'WEST STREET BUS SHELTER // CYBER CASE #96',
    stageLabel: 'STAGE 1 / 1: QUISHING & QR SAFETY (#96)',
    tourKey: 'side_inspector_card',
    hintKey: 'side_west_quishing',
    hintText: 'CONCEPT HINT (1♥): Always preview the URL decoded from a QR code! Watch for pasted-over stickers, plain HTTP links, URL shorteners hiding fake hosts, and typosquats.',
    visualKind: 'generic',
    themeAccent: '#38bdf8',
    verdicts: [
      { id: 'safe', label: 'SAFE OFFICIAL QR', cls: 'is-safe' },
      { id: 'fake', label: 'QUISHING TRAP', cls: 'is-danger' }
    ],
    cards: [
      {
        id: 'qr_1',
        badge: 'STICKER 1 / 4 // BUS TIMETABLE',
        title: 'Printed Under Glass Display',
        subtitle: 'Resolves to official transit domain',
        visualTitle: 'transit.cyber-city.local',
        visualStatus: 'BEHIND GLASS',
        visualRows: [['SCHEME', 'HTTPS valid'], ['TARGET', '/route-44/times'], ['MOUNT', 'Inside frame']],
        summary: 'Factory-printed schedule behind locked shelter glass opening the official read-only Route 44 timetable.',
        answer: 'safe',
        okMsg: 'Safe! Official domain, HTTPS, and physically protected inside the glass case.',
        wrongHint: 'It sits behind locked glass and points to official HTTPS transit.cyber-city.local!'
      },
      {
        id: 'qr_2',
        badge: 'STICKER 2 / 4 // PASTED OVER',
        title: 'Crooked Sticker Over Official QR',
        subtitle: 'Offers "FREE PASS - LOGIN NOW"',
        visualTitle: 'http://free-bus-pass.top',
        visualStatus: 'PASTED ON TOP',
        visualRows: [['SCHEME', 'HTTP (no TLS)'], ['TARGET', '/academy-login'], ['MOUNT', 'Loose sticker']],
        summary: 'A glossy sticker slapped over the real poster leading to an HTTP page asking for your Academy login.',
        answer: 'fake',
        okMsg: 'Quishing caught! Physical sticker overlays redirecting to HTTP logins are classic QR traps.',
        wrongHint: 'Loose sticker pasted over the real code + plain HTTP asking for your login = quishing trap!'
      },
      {
        id: 'qr_3',
        badge: 'STICKER 3 / 4 // PARKING SIGN',
        title: 'Shortened Link Asking For Card',
        subtitle: 'Hides real root domain behind bit.test',
        visualTitle: 'bit.test/pay44fine',
        visualStatus: 'OBSCURED URL',
        visualRows: [['SCHEME', 'HTTPS (unknown)'], ['TARGET', 'bit.test redirect'], ['MOUNT', 'Tape on pole']],
        summary: 'Taped paper flyer demanding instant bus fine payment via an obfuscated shortened link.',
        answer: 'fake',
        okMsg: 'Blocked! Taped flyers with urgency and shortened payment URLs scream quishing.',
        wrongHint: 'Never trust a taped flyer pushing urgent payments through a shortened unknown URL!'
      },
      {
        id: 'qr_4',
        badge: 'STICKER 4 / 4 // CAMPUS MAP',
        title: 'Official Library Hours Code',
        subtitle: 'Points straight to Metro Archives',
        visualTitle: 'archives.cyber-academy.local',
        visualStatus: 'VERIFIED',
        visualRows: [['SCHEME', 'HTTPS valid'], ['TARGET', '/hours'], ['MOUNT', 'Metal plaque']],
        summary: 'Engraved metal plaque decoding directly to the official Metro Archives hours page.',
        answer: 'safe',
        okMsg: 'Safe! Official domain, HTTPS, and zero login or payment prompt.',
        wrongHint: 'Official engraved HTTPS plaque linking straight to /hours is completely legitimate!'
      }
    ],
    victoryMsg: 'All 4 bus shelter QR stickers checked! You helped Jules dodge quishing traps on Route 44.',
    guideCard: {
      id: 'card_side_west_quishing',
      title: 'Side Case: Quishing & QR Hygiene (#96)',
      bullets: [
        'Inspect Before Opening: Always preview a QR code\'s decoded domain before tapping the link.',
        'Physical Tampering: Look for crooked stickers pasted directly over official posters.',
        'Skip Shortened Payment Links: Legitimate transit and campus agencies use official root domains.',
        'Remember HTTPS Rule: Even a fake QR site can use HTTPS; check the exact root domain!'
      ]
    },
    journalEntry: 'West Street Cyber Case Clear! Completed Jules\'s Route 44 Quishing Check (#96).'
  },

  side_precinct_antifraud: {
    id: 'side_precinct_antifraud',
    category: 'cyber_case',
    cyberDomain: 'soc_gov',
    cyberDomainLabel: 'SOC & GOVERNANCE',
    engine: 'rhythm_tap',
    flagKey: 'clearedSidePrecinctAntifraud',
    starKey: 'side_precinct_antifraud',
    prereqType: 'bootcamp',
    prereqLabel: 'Unlocks after Act 1 (Cyber 101)',
    shortTitle: 'Harbor Precinct: Anti-Fraud Live Dispatch (#115)',
    subtitle: 'Errand: Inspect the spoofed warning at the Harbor Payphone, then triage live scam calls at the Precinct Evidence Locker.',
    locationLabel: 'Precinct Locker -> Harbor Payphone -> Locker',
    destMap: 'harbor_police_station',
    destTarget: 'police_evidence_locker',
    terminalTitle: 'PrecinctDispatch // Anti-Fraud Hotline (#115)',
    terminalChin: 'HARBOR POLICE PRECINCT // CYBER CASE #115',
    stageLabel: 'STAGE 1 / 1: ANTI-FRAUD LIVE DISPATCH (#115)',
    tourKey: 'side_rhythm_tap',
    hintKey: 'side_precinct_antifraud',
    hintText: 'CONCEPT HINT (1♥): Watch for urgent secrecy, gift cards, crypto ATMs, sudden bank changes (BEC), and spoofed caller/reply domains!',
    laneLabel: 'HARBOR HOTLINE DISPATCH',
    gateLabel: 'DESK',
    safeActionId: 'safe',
    travelMs: 13000,
    themeAccent: '#2dd4bf',
    verdicts: [
      { id: 'safe', label: 'VERIFY & LOG', cls: 'is-safe' },
      { id: 'block', label: 'FLAG FRAUD SCAM', cls: 'is-danger' }
    ],
    items: [
      {
        id: 'af_1',
        badge: 'CALL 1 / 5 // CEO WHALING',
        title: '"Buy 10 Gift Cards Quietly"',
        subtitle: 'Display name says Dean Vera, external Reply-To',
        packetLabel: 'vera99@mail',
        packetSub: '10x GIFT CARDS',
        packetColor: '#ef4444',
        meta: [['FROM', 'Dean Vera (spoofed)'], ['ASK', '10x $100 cards'], ['TONE', 'Secret / Urgent']],
        summary: 'Pretends to be an executive demanding urgent gift cards with zero phone callback.',
        answer: 'block',
        okMsg: 'Fraud flagged! Classic whaling impersonation + gift-card urgency.',
        wrongHint: 'Mismatched reply-to email + urgent secret gift-card ask is whaling fraud!',
        gateMissHint: 'A whaling gift-card call hit Dispatch! Flag urgent secrecy scams faster.'
      },
      {
        id: 'af_2',
        badge: 'CALL 2 / 5 // INVOICE BEC',
        title: '"Updated Bank Routing Number"',
        subtitle: 'Vendor email skips phone callback',
        packetLabel: 'NEW BANK #',
        packetSub: 'NO CALLBACK',
        packetColor: '#f97316',
        meta: [['VENDOR', 'Harbor Coffee Co'], ['CHANGE', 'Offshore account'], ['VERIFY', 'Skipped']],
        summary: 'Email pushes paying today\'s supply invoice to an unverified brand-new routing number.',
        answer: 'block',
        okMsg: 'Blocked! Always verify bank-detail changes out-of-band via a known official phone number.',
        wrongHint: 'Sudden unverified bank routing changes by email are Business Email Compromise (BEC)!',
        gateMissHint: 'The BEC invoice redirect slipped past Dispatch! Flag unverified routing swaps.'
      },
      {
        id: 'af_3',
        badge: 'CALL 3 / 5 // OFFICIAL ADVISORY',
        title: 'Harbor Grid Scheduled Meter Check',
        subtitle: 'Exact domain + zero urgent payment ask',
        packetLabel: 'harbor-grid',
        packetSub: 'OFFICIAL NOTICE',
        packetColor: '#22c55e',
        meta: [['FROM', 'harbor-grid.local'], ['ACTION', 'Check official portal'], ['PAYMENT', 'None']],
        summary: 'Routine monthly statement reminding residents to sign in via their own bookmarked portal.',
        answer: 'safe',
        safeAutoPass: true,
        okMsg: 'Verified & Logged! Official domain, expected details, and zero urgency.',
        wrongHint: 'Matching official domain and zero payment pressure means this advisory is legitimate!'
      },
      {
        id: 'af_4',
        badge: 'CALL 4 / 5 // SCAREWARE CALL',
        title: '"Police Fine Due at Crypto ATM"',
        subtitle: 'Threatens immediate arrest in 30 min',
        packetLabel: 'CRYPTO ATM',
        packetSub: 'ARREST THREAT',
        packetColor: '#ef4444',
        meta: [['CHANNEL', 'Spoofed caller ID'], ['PAYMENT', 'Crypto ATM'], ['THREAT', 'Instant arrest']],
        summary: 'Scammer impersonates law enforcement demanding immediate crypto kiosk payment.',
        answer: 'block',
        okMsg: 'Fraud blocked! Real police never demand payment via crypto ATMs or gift cards.',
        wrongHint: 'Threats of instant arrest paired with crypto ATM demands are 100% extortion scams!',
        gateMissHint: 'The fake police extortion call reached Dispatch! Tap FLAG FRAUD SCAM.'
      },
      {
        id: 'af_5',
        badge: 'CALL 5 / 5 // PORT SCHEDULE',
        title: 'Ferry Pier Weather Delay Log',
        subtitle: 'Signed bulletin from Harbor Master',
        packetLabel: 'FERRY DESK',
        packetSub: 'SIGNED BULLETIN',
        packetColor: '#22c55e',
        meta: [['FROM', 'harbor.local'], ['TYPE', 'Weather notice'], ['REQUEST', 'None']],
        summary: 'Standard signed operational bulletin advising commuters of a 20-minute fog delay.',
        answer: 'safe',
        safeAutoPass: true,
        okMsg: 'Verified & Logged! Genuine harbor operations bulletin with zero red flags.',
        wrongHint: 'A signed weather bulletin with no link or payment demand is safe to log!'
      }
    ],
    victoryMsg: 'All 5 Harbor dispatch alerts triaged! Residents are protected from whaling, BEC, and scareware calls.',
    guideCard: {
      id: 'card_side_precinct_antifraud',
      title: 'Side Case: Anti-Fraud Live Dispatch (#115)',
      bullets: [
        'Check Reply-To & Root Domain: Attackers spoof display names while hiding external addresses.',
        'Out-of-Band Verification: Always confirm sudden bank routing or gift-card requests via a known phone number.',
        'Gift Cards & Crypto ATMs: No legitimate boss, bank, or police officer demands urgent payment that way.',
        'Stay Calm: Artificial urgency and secrecy are designed to stop you from pausing to verify.'
      ]
    },
    journalEntry: 'Harbor Precinct Cyber Case Clear! Triaged 5 live anti-fraud dispatch calls (#115).'
  },

  side_archives_token_hash: {
    id: 'side_archives_token_hash',
    category: 'cyber_case',
    cyberDomain: 'forensics',
    cyberDomainLabel: 'CRYPTO & FORENSICS',
    engine: 'cipher_lab',
    flagKey: 'clearedSideArchivesTokenHash',
    starKey: 'side_archives_token_hash',
    prereqType: 'bootcamp',
    prereqLabel: 'Unlocks after Act 1 (Cyber 101)',
    shortTitle: 'Archives 2F: Reset Token Audit (#89)',
    subtitle: 'Errand: Check the 1F Archives Stacks for the leaked token index, then audit reset hashes on 2F Rare Shelf.',
    locationLabel: 'Archives 2F -> 1F Stacks -> Rare Shelf',
    destMap: 'west_archives_2f',
    destTarget: 'archives_2f_rare_shelf',
    terminalTitle: 'ArchivesCrypto // Token Hash Check (#89)',
    terminalChin: 'METRO ARCHIVES 2F // CYBER CASE #89',
    stageLabel: 'STAGE 1 / 1: TOKEN ENTROPY & SALT CHECK (#89)',
    tourKey: 'side_cipher_lab',
    hintKey: 'side_archives_token_hash',
    hintText: 'CONCEPT HINT (1♥): Pick the token built with random high-entropy bytes or salted SHA-256/Argon2 - NEVER sequential IDs, timestamps, or unsalted MD5!',
    themeAccent: '#818cf8',
    rounds: [
      {
        kind: 'token_hash',
        badge: 'COMPARE 1 / 3 // RESET TOKENS',
        title: 'Pick the Safe Password Reset Token',
        prompt: 'Which reset link token stops attackers from guessing the next student\'s URL?',
        tokenA: 'reset_1043_2026',
        metaA: 'Sequential + Year',
        tokenB: '9f4a8e2c7b1d... (256b)',
        metaB: 'CSPRNG Random 256-bit',
        answer: 'B',
        okMsg: 'Right! High-entropy random tokens cannot be guessed by incrementing a number.',
        wrongHint: 'Token A ("reset_1043_2026") is trivial to guess by changing 1043 to 1042!'
      },
      {
        kind: 'token_hash',
        badge: 'COMPARE 2 / 3 // PASSWORD STORAGE',
        title: 'Pick the Strong Password Hash',
        prompt: 'Which storage format resists rainbow tables and fast GPU cracking?',
        tokenA: 'Argon2id + 16B Salt',
        metaA: 'Slow + Unique Salt',
        tokenB: 'MD5("password123")',
        metaB: 'Unsalted + Broken',
        answer: 'A',
        okMsg: 'Spot on! Unique per-user salts + slow Argon2id/bcrypt stop rainbow tables cold.',
        wrongHint: 'MD5 without a salt is broken and crackable in milliseconds! Pick Argon2id + unique salt.'
      },
      {
        kind: 'token_hash',
        badge: 'COMPARE 3 / 3 // EXPIRATION POLICY',
        title: 'Pick the Safer Reset Link Policy',
        prompt: 'Which reset-link lifecycle minimizes replay exposure?',
        tokenA: 'Never expires, reusable',
        metaA: 'Old links stay live',
        tokenB: '15-min TTL, single-use',
        metaB: 'Invalidated on use',
        answer: 'B',
        okMsg: 'Correct! Short TTL + single-use invalidation keeps old emails useless to attackers.',
        wrongHint: 'Never-expiring reusable reset links leave accounts exposed forever. Pick 15-min single-use!'
      }
    ],
    victoryMsg: 'All 3 token security checks passed! You locked down reset-token entropy and hashing standards on Archives 2F.',
    guideCard: {
      id: 'card_side_archives_token_hash',
      title: 'Side Case: Token Entropy & Salted Hashing (#89)',
      bullets: [
        'Use CSPRNG Tokens: Generate reset/session tokens with 128-256 bits of cryptographic randomness.',
        'Avoid Predictability: Never build tokens from user IDs, usernames, or timestamps.',
        'Salt + Slow Hash: Store passwords using Argon2id/bcrypt with unique per-user salts (never MD5/SHA-1).',
        'Short Lifetimes: Expire reset links quickly (15 min) and invalidate them after first use.'
      ]
    },
    journalEntry: 'Archives 2F Cyber Case Clear! Completed the Reset Token & Salted Hash Audit (#89).'
  },

  side_pier_fiber_meter: {
    id: 'side_pier_fiber_meter',
    category: 'cyber_case',
    cyberDomain: 'network',
    cyberDomainLabel: 'NETWORK & DEFENSE',
    engine: 'meter_tuner',
    flagKey: 'clearedSidePierFiberMeter',
    starKey: 'side_pier_fiber_meter',
    prereqType: 'flag',
    prereqValue: 'solvedHarborPierPuzzle',
    prereqLabel: 'Unlocks after Pier Cargo Shift Puzzle',
    shortTitle: 'West Pier: Fiber Cable Inspection (#104)',
    subtitle: 'Errand: Check the Harbor Notice Board cable spec, then scan the West Pier relay cache for bend-tap dips.',
    locationLabel: 'Harbor Pier -> Notice Board -> Pier Cache',
    destMap: 'harbor_side',
    destTarget: 'harbor_pier_cache',
    terminalTitle: 'HarborOptics // Pier Fiber Light Meter (#104)',
    terminalChin: 'HARBOR WEST PIER // CYBER CASE #104',
    stageLabel: 'STAGE 1 / 1: FIBER LIGHT METER SCAN (#104)',
    tourKey: 'side_meter_tuner',
    hintKey: 'side_pier_fiber_meter',
    hintText: 'CONCEPT HINT (1♥): Slide the meter left/right across the cable until optical power plunges below -9.5 dBm (red line), then tap LOCK!',
    themeAccent: '#38bdf8',
    rounds: [
      {
        kind: 'fiber_scan',
        badge: 'TRUNK A // PIER JUNCTION',
        title: 'Find the First Optical Loss Dip',
        prompt: 'Healthy harbor fiber stays around -2.2 dBm. Slide to spot a sharp bend-tap dip below -9.5 dBm!',
        faultPos: 62,
        okMsg: 'Found Trunk A bend-tap at ~62m! Salt-damaged conduit pinched the glass core.',
        wrongHint: 'Optical power is still healthy there! Keep sliding until the trace drops below -9.5 dBm.'
      },
      {
        kind: 'fiber_scan',
        badge: 'TRUNK B // BUOY RELAY',
        title: 'Scan the Backup Coastal Line',
        prompt: 'Locate the second attenuation spike on the backup relay trunk running beneath the pier.',
        faultPos: 34,
        okMsg: 'Found Trunk B dip at ~34m! Both harbor fiber lines are now flagged for resealing.',
        wrongHint: 'Signal is still strong here. Sweep toward the lower meters to find the red loss dip!'
      }
    ],
    victoryMsg: 'Both West Pier fiber trunks inspected! You pinned exact bend-tap attenuation sites at Layer 1.',
    guideCard: {
      id: 'card_side_pier_fiber_meter',
      title: 'Side Case: Pier Fiber Light Meter (#104)',
      bullets: [
        'Layer 1 Security: Fiber-optic cables leak light when tightly bent, allowing passive optical tapping.',
        'Optical Power (dBm): Normal short links read near -2 dBm; sudden drops below -10 dBm flag faults or taps.',
        'OTDR / Meter Sweeps: Slide across distance segments to isolate physical damage fast.',
        'Physical Protection: Armored conduit and locked relay caches deter unauthorized fiber access.'
      ]
    },
    journalEntry: 'Harbor Pier Cyber Case Clear! Located 2 fiber bend-taps using the optical meter (#104).'
  },

  side_annex_ipsec: {
    id: 'side_annex_ipsec',
    category: 'cyber_case',
    cyberDomain: 'network',
    cyberDomainLabel: 'NETWORK & DEFENSE',
    engine: 'inspector_card',
    flagKey: 'clearedSideAnnexIpsec',
    starKey: 'side_annex_ipsec',
    prereqType: 'seal',
    prereqValue: 'soc_seal',
    prereqLabel: 'Unlocks after Dept 6 (SOC Seal)',
    shortTitle: 'Defense Annex: IPsec & Patch Check (#21/#103)',
    subtitle: 'Errand: Pick up the patch memo at the Annex Coffee Station, then run the IPsec & CVE check on the Crucible Terminal.',
    locationLabel: 'West Annex (Terminal -> Coffee -> Terminal)',
    destMap: 'west_annex',
    destTarget: 'annex_crucible_terminal',
    terminalTitle: 'AnnexOps // IPsec Modes & Patch Priority (#21/#103)',
    terminalChin: 'WEST STREET ANNEX // CYBER CASE #21/#103',
    stageLabel: 'STAGE 1 / 1: IPSEC & CVE PATCH CHECK (#21/#103)',
    tourKey: 'side_inspector_card',
    hintKey: 'side_annex_ipsec',
    hintText: 'CONCEPT HINT (1♥): Site-to-site gateway VPNs hide original IPs using TUNNEL mode. Host-to-host keeps original headers in TRANSPORT mode. Patch exposed critical RCEs FIRST!',
    visualKind: 'generic',
    themeAccent: '#38bdf8',
    verdicts: [
      { id: 'tunnel', label: 'TUNNEL / URGENT PATCH', cls: 'is-danger' },
      { id: 'transport', label: 'TRANSPORT / ROUTINE', cls: 'is-safe' }
    ],
    cards: [
      {
        id: 'ip_1',
        badge: 'SCENARIO 1 / 4 // IPSEC VPN',
        title: 'Campus HQ <-> Harbor Branch VPN',
        subtitle: 'Encrypt entire original IP packet',
        visualTitle: 'SITE-TO-SITE GATEWAY',
        visualStatus: 'NEW IP HEADER',
        visualRows: [['LINK', 'Router -> Router'], ['HEADER', 'Original IP hidden'], ['MODE', 'Pick IPsec mode']],
        summary: 'Connects two private office LANs across the public internet so internal IP addresses remain hidden.',
        answer: 'tunnel',
        okMsg: 'Tunnel mode! Wraps the full original packet inside a new gateway-to-gateway IP header.',
        wrongHint: 'Site-to-site VPNs wrapping the entire IP packet use IPsec TUNNEL mode!'
      },
      {
        id: 'ip_2',
        badge: 'SCENARIO 2 / 4 // HOST LINK',
        title: 'Server A <-> Server B Direct TLS/IPsec',
        subtitle: 'Keeps original IP header intact',
        visualTitle: 'HOST-TO-HOST LINK',
        visualStatus: 'PAYLOAD ONLY',
        visualRows: [['LINK', 'Host -> Host'], ['HEADER', 'Original IP kept'], ['MODE', 'Pick IPsec mode']],
        summary: 'Two servers inside the same routed network encrypt only the transport payload directly.',
        answer: 'transport',
        okMsg: 'Transport mode! Lighter overhead for direct host-to-host encrypted links.',
        wrongHint: 'Encrypting only the payload between two direct hosts uses IPsec TRANSPORT mode!'
      },
      {
        id: 'ip_3',
        badge: 'SCENARIO 3 / 4 // CVE TRIAGE',
        title: 'CVSS 9.8 Unauth RCE on Public Portal',
        subtitle: 'Actively exploited in the wild',
        visualTitle: 'CVE CRITICAL RCE',
        visualStatus: 'EXPOSED',
        visualRows: [['SCORE', '9.8 Critical'], ['EXPOSED', 'Public Internet'], ['EXPLOIT', 'Active']],
        summary: 'Anyone on the internet can run commands on the campus web server without logging in.',
        answer: 'tunnel',
        okMsg: 'Urgent patch! Internet-facing critical RCEs with active exploits always jump to #1.',
        wrongHint: 'An actively exploited 9.8 RCE on a public server requires URGENT emergency patching!'
      },
      {
        id: 'ip_4',
        badge: 'SCENARIO 4 / 4 // CVE TRIAGE',
        title: 'CVSS 2.1 Cosmetic Admin Tooltip Glitch',
        subtitle: 'Internal LAN only, zero data risk',
        visualTitle: 'LOW UI BUG',
        visualStatus: 'LOW RISK',
        visualRows: [['SCORE', '2.1 Low'], ['EXPOSED', 'Local Admin only'], ['EXPLOIT', 'None']],
        summary: 'Minor label typo inside an internal maintenance screen with no security impact.',
        answer: 'transport',
        okMsg: 'Routine window! Save emergency downtime for high-risk exploitable vulnerabilities.',
        wrongHint: 'A low-severity internal tooltip typo belongs in the routine maintenance window!'
      }
    ],
    victoryMsg: 'All 4 IPsec & CVE patch calls nailed! You matched Tunnel vs. Transport modes and prioritized critical exploits.',
    guideCard: {
      id: 'card_side_annex_ipsec',
      title: 'Side Case: IPsec Modes & Patch Priority (#21/#103)',
      bullets: [
        'IPsec Tunnel Mode: Encapsulates the full original IP packet (used in site-to-site VPNs).',
        'IPsec Transport Mode: Encrypts payload only, leaving original IP header (direct host-to-host).',
        'Patch Priority: Exposed, actively exploited critical RCEs jump ahead of low cosmetic bugs.',
        'Defense in Depth: Combine encrypted tunnels, segmentation, and timely patch management.'
      ]
    },
    journalEntry: 'Defense Annex Cyber Case Clear! Completed IPsec Modes & CVE Patch Priority (#21/#103).'
  },

  side_annex_nat_pat: {
    id: 'side_annex_nat_pat',
    category: 'cyber_case',
    cyberDomain: 'network',
    cyberDomainLabel: 'NETWORK & DEFENSE',
    engine: 'meter_tuner',
    flagKey: 'clearedSideAnnexNatPat',
    starKey: 'side_annex_nat_pat',
    prereqType: 'seal',
    prereqValue: 'soc_seal',
    prereqLabel: 'Unlocks after Dept 6 (SOC Seal)',
    shortTitle: 'Defense Annex: NAT vs. PAT Router (#101)',
    subtitle: 'Errand: Check the Annex Rules Board subnet diagram, then route live NAT vs. PAT flows with TA Marcus.',
    locationLabel: 'West Annex (TA Marcus -> Board -> Marcus)',
    destMap: 'west_annex',
    destTarget: 'npc_annex_ta',
    terminalTitle: 'AnnexRouter // NAT vs. PAT Translation Lab (#101)',
    terminalChin: 'WEST STREET ANNEX // CYBER CASE #101',
    stageLabel: 'STAGE 1 / 1: NAT VS. PAT ROUTER (#101)',
    tourKey: 'side_meter_tuner',
    hintKey: 'side_annex_nat_pat',
    hintText: 'CONCEPT HINT (1♥): 1 Private IP <-> 1 Public IP = Static NAT. Many Private IPs sharing 1 Public IP via unique source ports = PAT (Overload)!',
    themeAccent: '#4ade80',
    rounds: [
      {
        kind: 'nat_pat',
        badge: 'FLOW 1 / 3 // DORM WI-FI',
        title: '50 Students Share One Public IP',
        prompt: 'All 50 dorm laptops exit through 203.0.113.10 using unique source ports (:41001..:41050). Which translation is this?',
        lanIp: '10.10.2.1..50',
        lanPort: 'src: many',
        modeHint: 'PORT TRACK',
        pubIp: '203.0.113.10',
        pubPort: ':41001..41050',
        answer: 'pat',
        options: [
          { id: 'static_nat', label: 'Static 1:1 NAT' },
          { id: 'pat', label: 'PAT (Overload)' },
          { id: 'dns', label: 'DNS Forward' }
        ],
        okMsg: 'PAT! Port Address Translation lets whole campuses share 1 public IP using unique ports.',
        wrongHint: 'Sharing a single public IP across 50 devices via unique source ports is PAT (NAT Overload)!'
      },
      {
        kind: 'nat_pat',
        badge: 'FLOW 2 / 3 // DMZ SERVER',
        title: 'One Public Web Server Dedicated IP',
        prompt: 'DMZ server 10.20.0.5 maps permanently to its own dedicated public IP 203.0.113.50. Which translation is this?',
        lanIp: '10.20.0.5',
        lanPort: ':443',
        modeHint: '1 : 1 MAP',
        pubIp: '203.0.113.50',
        pubPort: ':443',
        answer: 'static_nat',
        options: [
          { id: 'static_nat', label: 'Static 1:1 NAT' },
          { id: 'pat', label: 'PAT (Overload)' },
          { id: 'proxy', label: 'Reverse Proxy' }
        ],
        okMsg: 'Static NAT! A permanent 1-to-1 mapping exposes a DMZ server on its own public address.',
        wrongHint: 'A permanent 1-private-to-1-public IP mapping is Static 1:1 NAT!'
      },
      {
        kind: 'nat_pat',
        badge: 'FLOW 3 / 3 // SECURITY CHECK',
        title: 'Why Logs Need Internal IPs Too',
        prompt: 'Because PAT masks 50 students behind 203.0.113.10, what extra record proves WHO made an outbound call?',
        lanIp: '10.10.2.18',
        lanPort: ':41022',
        modeHint: 'AUDIT LOG',
        pubIp: '203.0.113.10',
        pubPort: ':41022',
        answer: 'pat_table',
        options: [
          { id: 'pub_only', label: 'Public IP only' },
          { id: 'pat_table', label: 'PAT + DHCP + Time' },
          { id: 'mac_skip', label: 'Skip MAC logs' }
        ],
        okMsg: 'SOC mastery! Correlate PAT port mappings, timestamps, and DHCP leases to attribute cleanly.',
        wrongHint: 'Public IP alone hides all 50 students! You need PAT port table + DHCP lease + timestamps.'
      }
    ],
    victoryMsg: 'All 3 NAT vs. PAT flows verified! You mastered private-to-public address translation and forensic attribution.',
    guideCard: {
      id: 'card_side_annex_nat_pat',
      title: 'Side Case: NAT vs. PAT Translation (#101)',
      bullets: [
        'Static NAT (1:1): Permanently maps one private IP to one dedicated public IP.',
        'PAT / NAT Overload: Many private hosts share a single public IP using unique source ports.',
        'NOT a Full Firewall: NAT hides topology, yet still requires strict stateful firewall rules.',
        'Log Attribution: Save PAT port + timestamp + DHCP records to trace internal hosts accurately.'
      ]
    },
    journalEntry: 'Defense Annex Cyber Case Clear! Completed TA Marcus\'s NAT vs. PAT Router Lab (#101).'
  },

  side_expo_cloud_resp: {
    id: 'side_expo_cloud_resp',
    category: 'cyber_case',
    cyberDomain: 'soc_gov',
    cyberDomainLabel: 'SOC & GOVERNANCE',
    engine: 'inspector_card',
    flagKey: 'clearedSideExpoCloudResp',
    starKey: 'side_expo_cloud_resp',
    prereqType: 'flag',
    prereqValue: 'completedBlueShieldCeremony',
    prereqLabel: 'Unlocks after Blue Shield Ceremony',
    shortTitle: 'Expo Hall: Cloud Shared Responsibility (#118)',
    subtitle: 'Errand: Inspect the Gym Expo Board diagram, then assign cloud duties with Devon.',
    locationLabel: 'Expo Hall (Devon -> Expo Board -> Devon)',
    destMap: 'west_gymnasium',
    destTarget: 'npc_expo_visitor_1',
    terminalTitle: 'ExpoCloud // Shared Responsibility Matrix (#118)',
    terminalChin: 'CYBER EXPO HALL // CYBER CASE #118',
    stageLabel: 'STAGE 1 / 1: CLOUD RESPONSIBILITY (#118)',
    tourKey: 'side_inspector_card',
    hintKey: 'side_expo_cloud_resp',
    hintText: 'CONCEPT HINT (1♥): Cloud Provider secures the PHYSICAL datacenter & host hardware. YOU (Customer) ALWAYS own your data, IAM accounts, and MFA!',
    visualKind: 'generic',
    themeAccent: '#38bdf8',
    verdicts: [
      { id: 'provider', label: 'CLOUD PROVIDER', cls: 'is-nav' },
      { id: 'customer', label: 'CUSTOMER (ALWAYS)', cls: 'is-safe' }
    ],
    cards: [
      {
        id: 'cr_1',
        badge: 'TASK 1 / 4 // DATACENTER',
        title: 'Biometric Locks on Server Room Doors',
        subtitle: 'Physical security & racks',
        visualTitle: 'PHYSICAL BUILDING',
        visualStatus: 'HARDWARE',
        visualRows: [['LAYER', 'Physical DC'], ['SCOPE', 'IaaS/PaaS/SaaS'], ['OWNER', 'Who secures?']],
        summary: 'Securing datacenter fences, CCTV, badge doors, and physical server drives.',
        answer: 'provider',
        okMsg: 'Provider! Customers never walk into Azure/AWS datacenters to guard physical racks.',
        wrongHint: 'Physical datacenter security is always handled by the Cloud Provider!'
      },
      {
        id: 'cr_2',
        badge: 'TASK 2 / 4 // IDENTITY',
        title: 'Student Accounts, Roles & MFA',
        subtitle: 'Removing graduated users',
        visualTitle: 'IAM & MFA ACCESS',
        visualStatus: 'DATA/IDENTITY',
        visualRows: [['LAYER', 'Accounts / IAM'], ['SCOPE', 'IaaS/PaaS/SaaS'], ['OWNER', 'Who secures?']],
        summary: 'Enforcing Least Privilege, turning on MFA, and disabling former cadet logins.',
        answer: 'customer',
        okMsg: 'Customer! Across IaaS, PaaS, AND SaaS, identity and data remain your responsibility.',
        wrongHint: 'You always own your users, MFA settings, and data access in the cloud!'
      },
      {
        id: 'cr_3',
        badge: 'TASK 3 / 4 // STORAGE',
        title: 'Private vs. Public Bucket Permissions',
        subtitle: 'Preventing open blob leaks',
        visualTitle: 'CLOUD DATA BUCKET',
        visualStatus: 'DATA ACL',
        visualRows: [['LAYER', 'Customer Data'], ['RISK', 'Public exposure'], ['OWNER', 'Who secures?']],
        summary: 'Making sure confidential lab archives are not accidentally set to "Anyone with link".',
        answer: 'customer',
        okMsg: 'Customer! Cloud misconfigs happen when customers leave their own buckets open.',
        wrongHint: 'Configuring privacy permissions on your own uploaded data is ALWAYS the customer\'s job!'
      },
      {
        id: 'cr_4',
        badge: 'TASK 4 / 4 // INFRASTRUCTURE',
        title: 'Replacing Failed Host Power Supplies',
        subtitle: 'Underlying cloud compute hardware',
        visualTitle: 'HYPERVISOR HARDWARE',
        visualStatus: 'PHYSICAL HOST',
        visualRows: [['LAYER', 'Host Power/Net'], ['SCOPE', 'IaaS/PaaS/SaaS'], ['OWNER', 'Who secures?']],
        summary: 'Swapping dead server blades and cooling units inside the cloud region.',
        answer: 'provider',
        okMsg: 'Provider! Underlying physical power, cooling, and host hardware stay with the provider.',
        wrongHint: 'Maintaining physical host hardware and power supplies is the Cloud Provider\'s job!'
      }
    ],
    victoryMsg: 'All 4 cloud responsibility tasks sorted! You nailed the AZ-900 Shared Responsibility baseline with Devon.',
    guideCard: {
      id: 'card_side_expo_cloud_resp',
      title: 'Side Case: Cloud Shared Responsibility (#118)',
      bullets: [
        'Always Customer: Your data, classification, IAM accounts, RBAC roles, and MFA.',
        'Always Provider: Physical datacenters, power, cooling, and underlying host hardware.',
        'Shared Middle: OS patches & network firewalls depend on IaaS vs. PaaS vs. SaaS.',
        'Cloud Myth Bust: "Moving to the cloud" never shifts user/data security off your shoulders!'
      ]
    },
    journalEntry: 'Expo Hall Cyber Case Clear! Completed Devon\'s Cloud Shared Responsibility Booth (#118).'
  },

  side_expo_ethics_law: {
    id: 'side_expo_ethics_law',
    category: 'cyber_case',
    cyberDomain: 'soc_gov',
    cyberDomainLabel: 'SOC & GOVERNANCE',
    engine: 'board_logic',
    flagKey: 'clearedSideExpoEthicsLaw',
    starKey: 'side_expo_ethics_law',
    prereqType: 'flag',
    prereqValue: 'completedBlueShieldCeremony',
    prereqLabel: 'Unlocks after Blue Shield Ceremony',
    shortTitle: 'Expo Hall: Privacy & Ethics Matrix (#117)',
    subtitle: 'Errand: Review the consent binder at the Expo Check-In Podium, then complete Mina\'s privacy & ethics matrix.',
    locationLabel: 'Expo Hall (Mina -> Podium -> Mina)',
    destMap: 'west_gymnasium',
    destTarget: 'npc_expo_visitor_2',
    terminalTitle: 'ExpoLaw // Cross-Border Privacy Matrix (#117)',
    terminalChin: 'CYBER EXPO HALL // CYBER CASE #117',
    stageLabel: 'STAGE 1 / 1: PRIVACY & ETHICS MATRIX (#117)',
    tourKey: 'side_board_logic',
    hintKey: 'side_expo_ethics_law',
    hintText: 'CONCEPT HINT (1♥): Match optional marketing to Explicit Consent, minimal attendance logs to Data Minimization, and covert scraping or unlawful PII sales to Block!',
    themeAccent: '#facc15',
    rounds: [
      {
        id: 'el_campus_matrix',
        mode: 'matrix',
        badge: 'BOARD 1 / 2 // CAMPUS DATA PRIVACY',
        title: 'Match Data Rules to Campus Scenarios',
        prompt: 'Select the right legal and ethical safeguard for each campus collection scenario.',
        clues: [
          'Clue 1: Optional newsletters require clear opt-in consent.',
          'Clue 2: Attendance sheets only need student ID and timestamp (skip unrelated home addresses).'
        ],
        cols: [
          { id: 'consent', label: 'EXPLICIT CONSENT' },
          { id: 'minimize', label: 'DATA MINIMIZATION' },
          { id: 'block', label: 'UNLAWFUL / BLOCK' }
        ],
        rows: [
          { id: 'news', label: 'Club Newsletter', sub: 'Optional weekly email', answer: 'consent' },
          { id: 'att', label: 'Lab Attendance', sub: 'ID + timestamp only', answer: 'minimize' },
          { id: 'scrape', label: 'Secret Cam Scrape', sub: 'No notice or basis', answer: 'block' }
        ],
        okMsg: 'Board 1 clear! Consent, minimization, and blocking covert collection match strong privacy law.',
        wrongHint: 'Club Newsletter -> Explicit Consent, Lab Attendance -> Data Minimization, Secret Cam Scrape -> Unlawful / Block.'
      },
      {
        id: 'el_xfer_matrix',
        mode: 'matrix',
        badge: 'BOARD 2 / 2 // CROSS-BORDER TRANSFERS',
        title: 'Approve Safe Cross-Border Student Data Flows',
        prompt: 'Assign the proper safeguard before any student record leaves campus servers.',
        clues: [
          'Clue 1: Raw medical/exam records should stay encrypted inside the approved local region.',
          'Clue 2: Selling student PII to unvetted ad brokers is always unlawful.'
        ],
        cols: [
          { id: 'local', label: 'ENCRYPT & LOCALIZE' },
          { id: 'safeguard', label: 'LEGAL SAFEGUARDS' },
          { id: 'block', label: 'BLOCK SALE' }
        ],
        rows: [
          { id: 'exam', label: 'Final Exam Bank', sub: 'Confidential local data', answer: 'local' },
          { id: 'exch', label: 'Exchange Program', sub: 'Approved partner + opt-in', answer: 'safeguard' },
          { id: 'broker', label: 'Ad Data Broker', sub: 'Unconsented PII sale', answer: 'block' }
        ],
        okMsg: 'All cross-border transfer decisions verified with Mina!',
        wrongHint: 'Exam Bank -> Encrypt & Localize, Exchange Program -> Legal Safeguards, Ad Data Broker -> Block Sale.'
      }
    ],
    victoryMsg: 'Both privacy and ethics matrices cleared with Mina! You aligned campus data handling with legal and ethical standards.',
    guideCard: {
      id: 'card_side_expo_ethics_law',
      title: 'Side Case: Privacy & Ethics Matrix (#117)',
      bullets: [
        'Explicit Consent: Optional communications and sharing require clear opt-in permission.',
        'Data Minimization: Collect only the fields truly needed (ID + time, not unnecessary home data).',
        'Cross-Border Safeguards: Encrypt sensitive data, localize when required, and verify legal transfer bases.',
        'Zero Unconsented Sales: Never export or sell student PII to unvetted third-party brokers.'
      ]
    },
    journalEntry: 'Expo Hall Cyber Case Clear! Solved Mina\'s Privacy & Ethics Matrix (#117).'
  },

  side_expo_deterrence: {
    id: 'side_expo_deterrence',
    category: 'cyber_case',
    cyberDomain: 'soc_gov',
    cyberDomainLabel: 'SOC & GOVERNANCE',
    engine: 'meter_tuner',
    flagKey: 'clearedSideExpoDeterrence',
    starKey: 'side_expo_deterrence',
    prereqType: 'flag',
    prereqValue: 'completedBlueShieldCeremony',
    prereqLabel: 'Unlocks after Blue Shield Ceremony',
    shortTitle: 'Expo Hall: Deterrence Policy Tuner (#113)',
    subtitle: 'Errand: Inspect the unmonitored Expo Vending corner, then tune campus deterrence bars with Toby.',
    locationLabel: 'Expo Hall (Toby -> Vending -> Toby)',
    destMap: 'west_gymnasium',
    destTarget: 'npc_expo_visitor_3',
    terminalTitle: 'ExpoPolicy // Deterrence Balance Meter (#113)',
    terminalChin: 'CYBER EXPO HALL // CYBER CASE #113',
    stageLabel: 'STAGE 1 / 1: DETERRENCE BALANCE (#113)',
    tourKey: 'side_meter_tuner',
    hintKey: 'side_expo_deterrence',
    hintText: 'CONCEPT HINT (1♥): Good deterrence aligns ALL 3 bars into the green target windows: high Certainty & Swiftness, paired with fair Proportional penalties!',
    themeAccent: '#4ade80',
    rounds: [
      {
        kind: 'deterrence',
        badge: 'POLICY 1 / 2 // UNAPPROVED SCANS',
        title: 'Tune Acceptable-Use Deterrence',
        prompt: 'Slide all 3 bars into the green zones: strong detection certainty, swift response, and fair proportional consequences.',
        barLabels: ['CERTAINTY', 'SWIFTNESS', 'PROPORTION'],
        targets: [[65, 95], [65, 95], [50, 80]],
        okMsg: 'Balanced! High certainty + swift review + fair proportionality beats harsh rare penalties.',
        wrongHint: 'Adjust all 3 sliders right inside the faint green zone on each bar!'
      },
      {
        kind: 'deterrence',
        badge: 'POLICY 2 / 2 // POLICY COMPLIANCE',
        title: 'Tune Password Hygiene Enforcement',
        prompt: 'Dial Certainty (70-95%), Swiftness (55-85%), and Proportion (45-75%) so students adopt MFA without resentment.',
        barLabels: ['CERTAINTY', 'SWIFTNESS', 'PROPORTION'],
        targets: [[70, 95], [55, 85], [45, 75]],
        okMsg: 'Clean policy balance! Fair, predictable enforcement drives real campus security adoption.',
        wrongHint: 'Check the faint green target bands: nudge each slider cleanly inside its zone!'
      }
    ],
    victoryMsg: 'Both campus deterrence policies balanced cleanly with Toby!',
    guideCard: {
      id: 'card_side_expo_deterrence',
      title: 'Side Case: Deterrence Balance (#113)',
      bullets: [
        'Certainty: Consistent logging and detection matter more than rare severe punishments.',
        'Swiftness: Timely coaching and lockouts reinforce security rules clearly.',
        'Proportionality: Match consequences fairly to intent and risk (mistake vs. malice).',
        'Human Culture: Fair predictable policies build trust so cadets report mistakes early!'
      ]
    },
    journalEntry: 'Expo Hall Cyber Case Clear! Completed Toby\'s Deterrence Balance Tuner (#113).'
  }
};

export const CYBER_SIDE_QUEST_ORDER_PHASE3 = Object.keys(CYBER_SIDE_QUESTS_PHASE3);

export const CYBER_SIDE_LESSONS_PHASE3 = {
  side_dorm_atbash: {
    heading: 'CYBER CASE #85 // ATBASH MIRROR CIPHER',
    slides: [
      { badge: 'ATBASH 1 OF 2 - MIRROR ALPHABET', title: 'Flip Every Letter Across the Alphabet (A <-> Z)', analogy: 'Write A-M on top and Z-N backwards below. Every letter swaps straight across with its mirror twin!', visual: ['  A B C D E F G ... X Y Z', '  Z Y X W V U T ... C B A'], takeaway: 'Atbash is self-reversible: running it twice restores the original text!' },
      { badge: 'ATBASH 2 OF 2 - NOT REAL SECURITY', title: 'Why Fixed Substitution Ciphers Cannot Protect Passwords', analogy: 'Because Atbash has zero secret key, anyone who recognizes it reverses it in milliseconds.', visual: ['  XBYVI  <->  CYBER  (No secret key needed!)', '  Real protection: Unique 12+ char passphrase + MFA + Argon2/AES'], takeaway: 'Fun for dorm notes & CTFs, never for real secrets!' }
    ]
  },
  side_iam_triage: {
    heading: 'CYBER CASE #112 // IAM RBAC & FAILURE MATRIX',
    slides: [
      { badge: 'IAM 1 OF 2 - LEAST PRIVILEGE (RBAC)', title: 'Every Campus Role Gets Minimum Access Only', analogy: 'Cadets read their own grades, Lab TAs grade labs, and only SysAdmins modify critical server configs.', visual: ['  Cadet -> Read Grades | Lab TA -> Grade Lab | SysAdmin -> Root Config'], takeaway: 'Assign the smallest permission set needed to finish each job!' },
      { badge: 'IAM 2 OF 2 - LOGIN GATE TRIAGE', title: 'Read Which Gate Stopped the Sign-In First', analogy: 'Hash mismatch stops login at Password (Factor 1), expired 6-digit code fails at MFA (Factor 2), and HTTP 403 after valid login is Role (RBAC).', visual: ['  Hash Mismatch = Password | Expired OTP = MFA | HTTP 403 = RBAC'], takeaway: 'Diagnose accurately before loosening permissions or resetting everything.' }
    ]
  },
  side_auth_burst: {
    heading: 'CYBER CASE #11 // LIVE BRUTE-FORCE WHACK',
    slides: [
      { badge: 'AUTH 1 OF 2 - LIVE STREAM TRIAGE', title: 'Watch Rate, Account Spread & Source IP', analogy: 'One student mistyping a password is normal. Bots firing 960/min guesses, stuffing 25 emails, or spraying 90 accounts with Spring2026! are attacks!', visual: ['  ALLOW: 1-2 fails -> OK (known IP) | BLOCK: rapid bursts / bots'], takeaway: 'Block automated bursts before they reach the AUTH gate!' },
      { badge: 'AUTH 2 OF 2 - DEFENSES', title: 'Rate Limits, Unique Passwords & MFA Stop Bursts', analogy: 'Combine HTTP 429 rate limits, IP blocks, unique passphrases, and MFA so bots hit a brick wall.', visual: ['  HTTP 429 Rate Limit | Fail2ban | MFA | SSH Key Auth'], takeaway: 'Slow down bots and never reuse passwords across sites!' }
    ]
  },
  side_drone_dual_use: {
    heading: 'CYBER CASE #98 // DUAL-USE AI SAFETY',
    slides: [
      { badge: 'AI 1 OF 2 - DUAL-USE REALITY', title: 'Same Tool Helps Defenders and Attackers', analogy: 'Just like a lockpick or network scanner, AI depends on authorization, intent, and data hygiene.', visual: ['  SAFE:   Redacted logs, study quizzes, threat explanations', '  UNSAFE: Secret keys/PII in public AI, phishing lure generation'], takeaway: 'Authorize first, sanitize data second, verify outputs always!' },
      { badge: 'AI 2 OF 2 - REDACT BEFORE PROMPTING', title: 'Keep Secrets & Student PII Out of Public Chatbots', analogy: 'Assume anything pasted into an external consumer prompt could be logged or reviewed.', visual: ['  Replace real IPs, emails, & keys with <PLACEHOLDER> tags!'], takeaway: 'Helpful AI defense never leaks private records.' }
    ]
  },
  side_vending_glitch: {
    heading: 'CYBER CASE #57 // VOUCHER RACE INTERCEPTOR',
    slides: [
      { badge: 'LOGIC 1 OF 2 - TRUST BOUNDARY', title: 'Freeze Negative Quantities & Tampered Prices', analogy: 'Attackers bypass UI buttons and POST raw JSON like {"qty":-1, "price":0.01} straight toward the payout API.', visual: ['  BAD: Client price/qty | GOOD: Server DB price + qty >= 1'], takeaway: 'Compute every checkout total strictly on the server!' },
      { badge: 'LOGIC 2 OF 2 - ATOMIC LOCKS', title: 'Stop Double-Spend Voucher Races Under Concurrency', analogy: 'When 4 threads redeem FREE10 within 5 milliseconds, only an atomic DB transaction/row lock guarantees 1-time use.', visual: ['  4 parallel POSTs + no lock = EXPLOIT | Atomic DB lock = SAFE'], takeaway: 'Approve clean orders and freeze race bursts before PAYOUT!' }
    ]
  },
  side_ctf_crypto_lab: {
    heading: 'CYBER CASE #90 // DNS CHUNKS & CUSTODY',
    slides: [
      { badge: 'CTF 1 OF 2 - CHUNK REASSEMBLY', title: 'Rebuilding Exfiltrated DNS Subdomain Chunks', analogy: 'Stealthy tools slice secrets into tiny DNS labels tagged seq=1..4 so no single packet looks suspicious.', visual: ['  seq=1 (start) -> seq=2 -> seq=3 -> seq=4 (ends in == padding)'], takeaway: 'Match sequence numbers in order to recover the full payload!' },
      { badge: 'CTF 2 OF 2 - CHAIN OF CUSTODY', title: 'Preserve Integrity Before Analyzing Any Evidence', analogy: 'Like sealing a physical evidence bag before testing fingerprints, hash the disk image before touching it.', visual: ['  1. Isolate Device -> 2. Hash Image -> 3. Analyze Copy -> 4. Report'], takeaway: 'Always work on verified read-only duplicate copies.' }
    ]
  },
  side_soc_ransomware: {
    heading: 'CYBER CASE #62 // RANSOMWARE CONTAINMENT BOARD',
    slides: [
      { badge: 'IR 1 OF 2 - NIST TIMELINE', title: 'Order Response Phases Calmly Under Pressure', analogy: 'Confirm the alert first, isolate the infected VLAN to stop spread, verify offline backups, then restore and patch.', visual: ['  Detect -> Isolate VLAN -> Verify Offline Backup -> Restore & Patch'], takeaway: 'Never wipe drives or restore before containing the active outbreak!' },
      { badge: 'IR 2 OF 2 - ASSET ACTIONS', title: 'Clean Backups Beat Extortion Demands', analogy: 'Cut off infected PCs, rebuild from verified air-gapped backups, and refuse & report ransom demands.', visual: ['  Infected PC = Isolate | Clean Backup = Restore | Ransom = Refuse'], takeaway: 'Preparation turns ransomware into a manageable recovery drill.' }
    ]
  },
  side_west_quishing: {
    heading: 'CYBER CASE #96 // QUISHING & QR SAFETY',
    slides: [
      { badge: 'QR 1 OF 2 - HIDDEN LINKS', title: 'QR Codes Are Just Machine-Readable URLs', analogy: 'Anyone can print a sticky QR code and slap it right over a real bus timetable.', visual: ['  CHECK: Physical tampering + decoded root domain + HTTPS'], takeaway: 'Always preview the full decoded URL before tapping Open!' },
      { badge: 'QR 2 OF 2 - PAYMENT LURES', title: 'Skip Shortened Links & Urgent Login Prompts', analogy: 'Quishing hides phishing sites behind shorteners so you cannot read the real destination host.', visual: ['  Official plaque -> safe  |  Loose sticker + HTTP login -> trap!'], takeaway: 'When in doubt, type the official transit or campus URL directly.' }
    ]
  },
  side_precinct_antifraud: {
    heading: 'CYBER CASE #115 // ANTI-FRAUD LIVE DISPATCH',
    slides: [
      { badge: 'FRAUD 1 OF 2 - LIVE CALL SIGNALS', title: 'Spot Whaling, BEC & Scareware Under Pressure', analogy: 'Scammers spoof trusted names or police callers and create urgency so you pay before thinking twice.', visual: ['  BLOCK: Gift cards, crypto ATMs, new bank #, arrest threats'], takeaway: 'Urgency + secrecy + weird payment = FLAG FRAUD SCAM!' },
      { badge: 'FRAUD 2 OF 2 - SAFE ADVISORIES', title: 'Verify Out-of-Band & Log Legit Bulletins', analogy: 'Genuine harbor notices use official domains, ask for zero urgent payments, and direct you to bookmarked portals.', visual: ['  Official domain + no payment ask -> VERIFY & LOG'], takeaway: 'A calm 30-second callback defeats nearly every impersonation scam.' }
    ]
  },
  side_archives_token_hash: {
    heading: 'CYBER CASE #89 // TOKEN ENTROPY & HASHING',
    slides: [
      { badge: 'TOKEN 1 OF 2 - RANDOMNESS', title: 'Predictable Tokens Hand Over Other Users\' Accounts', analogy: 'If your reset URL ends in "1043_2026", any attacker tries "1042_2026" and takes over a neighbor\'s account!', visual: ['  WEAK: reset_1043_2026   |   STRONG: 256-bit CSPRNG + 15m TTL'], takeaway: 'Generate tokens randomly and expire them quickly!' },
      { badge: 'TOKEN 2 OF 2 - SALTED SLOW HASHES', title: 'Why Argon2id + Unique Salt Beats Raw MD5', analogy: 'Adding a unique random salt per user stops rainbow tables, and slow hashing stalls GPU guessing.', visual: ['  BROKEN: MD5("pass")   |   SAFE: Argon2id + unique 16B salt'], takeaway: 'Random tokens + salted slow hashes lock down auth backends.' }
    ]
  },
  side_pier_fiber_meter: {
    heading: 'CYBER CASE #104 // FIBER LIGHT METER',
    slides: [
      { badge: 'L1 1 OF 2 - OPTICAL POWER', title: 'Fiber Cables Leak Light When Pinched or Bent', analogy: 'Just like water slows inside a kinked hose, laser pulses lose power (dBm drops) at a sharp fiber bend.', visual: ['  Healthy: -2.2 dBm   |   Bend-Tap Fault: below -9.5 dBm!'], takeaway: 'Sharp dBm dips expose physical damage or optical bend-taps!' },
      { badge: 'L1 2 OF 2 - DISTANCE SWEEP', title: 'Use Meter Distance to Pinpoint the Exact Fault', analogy: 'Sweeping along the cable locates the exact meter so crews repair one junction instead of digging up the pier.', visual: ['  Slide probe -> Watch red drop -> Tap LOCK FIBER BEND-TAP'], takeaway: 'Always verify Layer 1 hardware health first.' }
    ]
  },
  side_annex_ipsec: {
    heading: 'CYBER CASE #21/#103 // IPSEC & PATCH PRIORITY',
    slides: [
      { badge: 'IPSEC 1 OF 2 - MODES', title: 'Tunnel Mode vs. Transport Mode', analogy: 'Tunnel mode puts the entire envelope inside a new gateway box (site-to-site VPN). Transport mode locks only the letter inside (host-to-host).', visual: ['  TUNNEL:    New IP Header + Full Encrypted Packet (VPN)', '  TRANSPORT: Original IP Header + Encrypted Payload (Direct)'], takeaway: 'Use Tunnel for site-to-site gateways, Transport for direct hosts.' },
      { badge: 'PATCH 2 OF 2 - CVE TRIAGE', title: 'Fix Exposed Critical Exploits First', analogy: 'Patching capacity is limited: rank bugs by real exposure, active exploitation, and severity (CVSS).', visual: ['  #1 Public 9.8 RCE (Active)   |   Later: Internal 2.1 UI typo'], takeaway: 'Prioritize real risk reduction over cosmetic fixes.' }
    ]
  },
  side_annex_nat_pat: {
    heading: 'CYBER CASE #101 // NAT VS. PAT ROUTING',
    slides: [
      { badge: 'NAT 1 OF 2 - TRANSLATION', title: 'Static 1:1 NAT vs. Port Address Translation (PAT)', analogy: 'Static NAT gives a public server its own front door. PAT lets 50 dorm laptops share one campus street address using unique apartment numbers (ports).', visual: ['  Static NAT: 1 Private <-> 1 Public IP', '  PAT:        Many Private -> 1 Public IP + unique source port'], takeaway: 'PAT saves IPv4 addresses across campuses and homes!' },
      { badge: 'NAT 2 OF 2 - LOG ATTRIBUTION', title: 'Always Keep PAT + DHCP + Timestamp Logs', analogy: 'Because external sites only see the shared public IP, internal logs map which cadet used which port at that second.', visual: ['  External IP + Port + Time -> Internal IP -> Student Lease'], takeaway: 'Good network logs make shared-IP investigations accurate.' }
    ]
  },
  side_expo_cloud_resp: {
    heading: 'CYBER CASE #118 // CLOUD SHARED RESPONSIBILITY',
    slides: [
      { badge: 'CLOUD 1 OF 2 - SPLIT DUTIES', title: 'Security OF the Cloud vs. Security IN the Cloud', analogy: 'Think of renting an apartment: the landlord locks the building roof & power room (Provider), while you lock your own door & valuables (Customer).', visual: ['  PROVIDER: Physical DC, Power, Cooling, Host Hardware', '  CUSTOMER: Data, Classification, IAM Accounts, RBAC, MFA'], takeaway: 'Data and identity ALWAYS stay the customer\'s responsibility!' },
      { badge: 'CLOUD 2 OF 2 - COMMON MISTAKE', title: 'Prevent Public Storage Bucket Leaks', analogy: 'Most cloud breaches come from customer misconfigurations like public buckets or missing MFA, not broken datacenter locks.', visual: ['  Keep buckets private + enforce MFA + least privilege IAM'], takeaway: 'Review cloud permissions continuously.' }
    ]
  },
  side_expo_ethics_law: {
    heading: 'CYBER CASE #117 // PRIVACY & ETHICS MATRIX',
    slides: [
      { badge: 'PRIVACY 1 OF 2 - COLLECTION RULES', title: 'Consent, Minimization & Banning Covert Scraping', analogy: 'Ask explicit opt-in for optional emails, collect only needed fields for attendance, and never secretly scrape students.', visual: ['  Newsletter = Consent | Attendance = Minimize | Secret Cam = Block'], takeaway: 'Strong privacy starts before data is ever stored!' },
      { badge: 'PRIVACY 2 OF 2 - CROSS-BORDER FLOWS', title: 'Protect Student Records Leaving Campus', analogy: 'Keep confidential exam banks encrypted locally, require legal safeguards for exchange partners, and block data broker sales.', visual: ['  Localize Confidential | Safeguard Partners | Block PII Brokers'], takeaway: 'Good cyber governance respects both technology and law.' }
    ]
  },
  side_expo_deterrence: {
    heading: 'CYBER CASE #113 // DETERRENCE BALANCE',
    slides: [
      { badge: 'POLICY 1 OF 2 - THREE PILLARS', title: 'Certainty, Swiftness & Proportionality', analogy: 'Rules work best when people know checks are consistent (Certainty), fast (Swiftness), and fair (Proportionality).', visual: ['  High Certainty + Swift Review + Fair Proportional Penalty'], takeaway: 'Fair predictable rules outperform harsh rare punishments.' },
      { badge: 'POLICY 2 OF 2 - SECURITY CULTURE', title: 'Encourage Honest Early Reporting', analogy: 'Overly harsh penalties scare students into hiding mistakes; balanced deterrence keeps campus safer.', visual: ['  Align all 3 policy bars into the green target zones!'], takeaway: 'Healthy security culture pairs accountability with trust.' }
    ]
  }
};
