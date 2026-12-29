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
      leftCode: 'ARTIFACT 1 | NETWORK ALERT',
      leftTitle: 'Host: Study Annex PC #04',
      leftSub: 'MAC: AA:42:7C | Time: 09:46',
      rightCode: 'RECORD A | WI-FI DHCP LEASE',
      rightTitle: 'MAC: AA:42:7C',
      rightSub: 'Laptop Owner: {CRUSH_ACCT}',
      okMsg: 'Linked! Hardware MAC AA:42:7C ties Study Annex PC #04 directly to {CRUSH}\'s registered laptop!',
      wrongHint: 'Look for the matching shared hardware ID: find the Campus Wi-Fi DHCP Lease carrying MAC: AA:42:7C!'
    },
    {
      id: 'p_badge',
      leftCode: 'ARTIFACT 2 | DOOR SENSOR',
      leftTitle: 'Room: Study Annex',
      leftSub: 'Time: 09:41 - 09:50 Window',
      rightCode: 'RECORD B | ID BADGE LOG',
      rightTitle: 'Room: Study Annex (Solo Entry)',
      rightSub: 'Time: 09:41 | ID: {CRUSH_ACCT}',
      okMsg: 'Linked! Physical ID Badge Log confirms {CRUSH} was the ONLY student inside Study Annex at 09:41 - 09:50!',
      wrongHint: 'Look for the matching room and timestamp: find the ID Badge Log showing Study Annex entry at Time: 09:41!'
    },
    {
      id: 'p_ua',
      leftCode: 'ARTIFACT 3 | SCRIPT TRAIL',
      leftTitle: 'UA: PhantomCrew-Run/1.0',
      leftSub: 'Seen in Depts 1-5 audit logs',
      rightCode: 'RECORD C | RED-TEAM MEMO',
      rightTitle: 'UA: PhantomCrew-Run/1.0',
      rightSub: 'Draft: Campus Config Stress-Test',
      okMsg: 'All 3 evidence pairs linked! MAC + Badge + User-Agent all converge on {CRUSH} ({CRUSH_ACCT}). File your Final SOC Report!',
      wrongHint: 'Look for the matching User-Agent string: pair UA: PhantomCrew-Run/1.0 with the Red-Team Stress-Test memo carrying the same UA!'
    }
  ],
  reportPolicies: [
    {
      id: 'trueLead',
      label: '1. TRUE LEAD TO ESCALATE',
      recap: 'Stage 2 Recap: Ticket #402 and Kai\'s 1x typo were benign noise. Only Study Annex PC #04 ran unapproved UA: PhantomCrew-Run/1.0.',
      answer: 'annex_pc04',
      options: [
        { value: 'media_scan', label: 'Media Club Scheduled Scan (Ticket #402)' },
        { value: 'kai_typo', label: 'Kai Chen 1x Event 4625 Login Typo' },
        { value: 'annex_pc04', label: 'Study Annex PC #04 (PhantomCrew-Run/1.0)' }
      ],
      optionHints: {
        media_scan: 'Wrong classification on #1: Media Club Scan matched approved Ticket #402 (benign maintenance). Escalate Study Annex PC #04 instead!',
        kai_typo: 'Wrong classification on #1: Kai Chen\'s single Event 4625 typo succeeded 4 seconds later (benign human error). Escalate Study Annex PC #04!'
      },
      wrongHint:
        'Check Finding #1: Scheduled scans (Ticket #402) and single typos are benign noise - escalate Study Annex PC #04!'
    },
    {
      id: 'attribution',
      label: '2. VERIFIED LEADER (CORRELATED)',
      recap: 'Stage 2 Recap: Linked MAC AA:42:7C + 09:41 Study Annex Badge + UA: PhantomCrew-Run/1.0 all point directly to {CRUSH} ({CRUSH_ACCT}).',
      answer: 'crush',
      options: [
        { value: 'kai', label: 'Kai Chen (kai.chen) - Guess from 1x typo' },
        { value: 'vera', label: 'Dean Vera (dean.vera) - Director account' },
        { value: 'crush', label: '{CRUSH} ({CRUSH_ACCT}) - MAC + Badge + UA' }
      ],
      optionHints: {
        kai: 'Wrong attribution on #2: Kai Chen only had a harmless login typo and zero links on the Evidence Board. Follow your Stage 2 MAC + Badge + UA proof!',
        vera: 'Wrong attribution on #2: Dean Vera had no MAC, badge, or User-Agent link to Study Annex PC #04. Match your verified Stage 2 correlation!'
      },
      wrongHint:
        'Check Finding #2: Never guess! Your Evidence Board correlated MAC AA:42:7C + Annex Badge 09:41 + PhantomCrew-Run/1.0 directly to {CRUSH}!'
    },
    {
      id: 'action',
      label: '3. EVIDENCE-BASED SOC RESPONSE',
      recap: 'Stage 2 Recap: Proper SOC response preserves audit trails, escalates correlated evidence, and patches root-cause config flaws.',
      answer: 'escalate_fix',
      options: [
        { value: 'wipe_logs', label: 'Delete SIEM logs to hide the incident' },
        { value: 'escalate_fix', label: 'Escalate correlated report & harden configs' },
        { value: 'ban_all', label: 'Ban all students without checking logs' }
      ],
      optionHints: {
        wipe_logs: 'Wrong response on #3: Deleting SIEM logs destroys forensic evidence and violates incident response policy. Preserve logs and escalate!',
        ban_all: 'Wrong response on #3: Banning all students ignores your targeted evidence and disrupts innocent cadets. Escalate the verified report and harden configs!'
      },
      wrongHint:
        'Check Finding #3: Professional SOC analysts preserve logs, escalate correlated evidence to leadership, and fix root-cause weaknesses!'
    }
  ],
  guideCard: {
    id: 'guide_soc_command',
    title: 'Dept 6: SOC, Log Sources, Correlation & IR',
    bullets: [
      'Defense-in-Depth Log Sources: SIEMs combine Firewall (allow/block), IDS vs. IPS (IDS alerts; IPS blocks), VPN (remote logins), and Endpoint/EDR (host processes & logins).',
      'Triage Ladder & Tampering: Raw Events -> SIEM Alerts -> True Leads (check tickets first!). Watch for log clearing / timestomping by cross-checking independent timestamps.',
      'Evidence-Based Correlation: Link verifiable artifacts across sources (MAC/DHCP lease + physical badge swipe + timestamps + tool User-Agent), never guesses.',
      'Incident Response (IR) 6-Step Loop: Detect -> Analyze -> Contain -> Eradicate -> Recover -> Report / Lessons Learned.',
      'Purple Team Mindset: Red Teams test defenses to expose sloppy configs; Blue Teams monitor, preserve evidence, and harden root causes.'
    ]
  },
  journalEntry:
    'Cleared Dept 6: SOC Command! Triaged SIEM alerts, correlated MAC AA:42:7C + Study Annex badge swipes + PhantomCrew-Run/1.0 on the Red-String Board, and unmasked Mika as the secret Red-Team leader of Phantom Packet!'
};
