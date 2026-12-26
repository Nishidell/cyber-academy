// Harbor Side Coastal Activities Data:
// 1. Harbor Point Lighthouse Beacon Signal Decoder (Encoding + Even-Parity Integrity Checksums)
// 2. Photographer Ren's 4-Landmark Coastal Photo Stamp Walk

export const HARBOR_LIGHTHOUSE_DATA = {
  id: 'harbor_lighthouse_beacon',
  flagKey: 'clearedLighthouseBeacon',
  starKey: 'harbor_lighthouse_beacon',
  title: 'Harbor Point Lighthouse Signal Decoder',
  subtitle: 'Coastal Beacon Encoding & Even-Parity Integrity',
  codebook: [
    {
      id: 'CLEAR',
      label: 'CHANNEL CLEAR',
      pattern: ['DOT', 'DOT'],
      symbols: '. .',
      desc: 'Two short flashes: safe water into Harbor Cove.'
    },
    {
      id: 'FOG',
      label: 'COASTAL FOG',
      pattern: ['DASH', 'DASH'],
      symbols: '- -',
      desc: 'Two long beams: slow ferry speed for mist.'
    },
    {
      id: 'DOCK',
      label: 'APPROACH PIER',
      pattern: ['DOT', 'DASH', 'DOT'],
      symbols: '. - .',
      desc: 'Short, long, short: West Freight Pier is open.'
    },
    {
      id: 'STORM',
      label: 'BAY SHELTER',
      pattern: ['DASH', 'DOT', 'DASH'],
      symbols: '- . -',
      desc: 'Long, short, long: anchor inside sheltered cove.'
    }
  ],
  morseRounds: [
    {
      targetId: 'DOCK',
      prompt: 'Ferry #44 is signaling toward West Freight Pier! Watch the lighthouse beam and decode the signal.'
    },
    {
      targetId: 'FOG',
      prompt: 'Coastal mist is rolling past the headland! Watch the beam flashes and pick the matching beacon code.'
    },
    {
      targetId: 'STORM',
      prompt: 'Wind gusts are picking up outside the cove! Decode Harbor Point\'s final safety beacon.'
    }
  ],
  parityFrames: [
    {
      id: 'pf_1',
      label: 'BUOY #01 // WEST COVE',
      dataBits: [1, 0, 1, 0],
      parityBit: 0,
      isValid: true,
      explain: 'Total 1-bits = 2 (EVEN). Even-parity check passed, so this beacon frame is intact!'
    },
    {
      id: 'pf_2',
      label: 'BUOY #02 // CHANNEL MARKER',
      dataBits: [1, 1, 1, 0],
      parityBit: 0,
      isValid: false,
      explain: 'Total 1-bits = 3 (ODD!). Sea-spray noise or tampering flipped a bit, failing Even-Parity!'
    },
    {
      id: 'pf_3',
      label: 'BUOY #03 // HEADLAND POINT',
      dataBits: [0, 1, 1, 1],
      parityBit: 1,
      isValid: true,
      explain: 'Data has three 1s + Parity bit 1 = 4 total 1-bits (EVEN). Frame verified cleanly!'
    }
  ],
  repairFrame: {
    label: 'MAIN TOWER RELAY // HARBOR POINT',
    dataBits: [1, 0, 1, 1],
    initialParityBit: 0,
    targetParityBit: 1,
    prompt:
      'Harbor Point\'s main relay currently reads 3 total 1-bits (ODD = broken!). Tap the Parity Bit [P] to restore EVEN parity, then tap TRANSMIT BEACON!'
  },
  guideCard: {
    id: 'guide_harbor_beacon',
    title: 'Coastal Signals: Encoding & Parity Checksums',
    bullets: [
      'Signal Encoding (Morse / Flash): Translates messages into dots and dashes for clear travel, NOT secrecy (anyone watching can decode it).',
      'Integrity Check Bits (Even Parity): Adds 1 extra check bit so the total count of 1-bits is always EVEN (0, 2, 4, or 6).',
      'Spotting Tampering or Noise: If a single bit flips in transit, the count turns ODD and the receiver immediately flags the frame as corrupted!',
      'Modern networks scale this same idea up into CRC checksums and SHA-256 hashes to prove files and packets arrived intact.'
    ]
  },
  journalEntry:
    'Decoded Harbor Point Lighthouse\'s coastal ferry signals and repaired the Even-Parity integrity bit on the headland relay!'
};

export const HARBOR_SCAVENGER_SPOTS = [
  {
    flagKey: 'stampedHarborTruck',
    label: 'Scoops & Bytes Ice Cream Truck',
    hint: 'Central Harbor Plaza'
  },
  {
    flagKey: 'stampedHarborBar',
    label: 'Shark Cove Beach Bar',
    hint: 'East Swimming Beach Cove'
  },
  {
    flagKey: 'stampedHarborPier',
    label: 'West Freight Pier Relay Cache',
    hint: 'Tip of West Freight Pier (solve crate puzzle!)'
  },
  {
    flagKey: 'stampedHarborLighthouse',
    label: 'Harbor Point Lighthouse Plaque',
    hint: 'South-East Grassy Headland'
  }
];

export function countHarborStamps(flags = {}) {
  const truck = Boolean(flags.stampedHarborTruck);
  const bar = Boolean(flags.stampedHarborBar);
  const pier = Boolean(flags.stampedHarborPier || flags.claimedHarborPierCache);
  const lighthouse = Boolean(flags.stampedHarborLighthouse || flags.clearedLighthouseBeacon);
  const count = (truck ? 1 : 0) + (bar ? 1 : 0) + (pier ? 1 : 0) + (lighthouse ? 1 : 0);
  return { count, total: 4, truck, bar, pier, lighthouse };
}
