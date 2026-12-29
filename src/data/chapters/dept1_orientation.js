// Dept 1: Orientation Hall (Identity Seal) - Event Viewer logs, audit questions, & Field Guide card

export const DEPT1_DATA = {
  id: 'dept1_orientation',
  sealId: 'identity_seal',
  sealName: 'Identity Seal',
  title: 'ORIENTATION HALL - EVENT VIEWER AUDIT',
  briefing:
    'The Orientation welcome screen is locked after an unauthorized Admin change. Filter the Windows Security logs, find the rogue account, and submit verified evidence.',
  filters: [
    { id: 'ALL', label: 'ALL' },
    { id: '4720', label: '4720 Created' },
    { id: '4732', label: '4732 Group+' },
    { id: '4624', label: '4624 Login' },
    { id: '4625', label: '4625 Failed' }
  ],
  logs: [
    {
      time: '08:02:11',
      eventId: '4624',
      account: 'dean.vera',
      summary: 'Successful interactive login (Type 2)',
      details:
        'Event 4624 (Successful Login): Authorized Academy Director signed in at Reception Console.'
    },
    {
      time: '08:09:44',
      eventId: '4625',
      account: 'kai.chen',
      summary: 'Failed login - invalid password (1 attempt)',
      details:
        'Event 4625 (Failed Login): Single password typo by student Kai Chen. Succeeded 12 seconds later.'
    },
    {
      time: '08:11:03',
      eventId: '4624',
      account: 'mika.sato',
      summary: 'Successful interactive login (Type 2)',
      details:
        'Event 4624 (Successful Login): Normal student badge sign-in at Cadet Kiosk #02.'
    },
    {
      time: '08:14:19',
      eventId: '4720',
      account: 'phantom_guest',
      summary: 'New local user account created by kiosk_setup',
      details:
        'Event 4720 (Account Created): Created using weak default onboarding password "Welcome2026!" left active from setup.'
    },
    {
      time: '08:14:22',
      eventId: '4732',
      account: 'phantom_guest',
      summary: 'Member added to security-enabled local group: Administrators',
      details:
        'Event 4732 (Local Group Add): "phantom_guest" was granted full local Administrators privilege (violates Least Privilege).'
    },
    {
      time: '08:15:05',
      eventId: '4624',
      account: 'phantom_guest',
      summary: 'Remote network login (Type 3) -> Welcome screen locked',
      details:
        'Event 4624 (Successful Login): Rogue admin account signed in remotely and pinned a Phantom Packet prank screen.'
    }
  ],
  questions: [
    {
      id: 'q_account',
      prompt: '1. Which rogue account escalated privileges before the kiosk froze?',
      options: [
        { value: 'kai.chen', label: 'kai.chen' },
        { value: 'phantom_guest', label: 'phantom_guest' },
        { value: 'mika.sato', label: 'mika.sato' }
      ],
      answer: 'phantom_guest',
      hint: 'Check the Roster Book clue and filter Event ID 4720 or 4732.'
    },
    {
      id: 'q_event_id',
      prompt: '2. Which Windows Event ID proves a new local user account was created?',
      options: [
        { value: '4624', label: 'Event ID 4624' },
        { value: '4625', label: 'Event ID 4625' },
        { value: '4720', label: 'Event ID 4720' }
      ],
      answer: '4720',
      hint: 'Tap the log filters: 4624 is Login, 4625 is Failed Login, and 4720 is Account Created.'
    },
    {
      id: 'q_fix',
      prompt: '3. How should you remediate this issue properly?',
      options: [
        {
          value: 'reboot',
          label: 'Reboot the monitor and leave the account active'
        },
        {
          value: 'least_priv',
          label: 'Remove from Administrators, disable account, rotate weak default password'
        },
        {
          value: 'grant_all',
          label: 'Add every cadet to Administrators so anyone can unlock it'
        }
      ],
      answer: 'least_priv',
      hint: 'Apply Least Privilege: remove unauthorized Admin rights and eliminate weak default credentials.'
    }
  ],
  guideCard: {
    id: 'guide_identity_logs',
    title: 'Dept 1: Identity, Event Logs & OSINT',
    bullets: [
      'Normal Log Anatomy: Every line shows Timestamp + User + Source IP + Action + Result (learn normal 4624 lines first so odd lines stand out!).',
      'Event ID 4720 / 4732: New local user account created (4720) and added to a privileged group like Administrators (4732).',
      'Event ID 4624 / 4625: Successful login (4624) vs. failed login attempt (4625; bursts signal brute force).',
      'Least Privilege: Give accounts only the minimum permissions needed, never standing Admin rights or default onboarding passwords.',
      'OSINT & Privacy Bridge: Overshared public details (birthdays, pet names, setup notes) help attackers guess passwords or impersonate users.'
    ]
  },
  journalEntry:
    'Cleared Orientation Hall! Audited Event IDs 4720 & 4732, removed phantom_guest from Administrators, and earned the Identity Seal.'
};
