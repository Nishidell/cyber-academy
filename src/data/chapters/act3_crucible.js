// Act 3: Prof. Vance's "The Crucible" (Inside Campus Upper Floors)
// Trial 1: OSI 7-Layer Signal Tower (#102 Encap Onion + #104 Fiber Light Meter + 7-Layer Fault X-Ray)
// Trial 2 (Batch 2): Firewall Gatekeeper (#44 Conveyor Firewall + Rule-Order Laser + #108 Air Hockey Filter)
// Trial 3 (Batch 3): Encryption & Decryption (#84 Caesar Dial + #87 XOR Breaker + Padlock Vault)

export const ACT3_OSI_DATA = {
  id: 'act3_osi_tower',
  flagKey: 'clearedAct3Osi',
  starKey: 'act3_osi_tower',
  title: 'Act 3 Trial 1: OSI 7-Layer Signal Tower',
  locationLabel: 'Campus Cafe 2F (Wi-Fi Router Rack)',
  // Stage 1 (#102 Encap Onion): 7 floors descending L7 -> L1 with concentric colored shells
  encapSteps: [
    {
      layer: 7,
      code: 'L7',
      name: 'APPLICATION',
      color: '#f472b6',
      shellLabel: 'APP DATA',
      prompt: 'Floor 7 (Top): The Cafe tablet sends an HTTPS order ("GET /matcha"), just like Dept 3\'s web API & Dept 5\'s DNS queries. Which layer handles user apps & protocols?',
      correctId: 'l7_app',
      options: [
        { id: 'l7_app', label: 'HTTPS / App Request' },
        { id: 'l3_ip', label: 'IP Router Address' },
        { id: 'l1_bits', label: 'Raw Fiber 1s & 0s' },
        { id: 'l2_mac', label: 'Switch MAC Frame' }
      ],
      okMsg: 'L7 Application snapped! User-facing protocols (HTTPS, DNS, SSH) live at Floor 7.',
      wrongHint: 'Floor 7 (Application) is where the actual user app protocol like HTTPS starts the message!'
    },
    {
      layer: 6,
      code: 'L6',
      name: 'PRESENTATION',
      color: '#c084fc',
      shellLabel: 'TLS / JSON',
      prompt: 'Floor 6: Format data (JSON or Base64 from Dept 5) and wrap it with TLS encryption before it leaves. Pick the Floor 6 module!',
      correctId: 'l6_tls',
      options: [
        { id: 'l6_tls', label: 'TLS Encrypt & JSON Format' },
        { id: 'l4_tcp', label: 'TCP Port 443 Header' },
        { id: 'l2_mac', label: 'Hardware MAC Stamp' },
        { id: 'l1_bits', label: 'Copper Voltage Pulse' }
      ],
      okMsg: 'L6 Presentation wrapped! Encryption (TLS), compression, and data formatting happen here.',
      wrongHint: 'Presentation (Floor 6) translates, formats (JSON/UTF-8), and encrypts (TLS) the data!'
    },
    {
      layer: 5,
      code: 'L5',
      name: 'SESSION',
      color: '#818cf8',
      shellLabel: 'SESSION ID',
      prompt: 'Floor 5: Track Dept 3-style session cookies, open the dialogue, keep it alive, and close it cleanly. Snap the Floor 5 module!',
      correctId: 'l5_sess',
      options: [
        { id: 'l5_sess', label: 'Session Handshake & Keep-Alive' },
        { id: 'l3_ip', label: 'Campus IP Routing Table' },
        { id: 'l7_app', label: 'Web Browser Button UI' },
        { id: 'l1_bits', label: 'Optical Laser Wavelength' }
      ],
      okMsg: 'L5 Session locked! Floor 5 opens, tracks checkpoints, and closes active connections.',
      wrongHint: 'Session (Floor 5) manages the open dialogue and keep-alive state between two devices!'
    },
    {
      layer: 4,
      code: 'L4',
      name: 'TRANSPORT',
      color: '#38bdf8',
      shellLabel: 'TCP :443',
      prompt: 'Floor 4: Split data into numbered segments and stamp TCP/UDP Ports (like 22 SSH, 53 DNS, or 443 HTTPS). Which module belongs here?',
      correctId: 'l4_tcp',
      options: [
        { id: 'l4_tcp', label: 'TCP Segments + Port 443' },
        { id: 'l6_tls', label: 'UTF-8 Text Formatting' },
        { id: 'l2_mac', label: 'Local Wi-Fi MAC Address' },
        { id: 'l1_bits', label: 'Fiber Optic Light Pulses' }
      ],
      okMsg: 'L4 Transport bolted! TCP/UDP segmentation and Port numbers (22, 53, 443) live at Floor 4.',
      wrongHint: 'Transport (Floor 4) handles TCP/UDP reliability, chunking into segments, and Port numbers!'
    },
    {
      layer: 3,
      code: 'L3',
      name: 'NETWORK',
      color: '#34d399',
      shellLabel: 'IP PACKET',
      prompt: 'Floor 3: Stamp Source IP (10.2.4.18) and Destination IP (like Dept 2\'s rogue 192.168.55.99 check) so routers pick the best path across subnets!',
      correctId: 'l3_ip',
      options: [
        { id: 'l3_ip', label: 'IP Packet & Router Path' },
        { id: 'l2_mac', label: 'Single-Room MAC Frame' },
        { id: 'l5_sess', label: 'Session Keep-Alive Timer' },
        { id: 'l7_app', label: 'HTTPS Web Page HTML' }
      ],
      okMsg: 'L3 Network sealed! IP addresses and routers move Packets between different networks.',
      wrongHint: 'Network (Floor 3) adds logical IP addresses so routers can steer packets across buildings!'
    },
    {
      layer: 2,
      code: 'L2',
      name: 'DATA LINK',
      color: '#fbbf24',
      shellLabel: 'MAC FRAME',
      prompt: 'Floor 2: Wrap the packet in a Frame with hardware MAC addresses (like Dept 6\'s AA:42:7C) so the local Switch delivers it on the LAN!',
      correctId: 'l2_mac',
      options: [
        { id: 'l2_mac', label: 'Ethernet Frame + MAC Addr' },
        { id: 'l4_tcp', label: 'TCP Port 443 Segment' },
        { id: 'l6_tls', label: 'TLS Cipher Wrapping' },
        { id: 'l3_ip', label: 'Global IP Subnet Route' }
      ],
      okMsg: 'L2 Data Link framed! Switches and MAC addresses deliver Frames on the local segment.',
      wrongHint: 'Data Link (Floor 2) uses hardware MAC addresses and Switches to deliver Frames locally!'
    },
    {
      layer: 1,
      code: 'L1',
      name: 'PHYSICAL',
      color: '#fb7185',
      shellLabel: 'FIBER BITS',
      prompt: 'Floor 1 (Basement): Convert the wrapped frame into raw 1s and 0s traveling as light pulses through the fiber-optic trunk!',
      correctId: 'l1_bits',
      options: [
        { id: 'l1_bits', label: 'Fiber Laser Bits (010110)' },
        { id: 'l7_app', label: 'Cafe Menu App Logic' },
        { id: 'l5_sess', label: 'Dialogue Checkpoints' },
        { id: 'l3_ip', label: 'IP Gateway Lookup' }
      ],
      okMsg: 'L1 Physical transmitted! All 7 shells wrapped (Data -> Segment -> Packet -> Frame -> Bits)!',
      wrongHint: 'Physical (Floor 1) is the actual hardware medium: cables, Cat 6 copper, fiber light, and raw bits!'
    }
  ],
  // Stage 3 (Root-Cause OSI Fault X-Ray): 5 realistic campus outages (4 randomized per run)
  faultCases: [
    {
      id: 'fault_l1',
      layer: 1,
      title: 'DEAD SWITCH LINK LED',
      symptom: 'Cafe 2F uplink light is completely dark. Fiber patch cable behind the rack is pinched at a sharp 90-degree bend and losing optical signal.',
      clue: 'Hardware, cables, connectors, voltage, or fiber light pulses.',
      okMsg: 'Correct: L1 Physical! Always check cables, link lights, and fiber bends before touching software!',
      wrongHint: 'A pinched cable with zero link light is a hardware/medium issue at the bottom of the stack (L1 Physical)!'
    },
    {
      id: 'fault_l2',
      layer: 2,
      title: 'SWITCH MAC PORT LOCKOUT',
      symptom: 'A new study laptop plugs into the Cafe 2F wall jack, but the local Switch drops its Ethernet frames because port-security only permits an old MAC address (like Dept 6\'s AA:42:7C).',
      clue: 'Local LAN switches, Ethernet frames, and burned-in MAC addresses.',
      okMsg: 'Correct: L2 Data Link! Switches forward or filter local Ethernet frames using hardware MAC addresses.',
      wrongHint: 'Switches and hardware MAC addresses operate one floor above cables, at L2 Data Link!'
    },
    {
      id: 'fault_l3',
      layer: 3,
      title: 'WRONG SUBNET GATEWAY IP',
      symptom: 'Devices inside Cafe 2F can ping each other fine, but packets headed for SOC HQ fail because the router has a misconfigured IP default gateway.',
      clue: 'IP addresses, subnets, and routers connecting different networks.',
      okMsg: 'Correct: L3 Network! When local LAN works but routing across subnets fails, check IP & gateway!',
      wrongHint: 'IP addresses, subnets, and inter-building routing live at L3 Network!'
    },
    {
      id: 'fault_l4',
      layer: 4,
      title: 'BLOCKED TCP PORT 443',
      symptom: 'Ping to the Campus Portal IP succeeds cleanly, yet browsers receive immediate TCP RST rejections because Port 443 is closed on the server.',
      clue: 'TCP/UDP connections, handshakes, and numbered service ports.',
      okMsg: 'Correct: L4 Transport! IP reached the host, but the TCP handshake to Port 443 was refused!',
      wrongHint: 'If IP ping works but a specific TCP Port (443) refuses connections, look at L4 Transport!'
    },
    {
      id: 'fault_l6',
      layer: 6,
      title: 'BROKEN TLS CIPHER & ENCODING',
      symptom: 'TCP Port 443 connects fine, but the browser aborts with ERR_SSL_VERSION_OR_CIPHER_MISMATCH and fails to translate Base64/JSON payloads cleanly.',
      clue: 'TLS encryption/decryption, compression, and data format translation.',
      okMsg: 'Correct: L6 Presentation! TLS encryption negotiation and encoding translation (Base64/JSON) live at Floor 6.',
      wrongHint: 'Encryption cipher negotiation (TLS/SSL) and encoding translation belong to L6 Presentation!'
    },
    {
      id: 'fault_l5_session',
      layer: 5,
      title: 'EXPIRED MERCH SESSION TOKEN',
      symptom: 'During Dept 3 Merch checkout, TCP and TLS stay connected, yet the active conversation keep-alive drops and resets the user\'s logged-in session state.',
      clue: 'Opening, maintaining keep-alive state, and closing active sessions.',
      okMsg: 'Correct: L5 Session! Session dialogues and keep-alive checkpoints live between Transport (L4) and Presentation (L6).',
      wrongHint: 'If TCP and TLS are healthy but the active dialogue/session keep-alive fails, check L5 Session!'
    },
    {
      id: 'fault_l7_dns',
      layer: 7,
      title: 'DNS TUNNEL & HTTP PAYLOAD',
      symptom: 'Dept 5 caught "U0hJ.exfil.lab" DNS queries and Dept 3 caught unauthorized "/dev-vouchers" HTTP API requests. Which layer hosts user protocols like DNS & HTTP?',
      clue: 'User-facing network protocols (HTTP, HTTPS, DNS, SSH).',
      okMsg: 'Correct: L7 Application! HTTP APIs and DNS queries live right at the top floor (L7 Application).',
      wrongHint: 'User-facing protocols such as HTTP, HTTPS, and DNS operate at the very top: L7 Application!'
    }
  ],
  guideCard: {
    id: 'card_act3_osi',
    title: 'Act 3 Trial 1: Full 7-Layer OSI & Act 2 Map',
    bullets: [
      'Act 1 4-Layer -> Full 7-Layer OSI: Act 1 Application splits into L7 App + L6 Presentation + L5 Session; Link splits into L2 Data Link + L1 Physical.',
      'Easy Mnemonic (L1 -> L7): "Please Do Not Throw Sausage Pizza Away" (Physical, Data Link, Network, Transport, Session, Presentation, Application).',
      'Encapsulation Order (L7 -> L1): Data -> Segment (L4) -> Packet (L3) -> Frame (L2) -> Bits (L1). Receiving peels them back up L1 -> L7!',
      'Act 2 Artifact Map: MAC AA:42:7C (L2) | IP 192.168.55.99 (L3) | Ports 22/53/443 (L4) | Session cookies (L5) | TLS & Base64 (L6) | HTTP & DNS (L7).',
      'Layer 1 Fiber & Bottom-Up Rule: Bending fiber drops optical dBm power. Troubleshoot from L1 cables upward before blaming apps!'
    ]
  }
};

