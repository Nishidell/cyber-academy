// Dialogue scripts for Box 4: University West Street, Gymnasium & Cyber Expo,
// Metro Archives & Library (SQL Detective Wing), and Prof. Vance's Security Defense Annex

export const WEST_SPEAKER_COLORS = {
  'PROF. VANCE': '#f87171',
  'ARCHIVIST IRIS': '#a78bfa',
  'CRYPTO MENTOR': '#38bdf8',
  'OSINT MENTOR': '#fbbf24',
  'FORENSICS MENTOR': '#f472b6',
  'LINUX MENTOR': '#4ade80',
  'CLOUD MENTOR': '#60a5fa',
  'BYTE MART': '#fb923c',
  JULES: '#34d399',
  RENZO: '#fbbf24',
  STROLLER: '#93c5fd',
  JOGGER: '#4ade80'
};

let konbiniIdx = 0;
const KONBINI_ITEMS = [
  'Grabbed a warm [HASH-BROWN ONIGIRI] from Byte Mart! Clerk whispers: "Prof. Vance buys black coffee here at 5 AM every morning."',
  'Grabbed a chilled [TLS MATCHA LATTE]! Clerk grins: "Our receipt printer jammed today! Archivist Iris at Metro Library is helping sort our drink restock sheet with SQL!"',
  'Grabbed a pack of [ZERO-TRUST RAMEN]! Clerk says: "The Gymnasium Cyber Expo across the street lets you drill one topic at a time!"'
];

let westVendIdx = 0;
const WEST_DRINKS = [
  'Vending Machine dispensed [CIPHER SODA] (Ice Cold)!',
  'Vending Machine dispensed [HOT SQL ESPRESSO] (Extra Bold)!',
  'Vending Machine dispensed [FIREWALL YUZU SPARK] (Crisp & Citrusy)!'
];

