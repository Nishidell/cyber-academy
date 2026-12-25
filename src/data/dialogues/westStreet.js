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
  'CLERK HANA': '#fb923c',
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

  // --- BYTE MART 24H CONVENIENCE STORE (INTERIOR: west_konbini) ---
  if (targetName === 'npc_konbini_clerk') {
    if (flags.clearedSqlQuest1) {
      return {
        pages: [
          {
            speaker: 'CLERK HANA',
            text: 'Welcome back to Byte Mart 24H, {PLAYER}! GreenLeaf Tea Mill already confirmed our 7AM TLS Matcha Latte delivery thanks to your SQL restock order!'
          },
          {
            speaker: 'CLERK HANA',
            text: 'Feel free to grab snacks from the cooler or replay our Store Inventory PC right beside the counter (or anytime from Metro Archives\' SQL Replay Archive!).'
          }
        ]
      };
    }

    if (!flags.clearedSql101) {
      return {
        pages: [
          {
            speaker: 'CLERK HANA',
            text: 'Irasshaimase! Welcome to Byte Mart 24H, {PLAYER}! Feel free to check out our chilled drinks cooler and hot onigiri aisle!'
          },
          {
            speaker: 'CLERK HANA',
            text: 'Our shelf tally spreadsheet needs a quick SQL restock check on the Store Inventory PC right beside me, since our receipt printer jammed this morning.'
          },
          {
            speaker: 'CLERK HANA',
            text: 'Have you tried SQL 101 yet? Head across West Street to Metro Archives & Library first so Archivist Iris can teach you SELECT, WHERE, and ORDER BY, then come right back!'
          }
        ]
      };
    }

    return {
      pages: [
        {
          speaker: 'CLERK HANA',
          text: 'Oh awesome, {PLAYER}! Archivist Iris told me you cleared SQL 101 across the street!'
        },
        {
          speaker: 'CLERK HANA',
          text: 'Could you hop on the Store Inventory PC right next to my counter? Check which DRINK is lowest in stock (under 5 left) and look up its supplier so we can order fresh stock!'
        }
      ]
    };
  }

  if (targetName === 'konbini_pos_pc') {
    if (!flags.clearedSql101) {
      return {
        pages: [
          {
            speaker: 'SYSTEM',
            text: 'BYTE MART 24H // STORE INVENTORY PC (SQL Quest: Byte Mart Snack Restock).'
          },
          {
            speaker: 'SYSTEM',
            text: 'PREREQUISITE: [ ] Clear SQL 101 at Metro Archives & Library (northwest across West Street) first so you know SELECT, WHERE, and ORDER BY!'
          }
        ]
      };
    }
    return {
      openTerminal: 'sql_quest_store',
      pages: [
        {
          speaker: 'CLERK HANA',
          text: 'Opening the Byte Mart Store Inventory PC! Let\'s see which drink needs a morning restock!'
        }
      ]
    };
  }

  if (targetName === 'konbini_drinks_cooler') {
    const drink = WEST_DRINKS[westVendIdx % WEST_DRINKS.length];
    westVendIdx += 1;
    return {
      playSfx: 'coffee',
      pages: [
        { speaker: 'SYSTEM', text: `Byte Mart Chilled Cooler: ${drink}` },
        {
          speaker: 'CADET',
          text: 'Whoa, the TLS Matcha Latte row in the cooler is almost totally empty! Only a couple bottles left!'
        }
      ]
    };
  }

  if (targetName === 'konbini_snack_aisle') {
    const line = KONBINI_ITEMS[konbiniIdx % KONBINI_ITEMS.length];
    konbiniIdx += 1;
    return {
      playSfx: 'coffee',
      pages: [{ speaker: 'SYSTEM', text: line }]
    };
  }

  if (targetName === 'konbini_microwave') {
    return {
      playSfx: 'coffee',
      pages: [
        {
          speaker: 'SYSTEM',
          text: '[BENTO & ONIGIRI WARMER] Ding! Freshly warmed Hash-Brown Onigiri smells amazing in here!'
        }
      ]
    };
  }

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
          text: 'Check out the Fitness Gymnasium for focused single-topic study booths, learn SQL at Metro Archives, or step inside Byte Mart 24H to help Clerk Hana!'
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

  // --- ACADEMY GYMNASIUM & CYBER EXPO HALL (5 SPECIALIST STUDY TRACKS) ---
  if (targetName === 'gym_expo_board') {
    return {
      playSfx: 'page',
      openGymTrack: 'overview',
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'CYBER EXPO STUDY TRACKS: Opening the live 5-Track Specialist Board (Cryptography, OSINT, Forensics, Linux & Ops, Network & Cloud)!'
        }
      ]
    };
  }

  if (targetName === 'mentor_crypto') {
    return {
      openGymTrack: 'crypto',
      pages: [
        {
          speaker: 'CRYPTO MENTOR',
          text: 'Ready to focus strictly on Cryptography, {PLAYER}? Clear Tier 1 (Encoding vs. Hashing) to unlock our live Caesar & XOR Decoder Dial and the Tier 3 TLS Sprint!'
        }
      ]
    };
  }

  if (targetName === 'mentor_osint') {
    return {
      openGymTrack: 'osint',
      pages: [
        {
          speaker: 'OSINT MENTOR',
          text: 'Welcome to the OSINT Booth, {PLAYER}! Spot leaked EXIF GPS tags in Tier 1, audit public Git & DNS records in Tier 2, and race the Passive Recon Sprint in Tier 3!'
        }
      ]
    };
  }

  if (targetName === 'mentor_forensics') {
    return {
      openGymTrack: 'forensics',
      pages: [
        {
          speaker: 'FORENSICS MENTOR',
          text: 'Step up to the Evidence Bench, {PLAYER}! Inspect raw Hex Magic Bytes in Tier 1, flag polyglot & PCAP tampering in Tier 2, and master Chain-of-Custody in Tier 3!'
        }
      ]
    };
  }

  if (targetName === 'mentor_linux') {
    return {
      openGymTrack: 'linux',
      pages: [
        {
          speaker: 'LINUX MENTOR',
          text: 'Master the shell right here, {PLAYER}! Build real Linux commands in Tier 1, dial live chmod octal bit locks in Tier 2, and triage rogue host alerts in Tier 3!'
        }
      ]
    };
  }

  if (targetName === 'mentor_cloud') {
    return {
      openGymTrack: 'cloud',
      pages: [
        {
          speaker: 'CLOUD MENTOR',
          text: 'Welcome to the Network & Cloud Stage, {PLAYER}! Harden Firewall ports in Tier 1, fix public Cloud S3 & IAM wildcards in Tier 2, and conquer the Zero-Trust Sprint in Tier 3!'
        }
      ]
    };
  }

  // --- METRO ARCHIVES & PUBLIC LIBRARY (LIBRARY SQL WING + REPLAY ARCHIVE) ---
  if (targetName === 'npc_archivist_iris') {
    const sqlCount =
      (flags.clearedSql101 ? 1 : 0) +
      (flags.clearedSqlQuest1 ? 1 : 0) +
      (flags.clearedSqlQuest3 ? 1 : 0);

    if (sqlCount >= 3) {
      return {
        pages: [
          {
            speaker: 'ARCHIVIST IRIS',
            text: 'You cleared every West Street SQL quest, {PLAYER}! Our Library catalog & Club Fair portal are spotless, and Clerk Hana over at Byte Mart says her Matcha Lattes are restocked!'
          },
          {
            speaker: 'ARCHIVIST IRIS',
            text: 'Anytime you want to replay a finished SQL errand from anywhere in the world, they are all backed up right on our Library SQL PC beside me!'
          }
        ]
      };
    }

    if (!flags.clearedSql101) {
      return {
        pages: [
          {
            speaker: 'ARCHIVIST IRIS',
            text: 'Welcome to Metro Archives & Public Library, {PLAYER}! Quiet study stacks on the west, and our Library SQL Desk right here on the east!'
          },
          {
            speaker: 'ARCHIVIST IRIS',
            text: 'New to SQL? Start with our prerequisite quest "SQL 101: Library Database Basics" at the Archive Stacks or Library SQL PC, and I will teach you SELECT, WHERE, and ORDER BY step by step!'
          },
          {
            speaker: 'ARCHIVIST IRIS',
            text: 'Once you finish SQL 101, you can tackle our Library Club Fair quest here AND walk across West Street into Byte Mart 24H to help Clerk Hana with her store inventory!'
          }
        ]
      };
    }

    if (!flags.clearedSqlQuest1) {
      return {
        pages: [
          {
            speaker: 'ARCHIVIST IRIS',
            text: 'Nice job clearing SQL 101, {PLAYER}! You can try our Library\'s "Club Fair & Safe Search" quest right on the Library SQL PC!'
          },
          {
            speaker: 'ARCHIVIST IRIS',
            text: 'And do not forget to walk into Byte Mart 24H across the street! Clerk Hana needs help on her Store Inventory PC, and once you finish it, you can replay it right here in our Archive too!'
          }
        ]
      };
    }

    return {
      pages: [
        {
          speaker: 'ARCHIVIST IRIS',
          text: `Awesome progress on SQL, {PLAYER}! (${sqlCount}/3 West Street SQL Quests cleared!)`
        },
        {
          speaker: 'ARCHIVIST IRIS',
          text: 'Check the Library SQL PC right beside me for our Library quest and your World SQL Replay Archive!'
        }
      ]
    };
  }

  if (targetName === 'sql_detective_terminal') {
    const doneCount =
      (flags.clearedSql101 ? 1 : 0) +
      (flags.clearedSqlQuest1 ? 1 : 0) +
      (flags.clearedSqlQuest3 ? 1 : 0);
    return {
      openSqlHub: true,
      pages: [
        {
          speaker: 'SYSTEM',
          text: `METRO ARCHIVES // LIBRARY SQL PC & REPLAY ARCHIVE (${doneCount}/3 West Street SQL Quests Cleared).`
        }
      ]
    };
  }

  if (targetName === 'sql_case_board') {
    const q0 = flags.clearedSql101 ? '[X]' : '[ ]';
    const q1 = flags.clearedSqlQuest3 ? '[X]' : '[ ]';
    const q2 = flags.clearedSqlQuest1 ? '[X]' : '[ ]';
    return {
      playSfx: 'page',
      openSqlHub: true,
      pages: [
        {
          speaker: 'SYSTEM',
          text: `WEST STREET SQL TRACKER: ${q0} SQL 101 (Library) | ${q1} Club Fair & Safe Search (Library) | ${q2} Byte Mart Restock (Inside Byte Mart 24H!).`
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
