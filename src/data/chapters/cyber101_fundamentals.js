// Act 1: Freshman Bootcamp (Cyber 101 - Academic Hall 2F Classroom)
// Station 101-1 (flag cleared101B): Ethics, Devices/IoT, CIA Triad, Scams & Public Wi-Fi Safety
// Station 101-2 (flag cleared101A): 4 IAM Pillars, Passwords, MFA (2FA), & Least Privilege (RBAC)
// Station 101-3 (flag cleared101C): Street Map of the Internet, 4-Layer Stack, Firewall & Ports
// Station 101-4 (flag cleared101D): Malware Zoo, Availability/Recovery & 3-Box Decoder

export const CYBER101_A_DATA = {
  id: 'cyber101_access',
  flagKey: 'cleared101A',
  title: 'Cyber 101-2 // 4 IAM Pillars, Passwords, MFA & RBAC',
  iamPillarCards: [
    {
      id: 'iam1',
      title: 'Typing your username "cadet.2026" or swiping your Student ID card',
      desc: 'Telling the system who you claim to be before any password or check runs.',
      pillar: 'ID',
      okMsg: 'IDENTIFICATION! Claiming your unique identity (username or ID card) is always step #1.',
      wrongHint: 'Simply stating WHO you are (username or ID badge) before proving it = IDENTIFICATION!'
    },
    {
      id: 'iam2',
      title: 'Proving your identity with a 12+ char passphrase + 6-digit MFA code',
      desc: 'Confirming you really own the account using something you know plus something you have.',
      pillar: 'AUTHN',
      okMsg: 'AUTHENTICATION! Proving your identity stops impostors from logging in as you.',
      wrongHint: 'Proving you are really you with a passphrase and MFA/2FA = AUTHENTICATION!'
    },
    {
      id: 'iam3',
      title: 'RBAC letting Freshmen view grades while only Directors can edit servers',
      desc: 'Role-Based Access Control grants permissions based on your job role, not guesswork.',
      pillar: 'AUTHZ',
      okMsg: 'AUTHORIZATION! Deciding WHAT an authenticated user or role is allowed to access.',
      wrongHint: 'Controlling WHAT a verified role is permitted to do (RBAC) = AUTHORIZATION!'
    },
    {
      id: 'iam4',
      title: 'Recording timestamped security audit logs of every login and file edit',
      desc: 'So campus defenders can trace every action back to a specific account during an audit.',
      pillar: 'ACCT',
      okMsg: 'ACCOUNTABILITY! Audit logs make every account responsible for its actions.',
      wrongHint: 'Keeping timestamped logs so actions can be traced back to an account = ACCOUNTABILITY!'
    }
  ],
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
    title: 'Cyber 101-2: 4 IAM Pillars, Passwords, MFA & RBAC',
    bullets: [
      '4 IAM Pillars: Identification (who you claim to be), Authentication (proving it via password/MFA), Authorization/RBAC (what your role can access), Accountability (audit logs tracing actions).',
      'Login Attacks & Defense: Short passwords fall to Brute Force; reused passwords fall to Credential Stuffing. Use 12+ character unique passphrases in a Password Manager.',
      'MFA (Multi-Factor Authentication): Combines what you KNOW (password) + what you HAVE (phone authenticator app or hardware key), blocking 99% of takeovers.',
      'Least Privilege: Only give each role or device the minimum access needed for its job - Guest Pass for daily tasks, Master Key (Admin) only when truly required!'
    ]
  },
  journalEntry:
    'Cleared Cyber 101-2 (Academic Hall 2F Classroom)! Mastered the 4 IAM Pillars, RBAC, strong passphrases, MFA (2FA), and Standard vs. Admin Least Privilege.'
};

