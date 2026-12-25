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
      prompt: 'Floor 7 (Top): The Cafe tablet creates an HTTPS drink order ("GET /matcha"). Which layer handles user apps & protocols?',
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
      prompt: 'Floor 6: Before leaving the device, the order must be formatted (JSON) and scrambled with TLS encryption. Pick the Floor 6 module!',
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
      prompt: 'Floor 5: The Cafe tablet needs to open, keep alive, and cleanly close its conversation with the server. Snap the Floor 5 module!',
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
      prompt: 'Floor 4: Split the order into numbered segments with delivery receipts and stamp Destination Port 443. Which module belongs here?',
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
      prompt: 'Floor 3: Stamp Source IP (10.2.4.18) and Destination IP (10.5.0.44) so campus routers pick the best path across buildings!',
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
      prompt: 'Floor 2: Wrap the packet into a Frame with hardware MAC addresses so the Cafe 2F Switch hops it cleanly to the next port!',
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
      symptom: 'A new study laptop plugs into the Cafe 2F wall jack, but the local Switch drops its Ethernet frames because port-security only allows an old MAC address.',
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
      symptom: 'TCP Port 443 connects fine, but the browser aborts with ERR_SSL_VERSION_OR_CIPHER_MISMATCH because the server offers an outdated encryption cipher.',
      clue: 'TLS encryption/decryption, compression, and data format translation.',
      okMsg: 'Correct: L6 Presentation! TLS encryption negotiation and format translation live at Floor 6.',
      wrongHint: 'Encryption cipher negotiation (TLS/SSL) and encoding translation belong to L6 Presentation!'
    }
  ],
  guideCard: {
    id: 'card_act3_osi',
    title: 'Act 3 Trial 1: OSI 7-Layer Model & Fiber L1',
    bullets: [
      '7 Layers (Bottom to Top): 1 Physical (Bits/Cable) -> 2 Data Link (MAC/Switch) -> 3 Network (IP/Router) -> 4 Transport (TCP/UDP/Ports) -> 5 Session -> 6 Presentation (TLS/Format) -> 7 Application (HTTPS/DNS).',
      'Easy Mnemonic (L1 -> L7): "Please Do Not Throw Sausage Pizza Away" (Physical, Data Link, Network, Transport, Session, Presentation, Application).',
      'Encapsulation Order (Sending L7 -> L1): Data -> Segment (L4) -> Packet (L3) -> Frame (L2) -> Bits (L1). Receiving peels them back up L1 -> L7!',
      'Layer 1 Fiber Security & Troubleshooting: Bending fiber leaks light (causing sudden dBm drops on an optical meter). Troubleshoot bottom-up from L1 cable before blaming apps!'
    ]
  }
};