export const ACT3_FIREWALL_DATA = {
  id: 'act3_firewall_gate',
  flagKey: 'clearedAct3Firewall',
  starKey: 'act3_firewall_gate',
  title: 'Act 3 Trial 2: Firewall Gatekeeper & Rule Order',
  locationLabel: 'SOC Command 2F (Firewall Console)',
  // Stage 1 (#44 Conveyor Firewall): 6 traffic capsules sorted onto CAMPUS, DMZ, or DROP belts
  conveyorPackets: [
    {
      id: 'pkt_https',
      src: '10.2.8.14',
      label: 'HTTPS :443',
      stateTag: 'NEW TLS',
      osiTag: 'L3/L4 + L7 HTTPS',
      detail: 'Encrypted student login headed to the internal Campus Grade Portal.',
      answer: 'campus',
      okMsg: 'Routed to CAMPUS LAN! Encrypted HTTPS (:443) for internal portals is allowed.',
      wrongHint: 'Policy says: Encrypted HTTPS :443 and Established Replies go to CAMPUS LAN!'
    },
    {
      id: 'pkt_estab',
      src: '198.51.100.7',
      label: 'TCP :443',
      stateTag: 'ESTABLISHED',
      osiTag: 'L5 CIRCUIT / PAT',
      detail: 'Return reply matched via PAT source-port translation and a valid Stateful Handstamp from an outbound campus request.',
      answer: 'campus',
      okMsg: 'Stateful pass to CAMPUS LAN! PAT mapped the shared public IP & source port straight back to the requesting student!',
      wrongHint: 'Notice the ESTABLISHED state handstamp & PAT mapping! Route verified replies back to CAMPUS LAN!'
    },
    {
      id: 'pkt_dmz_http',
      src: '203.0.113.41',
      label: 'HTTP :80',
      stateTag: 'PUBLIC WEB',
      osiTag: 'L7 PUBLIC WEB (DMZ)',
      detail: 'Outside visitor requesting the public Grand Showcase event schedule banner.',
      answer: 'dmz',
      okMsg: 'Isolated in DMZ! Public-facing guest web servers stay in the DMZ buffer zone, never internal LAN.',
      wrongHint: 'Policy says: Public external web visitors (HTTP :80) belong strictly in the isolated DMZ!'
    },
    {
      id: 'pkt_dmz_kiosk',
      src: '192.0.2.88',
      label: 'HTTPS :443',
      stateTag: 'PUB KIOSK',
      osiTag: 'L7 VISITOR KIOSK (DMZ)',
      detail: 'Guest web browser viewing the public Campus Visitor Map portal.',
      answer: 'dmz',
      okMsg: 'Isolated in DMZ! Keeping public visitor portals inside the DMZ protects internal student databases.',
      wrongHint: 'External public visitor portals should be isolated inside the DMZ buffer zone!'
    },
    {
      id: 'pkt_ssh_ext',
      src: '203.0.113.99',
      label: 'SSH :22',
      stateTag: 'UNSOLICITED',
      osiTag: 'L3/L4 PACKET FILTER',
      detail: 'Unknown external IP attempting direct root SSH login from the open Internet!',
      answer: 'drop',
      okMsg: 'DROPPED! Never expose raw inbound SSH (:22) directly to the open Internet!',
      wrongHint: 'Policy says: Unsolicited external SSH (:22) and Telnet (:23) must always hit DROP SHIELD!'
    },
    {
      id: 'pkt_telnet',
      src: '198.51.100.66',
      label: 'TELNET :23',
      stateTag: 'PLAINTEXT',
      osiTag: 'L3/L4 PACKET FILTER',
      detail: 'Legacy unencrypted Telnet probe scanning campus admin routers.',
      answer: 'drop',
      okMsg: 'DROPPED! Telnet (:23) sends passwords in plaintext and should always be blocked.',
      wrongHint: 'Telnet (:23) is insecure plaintext remote access. Route it straight to DROP SHIELD!'
    },
    {
      id: 'pkt_waf_sqli',
      src: '203.0.113.55',
      label: 'WAF :443',
      stateTag: 'L7 SQLI!',
      osiTag: 'L7 APP FIREWALL (WAF)',
      detail: 'HTTPS request to /api/search carrying "\' OR \'1\'=\'1" SQL injection inside the payload! Only an L7 WAF catches this.',
      answer: 'drop',
      okMsg: 'DROPPED by L7 WAF! Packet filters only see Port 443, so an Application Firewall (WAF) inspects HTTP payloads to catch SQLi/IDOR!',
      wrongHint: 'Port 443 looks normal at L4, but the HTTP payload contains SQL injection! Route L7 WAF alerts straight to DROP SHIELD!'
    }
  ],
  // Stage 2 (First-Match Rule-Order Laser Debugger): 2 interactive rule-ordering puzzles
  orderPuzzles: [
    {
      id: 'order_shadow',
      title: 'PUZZLE 1 / 2: SHADOWED DENY RULE',
      goal: 'Attacker IP 203.0.113.99 is slipping into Port 443 because ALLOW ANY sits above DENY! Reorder rules (First-Match Wins!) so specific DENY runs BEFORE broad ALLOW, and DEFAULT DENY stays at the bottom!',
      initialRules: [
        { id: 'r_allow_443', action: 'ALLOW', text: '[L7] ANY -> HTTPS :443 (Web)', kind: 'allow' },
        { id: 'r_deny_bot', action: 'DENY', text: '[L3/L4] 203.0.113.99 -> ANY (Bot IP)', kind: 'deny' },
        { id: 'r_allow_est', action: 'ALLOW', text: '[L5] ESTABLISHED Replies (Stateful)', kind: 'allow' },
        { id: 'r_def_deny', action: 'DENY', text: '[ALL] DEFAULT DENY ALL (Catch-All)', kind: 'default' }
      ],
      testPacket: { label: '203.0.113.99 -> :443', wantRuleId: 'r_deny_bot' },
      verify(rules) {
        const idxBot = rules.findIndex((r) => r.id === 'r_deny_bot');
        const idx443 = rules.findIndex((r) => r.id === 'r_allow_443');
        const idxDef = rules.findIndex((r) => r.id === 'r_def_deny');
        if (idxDef !== rules.length - 1) {
          return {
            ok: false,
            hitIdx: idxDef,
            msg: 'DEFAULT DENY ALL must sit at the VERY BOTTOM (#4), or it blocks every rule below it!'
          };
        }
        if (idxBot > idx443) {
          return {
            ok: false,
            hitIdx: idx443,
            msg: 'SHADOWED! First-Match hit ALLOW ANY -> :443 first, letting 203.0.113.99 slip past! Move DENY 203.0.113.99 ABOVE ALLOW :443!'
          };
        }
        return {
          ok: true,
          hitIdx: idxBot,
          msg: 'First-Match nailed 203.0.113.99 at the specific DENY rule before ALLOW :443 ran!'
        };
      }
    },
    {
      id: 'order_default_top',
      title: 'PUZZLE 2 / 2: LOCKED-OUT CAMPUS PORTAL',
      goal: 'Kai accidentally put DEFAULT DENY at Rule #1, blocking the entire campus! Move DEFAULT DENY to the very bottom (#4), and put DENY SSH :22 ABOVE broad allows so external SSH stays blocked!',
      initialRules: [
        { id: 'r_def_deny', action: 'DENY', text: '[ALL] DEFAULT DENY ALL (Catch-All)', kind: 'default' },
        { id: 'r_allow_est', action: 'ALLOW', text: '[L5] ESTABLISHED Replies (Stateful)', kind: 'allow' },
        { id: 'r_allow_443', action: 'ALLOW', text: '[L7] Campus -> HTTPS :443', kind: 'allow' },
        { id: 'r_deny_ssh', action: 'DENY', text: '[L3/L4] External -> SSH :22', kind: 'deny' }
      ],
      testPacket: { label: 'Student -> :443', wantRuleId: 'r_allow_443' },
      verify(rules) {
        const idxDef = rules.findIndex((r) => r.id === 'r_def_deny');
        const idxSsh = rules.findIndex((r) => r.id === 'r_deny_ssh');
        const idx443 = rules.findIndex((r) => r.id === 'r_allow_443');
        if (idxDef !== rules.length - 1) {
          return {
            ok: false,
            hitIdx: idxDef,
            msg: 'DEFAULT DENY ALL is still blocking rules below it! Move DEFAULT DENY ALL down to slot #4!'
          };
        }
        if (idxSsh > idx443) {
          return {
            ok: false,
            hitIdx: idx443,
            msg: 'Keep specific DENY SSH :22 ABOVE your ALLOW rules for tight defense-in-depth!'
          };
        }
        return {
          ok: true,
          hitIdx: idx443,
          msg: 'Clean rule stack! Specific DENYs guard the top, ALLOWs serve students, and DEFAULT DENY seals #4!'
        };
      }
    }
  ],
  guideCard: {
    id: 'card_act3_firewall',
    title: 'Act 3 Trial 2: OSI Firewalls, DMZ & NAT/PAT',
    bullets: [
      'Act 1 Allow/Deny -> OSI Firewall Types: Packet Filter (L3/L4 IP & ports) | Circuit Gateway (L5 active sessions) | App Firewall / WAF (L7 HTTP payloads like SQLi/IDOR).',
      'First-Match Wins (Top-to-Bottom): Firewalls read rules #1 downward and stop at the FIRST match. Put specific DENY rules ABOVE broad ALLOW rules!',
      'Implicit Default Deny: Always place DEFAULT DENY ALL at the very bottom so unmatched traffic drops automatically.',
      'DMZ Segmentation: Place public-facing guest servers in an isolated DMZ so an outside breach never touches internal Campus databases.',
      'NAT vs. PAT: NAT maps 1 Private IP <-> 1 Public IP. PAT lets an entire campus share 1 Public IP using unique source ports!'
    ]
  }
};

