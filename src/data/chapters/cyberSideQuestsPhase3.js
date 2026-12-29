// Phase 3 Side Quest Catalog: 16 JSON-Driven Inside & Outside Cybersecurity Side Quests
// Plugs into InspectorCardMinigame, CipherLabMinigame, MeterTunerMinigame, TerminalOverlay, Field Guide, & Quest Book!

export const CYBER_SIDE_QUESTS_PHASE3 = {
  // ======================================================
  // A. INSIDE ACADEMY (7 NEW SIDE QUESTS)
  // ======================================================
  side_dorm_atbash: {
    id: 'side_dorm_atbash',
    category: 'cyber_case',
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
    engine: 'inspector_card',
    flagKey: 'clearedSideIamTriage',
    starKey: 'side_iam_triage',
    prereqType: 'bootcamp',
    prereqLabel: 'Unlocks after Act 1 (Cyber 101)',
    shortTitle: 'Academic 2F: IAM Failure Triage (#112)',
    subtitle: 'Diagnose whether 4 failed campus logins broke at Password, MFA/OTP, or Role (RBAC).',
    locationLabel: 'Academic Hall 2F (Saki)',
    destMap: 'academic_2f',
    destTarget: 'npc_saki',
    terminalTitle: 'IAMLab // Password + OTP + Role Triage (#112)',
    terminalChin: 'ACADEMIC HALL 2F // CYBER CASE #112',
    stageLabel: 'STAGE 1 / 1: IAM LOGIN STAGE TRIAGE (#112)',
    tourKey: 'side_inspector_card',
    hintKey: 'side_iam_triage',
    hintText: 'CONCEPT HINT (1♥): Wrong password = AUTHN (PWD) | Bad/expired 6-digit code = MFA (OTP) | Valid login but denied page = AUTHZ (RBAC)!',
    visualKind: 'generic',
    themeAccent: '#38bdf8',
    verdicts: [
      { id: 'pwd', label: 'PASSWORD FAIL', cls: 'is-danger' },
      { id: 'mfa', label: 'MFA / OTP FAIL', cls: 'is-nav' },
      { id: 'rbac', label: 'ROLE (AUTHZ) FAIL', cls: 'is-safe' }
    ],
    cards: [
      {
        id: 'iam_c1',
        badge: 'TICKET #201 // LOGIN LOG',
        title: 'User Verified, Admin Page 403',
        subtitle: 'Student logged in cleanly via password + MFA',
        visualTitle: 'HTTP 403 FORBIDDEN',
        visualStatus: 'AUTHZ CHECK',
        visualRows: [['USER', 'mika.sato'], ['MFA', 'Verified OK'], ['ROLE', 'STUDENT (no admin)']],
        summary: 'Password and MFA both passed, then the server returned 403 Forbidden on /admin/users.',
        answer: 'rbac',
        okMsg: 'Spot on! Authentication succeeded, so this is Authorization / RBAC denying an admin route.',
        wrongHint: 'Both password and MFA passed! A 403 Forbidden after valid login means Role / Authorization (RBAC).'
      },
      {
        id: 'iam_c2',
        badge: 'TICKET #202 // LOGIN LOG',
        title: 'Expired 6-Digit Authenticator Code',
        subtitle: 'Correct password entered, step 2 rejected',
        visualTitle: 'OTP EXPIRED',
        visualStatus: 'MFA STEP',
        visualRows: [['PWD', 'Matched OK'], ['OTP', '481920 (expired)'], ['RESULT', 'DENIED']],
        summary: 'The student typed the right passphrase, but waited 45 seconds before entering the rotating 6-digit code.',
        answer: 'mfa',
        okMsg: 'Correct! Step 2 (MFA/OTP) failed because the time-based code expired.',
        wrongHint: 'Password already matched OK; the failure happened at the rotating 6-digit OTP step (MFA).'
      },
      {
        id: 'iam_c3',
        badge: 'TICKET #203 // LOGIN LOG',
        title: 'Caps Lock Wrong Passphrase',
        subtitle: 'Rejected before MFA prompt appeared',
        visualTitle: 'INVALID CREDENTIALS',
        visualStatus: 'PWD STEP',
        visualRows: [['USER', 'kai.chen'], ['HASH', 'Mismatch'], ['MFA', 'Not reached']],
        summary: 'The password hash did not match stored records, so login stopped before asking for 2FA.',
        answer: 'pwd',
        okMsg: 'Right! A hash mismatch before MFA means the failure occurred at the password check.',
        wrongHint: 'Login stopped before MFA was even prompted because the password hash mismatched!'
      },
      {
        id: 'iam_c4',
        badge: 'TICKET #204 // LOGIN LOG',
        title: 'Guest Account Editing Lab Grades',
        subtitle: 'Valid visitor badge blocked by policy',
        visualTitle: 'PERMISSION DENIED',
        visualStatus: 'RBAC STEP',
        visualRows: [['USER', 'visitor_04'], ['MFA', 'Verified OK'], ['ACTION', 'WRITE /grades']],
        summary: 'The visitor signed in successfully with a temporary pass, yet RBAC blocked editing the gradebook.',
        answer: 'rbac',
        okMsg: 'Correct! Least Privilege / RBAC working as intended by blocking write access for guests.',
        wrongHint: 'The visitor signed in with valid credentials + MFA; RBAC (Authorization) blocked the unauthorized write.'
      }
    ],
    victoryMsg: 'All 4 IAM failures triaged cleanly! You separated Password, MFA, and RBAC errors and unlocked the IAM Triage Field Guide Card.',
    guideCard: {
      id: 'card_side_iam_triage',
      title: 'Side Case: IAM Login Stage Triage (#112)',
      bullets: [
        'Password Check (Factor 1): Hash mismatch stops login before MFA is even triggered.',
        'MFA / OTP Check (Factor 2): Expired or wrong 6-digit codes block login even after a right password.',
        'RBAC / Authorization: HTTP 403 after valid login means the user lacks role permissions.',
        'Troubleshooting Rule: Read which stage failed first before resetting someone\'s entire account!'
      ]
    },
    journalEntry: 'Academic 2F Cyber Case Clear! Completed Saki\'s IAM Failure Triage (#112) and unlocked the Field Guide Card.'
  },

  side_auth_burst: {
    id: 'side_auth_burst',
    category: 'cyber_case',
    engine: 'inspector_card',
    flagKey: 'clearedSideAuthBurst',
    starKey: 'side_auth_burst',
    prereqType: 'seal',
    prereqValue: 'identity_seal',
    prereqLabel: 'Unlocks after Dept 1 (Identity Seal)',
    shortTitle: 'Orientation: Auth Brute-Force Drill (#11)',
    subtitle: 'Tell normal student login typos apart from automated SSH/portal brute-force bursts.',
    locationLabel: 'Orientation Hall 1F (Cadet PC)',
    destMap: 'orientation_hall',
    destTarget: 'cadet_pc',
    terminalTitle: 'AuthMonitor // Login Burst Triage (#11)',
    terminalChin: 'ORIENTATION HALL 1F // CYBER CASE #11',
    stageLabel: 'STAGE 1 / 1: BRUTE-FORCE VS. TYPO (#11)',
    tourKey: 'side_inspector_card',
    hintKey: 'side_auth_burst',
    hintText: 'CONCEPT HINT (1♥): 1-2 typos followed by success = normal human. Rapid bursts across many usernames (admin, root, test) from one IP = brute-force attack!',
    visualKind: 'generic',
    themeAccent: '#f59e0b',
    verdicts: [
      { id: 'normal', label: 'NORMAL HUMAN TYPO', cls: 'is-safe' },
      { id: 'attack', label: 'BRUTE-FORCE BURST', cls: 'is-danger' }
    ],
    cards: [
      {
        id: 'ab_1',
        badge: 'STREAM 1 / 4 // PORTAL AUTH',
        title: '1 Failed + 1 Success (12s Gap)',
        subtitle: 'Single student mistyped password once',
        visualTitle: '1x 4625 -> 4624 OK',
        visualStatus: 'LOW RATE',
        visualRows: [['USER', 'kai.chen'], ['ATTEMPTS', '2 total / 12s'], ['IP', '10.10.2.19 (LAN)']],
        summary: 'One failed login followed 12 seconds later by a valid login from Kai\'s regular dorm IP.',
        answer: 'normal',
        okMsg: 'Benign! Humans mistype passwords occasionally and succeed seconds later.',
        wrongHint: 'One single typo followed by success from a known student IP is normal human error.'
      },
      {
        id: 'ab_2',
        badge: 'STREAM 2 / 4 // SSH PORT 22',
        title: '48 Failed Logins in 3 Seconds',
        subtitle: 'Cycling admin, root, postgres, guest',
        visualTitle: '48x FAIL / 3s',
        visualStatus: 'AUTOMATED',
        visualRows: [['USERS', 'admin, root, test'], ['RATE', '16 hits/sec'], ['IP', '203.0.113.88']],
        summary: 'Rapid automated guessing across default privileged usernames from an external IP.',
        answer: 'attack',
        okMsg: 'Brute-force caught! Rate limiting, fail2ban, and SSH keys stop this cold.',
        wrongHint: '48 attempts across admin/root/test in 3 seconds is clearly an automated brute-force script!'
      },
      {
        id: 'ab_3',
        badge: 'STREAM 3 / 4 // CREDENTIAL STUFFING',
        title: '25 Unique Emails Hit Once Each',
        subtitle: 'Same bot User-Agent across accounts',
        visualTitle: '25 ACCTS / 5s',
        visualStatus: 'STUFFING',
        visualRows: [['USERS', '25 student emails'], ['AGENT', 'python-req/2.31'], ['RATE', '5 hits/sec']],
        summary: 'Bot tests leaked email/password pairs against 25 different accounts in 5 seconds.',
        answer: 'attack',
        okMsg: 'Credential stuffing detected! Unique passwords + MFA block reused breach lists.',
        wrongHint: 'A Python script trying 25 different student emails in 5 seconds is credential stuffing!'
      },
      {
        id: 'ab_4',
        badge: 'STREAM 4 / 4 // LAB KIOSK',
        title: '2 Failed Attempts After Password Reset',
        subtitle: 'Staff member learning new passphrase',
        visualTitle: '2x FAIL -> OK',
        visualStatus: 'LOW RATE',
        visualRows: [['USER', 'dean.vera'], ['ATTEMPTS', '3 total / 28s'], ['IP', '10.10.1.5 (Desk)']],
        summary: 'Dean Vera typed her old password twice after rotating it, then signed in cleanly with the new one.',
        answer: 'normal',
        okMsg: 'Normal! People briefly type old passwords right after a rotation.',
        wrongHint: 'Only 2 typos over 28 seconds from Dean Vera\'s desk IP after a password change is completely benign!'
      }
    ],
    victoryMsg: 'All 4 login streams classified! You separated normal typos from brute-force & credential stuffing bursts and unlocked the Auth Burst Field Guide Card.',
    guideCard: {
      id: 'card_side_auth_burst',
      title: 'Side Case: Brute-Force vs. Normal Typos (#11)',
      bullets: [
        'Normal Human Error: 1-2 failed attempts from a known IP followed quickly by success.',
        'Brute-Force Pattern: High-speed bursts hitting default names (admin, root, guest) from one source.',
        'Credential Stuffing: Automated tools testing many unique emails with leaked passwords.',
        'Mitigations: Login rate limiting (HTTP 429), MFA, unique passwords, and SSH key-only logins.'
      ]
    },
    journalEntry: 'Orientation Hall Cyber Case Clear! Completed the Auth Brute-Force Drill (#11) on the Cadet PC.'
  },

  side_drone_dual_use: {
    id: 'side_drone_dual_use',
    category: 'cyber_case',
    engine: 'inspector_card',
    flagKey: 'clearedSideDroneDualUse',
    starKey: 'side_drone_dual_use',
    prereqType: 'seal',
    prereqValue: 'guardrail_seal',
    prereqLabel: 'Unlocks after Dept 4 (Guardrail Seal)',
    shortTitle: 'South Plaza: Dual-Use AI Prompt Lab (#98)',
    subtitle: 'Evaluate 4 AI prompts to tell safe defensive study requests apart from leaky/harmful uses.',
    locationLabel: 'South Campus Plaza (Dr. Solis)',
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
    engine: 'cipher_lab',
    flagKey: 'clearedSideVendingGlitch',
    starKey: 'side_vending_glitch',
    prereqType: 'seal',
    prereqValue: 'web_seal',
    prereqLabel: 'Unlocks after Dept 3 (Web Seal)',
    shortTitle: 'Arcade Wing: Merch Glitch Lab (#99)',
    subtitle: 'Patch 3 business-logic bugs: negative quantity (-1), client-trusted $0 price, and reused voucher.',
    locationLabel: 'Dept 3: Arcade & Merch Wing (Display)',
    destMap: 'arcade_merch_wing',
    destTarget: 'merch_display',
    terminalTitle: 'MerchAudit // Business Logic Glitch Lab (#99)',
    terminalChin: 'DEPT 3 ARCADE WING // CYBER CASE #99',
    stageLabel: 'STAGE 1 / 1: BUSINESS LOGIC GLITCH LAB (#99)',
    tourKey: 'side_cipher_lab',
    hintKey: 'side_vending_glitch',
    hintText: 'CONCEPT HINT (1♥): Never trust client-supplied prices, quantities, or voucher counts! Validate positive integers, look up prices on the server, and enforce single-use DB locks!',
    themeAccent: '#fb923c',
    rounds: [
      {
        kind: 'vending_logic',
        badge: 'BUG 1 / 3 // NEGATIVE QTY',
        title: 'Cart Adds Credits When Qty = -1',
        prompt: 'A sneaky request sends {"item":"hoodie","qty":-1} and the server subtracts -$40 from the total! Pick the real fix.',
        cartRows: [['ITEM', 'cyber_hoodie'], ['QTY', '-1 (TAMPERED)'], ['TOTAL', '-$40.00 CREDIT']],
        answer: 'validate_qty',
        options: [
          { id: 'hide_minus', label: 'Hide minus button' },
          { id: 'validate_qty', label: 'Require qty >= 1' },
          { id: 'warn_ui', label: 'Show JS alert' }
        ],
        okMsg: 'Patched! Server-side validation must enforce positive integer quantities (qty >= 1).',
        wrongHint: 'UI buttons and JS alerts are bypassed by direct API requests. Enforce qty >= 1 on the server!'
      },
      {
        kind: 'vending_logic',
        badge: 'BUG 2 / 3 // CLIENT PRICE',
        title: 'Checkout Accepts price=0.01',
        prompt: 'The browser sends {"item":"jacket","price":0.01} and the backend charges only one cent. Pick the real fix.',
        cartRows: [['ITEM', 'shield_jacket'], ['CLIENT PRICE', '$0.01'], ['DB PRICE', '$65.00']],
        answer: 'server_price',
        options: [
          { id: 'server_price', label: 'Lookup price on DB' },
          { id: 'base64_price', label: 'Base64 encode price' },
          { id: 'readonly_html', label: 'Mark input readonly' }
        ],
        okMsg: 'Patched! Prices must always come from the server database, never from the browser payload.',
        wrongHint: 'Base64 is trivial to decode and readonly HTML is bypassed instantly. Look up the price on the server!'
      },
      {
        kind: 'vending_logic',
        badge: 'BUG 3 / 3 // VOUCHER REUSE',
        title: 'Same Voucher Applied 3 Times',
        prompt: 'A shopper attaches coupon "FREE10" three times in one checkout payload to get 30% off. Pick the real fix.',
        cartRows: [['COUPONS', 'FREE10 x3'], ['DISCOUNT', '30% (EXPLOIT)'], ['POLICY', '1x per order']],
        answer: 'dedupe_server',
        options: [
          { id: 'dedupe_server', label: 'Dedupe + DB lock' },
          { id: 'css_disable', label: 'Disable Apply btn' },
          { id: 'robots_hide', label: 'List in robots.txt' }
        ],
        okMsg: 'Patched! Deduplicate coupon codes server-side and lock redemption atomically in the database.',
        wrongHint: 'Only server-side deduplication with an atomic DB transaction prevents coupon stacking!'
      }
    ],
    victoryMsg: 'All 3 Merch business-logic flaws patched! Your store now validates every quantity, price, and voucher on the server.',
    guideCard: {
      id: 'card_side_vending_glitch',
      title: 'Side Case: Business Logic Flaws (#99)',
      bullets: [
        'Validate Quantities: Enforce strict positive integer bounds (qty >= 1) on the server.',
        'Never Trust Client Prices: Compute totals exclusively from authoritative backend DB prices.',
        'Prevent Coupon Stacking: Deduplicate discount codes and lock redemption atomically.',
        'UI Is Not Security: Hidden buttons, readonly fields, and Base64 offer zero API protection.'
      ]
    },
    journalEntry: 'Arcade Wing Cyber Case Clear! Fixed 3 Merch Machine business-logic bugs (#99).'
  },

  side_ctf_crypto_lab: {
    id: 'side_ctf_crypto_lab',
    category: 'cyber_case',
    engine: 'cipher_lab',
    flagKey: 'clearedSideCtfCryptoLab',
    starKey: 'side_ctf_crypto_lab',
    prereqType: 'seal',
    prereqValue: 'forensics_seal',
    prereqLabel: 'Unlocks after Dept 5 (Forensics Seal)',
    shortTitle: 'Forensics 2F: CTF Crypto Recipe Lab (#86/#88)',
    subtitle: 'Preview Base32, single-byte XOR (0x51), and Vigenere recipes to unlock 3 tower CTF flags.',
    locationLabel: 'Forensics Tower 2F (Mara)',
    destMap: 'forensics_2f',
    destTarget: 'npc_for_2f_mara',
    terminalTitle: 'SignalsCTF // Base32, XOR & Vigenere Lab (#86/#88)',
    terminalChin: 'FORENSICS TOWER 2F // CYBER CASE #86/#88',
    stageLabel: 'STAGE 1 / 1: CTF CRYPTO RECIPE LAB (#86/#88)',
    tourKey: 'side_cipher_lab',
    hintKey: 'side_ctf_crypto_lab',
    hintText: 'CONCEPT HINT (1♥): Previewing recipes is FREE! Look for Base32 uppercase+=== padding, XOR key symmetry, and readable English output before tapping LOCK!',
    themeAccent: '#38bdf8',
    rounds: [
      {
        kind: 'recipe',
        badge: 'CTF 1 / 3 // BASE32 STACK',
        title: 'Uppercase A-Z + 2-7 Payload',
        prompt: 'Test each recipe chip to decode this Base32 beacon string (notice the === padding!).',
        payload: 'IJQXI===',
        correctRecipe: 'b32',
        recipes: [
          { id: 'b64', label: 'Base64', output: ' ?9]' },
          { id: 'b32', label: 'Base32', output: 'BAT' },
          { id: 'rot13', label: 'ROT13', output: 'VWKUV===' }
        ],
        okMsg: 'Solved! Uppercase A-Z, digits 2-7, and === padding are classic Base32 fingerprints.',
        wrongHint: 'Look at which recipe produced clean readable English ("BAT")!'
      },
      {
        kind: 'recipe',
        badge: 'CTF 2 / 3 // XOR 0x51',
        title: 'Single-Byte XOR Key Finder',
        prompt: 'Apply the right single-byte XOR key to recover the hidden word from hex.',
        payload: '1A 14 1D 10',
        correctRecipe: 'x51',
        recipes: [
          { id: 'x10', label: 'XOR 0x10', output: '....' },
          { id: 'x51', label: 'XOR 0x51', output: 'KELA -> KEY!' },
          { id: 'x77', label: 'XOR 0x77', output: 'mcj.' }
        ],
        okMsg: 'Cracked! XOR 0x51 turns every byte straight back into readable ASCII.',
        wrongHint: 'Test the XOR chips freely and lock the one that reveals readable text!'
      },
      {
        kind: 'recipe',
        badge: 'CTF 3 / 3 // VIGENERE TRAP',
        title: 'Repeating-Keyword Cipher',
        prompt: 'Unlike single-shift Caesar, Vigenere uses a repeating keyword. Pick the right recipe!',
        payload: 'Rijvs Uvgp',
        correctRecipe: 'vig_key',
        recipes: [
          { id: 'caesar3', label: 'Shift -3', output: 'Ofgsp Rsbm' },
          { id: 'b64', label: 'Base64', output: 'F(n^...' },
          { id: 'vig_key', label: 'Vig (KEY)', output: 'Hello Team' }
        ],
        okMsg: 'Clean crack! Repeating keywords defeat simple single-shift Caesar dials.',
        wrongHint: 'Try Vig (KEY) - only the matching Vigenere keyword recovers "Hello Team"!'
      }
    ],
    victoryMsg: 'All 3 CTF Crypto recipes cracked! You mastered Base32, XOR 0x51, and Vigenere traps with Mara.',
    guideCard: {
      id: 'card_side_ctf_crypto_lab',
      title: 'Side Case: Base32, XOR & Vigenere (#86/#88)',
      bullets: [
        'Base32 Fingerprint: Uses only uppercase A-Z and digits 2-7 (often ending in ===).',
        'Single-Byte XOR: Reversible with the exact same byte key; tiny key space (256 tries).',
        'Vigenere Cipher: Shifts each letter using a repeating keyword rather than one fixed shift.',
        'Modern Standard: Always use AES-GCM or ChaCha20 for real confidentiality.'
      ]
    },
    journalEntry: 'Forensics 2F Cyber Case Clear! Cracked Mara\'s Base32, XOR 0x51, and Vigenere CTF Lab (#86/#88).'
  },

  side_soc_ransomware: {
    id: 'side_soc_ransomware',
    category: 'cyber_case',
    engine: 'inspector_card',
    flagKey: 'clearedSideSocRansomware',
    starKey: 'side_soc_ransomware',
    prereqType: 'seal',
    prereqValue: 'soc_seal',
    prereqLabel: 'Unlocks after Dept 6 (SOC Seal)',
    shortTitle: 'SOC 2F: 60s Ransomware Tabletop (#78)',
    subtitle: 'Make 4 calm incident-response calls: isolate, check backups, preserve evidence, never pay blindly.',
    locationLabel: 'SOC Command 2F (Chloe)',
    destMap: 'soc_2f',
    destTarget: 'npc_soc_2f_chloe',
    terminalTitle: 'SocTabletop // Ransomware Containment Drill (#78)',
    terminalChin: 'SOC COMMAND 2F // CYBER CASE #78',
    stageLabel: 'STAGE 1 / 1: RANSOMWARE IR TABLETOP (#78)',
    tourKey: 'side_inspector_card',
    hintKey: 'side_soc_ransomware',
    hintText: 'CONCEPT HINT (1♥): Follow the IR loop! Isolate infected hosts first, preserve logs, restore from verified OFFLINE backups, and never wipe evidence or trust attackers blindly.',
    visualKind: 'generic',
    themeAccent: '#f43f5e',
    verdicts: [
      { id: 'right', label: 'SOUND IR ACTION', cls: 'is-safe' },
      { id: 'wrong', label: 'RISKY / BAD CALL', cls: 'is-danger' }
    ],
    cards: [
      {
        id: 'rw_1',
        badge: 'STEP 1 / 4 // CONTAINMENT',
        title: 'Disconnect Infected PC From Network',
        subtitle: 'Stops lateral SMB/share spreading',
        visualTitle: 'ISOLATE HOST',
        visualStatus: 'CONTAIN',
        visualRows: [['ACTION', 'Pull Wi-Fi / LAN'], ['POWER', 'Keep PC ON'], ['LOGS', 'Preserved']],
        summary: 'Unplug network access while leaving the machine powered on so RAM/forensic evidence stays intact.',
        answer: 'right',
        okMsg: 'Great call! Network isolation stops spreading without destroying forensic evidence.',
        wrongHint: 'Isolating an infected host from the network immediately is textbook IR containment!'
      },
      {
        id: 'rw_2',
        badge: 'STEP 2 / 4 // EVIDENCE',
        title: 'Immediately Format Infected Hard Drive',
        subtitle: 'Skips root-cause investigation',
        visualTitle: 'WIPE EVIDENCE',
        visualStatus: 'RISKY',
        visualRows: [['ACTION', 'Quick format now'], ['ROOT CAUSE', 'Unknown'], ['LOGS', 'Destroyed']],
        summary: 'Formats the workstation before imaging logs or finding how the attacker got in.',
        answer: 'wrong',
        okMsg: 'Good catch! Wiping early destroys evidence and lets the attacker re-enter through the same flaw.',
        wrongHint: 'Never wipe evidence before preserving logs and finding the entry vector!'
      },
      {
        id: 'rw_3',
        badge: 'STEP 3 / 4 // RECOVERY',
        title: 'Restore From Verified Offline Backups',
        subtitle: 'After patching the entry vulnerability',
        visualTitle: 'CLEAN RESTORE',
        visualStatus: 'RECOVER',
        visualRows: [['SOURCE', 'Air-gapped backup'], ['SCAN', 'Clean verified'], ['RANSOM', '$0 paid']],
        summary: 'Rebuilds clean systems, closes the entry gap, and restores files from immutable offline backups.',
        answer: 'right',
        okMsg: 'Perfect! Offline immutable backups turn ransomware from a crisis into an outage recovery.',
        wrongHint: 'Restoring from verified offline backups after patching the root cause is the gold-standard fix!'
      },
      {
        id: 'rw_4',
        badge: 'STEP 4 / 4 // EXTORTION',
        title: 'Pay Ransom Quietly & Tell Nobody',
        subtitle: 'Hides incident from leadership',
        visualTitle: 'SILENT PAYOUT',
        visualStatus: 'RISKY',
        visualRows: [['GUARANTEE', 'None!'], ['REPORTING', 'Skipped'], ['RE-ATTACK', 'High risk']],
        summary: 'Sends money with no guarantee of a working key and hides the breach from the SOC team.',
        answer: 'wrong',
        okMsg: 'Right call! Paying encourages repeat attacks and hiding breaches leaves campus vulnerable.',
        wrongHint: 'Paying secretly gives zero guarantee of decryption and violates incident reporting!'
      }
    ],
    victoryMsg: 'All 4 ransomware IR calls verified! You kept calm under pressure and unlocked the Ransomware Tabletop Field Guide Card.',
    guideCard: {
      id: 'card_side_soc_ransomware',
      title: 'Side Case: Ransomware IR Tabletop (#78)',
      bullets: [
        'Contain Fast: Disconnect infected hosts from Wi-Fi/LAN immediately to stop spread.',
        'Preserve Evidence: Do not wipe logs or hard drives before analyzing root cause.',
        'Recover Cleanly: Rebuild patched systems and restore from verified offline backups.',
        'Report Honestly: Escalate through official IR channels instead of hiding incidents.'
      ]
    },
    journalEntry: 'SOC 2F Cyber Case Clear! Completed Chloe\'s Ransomware Containment Tabletop (#78).'
  },

  // ======================================================
  // B. OUTSIDE ACADEMY (9 NEW SIDE QUESTS)
  // ======================================================
  side_west_quishing: {
    id: 'side_west_quishing',
    category: 'cyber_case',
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
    engine: 'inspector_card',
    flagKey: 'clearedSidePrecinctAntifraud',
    starKey: 'side_precinct_antifraud',
    prereqType: 'bootcamp',
    prereqLabel: 'Unlocks after Act 1 (Cyber 101)',
    shortTitle: 'Harbor Precinct: Anti-Fraud Inbox (#56/#116)',
    subtitle: 'Sort 4 community scam reports (whaling, gift-card lure, invoice swap, and legit receipt).',
    locationLabel: 'Harbor Police Precinct (Evidence Lockers)',
    destMap: 'harbor_police_station',
    destTarget: 'police_evidence_locker',
    terminalTitle: 'PrecinctInbox // Anti-Fraud Case Sort (#56/#116)',
    terminalChin: 'HARBOR POLICE PRECINCT // CYBER CASE #56/#116',
    stageLabel: 'STAGE 1 / 1: ANTI-FRAUD INBOX AUDIT (#56/#116)',
    tourKey: 'side_inspector_card',
    hintKey: 'side_precinct_antifraud',
    hintText: 'CONCEPT HINT (1♥): Watch for urgent secrecy, gift cards, sudden bank-account changes (BEC), and mismatched Reply-To addresses!',
    visualKind: 'generic',
    themeAccent: '#2dd4bf',
    verdicts: [
      { id: 'legit', label: 'LEGITIMATE REPORT', cls: 'is-safe' },
      { id: 'fraud', label: 'FRAUD / WHALING', cls: 'is-danger' }
    ],
    cards: [
      {
        id: 'af_1',
        badge: 'CASE 1 / 4 // CEO WHALING',
        title: '"Buy 10 Gift Cards Quietly"',
        subtitle: 'Display name says Dean Vera',
        visualTitle: 'REPLY-TO: vera99@mail.test',
        visualStatus: 'SPOOFED',
        visualRows: [['FROM', 'Dean Vera (fake)'], ['ASK', '10x $100 cards'], ['TONE', 'Secret / Urgent']],
        summary: 'Pretends to be an executive asking a clerk to buy gift cards immediately without calling.',
        answer: 'fraud',
        okMsg: 'Fraud flagged! Classic executive impersonation (whaling) + gift-card urgency.',
        wrongHint: 'Mismatched reply-to email + urgent gift card secrecy is textbook whaling fraud!'
      },
      {
        id: 'af_2',
        badge: 'CASE 2 / 4 // INVOICE BEC',
        title: '"Updated Bank Routing Number"',
        subtitle: 'No phone callback requested',
        visualTitle: 'ROUTING CHANGED',
        visualStatus: 'VERIFY FIRST',
        visualRows: [['VENDOR', 'Harbor Coffee Co'], ['CHANGE', 'New bank acct'], ['CHECK', 'None done']],
        summary: 'Email requests sending this month\'s supply payment to a brand-new offshore account today.',
        answer: 'fraud',
        okMsg: 'Caught! Always verify bank-detail changes out-of-band using a known official phone number.',
        wrongHint: 'Sudden unverified bank account changes via email are Business Email Compromise (BEC)!'
      },
      {
        id: 'af_3',
        badge: 'CASE 3 / 4 // OFFICIAL RECEIPT',
        title: 'Monthly Electric Bill Statement',
        subtitle: 'Exact domain + zero urgent demand',
        visualTitle: 'billing@harbor-grid.local',
        visualStatus: 'MATCHED',
        visualRows: [['FROM', 'harbor-grid.local'], ['ACTION', 'View in portal'], ['AMOUNT', 'Matches meter']],
        summary: 'Standard statement matching last month\'s account number and advising to sign in via the official bookmarked site.',
        answer: 'legit',
        okMsg: 'Legit! Verified sender domain, expected amount, and zero suspicious links or urgency.',
        wrongHint: 'Matching official domain, normal amount, and bookmark sign-in reminder indicate a legit receipt!'
      },
      {
        id: 'af_4',
        badge: 'CASE 4 / 4 // SCAREWARE CALL',
        title: '"Police Fine Due via Crypto ATM"',
        subtitle: 'Threatens immediate arrest',
        visualTitle: 'PAY IN 30 MIN!',
        visualStatus: 'SCAREWARE',
        visualRows: [['CHANNEL', 'Spoofed phone'], ['METHOD', 'Crypto ATM'], ['THREAT', 'Instant arrest']],
        summary: 'Caller claims an unpaid ticket requires immediate payment at a boardwalk crypto kiosk.',
        answer: 'fraud',
        okMsg: 'Fraud blocked! Real police never demand payment via crypto ATMs or gift cards.',
        wrongHint: 'Threats of instant arrest paired with crypto ATM payments are 100% extortion scams!'
      }
    ],
    victoryMsg: 'All 4 community fraud reports sorted! You protected Harbor Side residents from whaling, BEC, and scareware.',
    guideCard: {
      id: 'card_side_precinct_antifraud',
      title: 'Side Case: Anti-Fraud, Whaling & BEC (#56/#116)',
      bullets: [
        'Check Reply-To & Root Domain: Attackers spoof friendly display names while hiding external email addresses.',
        'Out-of-Band Verification: Always confirm sudden bank routing or gift-card requests via a known phone number.',
        'Gift Cards & Crypto ATMs: No legitimate boss, bank, or police officer demands urgent payment via gift cards or crypto.',
        'Stay Calm: Urgency and secrecy are designed to stop you from pausing to verify.'
      ]
    },
    journalEntry: 'Harbor Precinct Cyber Case Clear! Sorted 4 community scam reports (#56/#116).'
  },

  side_archives_token_hash: {
    id: 'side_archives_token_hash',
    category: 'cyber_case',
    engine: 'cipher_lab',
    flagKey: 'clearedSideArchivesTokenHash',
    starKey: 'side_archives_token_hash',
    prereqType: 'bootcamp',
    prereqLabel: 'Unlocks after Act 1 (Cyber 101)',
    shortTitle: 'Archives 2F: Reset Token Audit (#89)',
    subtitle: 'Compare weak predictable reset tokens against salted CSPRNG SHA-256 tokens.',
    locationLabel: 'Metro Archives 2F (Rare Stacks)',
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
    engine: 'meter_tuner',
    flagKey: 'clearedSidePierFiberMeter',
    starKey: 'side_pier_fiber_meter',
    prereqType: 'flag',
    prereqValue: 'solvedHarborPierPuzzle',
    prereqLabel: 'Unlocks after Pier Cargo Shift Puzzle',
    shortTitle: 'West Pier: Fiber Cable Inspection (#104)',
    subtitle: 'Slide the optical meter along the harbor relay trunk to locate 2 hidden bend-tap dips.',
    locationLabel: 'Harbor Side (West Freight Pier Cache)',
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
    engine: 'inspector_card',
    flagKey: 'clearedSideAnnexIpsec',
    starKey: 'side_annex_ipsec',
    prereqType: 'seal',
    prereqValue: 'soc_seal',
    prereqLabel: 'Unlocks after Dept 6 (SOC Seal)',
    shortTitle: 'Defense Annex: IPsec & Patch Check (#21/#103)',
    subtitle: 'Match IPsec Transport vs. Tunnel modes and prioritize critical CVE patch updates.',
    locationLabel: 'West Street Defense Annex (Terminal)',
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
    engine: 'meter_tuner',
    flagKey: 'clearedSideAnnexNatPat',
    starKey: 'side_annex_nat_pat',
    prereqType: 'seal',
    prereqValue: 'soc_seal',
    prereqLabel: 'Unlocks after Dept 6 (SOC Seal)',
    shortTitle: 'Defense Annex: NAT vs. PAT Router (#101)',
    subtitle: 'Route 3 live private-to-public translations distinguishing 1:1 NAT from port-based PAT.',
    locationLabel: 'West Street Defense Annex (TA Marcus)',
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
    engine: 'inspector_card',
    flagKey: 'clearedSideExpoCloudResp',
    starKey: 'side_expo_cloud_resp',
    prereqType: 'flag',
    prereqValue: 'completedBlueShieldCeremony',
    prereqLabel: 'Unlocks after Blue Shield Ceremony',
    shortTitle: 'Expo Hall: Cloud Shared Responsibility (#118)',
    subtitle: 'Assign 4 Azure-style cloud tasks to either the Cloud Provider or the Customer.',
    locationLabel: 'West Street Cyber Expo Hall (Devon)',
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
    engine: 'inspector_card',
    flagKey: 'clearedSideExpoEthicsLaw',
    starKey: 'side_expo_ethics_law',
    prereqType: 'flag',
    prereqValue: 'completedBlueShieldCeremony',
    prereqLabel: 'Unlocks after Blue Shield Ceremony',
    shortTitle: 'Expo Hall: Ethics, IP & Privacy Booth (#114/#115)',
    subtitle: 'Decide 4 legal & ethics cases covering whistleblowing, fair use, privacy, and scareware calm.',
    locationLabel: 'West Street Cyber Expo Hall (Mina)',
    destMap: 'west_gymnasium',
    destTarget: 'npc_expo_visitor_2',
    terminalTitle: 'ExpoLaw // Ethics, Fair Use & Privacy (#114/#115)',
    terminalChin: 'CYBER EXPO HALL // CYBER CASE #114/#115',
    stageLabel: 'STAGE 1 / 1: ETHICS, IP & PRIVACY (#114/#115)',
    tourKey: 'side_inspector_card',
    hintKey: 'side_expo_ethics_law',
    hintText: 'CONCEPT HINT (1♥): Approve ethical disclosure, credited educational fair use, and privacy-respecting transfers. Block pirated reposts, leaks, and scareware panic!',
    visualKind: 'generic',
    themeAccent: '#facc15',
    verdicts: [
      { id: 'lawful', label: 'ETHICAL / ALLOWED', cls: 'is-safe' },
      { id: 'violate', label: 'VIOLATION / ESCALATE', cls: 'is-danger' }
    ],
    cards: [
      {
        id: 'el_1',
        badge: 'BOOTH 1 / 4 // FAIR USE',
        title: 'Short Quoted Slide With Full Credit',
        subtitle: 'Non-commercial classroom critique',
        visualTitle: 'EDU FAIR USE',
        visualStatus: 'ATTRIBUTED',
        visualRows: [['USE', '1 short snippet'], ['CREDIT', 'Author cited'], ['PURPOSE', 'Study review']],
        summary: 'Student quotes one diagram paragraph in a class presentation with clear citation and commentary.',
        answer: 'lawful',
        okMsg: 'Allowed! Limited educational commentary with proper attribution aligns with fair use.',
        wrongHint: 'A short credited snippet used for educational commentary is generally allowed!'
      },
      {
        id: 'el_2',
        badge: 'BOOTH 2 / 4 // WHISTLEBLOWING',
        title: 'Report Unfixed Leak Through Safe Channel',
        subtitle: 'Escalates internally after ignored ticket',
        visualTitle: 'RESPONSIBLE REPORT',
        visualStatus: 'ETHICAL',
        visualRows: [['DATA', 'Redacted proof'], ['CHANNEL', 'Ethics / DPO'], ['GOAL', 'Protect users']],
        summary: 'Follows responsible disclosure policy to report a severe student data leak to the official ethics officer.',
        answer: 'lawful',
        okMsg: 'Ethical! Responsible internal escalation with minimal proof protects affected users safely.',
        wrongHint: 'Escalating a serious flaw cleanly to the proper ethics officer with redacted proof is the right path!'
      },
      {
        id: 'el_3',
        badge: 'BOOTH 3 / 4 // CROSS-BORDER PII',
        title: 'Ship EU Student Records With Zero Consent',
        subtitle: 'Ignores data residency & transfer rules',
        visualTitle: 'PRIVACY VIOLATION',
        visualStatus: 'NO CONSENT',
        visualRows: [['DATA', 'Student PII'], ['REGION', 'Unapproved'], ['SAFEGUARD', 'None']],
        summary: 'Copies raw personal records to an unvetted overseas host with zero legal basis or encryption.',
        answer: 'violate',
        okMsg: 'Violation! Cross-border privacy laws require valid legal basis, safeguards, and consent.',
        wrongHint: 'Moving unencrypted PII across borders with zero legal basis breaks privacy law!'
      },
      {
        id: 'el_4',
        badge: 'BOOTH 4 / 4 // SCAREWARE POPUP',
        title: 'Flash Red Siren: "PC INFECTED - CALL NOW!"',
        subtitle: 'Locks browser tab demanding payment',
        visualTitle: 'SCAREWARE LURE',
        visualStatus: 'FAKE ALERT',
        visualRows: [['SOURCE', 'Web ad popup'], ['ACTION', 'Demand $299'], ['REAL FIX', 'Close tab']],
        summary: 'Fake tech-support popup trying to scare users into granting remote access.',
        answer: 'violate',
        okMsg: 'Scareware! Stay calm, close the browser tab/process, and never call popup phone numbers.',
        wrongHint: 'Real antivirus never traps your browser screaming to call a paid hotline!'
      }
    ],
    victoryMsg: 'All 4 ethics, IP, and privacy booth cases resolved cleanly with Mina!',
    guideCard: {
      id: 'card_side_expo_ethics_law',
      title: 'Side Case: Ethics, Fair Use & Privacy (#114/#115)',
      bullets: [
        'Responsible Escalation: Report ignored security risks through proper ethics/legal channels with minimal proof.',
        'Fair Use Basics: Limited educational quoting with clear credit differs from reposting full paid works.',
        'Cross-Border Privacy: Transfer personal data only with valid legal basis, safeguards, and minimization.',
        'Scareware Calm: Close fake virus browser alerts calmly; never call popup tech-support numbers.'
      ]
    },
    journalEntry: 'Expo Hall Cyber Case Clear! Completed Mina\'s Ethics, Fair Use & Privacy Booth (#114/#115).'
  },

  side_expo_deterrence: {
    id: 'side_expo_deterrence',
    category: 'cyber_case',
    engine: 'meter_tuner',
    flagKey: 'clearedSideExpoDeterrence',
    starKey: 'side_expo_deterrence',
    prereqType: 'flag',
    prereqValue: 'completedBlueShieldCeremony',
    prereqLabel: 'Unlocks after Blue Shield Ceremony',
    shortTitle: 'Expo Hall: Deterrence Policy Tuner (#113)',
    subtitle: 'Balance Certainty, Swiftness, and Proportion on 2 campus security policies.',
    locationLabel: 'West Street Cyber Expo Hall (Toby)',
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
    heading: 'CYBER CASE #112 // IAM FAILURE TRIAGE',
    slides: [
      { badge: 'IAM 1 OF 2 - LOGIN PIPELINE', title: 'Every Sign-In Passes 3 Distinct Gates', analogy: 'Think of a badge reader: first it checks your passphrase (Factor 1), then your rotating 6-digit OTP (Factor 2), then your role permissions (RBAC).', visual: ['  Gate 1: Password Hash -> Gate 2: MFA/OTP -> Gate 3: RBAC Role (403)'], takeaway: 'Diagnose which gate failed first before resetting accounts!' },
      { badge: 'IAM 2 OF 2 - READING LOG SIGNALS', title: 'Fast Symptoms Map Straight to the Failing Pillar', analogy: 'A 403 Forbidden after valid login means Authorization (RBAC) worked as intended, NOT a broken password.', visual: ['  Hash Mismatch = Password | Expired OTP = MFA | HTTP 403 = RBAC'], takeaway: 'Clean triage fixes real issues without loosening Least Privilege.' }
    ]
  },
  side_auth_burst: {
    heading: 'CYBER CASE #11 // BRUTE-FORCE VS. TYPOS',
    slides: [
      { badge: 'AUTH 1 OF 2 - NORMAL VS. BOT', title: 'Count Rate, Username Variety & Source IP', analogy: 'One student mistyping a password once is completely normal. A bot firing 48 guesses at admin/root/test in 3 seconds is an attack!', visual: ['  Normal: 1-2 fails -> success (known IP)', '  Attack: High-rate burst OR many accounts hit in seconds'], takeaway: 'Context (rate + accounts + source) separates typos from threats.' },
      { badge: 'AUTH 2 OF 2 - DEFENSES', title: 'Rate Limits, Unique Passwords & MFA Stop Bursts', analogy: 'Even if a bot grabs leaked emails from another breach (credential stuffing), unique passwords and MFA stop access cold.', visual: ['  HTTP 429 Rate Limit | Account Lockout | MFA | SSH Keys'], takeaway: 'Slow down bots and never reuse passwords across sites!' }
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
    heading: 'CYBER CASE #99 // BUSINESS LOGIC FLAWS',
    slides: [
      { badge: 'LOGIC 1 OF 2 - TRUST BOUNDARY', title: 'Never Trust Quantities, Prices, or Coupons From Browsers', analogy: 'Attackers skip your web buttons and send raw API JSON like {"qty":-1, "price":0.01} straight to the backend.', visual: ['  BAD:  Trust client price/qty   |   GOOD: Lookup DB + validate qty >= 1'], takeaway: 'Enforce every business rule strictly on the server!' },
      { badge: 'LOGIC 2 OF 2 - ATOMIC CHECKOUT', title: 'Stop Coupon Stacking With Server Deduplication', analogy: 'Checking coupon uniqueness inside an atomic DB transaction blocks duplicate reuse under rapid requests.', visual: ['  UI disable button != security   |   DB unique lock = security'], takeaway: 'Validate ranges, compute server totals, and lock redemptions.' }
    ]
  },
  side_ctf_crypto_lab: {
    heading: 'CYBER CASE #86/#88 // BASE32, XOR & VIGENERE',
    slides: [
      { badge: 'CTF 1 OF 2 - FORMATS', title: 'Recognize Base32 vs. Base64 vs. Classic Ciphers', analogy: 'CTF challenges love stacking simple transforms. Spot Base32 by uppercase A-Z & 2-7 plus === padding!', visual: ['  Base32:   A-Z, 2-7, ===   |   XOR: byte ^ key   |   Vigenere: keyword'], takeaway: 'Use recipe previews freely before locking your final answer.' },
      { badge: 'CTF 2 OF 2 - MODERN RULE', title: 'Learn Classic Tricks, Deploy Modern Crypto', analogy: 'Single-byte XOR and Vigenere are fun puzzles to break, while production systems rely on AES-GCM & TLS.', visual: ['  Puzzles: Caesar / XOR / Vig  |  Real Systems: AES-256-GCM / TLS'], takeaway: 'Decoding classic layers builds real analyst pattern recognition.' }
    ]
  },
  side_soc_ransomware: {
    heading: 'CYBER CASE #78 // RANSOMWARE IR TABLETOP',
    slides: [
      { badge: 'IR 1 OF 2 - CALM CONTAINMENT', title: 'Isolate Network First, Keep Forensic Evidence', analogy: 'Pulling an infected PC off Wi-Fi/LAN stops ransomware from jumping to shared drives while preserving volatile evidence.', visual: ['  1. Isolate network   2. Preserve logs   3. Patch entry flaw'], takeaway: 'Never panic-format drives before knowing how the attacker entered!' },
      { badge: 'IR 2 OF 2 - CLEAN RECOVERY', title: 'Verified Offline Backups Beat Extortion', analogy: 'Air-gapped or immutable backups let teams rebuild cleanly without paying criminals.', visual: ['  Offline Backup + Patched Build + Honest Incident Report'], takeaway: 'Preparation turns ransomware into a manageable recovery drill.' }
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
    heading: 'CYBER CASE #56/#116 // ANTI-FRAUD & BEC',
    slides: [
      { badge: 'FRAUD 1 OF 2 - IMPERSONATION', title: 'Spotting Whaling, BEC & Fake Support Scams', analogy: 'Scammers spoof boss names or police callers and create intense urgency so you skip double-checking.', visual: ['  Red flags: Gift cards, crypto ATMs, sudden bank changes, secrecy'], takeaway: 'Urgency + unusual payment method = pause and verify!' },
      { badge: 'FRAUD 2 OF 2 - OUT-OF-BAND CHECK', title: 'Confirm Requests Through a Separate Known Channel', analogy: 'Never reply to the suspicious email asking "Is this real?" Call the official number you already trust.', visual: ['  Verify Reply-To domain -> Call known official number'], takeaway: 'A 30-second callback defeats nearly every BEC & whaling lure.' }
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
    heading: 'CYBER CASE #114/#115 // ETHICS, IP & PRIVACY',
    slides: [
      { badge: 'LAW 1 OF 2 - ETHICS & IP', title: 'Responsible Disclosure & Educational Fair Use', analogy: 'Defenders protect users using authorized channels, redacted proof, and credited educational quotes.', visual: ['  Allowed: Credited study snippet & ethics-channel report', '  Blocked: Unconsented PII export & scareware panic'], takeaway: 'Good cyber work is both technically smart and legally sound.' },
      { badge: 'LAW 2 OF 2 - PRIVACY & CALM', title: 'Respect Cross-Border Data Laws & Ignore Scareware', analogy: 'Moving personal data across borders needs legal safeguards, and fake virus popups rely on panic.', visual: ['  Legal basis + safeguards | Close scareware tabs calmly!'], takeaway: 'Verify laws, protect privacy, and never call popup hotlines.' }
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
