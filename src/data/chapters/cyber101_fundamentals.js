// Act 1: Freshman Bootcamp (Cyber 101) - Batch 1 Data
// Station 101-A: Accounts, Strong Passwords, MFA (2FA), & Least Privilege (Guest Pass vs. Master Key)
// Station 101-B: CIA Triad, Common Internet Scams (Phishing, Smishing, Vishing, Scareware), & Public Wi-Fi Safety

export const CYBER101_A_DATA = {
  id: 'cyber101_access',
  flagKey: 'cleared101A',
  title: 'Cyber 101-A // Passwords, MFA & Least Privilege',
  privilegeCards: [
    {
      id: 'p1',
      role: 'Visiting Parent on Campus Tour',
      task: 'Walk through the lobby and view public showcase posters.',
      needsAdmin: false,
      okMsg: 'Correct! Visitors only need a Standard Guest Pass, never Admin keys!',
      wrongHint: 'Apply Least Privilege: a visitor only needs to browse public areas, so give them a STANDARD USER pass!'
    },
    {
      id: 'p2',
      role: 'Freshman Library Helper',
      task: 'Scan returned books and check due dates at the library desk.',
      needsAdmin: false,
      okMsg: 'Nice! Checking books only needs Standard access, not full system-wide Admin rights!',
      wrongHint: 'Does scanning library books require changing school passwords or deleting servers? No - pick STANDARD USER!'
    },
    {
      id: 'p3',
      role: 'Dean Vera (Academy System Director)',
      task: 'Install security updates and disable compromised campus accounts.',
      needsAdmin: true,
      okMsg: 'Spot on! System Directors genuinely need Admin permissions to patch and protect campus systems.',
      wrongHint: 'Dean Vera manages security patches and system accounts - this is the rare role that actually needs ADMIN!'
    },
    {
      id: 'p4',
      role: 'Dorm Wi-Fi Printer Service',
      task: 'Print homework PDFs sent from student laptops.',
      needsAdmin: false,
      okMsg: 'Awesome! A printer only needs permission to print - keeping it Standard limits damage if hacked!',
      wrongHint: 'Never give everyday devices like printers full ADMIN keys! Give it STANDARD USER access only.'
    }
  ],
  guideCard: {
    id: 'guide_101_access',
    title: 'Cyber 101-A: Passwords, MFA & Least Privilege',
    bullets: [
      'Length Beats Cleverness: Short passwords like "123456" or "P@ss1" crack in seconds. Aim for 12+ character passphrases (e.g. "Blue-Owl-Campus-84!").',
      'Never Reuse Passwords: If one shopping site gets breached, attackers test that same password everywhere else (Credential Stuffing). Use a Password Manager.',
      'MFA (Multi-Factor Authentication): Combines what you KNOW (password) + what you HAVE (phone authenticator app or hardware key), blocking 99% of takeovers.',
      'Least Privilege: Only give each person or device the minimum access needed for their job - Guest Pass for daily tasks, Master Key (Admin) only when truly required!'
    ]
  },
  journalEntry:
    'Cleared Cyber 101-A (Freshman Bootcamp)! Mastered strong passphrases, MFA (2FA), and Standard vs. Admin Least Privilege on my Dorm Desk PC.'
};

