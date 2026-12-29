// Dept 5: Forensics & Signals Tower (Forensics Seal)
// File Signatures (PNG Magic Bytes), Polyglots & Binwalk (past IEND), DNS Tunneling, Encoding vs. Encryption, & Field Guide Card #5

export const DEPT5_DATA = {
  id: 'dept5_forensics',
  sealId: 'forensics_seal',
  sealName: 'Forensics Seal',
  title: 'AcademyForensics // Hex Carver & DNS Traffic Analyzer',
  briefing:
    'The Grand Showcase banner (showcase_banner.png) is corrupted and suspicious DNS packets are leaving the tower! Repair the PNG magic bytes, carve hidden polyglot data past IEND with Binwalk, catch the 4 DNS tunnel chunks, and decode the Base64 payload.',
  hexByte0Options: ['00', '4D', '89', 'FF'],
  hexByte1Options: ['00', '50', '5A', 'D8'],
  targetByte0: '89',
  targetByte1: '50',
  binwalkChunks: [
    {
      id: 'hdr',
      offset: '0x0000',
      label: 'PNG Image Header & Pixel Data (IHDR / IDAT)',
      isHidden: false,
      wrongHint:
        '0x0000 is the normal visible PNG image data! Polyglot payloads hide AFTER the image ends (past the IEND trailer).'
    },
    {
      id: 'iend',
      offset: '0x2E80',
      label: 'PNG End-of-Image Trailer Chunk (IEND)',
      isHidden: false,
      wrongHint:
        'IEND marks where image viewers STOP reading! Look right AFTER offset 0x2E80 for extra glued-on trailing bytes.'
    },
    {
      id: 'polyglot',
      offset: '0x2E8C',
      label: 'Trailing 172 KB Payload Past IEND (Unindexed Data)',
      isHidden: true,
      okMsg:
        'Binwalk carved hidden "dns_exfil.pcap" right past IEND! Switching to Stage 2: Live DNS Traffic Interceptor!'
    }
  ],
  dnsStream: [
    {
      id: 't1',
      lane: 1,
      proto: 'DNS',
      label: 'U0hJ.exfil.lab',
      chunk: 'U0hJ',
      isTunnel: true
    },
    {
      id: 'n1',
      lane: 0,
      proto: 'HTTPS',
      label: 'portal.academy.edu',
      isTunnel: false
    },
    {
      id: 't2',
      lane: 1,
      proto: 'DNS',
      label: 'RUxE.exfil.lab',
      chunk: 'RUxE',
      isTunnel: true
    },
    {
      id: 'n2',
      lane: 2,
      proto: 'NTP',
      label: 'time.campus.local',
      isTunnel: false
    },
    {
      id: 't3',
      lane: 1,
      proto: 'DNS',
      label: 'LTQw.exfil.lab',
      chunk: 'LTQw',
      isTunnel: true
    },
    {
      id: 'n3',
      lane: 0,
      proto: 'HTTPS',
      label: 'cdn.docs.local',
      isTunnel: false
    },
    {
      id: 't4',
      lane: 1,
      proto: 'DNS',
      label: 'NA==.exfil.lab',
      chunk: 'NA==',
      isTunnel: true
    }
  ],
  encodedPayload: 'U0hJRUxELTQwNA==',
  decodedPlaintext: 'SHIELD-404',
  decodeOptions: [
    {
      value: 'base64',
      label: 'Base64 Encoding (Reversible without a secret key -> "SHIELD-404")'
    },
    {
      value: 'aes256',
      label: 'AES-256 Encryption (Requires a 256-bit secret key to decrypt)'
    },
    {
      value: 'sha256',
      label: 'SHA-256 Cryptographic Hash (One-way fingerprint, cannot be reversed)'
    }
  ],
  guideCard: {
    id: 'guide_forensics_signals',
    title: 'Dept 5: Hex, Polyglots, PCAPs & DNS',
    bullets: [
      'Binary, Hex & Magic Bytes: Files are raw bytes shown as hex pairs (00-FF). Renaming an extension never changes leading Magic Bytes (PNG: 89 50 4E 47, ZIP: 50 4B 03 04, PDF: 25 50 44 46).',
      'Containers & Binwalk (Deeper Step): Image viewers stop at PNG\'s IEND marker, so attackers append extra files past IEND. Binwalk carves embedded data after IEND.',
      'Packet Capture Columns & Streams: Read Time, Src IP, Dst IP, Port, Protocol, and Info first. Follow Stream reassembles split packets into one readable message.',
      'Normal DNS vs. Tunneling: Routine port 53 lookups are short readable names; tunneling packs long encoded chunks (U0hJ.exfil.lab) into subdomains.',
      'Act 1 3-Box Callback: Base64 and Base32 are reversible ENCODING (no key) - never encryption! SHA-256 is one-way hashing; AES is secret-key encryption.'
    ]
  },
  journalEntry:
    'Cleared Forensics & Signals Tower! Repaired showcase_banner.png magic bytes (89 50 4E 47), carved hidden data past IEND with Binwalk, caught DNS tunneling chunks, decoded Base64 ("SHIELD-404"), and earned the Forensics Seal.'
};
