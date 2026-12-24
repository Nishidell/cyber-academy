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

export const CYBER101_C_DATA = {
  id: 'cyber101_network',
  flagKey: 'cleared101C',
  title: 'Cyber 101-C // Street Map of the Internet (IP, MAC, DNS, & Ports)',
  streetItems: [
    {
      id: 'n1',
      clue: 'The Street Address of a computer on a network (e.g., 192.168.1.25)',
      analogy: 'Changes when you move from Dorm Wi-Fi to Cafe Wi-Fi, just like a mailing address!',
      answer: 'IP',
      options: [
        { value: 'IP', label: 'IP Address' },
        { value: 'MAC', label: 'MAC Address' },
        { value: 'DNS', label: 'DNS Phonebook' }
      ],
      okMsg: 'Correct! An IP Address is your device\'s network street address so packets know where to go!',
      wrongHint: 'A network street address like 192.168.1.25 that can change per network = IP Address!'
    },
    {
      id: 'n2',
      clue: 'The permanent hardware serial plate burned into a laptop Wi-Fi chip (e.g., AA:42:7C...)',
      analogy: 'Like a car VIN plate stamped at the factory - stays with the physical network card!',
      answer: 'MAC',
      options: [
        { value: 'IP', label: 'IP Address' },
        { value: 'MAC', label: 'MAC Address' },
        { value: 'HTTPS', label: 'HTTPS Padlock' }
      ],
      okMsg: 'Spot on! MAC Addresses identify physical network hardware (super useful later in SOC Command!).',
      wrongHint: 'A permanent hardware ID burned into the network card (like AA:42:7C) = MAC Address!'
    },
    {
      id: 'n3',
      clue: 'The Internet Phonebook translating "cyber-academy.edu" into a numeric IP address',
      analogy: 'Humans remember names, computers dial numbers - this system bridges them automatically!',
      answer: 'DNS',
      options: [
        { value: 'DNS', label: 'DNS (Domain Name System)' },
        { value: 'MAC', label: 'MAC Address' },
        { value: 'PORT', label: 'Network Port' }
      ],
      okMsg: 'Nice! DNS is the internet\'s phonebook converting website names into IP numbers!',
      wrongHint: 'Translating human domain names like cyber-academy.edu into IP numbers = DNS!'
    },
    {
      id: 'n4',
      clue: 'Wraps website traffic in TLS encryption (browser padlock) instead of plaintext postcards',
      analogy: 'Plain HTTP is an open postcard anyone on Wi-Fi can read; this seals your message in a locked envelope!',
      answer: 'HTTPS',
      options: [
        { value: 'HTTP', label: 'Plain HTTP' },
        { value: 'HTTPS', label: 'HTTPS (TLS Encrypted)' },
        { value: 'DNS', label: 'DNS Phonebook' }
      ],
      okMsg: 'Awesome! Always look for HTTPS (the browser padlock) before entering logins or personal info!',
      wrongHint: 'Encrypted web traffic with the browser padlock = HTTPS (HTTP + TLS encryption)!'
    }
  ],
  portVisitors: [
    {
      id: 'pv1',
      visitor: 'Student Logging Into Encrypted Campus Portal',
      detail: 'Browser URL starts with https:// (locked padlock icon).',
      port: '443',
      okMsg: 'PORT 443 OPEN! HTTPS always runs on Port 443 by default!',
      wrongHint: 'Encrypted HTTPS websites use Port 443 (while plain unencrypted HTTP uses Port 80)!'
    },
    {
      id: 'pv2',
      visitor: 'Laptop Looking Up "library.cyber-academy.edu"',
      detail: 'Asking the Internet Phonebook for the server IP address.',
      port: '53',
      okMsg: 'PORT 53 OPEN! DNS domain lookups travel through Port 53!',
      wrongHint: 'Remember the Phonebook port: DNS lookups always use Port 53!'
    },
    {
      id: 'pv3',
      visitor: 'Prof. Tuxworth Opening an Encrypted Linux Remote Shell',
      detail: 'Secure SSH login (replacing unsafe plaintext Telnet Port 23!).',
      port: '22',
      okMsg: 'PORT 22 OPEN! Secure Shell (SSH) uses Port 22 for encrypted remote admin!',
      wrongHint: 'Encrypted remote terminal access (SSH) always knocks on Port 22!'
    },
    {
      id: 'pv4',
      visitor: 'Legacy Campus Notice Board Web Page (No Encryption)',
      detail: 'Old plain http:// page (never type passwords on this port!).',
      port: '80',
      okMsg: 'PORT 80 OPEN! Plaintext HTTP uses Port 80 (which is why modern sites redirect 80 -> 443 HTTPS)!',
      wrongHint: 'Plain unencrypted HTTP web traffic uses Port 80!'
    }
  ],
  guideCard: {
    id: 'guide_101_network',
    title: 'Cyber 101-C: How the Internet Works (IP, MAC, DNS & Ports)',
    bullets: [
      'IP Address = Street Address on a network (e.g. 192.168.1.25). MAC Address = Permanent hardware ID plate on a network chip (e.g. AA:42:7C).',
      'DNS (Domain Name System) = The Internet Phonebook turning human domain names (academy.edu) into IP numbers.',
      'HTTP vs. HTTPS: Plain HTTP sends data like an open postcard; HTTPS wraps it in TLS encryption (browser padlock).',
      'Essential Port Doors: Port 22 = SSH (encrypted shell), Port 53 = DNS (phonebook), Port 80 = HTTP (plaintext web), Port 443 = HTTPS (encrypted web)!'
    ]
  },
  journalEntry:
    'Cleared Cyber 101-C (Freshman Bootcamp)! Mastered IP vs. MAC, DNS, HTTPS, and essential Port Doors (22, 53, 80, 443) at Academic 2F Whiteboard.'
};