export const CYBER101_B_DATA = {
  id: 'cyber101_threats',
  flagKey: 'cleared101B',
  title: 'Cyber 101-1 // Ethics, Devices, CIA Triad & Scams',
  charterDeviceCards: [
    {
      id: 'ch1',
      category: 'ACADEMY CHARTER // AUTHORIZED SCOPE',
      title: 'Testing a classmate\'s laptop or school server without explicit written permission',
      detail: 'Even "just curious" port checks or password guesses break the Academy Charter outside approved labs.',
      answer: 'UNAUTHORIZED',
      options: [
        { value: 'AUTHORIZED', label: 'AUTHORIZED (OK)' },
        { value: 'UNAUTHORIZED', label: 'UNAUTHORIZED (STOP)' }
      ],
      okMsg: 'UNAUTHORIZED! Defenders only inspect or test systems with explicit written permission.',
      wrongHint: 'Without explicit written permission, testing any device or server is UNAUTHORIZED!'
    },
    {
      id: 'ch2',
      category: 'DATA PRIVACY CLASSIFICATION',
      title: 'Student medical notes, grades, and home addresses stored in the Registrar database',
      detail: 'Compare against a public campus map posted outside the Quad gate.',
      answer: 'CONFIDENTIAL',
      options: [
        { value: 'PUBLIC', label: 'PUBLIC' },
        { value: 'INTERNAL', label: 'INTERNAL' },
        { value: 'CONFIDENTIAL', label: 'CONFIDENTIAL' }
      ],
      okMsg: 'CONFIDENTIAL! Private student records require strict protection and need-to-know access.',
      wrongHint: 'Medical notes and home addresses must never be shared openly: classify them CONFIDENTIAL!'
    },
    {
      id: 'ch3',
      category: 'CAMPUS DEVICES & TOPOLOGY',
      title: 'Your student laptop and smartphone connecting to classroom Wi-Fi each morning',
      detail: 'Personal devices used directly by people to browse portals, read mail, and run apps.',
      answer: 'ENDPOINT',
      options: [
        { value: 'ENDPOINT', label: 'ENDPOINT' },
        { value: 'ROUTER', label: 'ROUTER' },
        { value: 'SERVER', label: 'SERVER' }
      ],
      okMsg: 'ENDPOINT! Laptops, phones, and workstations are endpoints where users interact with the network.',
      wrongHint: 'User devices like laptops and smartphones are ENDPOINTS (routers direct traffic; servers host apps).'
    },
    {
      id: 'ch4',
      category: 'SMART & IOT DEVICES',
      title: 'Networked dorm badge reader, smart thermostat, and Wi-Fi hallway camera',
      detail: 'Small single-purpose smart gadgets connected to the network alongside regular computers.',
      answer: 'IOT',
      options: [
        { value: 'SERVER', label: 'SERVER' },
        { value: 'IOT', label: 'SMART / IOT' },
        { value: 'ROUTER', label: 'ROUTER' }
      ],
      okMsg: 'SMART / IOT! Cameras, thermostats, and badge readers are IoT devices that still need strong security!',
      wrongHint: 'Connected smart sensors, thermostats, and hallway cameras are SMART / IOT devices!'
    }
  ],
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
    title: 'Cyber 101-1: Ethics, Devices, CIA Triad & Scams',
    bullets: [
      'Academy Charter & Data Privacy: Only inspect or test systems with explicit written permission. Classify data as Public (maps), Internal (schedules), or Confidential (medical/grades).',
      'Devices & IoT: Endpoints (laptops/phones), Servers (host apps/data), Routers (direct network traffic), and Smart/IoT gadgets (cameras, thermostats, badge readers).',
      'CIA Triad: Confidentiality (keep secrets private), Integrity (prevent tampering), Availability (keep systems online & backed up).',
      'Common Internet Scams: Phishing (fake emails), Smishing (fake SMS texts), Vishing (fake phone calls asking for MFA codes), & Scareware (fake virus pop-ups).',
      'Public Wi-Fi Safety: Open "Free_WiFi" networks can be Evil Twin traps. Prefer verified WPA3 networks, mobile data, or a trusted VPN, and always verify HTTPS!'
    ]
  },
  journalEntry:
    'Cleared Cyber 101-1 (Academic Hall 2F Classroom)! Learned Academy Charter ethics, Devices & IoT, the CIA Triad, everyday scams, and Public Wi-Fi safety.'
};