export const ACT3_CRYPTO_DATA = {
  id: 'act3_crypto_vault',
  flagKey: 'clearedAct3Crypto',
  starKey: 'act3_crypto_vault',
  title: 'Act 3 Trial 3: Encryption, Decryption & Padlock Vault',
  locationLabel: 'Forensics Tower 2F (Signals Spectrum)',
  // Stage 1A (#84 Caesar Dial): Pick 1 randomized Caesar intercept to spin back to English
  caesarPuzzles: [
    {
      ciphertext: 'FBEHU VKLHOG',
      shift: 3,
      plaintext: 'CYBER SHIELD',
      clue: 'Rotate backward (shift 3) until two familiar campus defense words appear!'
    },
    {
      ciphertext: 'YDQFH WULDO',
      shift: 3,
      plaintext: 'VANCE TRIAL',
      clue: 'Each letter shifted forward by 3 in the alphabet. Dial back to reveal the instructor\'s name!'
    },
    {
      ciphertext: 'RSHQ YDXOW',
      shift: 3,
      plaintext: 'OPEN VAULT',
      clue: 'Dial the alphabet wheel backward 3 steps to unlock the 2-word command!'
    }
  ],
  // Stage 1B (#87 XOR Key Finder): Single-byte XOR hex intercept
  xorPuzzles: [
    {
      plaintext: 'SECURE',
      key: 0x2a,
      keys: [0x11, 0x2a, 0x42, 0x55],
      clue: 'XOR is symmetric: (Byte ^ Key) ^ Key = Original! Test each hex key until readable ASCII appears!'
    },
    {
      plaintext: 'SHIELD',
      key: 0x55,
      keys: [0x14, 0x2a, 0x41, 0x55],
      clue: 'Same XOR key locks AND unlocks the bytes! Pick the hex key that turns garbage into a 6-letter word!'
    }
  ],
  // Stage 2 (Padlock Vault Live Wire - Animated Two-Desk Spy Scene)
  padlockScenarios: [
    {
      id: 'pad_confidential',
      title: 'ROUND 1 / 4: SEND SECRET PAST WI-FI SPY',
      prompt: 'A Wi-Fi spy is sniffing the wire between you and Prof. Vance! Which key snaps the padlock shut so ONLY Prof. Vance can read your secret audit report?',
      correctId: 'vance_pub',
      options: [
        { id: 'plain_shared', label: 'Send Shared AES Key Plaintext' },
        { id: 'vance_pub', label: 'Lock with Vance\'s PUBLIC Key' },
        { id: 'my_pub', label: 'Lock with YOUR Public Key' }
      ],
      okMsg: 'Spy bounced off! Anyone can snap Vance\'s open Public Padlock shut, and even the sender cannot reopen it!',
      wrongHint: 'Never send a shared key in plaintext over open Wi-Fi, and locking with your own key means Vance cannot open it! Lock with VANCE\'S PUBLIC KEY!'
    },
    {
      id: 'pad_decrypt',
      title: 'ROUND 2 / 4: UNLOCK AT VANCE\'S DESK',
      prompt: 'Your message box locked with Vance\'s Public Key arrives safely past the spy. Which key unlocks and decrypts it on Vance\'s desk?',
      correctId: 'vance_priv',
      options: [
        { id: 'vance_pub', label: 'Vance\'s Public Key Again' },
        { id: 'vance_priv', label: 'Vance\'s PRIVATE Key (Secret)' },
        { id: 'no_key', label: 'No Key Needed (Base64)' }
      ],
      okMsg: 'Unlocked cleanly! In Asymmetric encryption, Public Key locks the padlock and ONLY the matching Private Key opens it!',
      wrongHint: 'Public keys only snap the padlock shut (encrypt). ONLY the recipient\'s matching PRIVATE KEY can unlock (decrypt) it!'
    },
    {
      id: 'pad_hybrid',
      title: 'ROUND 3 / 4: HYBRID TLS (2GB LAB BACKUP)',
      prompt: 'Asymmetric RSA is too slow for a giant 2GB backup, while Symmetric AES is super fast but needs safe key delivery. How does real HTTPS/TLS combine both?',
      correctId: 'hybrid_tls',
      options: [
        { id: 'rsa_only', label: 'Encrypt all 2GB slowly with RSA only' },
        { id: 'hash_only', label: 'Hash the 2GB backup with SHA-256' },
        { id: 'hybrid_tls', label: 'Public Key sends AES Key -> AES locks 2GB' }
      ],
      okMsg: 'Hybrid TLS mastery! Asymmetric safely delivers the tiny Session Key once, then Symmetric AES encrypts the 2GB stream at full speed!',
      wrongHint: 'Hashing is one-way (you could never recover the backup!), and RSA is too slow for 2GB. Real HTTPS uses Hybrid: Public Key sends AES Key, then AES encrypts the bulk data!'
    },
    {
      id: 'pad_cert_sig',
      title: 'ROUND 4 / 4: TLS CERTIFICATE & SIGNATURE',
      prompt: 'Before sending your AES key to portal.cyber-academy.local, the Wi-Fi spy hands you a FAKE public padlock! How does HTTPS/TLS verify the real server AND prove non-repudiation?',
      correctId: 'ca_cert_sig',
      options: [
        { id: 'ca_cert_sig', label: 'Verify CA-Signed TLS Certificate (Signature)' },
        { id: 'trust_padlock', label: 'Trust Any Key Because URL Says https://' },
        { id: 'base64_check', label: 'Decode the Domain Using Base64' }
      ],
      okMsg: 'Certificate verified! A trusted CA\'s Digital Signature proves server identity, Integrity, and Non-Repudiation before the TLS handshake!',
      wrongHint: 'Remember Dept 2 & Act 1: Base64 is encoding, and any spy can hand out a fake padlock! Real HTTPS checks a CA-signed TLS Certificate (Digital Signature)!'
    }
  ],
  // Stage 3 (Crypto Bench Rapid Check): 4 real campus cases
  benchCases: [
    {
      id: 'bench_hash',
      title: 'STORE STUDENT PASSWORDS IN DB',
      detail: 'Integrity & Act 1 3-Box callback: verify logins without ever being able to decrypt or expose original student passwords.',
      answer: 'hash',
      okMsg: 'Salted Hash (SHA-256/Argon2)! Passwords must be one-way hashed, never reversibly encrypted.',
      wrongHint: 'If you never want to reverse a secret back to plaintext (like stored passwords), pick SALTED HASH!'
    },
    {
      id: 'bench_sym',
      title: 'LOCK A 4GB LAB SERVER BACKUP',
      detail: 'Confidentiality at speed: encrypt a massive 4GB thesis archive resting on an internal offline vault drive.',
      answer: 'sym',
      okMsg: 'Symmetric AES-256! One secret key encrypts huge gigabyte files super fast.',
      wrongHint: 'Bulk gigabyte encryption at high speed is the job of SYMMETRIC AES!'
    },
    {
      id: 'bench_asym',
      title: 'HAND OFF SESSION KEY OVER OPEN WI-FI',
      detail: 'Confidentiality + HTTPS/TLS handshake: two devices establish a shared session key across untrusted public Wi-Fi.',
      answer: 'asym',
      okMsg: 'Asymmetric Public Key! Solves the key-distribution problem safely even with eavesdroppers listening.',
      wrongHint: 'Safely exchanging a secret key with someone over open Wi-Fi without pre-sharing a password needs ASYMMETRIC PUB!'
    },
    {
      id: 'bench_sign',
      title: 'PROVE CYBER ACADEMY APK IS GENUINE',
      detail: 'Integrity + Authenticity + Non-Repudiation (Accountability): verify an update APK came from Cyber Academy and was not altered.',
      answer: 'sign',
      okMsg: 'Digital Signature! Signing with your Private Key proves Integrity, Authenticity, and Non-Repudiation!',
      wrongHint: 'Proving author identity, non-tampering, and non-repudiation (signed Android APKs!) uses a DIGITAL SIGNATURE!'
    }
  ],
  guideCard: {
    id: 'card_act3_crypto',
    title: 'Act 3 Trial 3: Keys, TLS Certs & CIA Unified',
    bullets: [
      'Act 1 3-Box -> Keys: Encoding has NO key; Hashing (SHA-256) is one-way; Encryption (Caesar, XOR, AES, RSA) is two-way with a key.',
      'Symmetric (AES) vs. Asymmetric (RSA/ECC): AES uses 1 shared key (fast bulk data). Asymmetric uses a Public Padlock (encrypt) & secret Private Key (decrypt).',
      'HTTPS/TLS Handshake & Certificates: Browsers verify a CA-signed TLS Certificate first so spies cannot fake the padlock, then swap a fast AES Session Key.',
      'Digital Signatures: Sign a file\'s hash with your Private Key (verify with Public Key) to prove Integrity, Authenticity, and Non-Repudiation!',
      'CIA + Accountability Unified: Confidentiality (AES/TLS) | Integrity (Hashes/Signatures) | Availability (Firewalls/DMZ/Backups) | Accountability (Logs/SIEM/Signatures).'
    ]
  }
};