export function getWestStreetDialogue(targetName, flags = {}, earnedSeals = []) {
  const sealCount = earnedSeals.length;
  const hasBootcamp = Boolean(
    flags.skippedBootcamp ||
      (flags.cleared101A && flags.cleared101B && flags.cleared101C && flags.cleared101D) ||
      sealCount > 0
  );
  const hasIdentitySeal = earnedSeals.includes('identity_seal');
  const hasWebSeal = earnedSeals.includes('web_seal');
  const hasBlueShield = earnedSeals.includes('soc_seal') || sealCount >= 6;

  // --- UNIVERSITY WEST STREET (OUTDOOR) ---
  if (targetName === 'door_konbini') {
    const line = KONBINI_ITEMS[konbiniIdx % KONBINI_ITEMS.length];
    konbiniIdx += 1;
    return {
      playSfx: 'coffee',
      pages: [
        { speaker: 'BYTE MART', text: 'Irasshaimase! Welcome to Byte Mart 24H on University West Street!' },
        { speaker: 'SYSTEM', text: line }
      ]
    };
  }

  if (targetName === 'west_vending') {
    const drink = WEST_DRINKS[westVendIdx % WEST_DRINKS.length];
    westVendIdx += 1;
    return {
      playSfx: 'coffee',
      pages: [{ speaker: 'SYSTEM', text: drink }]
    };
  }

  if (targetName === 'west_bus_stop') {
    return {
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'ROUTE 44 UNIVERSITY EXPRESS: Campus West Gate -> Metro Archives -> Harbor & Observatory (Sector 1).'
        },
        {
          speaker: 'CADET',
          text: 'Nice! Even the bus shelter map shows the Harbor District up north beyond the overpass.'
        }
      ]
    };
  }

  if (targetName === 'north_overpass_gate') {
    return {
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'NORTH OVERPASS CLOSED: Paving coastal walkway to Sector 1 (Harbor & Observatory District).'
        },
        {
          speaker: 'CADET',
          text: 'That overpass leads straight to Box 1 up north! Looks like it will open in a future expansion.'
        }
      ]
    };
  }

  if (targetName === 'west_campus_bus') {
    return {
      pages: [
        {
          speaker: 'SYSTEM',
          text: '[CAMPUS SHUTTLE #44] Teal University Express parked in the West Street BUS bay. Next departure to Sector 1 Harbor in 12 mins.'
        },
        {
          speaker: 'CADET',
          text: 'Whoa, a real shuttle bus! Once the North Overpass opens up, riding Route 44 straight to the Observatory is going to be awesome.'
        }
      ]
    };
  }

  if (targetName === 'west_phone_booth') {
    return {
      pages: [
        {
          speaker: 'SYSTEM',
          text: '[CLASSIC RED PAYPHONE] A crisp dial tone hums inside. A tiny Cyber Club sticker reads: "Never reuse passwords across portals!"'
        }
      ]
    };
  }

  if (targetName === 'npc_west_commuter') {
    return {
      pages: [
        {
          speaker: 'JULES',
          text: 'Welcome off-campus, {PLAYER}! Stepping out of the green Quad onto West Avenue feels like a totally different world, right?'
        },
        {
          speaker: 'JULES',
          text: 'Check out the Fitness Gymnasium for focused single-topic study booths, or cross over to Metro Archives to try the cozy SQL Helper Desk!'
        }
      ]
    };
  }

  if (targetName === 'npc_west_konbini_fan') {
    return {
      pages: [
        {
          speaker: 'RENZO',
          text: 'Byte Mart onigiri plus those glowing vending machines are the only reason half of West Street survives finals week.'
        },
        {
          speaker: 'RENZO',
          text: 'Wait, are you heading into the charcoal stone Annex across the pocket park? Good luck surviving Prof. Vance!'
        }
      ]
    };
  }

  if (targetName === 'npc_west_walker_1') {
    return {
      pages: [
        {
          speaker: 'STROLLER',
          text: 'Careful crossing West Avenue! Always use the zebra crosswalks between the Archives and the Defense Annex.'
        }
      ]
    };
  }

  if (targetName === 'npc_west_walker_2') {
    return {
      pages: [
        {
          speaker: 'JOGGER',
          text: 'Morning lap from the Gymnasium down to the Campus West Gate! Nothing clears your head after debugging like fresh air!'
        }
      ]
    };
  }

  // --- ACADEMY GYMNASIUM & CYBER EXPO HALL ---
  if (targetName === 'gym_expo_board') {
    return {
      playSfx: 'page',
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'CYBER EXPO STUDY TRACKS: Pick any Specialist Mentor booth to study ONE category deeply instead of jumping between chapters!'
        },
        {
          speaker: 'SYSTEM',
          text: 'TRACKS ON COURT: Cryptography (NW) | OSINT (NE) | Digital Forensics (SW) | Linux & Ops (SE) | Network & Cloud (North Stage).'
        }
      ]
    };
  }

  if (targetName === 'mentor_crypto') {
    return {
      pages: [
        {
          speaker: 'CRYPTO MENTOR',
          text: 'Want to focus strictly on Cryptography, {PLAYER}? Hashing vs. Encryption, Caesar/XOR, RSA keys, and TLS certificates all live right here!'
        },
        {
          speaker: 'CRYPTO MENTOR',
          text: 'Tiered Crypto Study Drills (Tier 1 -> Tier 3) are being loaded onto this booth for Phase C. Come back soon to lock in!'
        }
      ]
    };
  }

  if (targetName === 'mentor_osint') {
    return {
      pages: [
        {
          speaker: 'OSINT MENTOR',
          text: 'OSINT is the art of spotting what people accidentally leave public: metadata, DNS records, exposed repos, and social footprints.'
        },
        {
          speaker: 'OSINT MENTOR',
          text: 'Our dedicated OSINT Track Drills (Tier 1 -> Tier 3) go live in Phase C. Bring your sharpest eyes!'
        }
      ]
    };
  }

  if (targetName === 'mentor_forensics') {
    return {
      pages: [
        {
          speaker: 'FORENSICS MENTOR',
          text: 'Magic bytes, corrupted headers, hidden polyglot payloads, and PCAP packet streams: if it left a trace on disk, we prove it here.'
        },
        {
          speaker: 'FORENSICS MENTOR',
          text: 'Dedicated Forensics Track Drills unlock in Phase C once our evidence bench finishes syncing!'
        }
      ]
    };
  }

  if (targetName === 'mentor_linux') {
    return {
      pages: [
        {
          speaker: 'LINUX MENTOR',
          text: 'Permissions, grep pipelines, hidden dotfiles, systemd services, and cron jobs. Master the shell and half of cybersecurity opens up!'
        },
        {
          speaker: 'LINUX MENTOR',
          text: 'Our progressive Linux & Ops Track Drills are prepping for Phase C launch right on this booth!'
        }
      ]
    };
  }

  if (targetName === 'mentor_cloud') {
    return {
      pages: [
        {
          speaker: 'CLOUD MENTOR',
          text: 'Firewalls, ports, IAM policies, public storage buckets, and Zero-Trust architecture: welcome to the Network & Cloud Track!'
        },
        {
          speaker: 'CLOUD MENTOR',
          text: 'Tier 1 starts with network fundamentals and scales up to Cloud IAM drills in Phase C!'
        }
      ]
    };
  }

  // --- METRO ARCHIVES & PUBLIC LIBRARY (COZY SQL HELPER WING) ---
  if (targetName === 'npc_archivist_iris') {
    const sqlCount =
      (flags.clearedSql101 ? 1 : 0) +
      (flags.clearedSqlQuest1 ? 1 : 0) +
      (flags.clearedSqlQuest2 ? 1 : 0) +
      (flags.clearedSqlQuest3 ? 1 : 0);

    if (sqlCount >= 4) {
      return {
        pages: [
          {
            speaker: 'ARCHIVIST IRIS',
            text: 'You cleared all 4 SQL Helper Quests, {PLAYER}! Byte Mart has fresh Matcha Lattes, Sora got her fragile lens kit, and the Club Fair ran without a single glitch!'
          },
          {
            speaker: 'ARCHIVIST IRIS',
            text: 'Whenever we open new neighborhood facilities up north, I am calling you first! Feel free to replay any errand on the SQL Helper PC anytime.'
          }
        ]
      };
    }

    if (!flags.clearedSql101) {
      return {
        pages: [
          {
            speaker: 'ARCHIVIST IRIS',
            text: 'Welcome to Metro Archives & Public Library, {PLAYER}! Quiet study stacks on the west, and our sunny Neighborhood SQL Helper Desk right here on the east!'
          },
          {
            speaker: 'ARCHIVIST IRIS',
            text: 'Byte Mart, the Campus Post Office, and the Club Fair all send us spreadsheets when they need quick data help. New to SQL? No worries at all!'
          },
          {
            speaker: 'ARCHIVIST IRIS',
            text: 'Start with our quick prerequisite quest "SQL 101: Library Database Basics" at the Archive Stacks or the SQL Helper PC, and I will teach you SELECT, WHERE, and ORDER BY step by step!'
          }
        ]
      };
    }

    return {
      pages: [
        {
          speaker: 'ARCHIVIST IRIS',
          text: `Great work on SQL so far, {PLAYER}! You have finished ${sqlCount} of 4 Metro Archives SQL Helper Quests!`
        },
        {
          speaker: 'ARCHIVIST IRIS',
          text: 'Hop onto the SQL Helper PC right beside me to pick your next neighborhood errand (Byte Mart Store, Campus Post Office, or Club Fair Portal)!'
        }
      ]
    };
  }

  if (targetName === 'sql_detective_terminal') {
    const doneCount =
      (flags.clearedSql101 ? 1 : 0) +
      (flags.clearedSqlQuest1 ? 1 : 0) +
      (flags.clearedSqlQuest2 ? 1 : 0) +
      (flags.clearedSqlQuest3 ? 1 : 0);
    return {
      openSqlHub: true,
      pages: [
        {
          speaker: 'SYSTEM',
          text: `METRO ARCHIVES SQL HELPER PC (${doneCount}/4 Quests Cleared): Opening the live SQL Quest Desk!`
        }
      ]
    };
  }

  if (targetName === 'sql_case_board') {
    const q0 = flags.clearedSql101 ? '[X]' : '[ ]';
    const q1 = flags.clearedSqlQuest1 ? '[X]' : '[ ]';
    const q2 = flags.clearedSqlQuest2 ? '[X]' : '[ ]';
    const q3 = flags.clearedSqlQuest3 ? '[X]' : '[ ]';
    return {
      playSfx: 'page',
      openSqlHub: true,
      pages: [
        {
          speaker: 'SYSTEM',
          text: `NEIGHBORHOOD SQL BOARD: ${q0} SQL 101 (Prereq) | ${q1} Byte Mart Restock | ${q2} Post Office Parcels | ${q3} Club Fair & Safe Search.`
        }
      ]
    };
  }

  if (targetName === 'archives_stacks') {
    return {
      playSfx: 'page',
      openTerminal: 'sql_101_basics',
      pages: [
        {
          speaker: 'ARCHIVIST IRIS',
          text: 'Opening the Library Catalog Practice Desk (SQL 101: SELECT, WHERE, ORDER BY & LIMIT)!'
        }
      ]
    };
  }

  // --- PROF. VANCE'S SECURITY DEFENSE ANNEX (ACT 3 TEASER) ---
  if (targetName === 'npc_prof_vance') {
    if (hasBlueShield) {
      return {
        pages: [
          {
            speaker: 'PROF. VANCE',
            text: 'So you are {PLAYER}. Dean Vera sent over your Blue Shield file. Clean SOC correlation on that Phantom Packet crew.'
          },
          {
            speaker: 'PROF. VANCE',
            text: 'Do not let a shiny badge make you sloppy. Campus pranks are over. Out in production, an attacker does not leave friendly hints or give you a second heart.'
          },
          {
            speaker: 'PROF. VANCE',
            text: 'Three years ago, a top graduate rushed a fix without verifying root cause, and an entire lab lost its thesis archive. That will NEVER happen to a student under my watch.'
          },
          {
            speaker: 'PROF. VANCE',
            text: 'Sharpen your fundamentals at the Gym and Archives. When my Act 3 Crucible opens, I expect airtight evidence only.'
          }
        ]
      };
    }
    return {
      pages: [
        {
          speaker: 'PROF. VANCE',
          text: 'Halt, Cadet. You are standing inside the Advanced Defense Annex without a Blue Shield License.'
        },
        {
          speaker: 'PROF. VANCE',
          text: 'I do not run a daycare, {PLAYER}. Finish Dean Vera\'s 6 Department Seals across Campus Quad and South Plaza first, then come back ready to prove every claim with hard evidence.'
        },
        {
          speaker: 'PROF. VANCE',
          text: 'Until then, go drill at the Gymnasium Expo or study SQL tables over at Metro Archives. Dismissed.'
        }
      ]
    };
  }

  if (targetName === 'npc_kai_annex') {
    return {
      pages: [
        {
          speaker: 'KAI',
          text: 'Psst! {PLAYER}! Whatever you do, do NOT guess in front of Prof. Vance!'
        },
        {
          speaker: 'KAI',
          text: 'I walked in confident, pointed at one suspicious IP, and he stared at me for ten seconds before asking why I skipped DHCP lease correlation. My soul left my body!'
        },
        {
          speaker: 'KAI',
          text: 'Still... {CRUSH} told me Prof. Vance is actually the best defender in the city. He is only terrifying because he refuses to let any of us fail in the real world.'
        }
      ]
    };
  }

  if (targetName === 'annex_rules_board') {
    return {
      playSfx: 'page',
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'PROF. VANCE\'S 3 IRON RULES: 1) Patching a symptom without proving root cause is a FAIL. 2) Always cross-verify two independent evidence sources. 3) Guessing in production gets networks breached.'
        }
      ]
    };
  }

  if (targetName === 'annex_crucible_terminal') {
    const reqBlue = hasBlueShield ? '[X]' : '[ ]';
    return {
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'ACT 3: THE CRUCIBLE (Prof. Vance\'s Advanced Defense Scenarios - Coming in Phase D!).'
        },
        {
          speaker: 'SYSTEM',
          text: `PREREQUISITE CHECK: ${reqBlue} Earn Blue Shield License (Complete Act 2: 6/6 Department Seals).`
        }
      ]
    };
  }

  return null;
}