export const CYBER101_C_DATA = {
  id: 'cyber101_network',
  flagKey: 'cleared101C',
  title: 'Cyber 101-3 // Street Map of the Internet, Stack & Ports',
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
    },
    {
      id: 'n5',
      clue: 'A campus Client laptop using 192.168.1.25 inside the dorm LAN (not reachable directly from the public web)',
      analogy: 'Like an apartment extension inside a building vs. the building\'s main street address outside!',
      answer: 'PRIVATE_IP',
      options: [
        { value: 'PRIVATE_IP', label: 'Private LAN IP' },
        { value: 'PUBLIC_IP', label: 'Public Internet IP' },
        { value: 'MAC', label: 'MAC Address' }
      ],
      okMsg: 'PRIVATE LAN IP! Ranges like 192.168.x.x and 10.x.x.x stay inside local campus or home networks.',
      wrongHint: 'Local addresses like 192.168.1.25 or 10.0.0.5 used inside a LAN are PRIVATE LAN IPs!'
    },
    {
      id: 'n6',
      clue: 'Transport rule that guarantees every packet arrives in exact order with a delivery receipt',
      analogy: 'Registered mail with tracking vs. tossing fast paper airplanes (UDP) during a live stream!',
      answer: 'TCP',
      options: [
        { value: 'TCP', label: 'TCP (Reliable)' },
        { value: 'UDP', label: 'UDP (Fast Stream)' },
        { value: 'DNS', label: 'DNS Phonebook' }
      ],
      okMsg: 'TCP! Reliable ordered delivery with receipts (used for web logins, downloads, and SSH).',
      wrongHint: 'Guaranteed, ordered delivery with acknowledgments = TCP (UDP skips receipts for speed)!'
    },
    {
      id: 'n7',
      clue: 'Network gatekeeper checking simple Allow vs. Deny rules before traffic enters the campus lab',
      analogy: 'Like a lobby security guard with a clipboard checking which doors each visitor may enter!',
      answer: 'FIREWALL',
      options: [
        { value: 'FIREWALL', label: 'Firewall (Allow/Deny)' },
        { value: 'HTTPS', label: 'HTTPS Padlock' },
        { value: 'DNS', label: 'DNS Phonebook' }
      ],
      okMsg: 'FIREWALL! Filters unwanted ports and addresses with Allow vs. Deny rules (expanded in Act 3!).',
      wrongHint: 'The network bouncer enforcing Allow vs. Deny rules on traffic = FIREWALL!'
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
    title: 'Cyber 101-3: Internet Basics, 4-Layer Stack & Ports',
    bullets: [
      'Client-Server & Private vs. Public IPs: Clients send requests, Servers answer. Private LAN IPs (192.168.x.x, 10.x.x.x) stay inside campus/home; Public IPs face the internet.',
      'IP vs. MAC & DNS: IP routes packets across networks, MAC (AA:42:7C) is the physical chip plate, and DNS turns domain names into IPs.',
      'Lite 4-Layer Stack: Application (HTTP/DNS) -> Transport (TCP reliable vs. UDP fast) -> Network (IP) -> Link (MAC). Act 3 expands this to all 7 OSI layers!',
      'Lite Firewall & HTTPS: Firewalls apply Allow vs. Deny rules on traffic; HTTPS wraps web pages in TLS encryption.',
      'Essential Port Doors: Port 22 = SSH (encrypted shell), Port 53 = DNS (phonebook), Port 80 = HTTP (plaintext web), Port 443 = HTTPS (encrypted web)!'
    ]
  },
  journalEntry:
    'Cleared Cyber 101-3 (Academic Hall 2F Chalkboard)! Mastered Client-Server, Private vs. Public IPs, the 4-layer stack (TCP/UDP), Firewall basics, and Ports 22/53/80/443.'
};

export const CYBER101_D_DATA = {
  id: 'cyber101_malware_crypto',
  flagKey: 'cleared101D',
  title: 'Cyber 101-4 // Malware Zoo, Recovery & 3-Box Decoder',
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
      okMsg: 'RANSOMWARE CAUGHT! It attacks Availability (the A in CIA). Offline cold backups let you recover without paying!',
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
    },
    {
      id: 'cr5',
      sample: 'Base32: "JBSWY3DP" -> Plain format conversion using A-Z and 2-7, reversible by anyone with NO secret key!',
      desc: 'Common in DNS labels and QR/OTP setup codes - readable without a password!',
      answer: 'ENCODING',
      okMsg: 'ENCODING! Base32 (just like Base64) changes format for safe travel, with zero secrecy.',
      wrongHint: 'Format conversion using A-Z and 2-7 that anyone can decode without a key = ENCODING!'
    }
  ],
  guideCard: {
    id: 'guide_101_malware_crypto',
    title: 'Cyber 101-4: Malware Zoo, Recovery & 3-Box Decoder',
    bullets: [
      'Malware Zoo: Trojan (disguised download), Ransomware (locks files for money), Spyware (silently steals passwords), Worm (self-spreads over networks), Logic Bomb (triggers on a date/event).',
      'Availability & Recovery: Ransomware and DDoS attacks target Availability (the A in CIA). Keeping regular offline cold backups lets you recover cleanly without paying attackers.',
      'File Extension Safety: Turn on "Show File Extensions" so an executable virus named "notes.pdf.exe" cannot pretend to be a harmless PDF!',
      'Encoding (Base64 / Base32 / Hex): Two-way format translation needing NO secret key - NEVER use encoding to hide secrets!',
      'Hashing (SHA-256): One-way digital fingerprint verifying file Integrity (cannot be reversed).',
      'Encryption (AES / HTTPS): Two-way locking using a secret key to protect Confidentiality!'
    ]
  },
  journalEntry:
    'Cleared Cyber 101-4 & earned my Freshman Rookie Pass! Learned the Malware Zoo, offline recovery, and Encoding/Hashing/Encryption in Academic Hall 2F Classroom - ready for Act 2!'
};