export const CYBER101_B_DATA = {
  id: 'cyber101_threats',
  flagKey: 'cleared101B',
  title: 'Cyber 101-B // CIA Triad, Scams & Public Wi-Fi Safety',
  ciaItems: [
    {
      id: 'c1',
      title: 'Locking Your Private Messages with Encryption',
      desc: 'So classmates or Wi-Fi snoops cannot secretly read your DMs.',
      pillar: 'C',
      okMsg: 'Confidentiality! Keeping private information hidden from unauthorized eyes.',
      wrongHint: 'Think: keeping a secret PRIVATE so others cannot read it = CONFIDENTIALITY (C)!'
    },
    {
      id: 'c2',
      title: 'Digital Checksum on Exam Grades',
      desc: 'Detecting immediately if someone tries to silently edit a score from 70 to 100.',
      pillar: 'I',
      okMsg: 'Integrity! Guaranteeing data stays accurate and untampered.',
      wrongHint: 'Think: stopping silent edits or tampering so data stays trustworthy = INTEGRITY (I)!'
    },
    {
      id: 'c3',
      title: 'Backup Power & Extra Servers on Registration Day',
      desc: 'Making sure the campus website stays online even when 2,000 students log in at once.',
      pillar: 'A',
      okMsg: 'Availability! Ensuring systems stay up and reachable whenever real users need them.',
      wrongHint: 'Think: keeping a website or file ONLINE and accessible when needed = AVAILABILITY (A)!'
    },
    {
      id: 'c4',
      title: 'Requiring a Password + MFA Before Viewing Medical Records',
      desc: 'Only the student and school nurse are allowed to open the health file.',
      pillar: 'C',
      okMsg: 'Confidentiality! Restricting sensitive files strictly to authorized people.',
      wrongHint: 'Preventing unauthorized people from viewing sensitive data = CONFIDENTIALITY (C)!'
    },
    {
      id: 'c5',
      title: 'Offline Cold Backups Against Ransomware',
      desc: 'Restoring the campus library catalog quickly so students can still check out books.',
      pillar: 'A',
      okMsg: 'Availability! Backups keep essential services running even after an attack or crash.',
      wrongHint: 'Restoring access quickly so people can use the system again = AVAILABILITY (A)!'
    },
    {
      id: 'c6',
      title: 'Verifying a Software Download Hash Before Installing',
      desc: 'Proving the installer file was not secretly modified with malware during download.',
      pillar: 'I',
      okMsg: 'Integrity! Hashing proves a file is 100% genuine and unaltered.',
      wrongHint: 'Proving a file has not been altered or tampered with = INTEGRITY (I)!'
    }
  ],
  threatCards: [
    {
      id: 't1',
      channel: 'EMAIL PHISHING',
      sender: 'admin@cyber-acaderny-verify.net',
      headline: 'URGENT: Account closes in 10 mins!',
      body: 'Click this link and re-enter your campus password right now to avoid suspension.',
      isScam: true,
      okMsg: 'SCAM SPOTTED! Classic Email Phishing: fake urgency + misspelled domain ("acaderny-verify.net")!',
      wrongHint: 'Watch out! Fake 10-minute panic + lookalike domain ("acaderny") = classic EMAIL PHISHING scam!'
    },
    {
      id: 't2',
      channel: 'SMS SMISHING',
      sender: '+1 (555) 019-9988',
      headline: 'DELIVERY HELD AT WAREHOUSE',
      body: 'Your dorm parcel has an unpaid $1.99 fee. Tap tiny-pay99.xyz to enter your bank card!',
      isScam: true,
      okMsg: 'SCAM SPOTTED! That is SMISHING (SMS Phishing) - scammers use fake delivery texts to steal cards!',
      wrongHint: 'Never tap random payment links in unexpected delivery texts - that is SMS SMISHING!'
    },
    {
      id: 't3',
      channel: 'BROWSER POP-UP',
      sender: 'FLASHING RED WINDOW',
      headline: 'WARNING: 47 VIRUSES DETECTED!!',
      body: 'Your device will explode in 30 seconds! Call 1-800-FAKE-FIX and install RemoteHelper now!',
      isScam: true,
      okMsg: 'SCAM SPOTTED! That is SCAREWARE - real browsers never flash fake virus alarms asking you to call a number!',
      wrongHint: 'Flashing fake virus pop-ups demanding a phone call or download are SCAREWARE scams - close the tab!'
    },
    {
      id: 't4',
      channel: 'CAFE WI-FI LIST',
      sender: 'SSID: Free_Mall_WiFi_OPEN',
      headline: 'No Password | Open Network (No HTTPS)',
      body: 'Connect to open unencrypted public Wi-Fi to log into your personal bank and school admin account.',
      isScam: true,
      okMsg: 'UNSAFE WI-FI BLOCKED! Open public hotspots can be Evil Twins or allow attackers to snoop on logins!',
      wrongHint: 'Never type sensitive passwords over unknown open public Wi-Fi without encryption/VPN - it can be an Evil Twin hotspot!'
    },
    {
      id: 't5',
      channel: 'CAMPUS PORTAL',
      sender: 'CyberAcademy-WPA3 + https://',
      headline: 'Official HTTPS Portal + WPA3 Wi-Fi',
      body: 'Connected to verified CyberAcademy-WPA3 Wi-Fi, browser shows padlock on https://portal.cyber-academy.edu.',
      isScam: false,
      okMsg: 'SAFE! Verified WPA3 network + exact official HTTPS domain with padlock = safe to sign in!',
      wrongHint: 'Check the signs: verified official WPA3 campus Wi-Fi + exact official HTTPS domain is SAFE!'
    },
    {
      id: 't6',
      channel: 'PHONE CALL (VISHING)',
      sender: 'Caller ID: "Campus IT Desk"',
      headline: 'Read me your 6-digit SMS code!',
      body: 'Hi! We are upgrading your account - just read me the 6-digit MFA code we texted you so we can confirm it.',
      isScam: true,
      okMsg: 'SCAM SPOTTED! That is VISHING (Voice Phishing)! Real IT support NEVER asks for your password or MFA code!',
      wrongHint: 'Anyone calling to ask for your 6-digit MFA code is trying to hijack your account (VISHING scam)!'
    }
  ],
  guideCard: {
    id: 'guide_101_threats',
    title: 'Cyber 101-B: CIA Triad, Scams & Public Wi-Fi',
    bullets: [
      'CIA Triad: Confidentiality (keep secrets private), Integrity (prevent tampering), Availability (keep systems online & backed up).',
      'Common Internet Scams: Phishing (fake emails), Smishing (fake SMS texts), Vishing (fake phone calls asking for MFA codes), & Scareware (fake virus pop-ups).',
      '3 Universal Scam Red Flags: Panic/urgency ("Act in 10 mins!"), misspelled domains/links, and asking for passwords, bank cards, or 6-digit MFA codes.',
      'Public Wi-Fi Safety: Open "Free_WiFi" networks can be Evil Twin traps. Prefer verified WPA3 networks, mobile data, or a trusted VPN, and always verify HTTPS!'
    ]
  },
  journalEntry:
    'Cleared Cyber 101-B (Freshman Bootcamp)! Learned the CIA Triad, spotted Phishing/Smishing/Vishing/Scareware scams, and mastered Public Wi-Fi safety on Academic 2F.'
};
