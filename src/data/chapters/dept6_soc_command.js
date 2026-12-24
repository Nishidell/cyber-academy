// Dept 6: SOC Command (SOC Seal & Blue Shield License Finale)
// SIEM Triage (Events vs. Alerts vs. Leads), Host/Network Correlation (Red-String Board), & Evidence-Based Escalation

export const DEPT6_DATA = {
  id: 'dept6_soc_command',
  sealId: 'soc_seal',
  sealName: 'SOC Seal',
  title: 'AcademySOC // SIEM Triage & Red-String Correlation Board',
  briefing:
    'Triage 4 incoming campus SIEM alerts (filtering scheduled maintenance and harmless typos from the true lead), correlate MAC address + Badge Swipe + Tool Signature on the Red-String Evidence Board, and file your evidence-based SOC Attribution Report!',
  triageAlerts: [
    {
      id: 'a1',
      time: '07:55',
      host: 'MEDIA-SCAN-02',
      title: 'Internal Port Scan (Port 80/443)',
      detail: 'Approved Ticket #402: Scheduled Media Club Showcase Website Check.',
      isTrueLead: false,
      okMsg: 'Closed Alert #1! Pre-approved maintenance matching Ticket #402 is benign scheduled activity.',
      wrongHint:
        'Look closely at Ticket #402: the Media Club scheduled and authorized this scan! Close authorized activity as BENIGN.'
    },
    {
      id: 'a2',
      time: '08:09',
      host: 'QUAD-KIOSK-01',
      title: 'Event 4625: 1x Failed Login (kai.chen)',
      detail: 'Single typo followed 4 seconds later by Event 4624 success from same desk.',
      isTrueLead: false,
      okMsg: 'Closed Alert #2! A single password typo followed by a normal login is ordinary human error.',
      wrongHint:
        'A single Event 4625 typo by kai.chen followed by a successful login is harmless noise - not an active breach!'
    },
    {
      id: 'a3',
      time: '09:30',
      host: 'LIB-DB-PRIMARY',
      title: 'Encrypted Nightly Snapshot Sync',
      detail: 'Signed cron job -> Campus Cold-Storage Vault (SHA-256 verified).',
      isTrueLead: false,
      okMsg: 'Closed Alert #3! Verified automated backups are healthy availability controls.',
      wrongHint:
        'This signed cron backup matches scheduled library maintenance! Close benign baseline events.'
    },
    {
      id: 'a4',
      time: '09:46',
      host: 'STUDY-ANNEX-PC04',
      title: 'Outbound Automation Script',
      detail: 'MAC AA:42:7C | User-Agent: "PhantomCrew-Run/1.0" -> Beacon to Showcase Staging.',
      isTrueLead: true,
      okMsg:
        'TRUE LEAD ESCALATED! Study Annex PC #04 ran "PhantomCrew-Run/1.0" from MAC AA:42:7C! Opening the Red-String Evidence Board!',
      wrongHint:
        'Wait! Study Annex PC #04 sent "PhantomCrew-Run/1.0" - the EXACT tool signature across all 5 campus wings! ESCALATE this true lead!'
    }
  ],
  // Catalog #68 Red-String Board pairs (personalized dynamically for Mika vs Ren in minigame!)
  evidencePairs: [
    {
      id: 'p_mac',
      leftCode: 'A1 // HOST MAC',
      leftTitle: 'PC #04 -> AA:42:7C',
      leftSub: '09:46 Script Source',
      rightCode: 'B1 // DHCP LEASE',
      rightTitle: 'AA:42:7C -> {CRUSH_ACCT}',
      rightSub: 'Campus Wi-Fi Registry',
      okMsg: 'String #1 Linked! MAC AA:42:7C ties the Study Annex script directly to {CRUSH}\'s registered laptop!',
      wrongHint: 'Match Host MAC AA:42:7C with the DHCP Lease record carrying that exact same hardware MAC!'
    },
    {
      id: 'p_badge',
      leftCode: 'A2 // DOOR SENSOR',
      leftTitle: 'Study Annex Swipe',
      leftSub: '09:41 - 09:50 Window',
      rightCode: 'B2 // BADGE LOG',
      rightTitle: 'ID #{CRUSH_ACCT}',
      rightSub: 'Solo Annex Entry 09:41',
      okMsg: 'String #2 Linked! Physical Badge Log confirms {CRUSH} was the ONLY student inside Study Annex at 09:46!',
      wrongHint: 'Match the Study Annex Door Sensor timestamp (09:41-09:50) with the physical Student ID Badge Swipe!'
    },
    {
      id: 'p_ua',
      leftCode: 'A3 // 5-WING SIG',
      leftTitle: 'PhantomCrew-Run/1.0',
      leftSub: 'Depts 1-5 Audit Trail',
      rightCode: 'B3 // DRAFT MEMO',
      rightTitle: 'Red-Team Stress Test',
      rightSub: 'Fix Sloppy Configs!',
      okMsg: 'String #3 Linked! All 3 host, badge, and network artifacts converge -> Phantom Packet Leader is {CRUSH}!',
      wrongHint: 'Match the 5-wing User-Agent signature "PhantomCrew-Run/1.0" with the Red-Team Showcase Stress-Test memo!'
    }
  ],
  reportPolicies: [
    {
      id: 'trueLead',
      label: '1. TRUE LEAD TO ESCALATE',
      answer: 'annex_pc04',
      options: [
        { value: 'media_scan', label: 'Media Club Scheduled Scan (Ticket #402)' },
        { value: 'kai_typo', label: 'Kai Chen 1x Event 4625 Login Typo' },
        { value: 'annex_pc04', label: 'Study Annex PC #04 (PhantomCrew-Run/1.0)' }
      ],
      wrongHint:
        'Check Report #1: Scheduled scans (Ticket #402) and single typos are benign noise - escalate Study Annex PC #04!'
    },
    {
      id: 'attribution',
      label: '2. VERIFIED LEADER (CORRELATED EVIDENCE)',
      answer: 'crush',
      options: [
        { value: 'kai', label: 'Kai Chen (kai.chen) - Guess from typo' },
        { value: 'vera', label: 'Dean Vera (dean.vera) - Director account' },
        { value: 'crush', label: '{CRUSH} ({CRUSH_ACCT}) - MAC + Badge + UA' }
      ],
      wrongHint:
        'Check Report #2: Never guess! Your Red-String Board correlated MAC AA:42:7C + Annex Badge 09:41 + PhantomCrew-Run/1.0 directly to {CRUSH}!'
    },
    {
      id: 'action',
      label: '3. EVIDENCE-BASED SOC RESPONSE',
      answer: 'escalate_fix',
      options: [
        { value: 'wipe_logs', label: 'Delete SIEM logs to hide the incident' },
        { value: 'escalate_fix', label: 'Escalate correlated report & harden configs' },
        { value: 'ban_all', label: 'Ban all students without checking logs' }
      ],
      wrongHint:
        'Check Report #3: Professional SOC analysts preserve logs, escalate correlated evidence to leadership, and fix root-cause weaknesses!'
    }
  ],
  guideCard: {
    id: 'guide_soc_command',
    title: 'Dept 6: SOC Command, SIEM Triage & Correlation',
    bullets: [
      'Events vs. Alerts vs. Leads: Raw Events happen constantly; SIEM Alerts flag unusual rules; True Leads survive context checks (tickets, baselines).',
      'Filtering Alert Fatigue: Always cross-check maintenance tickets (e.g. Ticket #402) and normal human typos (single Event 4625) before escalating.',
      'Host & Network Correlation: Strong attribution links independent evidence sources (MAC/DHCP lease + physical badge swipe + timestamps + tool User-Agent).',
      'Evidence-Based Escalation: Never accuse on instinct or delete logs - document exact timestamps, artifacts, and remediation steps for decision makers.',
      'Purple Team Mindset: Red Teams test defenses to expose sloppy configs; Blue Teams monitor, detect, and harden systems before real attackers strike!'
    ]
  },
  journalEntry:
    'Cleared Dept 6: SOC Command! Triaged SIEM alerts, correlated MAC AA:42:7C + Study Annex badge swipes + PhantomCrew-Run/1.0 on the Red-String Board, and unmasked Mika as the secret Red-Team leader of Phantom Packet!'
};
