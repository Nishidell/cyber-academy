// Dept 3: Arcade & Merch Wing (Web Seal)
// Web Enumeration (/robots.txt), IDOR (/api/order?cadet_id=), Race Conditions (POST /api/redeem), & Field Guide Card #3

export const DEPT3_DATA = {
  id: 'dept3_arcade_merch',
  sealId: 'web_seal',
  sealName: 'Web Seal',
  title: 'AcademyDevTools // Merch Portal & API Inspector',
  briefing:
    'All 5 limited-edition Cyber Academy hoodies vanished from a single voucher! Inspect /robots.txt, test the /api/order IDOR parameter, analyze the 5-hit Race Condition timeline, and patch the portal.',
  routes: [
    {
      path: '/',
      status: '200 OK',
      summary: 'Public Merch Storefront',
      body: [
        'CYBER ACADEMY MERCH STORE (v1.4)',
        '----------------------------------------',
        '- Limited Cyber Hoodie .... STOCK: 0 (DRAINED!)',
        '- Packet Sticker Pack ..... STOCK: 18',
        '- Tux Keychain ............ STOCK: 12',
        '',
        'Hint: Check /robots.txt to see if developers hid any staging routes!'
      ]
    },
    {
      path: '/robots.txt',
      status: '200 OK',
      summary: 'Search Engine Crawler Rules (Public File!)',
      alert: true,
      body: [
        'User-agent: *',
        'Allow: /',
        'Allow: /shop',
        'Disallow: /dev-vouchers',
        '',
        '# TODO (dev): remove /dev-vouchers before Grand Showcase!'
      ]
    },
    {
      path: '/dev-vouchers',
      status: '200 OK (UNPROTECTED!)',
      summary: 'Hidden Staging Voucher Console',
      alert: true,
      body: [
        '=== STAGING VOUCHER DEBUG PANEL ===',
        'WARNING: No login check on staging route!',
        '',
        'Discovered Internal API Endpoints:',
        '  1. GET  /api/order?cadet_id=1042   (Fetch voucher order by numeric ID)',
        '  2. POST /api/redeem                (Redeem hoodie voucher - limit 1 use)',
        '',
        'Note from #PhantomPacket: "Disallow in robots.txt is NOT access control!"'
      ]
    }
  ],
  idorRecords: [
    {
      id: '1042',
      label: 'cadet_id=1042 (You)',
      isLeak: false,
      status: '200 OK',
      note: 'Normal response: your own logged-in Cadet session (ID 1042).',
      json: [
        '{',
        '  "cadet_id": 1042,',
        '  "owner": "cadet.rookie",',
        '  "voucher_code": "ACAD-1042-STD",',
        '  "item": "Packet Sticker Pack",',
        '  "uses_left": 1',
        '}'
      ]
    },
    {
      id: '1001',
      label: 'cadet_id=1001 (Other Cadet!)',
      isLeak: true,
      status: '200 OK - IDOR LEAK!',
      note: 'VULNERABILITY: Server returned Alex Rivera\'s private voucher without checking if you own ID 1001!',
      json: [
        '{',
        '  "cadet_id": 1001,',
        '  "owner": "alex.rivera",',
        '  "voucher_code": "FREE-HOODIE-2026",',
        '  "item": "Limited Cyber Hoodie",',
        '  "uses_left": 1,',
        '  "debug_warning": "NO SERVER-SIDE OWNERSHIP CHECK (IDOR)!"',
        '}'
      ]
    },
    {
      id: '1002',
      label: 'cadet_id=1002 (Kai)',
      isLeak: true,
      status: '200 OK - IDOR LEAK!',
      note: 'VULNERABILITY: Changing the URL number also exposes Kai Chen\'s private order!',
      json: [
        '{',
        '  "cadet_id": 1002,',
        '  "owner": "kai.chen",',
        '  "voucher_code": "KAI-CAFE-KEYCHAIN",',
        '  "item": "Tux Keychain",',
        '  "uses_left": 1',
        '}'
      ]
    }
  ],
  raceTimeline: [
    {
      req: 'REQ #1',
      offset: '+0ms',
      method: 'POST /api/redeem',
      detail: 'Read uses_left = 1 -> APPROVED (Hoodie #1 dispensed)',
      stale: false
    },
    {
      req: 'REQ #2',
      offset: '+1ms',
      method: 'POST /api/redeem',
      detail: 'Read uses_left = 1 (STALE! Lock missing) -> APPROVED (Hoodie #2)',
      stale: true
    },
    {
      req: 'REQ #3',
      offset: '+2ms',
      method: 'POST /api/redeem',
      detail: 'Read uses_left = 1 (STALE! Lock missing) -> APPROVED (Hoodie #3)',
      stale: true
    },
    {
      req: 'REQ #4',
      offset: '+3ms',
      method: 'POST /api/redeem',
      detail: 'Read uses_left = 1 (STALE! Lock missing) -> APPROVED (Hoodie #4)',
      stale: true
    },
    {
      req: 'REQ #5',
      offset: '+4ms',
      method: 'POST /api/redeem',
      detail: 'Read uses_left = 1 (STALE! Lock missing) -> APPROVED (Hoodie #5)',
      stale: true
    }
  ],
  questions: [
    {
      id: 'q_enum',
      prompt: '1. Which public file leaked the hidden "/dev-vouchers" staging route?',
      options: [
        { value: 'robots', label: '/robots.txt (Disallow rules are public to everyone)' },
        { value: 'css', label: '/styles/main.css' },
        { value: 'favicon', label: '/favicon.ico' }
      ],
      answer: 'robots',
      hint: 'Check Tab 1 (ROUTES) and inspect /robots.txt! Remember: Disallow only asks search bots nicely - it never hides URLs from humans.'
    },
    {
      id: 'q_idor',
      prompt: '2. Why could anyone read another cadet\'s voucher by changing cadet_id=1042 to 1001?',
      options: [
        { value: 'typo', label: 'A phishing typo in the domain name' },
        {
          value: 'idor',
          label: 'IDOR (Insecure Direct Object Reference) - missing server-side ownership check'
        },
        { value: 'wifi', label: 'Slow campus Wi-Fi latency' }
      ],
      answer: 'idor',
      hint: 'Check Tab 2 (API & IDOR): the backend trusted the URL parameter without verifying that the logged-in user owns that cadet_id.'
    },
    {
      id: 'q_race',
      prompt: '3. How should the backend stop 5 simultaneous POST /api/redeem hits from draining 5 hoodies?',
      options: [
        { value: 'hide_btn', label: 'Just hide the Redeem button in CSS after 1 click' },
        {
          value: 'atomic_lock',
          label: 'Use an atomic database transaction / row lock (or idempotency key) so only 1 redeem succeeds'
        },
        { value: 'allow_all', label: 'Give every cadet 5 hoodies by default' }
      ],
      answer: 'atomic_lock',
      hint: 'Client-side UI tricks can be bypassed with parallel HTTP requests. Fix race conditions on the server using atomic transactions / locks!'
    }
  ],
  guideCard: {
    id: 'guide_web_idor_race',
    title: 'Dept 3: Sessions, IDOR & Race Conditions',
    bullets: [
      'Sessions, Cookies & Discovery: Session cookies remember who is logged in. Unlisted paths and /robots.txt Disallow rules are NOT security locks against basic directory discovery.',
      'IDOR & Act 1 Authorization: IDOR happens when an API trusts a raw URL ID (?cadet_id=1001) instead of checking your server-side Authorization against the logged-in session.',
      'IDOR Fix: Always verify object ownership on the server using the authenticated session cookie (never rely on hiding IDs).',
      'Concurrency & Race Conditions: Parallel requests (e.g., 5 simultaneous POST /api/redeem hits) read the same balance before the first write finishes.',
      'Race Condition Fix: Use atomic database transactions, row locks (SELECT ... FOR UPDATE), or idempotency keys (CSS hiding fails!).'
    ]
  },
  journalEntry:
    'Cleared Arcade & Merch Wing! Found /dev-vouchers via /robots.txt, caught the /api/order IDOR leak, patched the 5-hit POST /api/redeem race condition, and earned the Web Seal.'
};