export const CYBER101_D_DATA = {
  id: 'cyber101_malware_crypto',
  flagKey: 'cleared101D',
  title: 'Cyber 101-D // Malware Zoo & 3-Box Decoder (Encode / Hash / Encrypt)',
  malwareSpecs: [
    {
      id: 'm1',
      badge: 'SPECIMEN #1',
      behavior: 'Pretends to be a free "Campus Wallpaper Pack" installer, but secretly opens a backdoor when you run it!',
      icon: 'trojan',
      answer: 'Trojan',
      options: ['Trojan', 'Ransomware', 'Worm'],
      okMsg: 'TROJAN CAUGHT! Just like the wooden Trojan Horse, it disguises malware inside a tempting download!',
      wrongHint: 'Malware disguised as a useful/free program to trick you into running it = TROJAN!'
    },
    {
      id: 'm2',
      badge: 'SPECIMEN #2',
      behavior: 'Encrypts all your homework folders with a locked screen demanding 500 credits to unlock your files!',
      icon: 'ransomware',
      answer: 'Ransomware',
      options: ['Spyware', 'Ransomware', 'Logic Bomb'],
      okMsg: 'RANSOMWARE CAUGHT! Best defense: keep offline backups & patched systems so you never have to pay!',
      wrongHint: 'Locking/encrypting files and demanding payment to restore them = RANSOMWARE!'
    },
    {
      id: 'm3',
      badge: 'SPECIMEN #3',
      behavior: 'Quietly records keystrokes and browser cookies in the background to steal passwords without showing any pop-up!',
      icon: 'spyware',
      answer: 'Spyware',
      options: ['Spyware', 'Ransomware', 'Trojan'],
      okMsg: 'SPYWARE / INFO-STEALER CAUGHT! Silent keyloggers & stealers watch in the dark - MFA + updates stop them!',
      wrongHint: 'Silently spying on keystrokes, passwords, or browsing in the background = SPYWARE!'
    },
    {
      id: 'm4',
      badge: 'SPECIMEN #4',
      behavior: 'Spreads itself automatically from laptop to laptop across an unpatched network WITHOUT anyone clicking a file!',
      icon: 'worm',
      answer: 'Worm',
      options: ['Trojan', 'Worm', 'Logic Bomb'],
      okMsg: 'WORM CAUGHT! Unlike a Trojan that needs a click, a Worm self-replicates across network gaps automatically!',
      wrongHint: 'Self-spreading malware that crawls across networks automatically with zero user clicks = WORM!'
    },
    {
      id: 'm5',
      badge: 'SPECIMEN #5',
      behavior: 'Sits completely dormant inside an innocent script until "Showcase Day at 09:00 AM", then triggers a wipe!',
      icon: 'bomb',
      answer: 'Logic Bomb',
      options: ['Logic Bomb', 'Spyware', 'Worm'],
      okMsg: 'LOGIC BOMB CAUGHT! Sleeps quietly until a specific date, time, or condition triggers its payload!',
      wrongHint: 'Dormant malicious code waiting for a specific date, time, or trigger condition = LOGIC BOMB!'
    }
  ],
  cryptoBoxes: [
    {
      id: 'cr1',
      sample: 'Base64: "SGVsbG8=" -> Anyone can reverse back to "Hello" with ZERO secret key!',
      desc: 'Used to safely format text for URLs or emails - NOT for hiding secrets!',
      answer: 'ENCODING',
      okMsg: 'ENCODING! Two-way format translation with NO secret key (Base64, Base32, Hex, Morse Code).',
      wrongHint: 'Reversible by ANYONE with ZERO secret key (just changing text format like Base64) = ENCODING!'
    },
    {
      id: 'cr2',
      sample: 'SHA-256: "e3b0c442..." -> One-way digital fingerprint proving a download was not altered!',
      desc: 'You CANNOT turn a hash back into the original file, and even 1 tiny edit changes the whole hash.',
      answer: 'HASHING',
      okMsg: 'HASHING! One-way integrity fingerprint (SHA-256) used for file checks & safely storing passwords!',
      wrongHint: 'A ONE-WAY digital fingerprint that cannot be reversed back to original text = HASHING!'
    },
    {
      id: 'cr3',
      sample: 'AES-256 / HTTPS: Scrambles your private chat so ONLY someone with the secret key can read it!',
      desc: 'Two-way protection designed specifically for Confidentiality.',
      answer: 'ENCRYPTION',
      okMsg: 'ENCRYPTION! Two-way scrambling that protects Confidentiality using a secret key!',
      wrongHint: 'Two-way scrambling that REQUIRES a secret key to lock and unlock private data = ENCRYPTION!'
    },
    {
      id: 'cr4',
      sample: 'Dorm Portal stores your password as a one-way salted fingerprint instead of readable text!',
      desc: 'Even if a database leaks, nobody can reverse the stored fingerprint back into your password.',
      answer: 'HASHING',
      okMsg: 'HASHING! Websites store salted one-way hashes so even admins cannot read your raw password!',
      wrongHint: 'One-way irreversible fingerprint stored so raw passwords stay hidden = HASHING!'
    }
  ],
  guideCard: {
    id: 'guide_101_malware_crypto',
    title: 'Cyber 101-D: Malware Zoo & Encode vs. Hash vs. Encrypt',
    bullets: [
      'Malware Zoo: Trojan (disguised download), Ransomware (locks files for money), Spyware (silently steals passwords), Worm (self-spreads over networks), Logic Bomb (triggers on a date/event).',
      'File Extension Safety: Turn on "Show File Extensions" so an executable virus named "notes.pdf.exe" cannot pretend to be a harmless PDF!',
      'Encoding (Base64 / Hex): Two-way format translation needing NO secret key - NEVER use encoding to hide secrets!',
      'Hashing (SHA-256): One-way digital fingerprint verifying file Integrity (cannot be reversed).',
      'Encryption (AES / HTTPS): Two-way locking using a secret key to protect Confidentiality!'
    ]
  },
  journalEntry:
    'Cleared Cyber 101-D & earned my Freshman Rookie Pass! Learned the Malware Zoo and Encoding vs. Hashing vs. Encryption on Academic 3F - ready for Act 2: The Badge Trial!'
};
