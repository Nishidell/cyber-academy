// Dialogue scripts for Box 4: University West Street, Gymnasium & Cyber Expo,
// Metro Archives & Library (SQL Detective Wing), and Prof. Vance's Security Defense Annex

const SIDE_OFFER_CHOICES = [
  { label: 'ACCEPT QUEST', value: 'accept', cls: 'is-accept' },
  { label: 'NOT RIGHT NOW', value: 'decline', cls: 'is-decline' }
];
const SIDE_ERRAND_CHOICES = [
  { label: 'ACCEPT ERRAND', value: 'accept', cls: 'is-accept' },
  { label: 'NOT RIGHT NOW', value: 'decline', cls: 'is-decline' }
];
const SIDE_REPLAY_CHOICES = [
  { label: 'REPLAY (DRILL MODE)', value: 'accept', cls: 'is-accept' },
  { label: 'NOT NOW', value: 'decline', cls: 'is-decline' }
];

export const WEST_SPEAKER_COLORS = {
  'PROF. VANCE': '#f87171',
  'TA MARCUS': '#fb923c',
  'ARCHIVIST IRIS': '#a78bfa',
  'CRYPTO MENTOR': '#38bdf8',
  'OSINT MENTOR': '#fbbf24',
  'FORENSICS MENTOR': '#f472b6',
  'LINUX MENTOR': '#4ade80',
  'CLOUD MENTOR': '#60a5fa',
  'BYTE MART': '#fb923c',
  'CLERK HANA': '#fb923c',
  'BUSKER REY': '#fde047',
  JULES: '#34d399',
  RENZO: '#fbbf24',
  STROLLER: '#93c5fd',
  JOGGER: '#4ade80',
  DEVON: '#38bdf8',
  MINA: '#f472b6',
  TOBY: '#4ade80',
  CLARA: '#a78bfa',
  NOAH: '#fbbf24',
  YUKI: '#60a5fa',
  SORA: '#f472b6',
  MARCO: '#38bdf8',
  KENJI: '#34d399',
  MAYA: '#fbbf24'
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

let buskerLineIdx = 0;
const BUSKER_SETS = [
  {
    song: 'Acoustic Cover: "Soothing Backyard (Lo-Fi Unplugged)"',
    banter:
      'Welcome to West Street, {PLAYER}! Nothing pairs better with city traffic and iced matcha from Byte Mart than six clean acoustic strings.'
  },
  {
    song: 'Original Ballad: "SELECT * FROM Heart WHERE Trust = Verified"',
    banter:
      'Archivist Iris across the street taught me SQL last week! Now I write my chord charts in tables and ORDER BY vibe DESC.'
  },
  {
    song: 'Street Jam: "443 Miles to the Harbor"',
    banter:
      'Word around the bus stop is the city is opening a coastal road down to Harbor Side soon! I already have a beach setlist ready.'
  }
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

  if (targetName === 'npc_konbini_shopper') {
    if (flags.clearedSqlQuest1) {
      return {
        pages: [
          {
            speaker: 'KENJI',
            text: 'Yes!! Clerk Hana says GreenLeaf Tea Mill is bringing fresh TLS Matcha Lattes at 7AM tomorrow! You are a lifesaver, {PLAYER}!'
          }
        ]
      };
    }
    return {
      pages: [
        {
          speaker: 'KENJI',
          text: 'Aw man, there are only 2 TLS Matcha Lattes left in the Byte Mart cooler! Hope Clerk Hana gets the drink restock sorted soon.'
        }
      ]
    };
  }

  if (targetName === 'npc_konbini_shopper_2') {
    return {
      pages: [
        {
          speaker: 'MAYA',
          text: 'Tough decision, {PLAYER}: warm Hash-Brown Onigiri or Zero-Trust Ramen for my late-night study session?'
        },
        {
          speaker: 'MAYA',
          text: 'Byte Mart is so cozy and packed with snacks! Honestly half the campus lives in this little aisle during exam week.'
        }
      ]
    };
  }

  // --- LIVELY AMBIENT INTERACTABLES & VISITORS (EXPO HALL, LIBRARY, ANNEX) ---
  if (targetName === 'expo_checkin_podium') {
    if (flags.startedErrandExpoEthics && !flags.checkedExpoEthicsPodium && !flags.clearedSideExpoEthicsLaw) {
      return {
        setFlag: 'checkedExpoEthicsPodium',
        acceptNav: {
          kind: 'side',
          id: 'side_side_expo_ethics_law',
          title: 'Return Binder to Mina',
          desc: 'Bring the Expo consent & privacy binder back to Mina in the Cyber Expo Hall.',
          destMap: 'west_gymnasium',
          destTarget: 'npc_expo_visitor_2'
        },
        pages: [
          {
            speaker: 'SYSTEM',
            text: '[EXPO CHECK-IN PODIUM] You grab Mina\'s consent binder listing optional newsletter rules, minimal attendance logs, and banned PII broker clauses!'
          },
          {
            speaker: 'CADET',
            text: 'Got the binder! Heading back to Mina to complete the Privacy & Ethics Matrix (#117).'
          }
        ]
      };
    }
    return {
      openGymTrack: 'overview',
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'CYBER EXPO WELCOME PODIUM: Tap any of the 5 Specialist Tracks on the live touch console to review notes or start drilling!'
        }
      ]
    };
  }

  if (targetName === 'expo_vending') {
    if (flags.startedErrandExpoDeterrence && !flags.checkedExpoBlindSpot && !flags.clearedSideExpoDeterrence) {
      return {
        setFlag: 'checkedExpoBlindSpot',
        acceptNav: {
          kind: 'side',
          id: 'side_side_expo_deterrence',
          title: 'Report Back to Toby',
          desc: 'Share the unmonitored vending corner note with Toby in the Cyber Expo Hall.',
          destMap: 'west_gymnasium',
          destTarget: 'npc_expo_visitor_3'
        },
        pages: [
          {
            speaker: 'SYSTEM',
            text: '[EXPO VENDING CORNER] Notice stuck on the machine: "Camera blind spot! Remind cadets that consistent fair checks beat rare harsh penalties."'
          },
          {
            speaker: 'CADET',
            text: 'Great real-world clue! Back to Toby to balance the Deterrence Policy Tuner (#113).'
          }
        ]
      };
    }
    const drink = WEST_DRINKS[westVendIdx % WEST_DRINKS.length];
    westVendIdx += 1;
    return {
      playSfx: 'coffee',
      pages: [{ speaker: 'SYSTEM', text: `Expo Lounge Machine: ${drink}` }]
    };
  }

  if (targetName === 'npc_expo_visitor_1') {
    if (flags.completedBlueShieldCeremony) {
      if (flags.clearedSideExpoCloudResp) {
        return {
          openTerminal: 'side_expo_cloud_resp',
          choices: SIDE_REPLAY_CHOICES,
          declineReply: [
            {
              speaker: 'DEVON',
              text: 'No worries! Booth #118 will be open whenever you want to practice cloud shared responsibility.'
            }
          ],
          pages: [
            {
              speaker: 'DEVON',
              text: 'AZ-900 Cloud Shared Responsibility mastered! Reopen Booth #118 anytime for Drill Mode?'
            }
          ]
        };
      }
      if (flags.checkedExpoCloudBoard) {
        return {
          openTerminal: 'side_expo_cloud_resp',
          clearNavId: 'side_side_expo_cloud_resp',
          choices: SIDE_OFFER_CHOICES,
          declineReply: [
            {
              speaker: 'DEVON',
              text: 'Anytime! Swing by when you want to test the cloud booth.'
            }
          ],
          pages: [
            {
              speaker: 'DEVON',
              text: 'Nice, you checked the Gym Expo Board diagram! Ready to sort Cloud Provider vs. Customer tasks (#118)?'
            }
          ]
        };
      }
      if (flags.startedErrandExpoCloud) {
        return {
          acceptNav: {
            kind: 'side',
            id: 'side_side_expo_cloud_resp',
            title: 'Inspect Gym Expo Board',
            desc: 'Check the Gym Expo Board in the Cyber Expo Hall for the Cloud Responsibility chart.',
            destMap: 'west_gymnasium',
            destTarget: 'gym_expo_board'
          },
          pages: [
            {
              speaker: 'DEVON',
              text: 'Take a quick look at the main Gym Expo Board for the IaaS/PaaS/SaaS split chart, then come back to test Booth #118!'
            }
          ]
        };
      }
      return {
        setFlag: 'startedErrandExpoCloud',
        choices: SIDE_ERRAND_CHOICES,
        acceptNav: {
          kind: 'side',
          id: 'side_side_expo_cloud_resp',
          title: 'Inspect Gym Expo Board',
          desc: 'Check the Gym Expo Board in the Cyber Expo Hall for the Cloud Responsibility chart.',
          destMap: 'west_gymnasium',
          destTarget: 'gym_expo_board'
        },
        declineReply: [
          {
            speaker: 'DEVON',
            text: 'No worries! Booth #118 will be open whenever you want to practice cloud shared responsibility.'
          }
        ],
        pages: [
          {
            speaker: 'DEVON',
            text: 'Congrats on the Blue Shield License, {PLAYER}! Check the Gym Expo Board diagram first, then come back and tackle our Cloud Shared Responsibility booth (#118)?'
          }
        ]
      };
    }
    return {
      pages: [
        {
          speaker: 'DEVON',
          text: 'The Expo Hall looks awesome today, {PLAYER}! I love that I can drill ONE single topic from Tier 1 to Tier 3 without jumping across chapters.'
        },
        {
          speaker: 'DEVON',
          text: 'Try beating my 18-second personal best on the Tier 3 Cryptography TLS Sprint!'
        }
      ]
    };
  }

  if (targetName === 'npc_expo_visitor_2') {
    if (flags.completedBlueShieldCeremony) {
      if (flags.clearedSideExpoEthicsLaw) {
        return {
          openTerminal: 'side_expo_ethics_law',
          choices: SIDE_REPLAY_CHOICES,
          declineReply: [
            {
              speaker: 'MINA',
              text: 'Sounds good! Drop by Booth #117 anytime you want to review privacy and ethics.'
            }
          ],
          pages: [
            {
              speaker: 'MINA',
              text: 'Great legal & ethical instincts! Reopen the Privacy & Ethics Matrix (#117) anytime for Drill Mode?'
            }
          ]
        };
      }
      if (flags.checkedExpoEthicsPodium) {
        return {
          openTerminal: 'side_expo_ethics_law',
          clearNavId: 'side_side_expo_ethics_law',
          choices: SIDE_OFFER_CHOICES,
          declineReply: [
            {
              speaker: 'MINA',
              text: 'No rush! Come back with the binder whenever you are ready.'
            }
          ],
          pages: [
            {
              speaker: 'MINA',
              text: 'Thanks for grabbing the consent binder! Ready to solve our Privacy & Ethics Matrix (#117)?'
            }
          ]
        };
      }
      if (flags.startedErrandExpoEthics) {
        return {
          acceptNav: {
            kind: 'side',
            id: 'side_side_expo_ethics_law',
            title: 'Grab Consent Binder',
            desc: 'Inspect the Expo Check-In Podium in the Cyber Expo Hall to grab Mina\'s consent binder.',
            destMap: 'west_gymnasium',
            destTarget: 'expo_checkin_podium'
          },
          pages: [
            {
              speaker: 'MINA',
              text: 'Grab the consent binder from the Expo Check-In Podium over by the entrance, then bring it right back!'
            }
          ]
        };
      }
      return {
        setFlag: 'startedErrandExpoEthics',
        choices: SIDE_ERRAND_CHOICES,
        acceptNav: {
          kind: 'side',
          id: 'side_side_expo_ethics_law',
          title: 'Grab Consent Binder',
          desc: 'Inspect the Expo Check-In Podium in the Cyber Expo Hall to grab Mina\'s consent binder.',
          destMap: 'west_gymnasium',
          destTarget: 'expo_checkin_podium'
        },
        declineReply: [
          {
            speaker: 'MINA',
            text: 'Sounds good! Drop by Booth #117 anytime you want to review privacy and ethics.'
          }
        ],
        pages: [
          {
            speaker: 'MINA',
            text: 'Hey Blue Shield Defender! Could you pick up my consent binder from the Expo Check-In Podium, then run our Privacy & Ethics Matrix (#117)?'
          }
        ]
      };
    }
    return {
      pages: [
        {
          speaker: 'MINA',
          text: 'Spinning the live Caesar Shift Dial at the Cryptography booth finally made ciphers click in my head! And the Hex Magic Bytes at Forensics are super satisfying too.'
        }
      ]
    };
  }

  if (targetName === 'npc_expo_visitor_3') {
    if (flags.completedBlueShieldCeremony) {
      if (flags.clearedSideExpoDeterrence) {
        return {
          openTerminal: 'side_expo_deterrence',
          choices: SIDE_REPLAY_CHOICES,
          declineReply: [
            {
              speaker: 'TOBY',
              text: 'Anytime! Swing by the Deterrence Policy Tuner whenever you are ready.'
            }
          ],
          pages: [
            {
              speaker: 'TOBY',
              text: 'Fair policies build strong culture! Reopen the Deterrence Balance Tuner (#113) anytime?'
            }
          ]
        };
      }
      if (flags.checkedExpoBlindSpot) {
        return {
          openTerminal: 'side_expo_deterrence',
          clearNavId: 'side_side_expo_deterrence',
          choices: SIDE_OFFER_CHOICES,
          declineReply: [
            {
              speaker: 'TOBY',
              text: 'No problem! Ready whenever you want to tune the policy bars.'
            }
          ],
          pages: [
            {
              speaker: 'TOBY',
              text: 'You spotted the unmonitored vending corner note! Ready to balance Certainty, Swiftness, and Proportion (#113)?'
            }
          ]
        };
      }
      if (flags.startedErrandExpoDeterrence) {
        return {
          acceptNav: {
            kind: 'side',
            id: 'side_side_expo_deterrence',
            title: 'Inspect Expo Vending Corner',
            desc: 'Check the unmonitored Expo Vending machine inside the Cyber Expo Hall for Toby.',
            destMap: 'west_gymnasium',
            destTarget: 'expo_vending'
          },
          pages: [
            {
              speaker: 'TOBY',
              text: 'Check the Expo Vending machine corner for the blind-spot reminder note, then come right back!'
            }
          ]
        };
      }
      return {
        setFlag: 'startedErrandExpoDeterrence',
        choices: SIDE_ERRAND_CHOICES,
        acceptNav: {
          kind: 'side',
          id: 'side_side_expo_deterrence',
          title: 'Inspect Expo Vending Corner',
          desc: 'Check the unmonitored Expo Vending machine inside the Cyber Expo Hall for Toby.',
          destMap: 'west_gymnasium',
          destTarget: 'expo_vending'
        },
        declineReply: [
          {
            speaker: 'TOBY',
            text: 'Anytime! Swing by the Deterrence Policy Tuner whenever you are ready.'
          }
        ],
        pages: [
          {
            speaker: 'TOBY',
            text: 'Blue Shield Licensee! Inspect the unmonitored Expo Vending corner first, then help me tune Certainty, Swiftness, and Proportionality (#113)?'
          }
        ]
      };
    }
    return {
      pages: [
        {
          speaker: 'TOBY',
          text: 'Before today I always mixed up chmod 600, 644, and 755! Two minutes on the Linux Mentor\'s live R/W/X bit lock and I will never forget R=4, W=2, X=1!'
        }
      ]
    };
  }

  if (targetName === 'npc_lib_reader_1') {
    return {
      pages: [
        {
          speaker: 'CLARA',
          text: 'Shh... I am taking notes on SQL 101 by the window! Remember: single quotes for text like \'Cyber\', and plain numbers for math like stock < 5!'
        }
      ]
    };
  }

  if (targetName === 'npc_lib_reader_2') {
    return {
      pages: [
        {
          speaker: 'NOAH',
          text: 'Looking through Shelf B2 for "Intro to SQL"! Archivist Iris says it is the highest-rated book in Metro Archives at 4.9 stars.'
        }
      ]
    };
  }

  if (targetName === 'npc_lib_reader_3') {
    return {
      pages: [
        {
          speaker: 'YUKI',
          text: 'The white-background SQL Workbench on the Library PC is SO easy to read! Once you clear Byte Mart\'s quest across the street, you can replay it right here too.'
        }
      ]
    };
  }

  if (targetName === 'annex_coffee_station') {
    if (flags.startedErrandAnnexIpsec && !flags.checkedAnnexIpsecNote && !flags.clearedSideAnnexIpsec) {
      return {
        playSfx: 'coffee',
        setFlag: 'checkedAnnexIpsecNote',
        acceptNav: {
          kind: 'side',
          id: 'side_side_annex_ipsec',
          title: 'Run IPsec & Patch Check',
          desc: 'Bring the CVE patch memo back to the Annex Crucible Terminal.',
          destMap: 'west_annex',
          destTarget: 'annex_crucible_terminal'
        },
        pages: [
          {
            speaker: 'SYSTEM',
            text: '[ANNEX ESPRESSO STATION] Beneath the espresso tray sits a coffee-stained memo: "Priority #1: Internet-facing CVSS 9.8 RCE! Site-to-site VPN = Tunnel Mode."'
          },
          {
            speaker: 'CADET',
            text: 'Got the patch memo! Back to the Annex Crucible Terminal to run the IPsec & Patch Check (#21/#103).'
          }
        ]
      };
    }
    return {
      playSfx: 'coffee',
      pages: [
        {
          speaker: 'SYSTEM',
          text: '[ANNEX ESPRESSO STATION] Brewed a jet-black [VANCE 5AM TRIPLE ESPRESSO]! A sticky note reads: "No cream, no guesswork, verify root cause."'
        }
      ]
    };
  }

  if (targetName === 'npc_annex_cadet_1') {
    return {
      pages: [
        {
          speaker: 'SORA',
          text: 'Thanks again if you ever match parcels at the Post Office! Right now I am rehearsing my DHCP + MAC correlation notes so Prof. Vance does not roast me!'
        }
      ]
    };
  }

  if (targetName === 'npc_annex_cadet_2') {
    return {
      pages: [
        {
          speaker: 'MARCO',
          text: 'Prof. Vance sounds terrifying, {PLAYER}, but every senior who survived his Act 3 Crucible aced their first real SOC interview. Worth every drop of sweat!'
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
    if (flags.startedErrandWestQuishing && !flags.clearedSideWestQuishing) {
      if (!flags.checkedWestQrVending) {
        const bothDone = Boolean(flags.checkedWestQrPhone);
        return {
          setFlag: 'checkedWestQrVending',
          playSfx: 'success',
          ...(bothDone
            ? {
                openTerminal: 'side_west_quishing',
                choices: [
                  { label: 'RUN QUISHING CHECK (#96)', value: 'accept', cls: 'is-accept' },
                  { label: 'LATER', value: 'decline', cls: 'is-decline' }
                ],
                declineReply: [
                  {
                    speaker: 'CADET',
                    text: 'Both stickers are logged. I can audit them whenever I am ready or chat with Jules at the Bus Stop.'
                  }
                ]
              }
            : {
                acceptNav: {
                  kind: 'side',
                  id: 'side_side_west_quishing',
                  title: 'Check Red Payphone QR',
                  desc: 'Inspect the Classic Red Payphone along West Street for the second tampered QR sticker.',
                  destMap: 'west_street',
                  destTarget: 'west_phone_booth'
                }
              }),
          pages: [
            {
              speaker: 'SYSTEM',
              text: '[STREET VENDING MACHINE] You peeled off a shady sticker reading "SCAN FOR 50% OFF SODA" pasted right over the payment slot!'
            },
            {
              speaker: 'CADET',
              text: bothDone
                ? 'That is both West Street stickers logged (Payphone + Vending Machine)! Ready to inspect the URLs in Quishing Check (#96)?'
                : 'Got the Vending Machine sticker! Next, check the Classic Red Payphone along West Street.'
            }
          ]
        };
      }
      if (flags.checkedWestQrPhone) {
        return {
          openTerminal: 'side_west_quishing',
          choices: [
            { label: 'RUN QUISHING CHECK (#96)', value: 'accept', cls: 'is-accept' },
            { label: 'LATER', value: 'decline', cls: 'is-decline' }
          ],
          declineReply: [
            {
              speaker: 'CADET',
              text: 'I will run the Quishing Check (#96) in a minute.'
            }
          ],
          pages: [
            {
              speaker: 'SYSTEM',
              text: '[STREET VENDING MACHINE] Both tampered QR stickers logged! Ready to launch Quishing Check (#96)?'
            }
          ]
        };
      }
    }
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
    if (flags.startedErrandWestQuishing && !flags.clearedSideWestQuishing) {
      if (!flags.checkedWestQrPhone) {
        const bothDone = Boolean(flags.checkedWestQrVending);
        return {
          setFlag: 'checkedWestQrPhone',
          playSfx: 'success',
          ...(bothDone
            ? {
                openTerminal: 'side_west_quishing',
                choices: [
                  { label: 'RUN QUISHING CHECK (#96)', value: 'accept', cls: 'is-accept' },
                  { label: 'LATER', value: 'decline', cls: 'is-decline' }
                ],
                declineReply: [
                  {
                    speaker: 'CADET',
                    text: 'Both stickers are logged. I can audit them anytime or head back to Jules.'
                  }
                ]
              }
            : {
                acceptNav: {
                  kind: 'side',
                  id: 'side_side_west_quishing',
                  title: 'Check Vending Machine QR',
                  desc: 'Inspect the Street Vending Machine along West Street for the second tampered QR sticker.',
                  destMap: 'west_street',
                  destTarget: 'west_vending'
                }
              }),
          pages: [
            {
              speaker: 'SYSTEM',
              text: '[CLASSIC RED PAYPHONE] You spotted and peeled a crooked "FREE CAMPUS WIFI" QR sticker slapped over the coin return!'
            },
            {
              speaker: 'CADET',
              text: bothDone
                ? 'Both West Street stickers logged (Payphone + Vending Machine)! Ready to launch Quishing Check (#96)?'
                : 'Got the Payphone sticker! Next, inspect the Street Vending Machine down the sidewalk.'
            }
          ]
        };
      }
      if (flags.checkedWestQrVending) {
        return {
          openTerminal: 'side_west_quishing',
          choices: [
            { label: 'RUN QUISHING CHECK (#96)', value: 'accept', cls: 'is-accept' },
            { label: 'LATER', value: 'decline', cls: 'is-decline' }
          ],
          declineReply: [
            {
              speaker: 'CADET',
              text: 'I will audit the stickers shortly.'
            }
          ],
          pages: [
            {
              speaker: 'SYSTEM',
              text: '[CLASSIC RED PAYPHONE] Both tampered QR stickers logged! Ready to launch Quishing Check (#96)?'
            }
          ]
        };
      }
      return {
        acceptNav: {
          kind: 'side',
          id: 'side_side_west_quishing',
          title: 'Check Vending Machine QR',
          desc: 'Inspect the Street Vending Machine along West Street for the second tampered QR sticker.',
          destMap: 'west_street',
          destTarget: 'west_vending'
        },
        pages: [
          {
            speaker: 'SYSTEM',
            text: '[CLASSIC RED PAYPHONE] Already logged this sticker! Head over to the Street Vending Machine next.'
          }
        ]
      };
    }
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
    if (hasBootcamp) {
      if (flags.clearedSideWestQuishing && flags.startedErrandWestQuishing && !flags.reportedErrandWestQuishing) {
        return {
          setFlag: 'reportedErrandWestQuishing',
          playSfx: 'success',
          clearNavId: 'side_side_west_quishing',
          journalEntry:
            "Completed Jules' West Street QR Sweep (#96): peeled tampered stickers off the Payphone & Vending Machine.",
          pages: [
            {
              speaker: 'JULES',
              text: 'You really swept the whole block and checked every QR URL, {PLAYER}! Route 44 commuters owe you big time.'
            },
            {
              speaker: 'JULES',
              text: 'I will let campus transit know to keep an eye on the shelter boards. Awesome patrol work!'
            }
          ]
        };
      }
      if (flags.clearedSideWestQuishing) {
        return {
          openTerminal: 'side_west_quishing',
          choices: SIDE_REPLAY_CHOICES,
          declineReply: [
            {
              speaker: 'JULES',
              text: 'All good, {PLAYER}! Come back anytime if you want a Quishing Drill.'
            }
          ],
          pages: [
            {
              speaker: 'JULES',
              text: 'Route 44 bus shelter is safe from tampered QR stickers! Reopen the Quishing Check (#96) anytime?'
            }
          ]
        };
      }
      if (flags.checkedWestQrPhone && flags.checkedWestQrVending) {
        return {
          openTerminal: 'side_west_quishing',
          choices: [
            { label: 'RUN QUISHING CHECK (#96)', value: 'accept', cls: 'is-accept' },
            { label: 'NOT YET', value: 'decline', cls: 'is-decline' }
          ],
          declineReply: [
            {
              speaker: 'JULES',
              text: 'No hurry! Check the URLs with me whenever you are ready.'
            }
          ],
          pages: [
            {
              speaker: 'JULES',
              text: 'Nice sweep! You collected tampered QR stickers from both the Payphone and the Vending Machine. Ready to audit them in Quishing Check (#96)?'
            }
          ]
        };
      }
      if (flags.startedErrandWestQuishing) {
        const nextTarget = !flags.checkedWestQrPhone ? 'west_phone_booth' : 'west_vending';
        const nextLabel = !flags.checkedWestQrPhone ? 'Classic Red Payphone' : 'Street Vending Machine';
        return {
          acceptNav: {
            kind: 'side',
            id: 'side_side_west_quishing',
            title: `Check ${nextLabel}`,
            desc: `Inspect the ${nextLabel} on West Street for tampered QR stickers.`,
            destMap: 'west_street',
            destTarget: nextTarget
          },
          pages: [
            {
              speaker: 'JULES',
              text: `Still need to check the ${nextLabel} along West Street! Peel the sticker and inspect both samples before reporting back.`
            }
          ]
        };
      }
      return {
        setFlag: 'startedErrandWestQuishing',
        choices: SIDE_ERRAND_CHOICES,
        acceptNav: {
          kind: 'side',
          id: 'side_side_west_quishing',
          title: 'West Street QR Sweep',
          desc: 'Inspect the Classic Red Payphone on West Street for tampered QR stickers.',
          destMap: 'west_street',
          destTarget: 'west_phone_booth'
        },
        declineReply: [
          {
            speaker: 'JULES',
            text: 'No stress! Catch me by the Route 44 shelter whenever you want to sweep those stickers.'
          }
        ],
        pages: [
          {
            speaker: 'JULES',
            text: 'Whoa {PLAYER}! Someone pasted shady QR stickers around West Street near the Route 44 bus shelter!'
          },
          {
            speaker: 'JULES',
            text: 'Mind running a quick sweep? Check the Classic Red Payphone and the Street Vending Machine, audit the URLs in Quishing Check (#96), and report back to me!'
          }
        ]
      };
    }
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
    if (flags.startedErrandExpoCloud && !flags.checkedExpoCloudBoard && !flags.clearedSideExpoCloudResp) {
      return {
        playSfx: 'page',
        setFlag: 'checkedExpoCloudBoard',
        acceptNav: {
          kind: 'side',
          id: 'side_side_expo_cloud_resp',
          title: 'Return Chart to Devon',
          desc: 'Bring the Cloud Shared Responsibility diagram back to Devon in the Cyber Expo Hall.',
          destMap: 'west_gymnasium',
          destTarget: 'npc_expo_visitor_1'
        },
        pages: [
          {
            speaker: 'SYSTEM',
            text: '[GYM EXPO BOARD] You note the AZ-900 Shared Responsibility chart: Provider secures physical hardware & datacenters; Customer ALWAYS secures data, IAM, and MFA!'
          },
          {
            speaker: 'CADET',
            text: 'Chart memorized! Back to Devon at Booth #118.'
          }
        ]
      };
    }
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

  if (targetName === 'gym_stairs_2f') {
    return {
      pages: [
        {
          speaker: 'SYSTEM',
          text: '[2F EXPO BALCONY - RESTRICTED ACCESS] Cordoned off while staff calibrate the Finals Spectator Deck and Tournament Scoreboard.'
        },
        {
          speaker: 'CADET',
          text: 'All five Specialist Mentor Booths are open right here on 1F anyway!'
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
    if (flags.startedErrandArchivesHash && !flags.checkedArchivesKeyIndex && !flags.clearedSideArchivesTokenHash) {
      return {
        playSfx: 'page',
        setFlag: 'checkedArchivesKeyIndex',
        acceptNav: {
          kind: 'side',
          id: 'side_side_archives_token_hash',
          title: 'Audit 2F Rare Stacks (#89)',
          desc: 'Bring the weak token index back up to the Rare Cyber Stacks on Metro Archives 2F.',
          destMap: 'west_archives_2f',
          destTarget: 'archives_2f_rare_shelf'
        },
        pages: [
          {
            speaker: 'SYSTEM',
            text: '[1F ARCHIVES STACKS] Found the old catalog index slip: "Legacy reset URLs used reset_1043_2026 and unsalted MD5 hashes!"'
          },
          {
            speaker: 'CADET',
            text: 'Yikes, predictable sequential tokens! Back up to the 2F Rare Cyber Stacks to run the Token Audit (#89).'
          }
        ]
      };
    }
    return {
      playSfx: 'page',
      openTerminal: 'sql_101_basics',
      pages: [
        {
          speaker: 'ARCHIVIST IRIS',
          text: 'Opening the Library Catalog Practice Desk (SQL 101: SELECT, WHERE, ORDER BY & LIMIT)! You can also climb the stairs to our quiet 2F Rare Stacks anytime!'
        }
      ]
    };
  }

  if (targetName === 'archives_2f_rare_shelf') {
    if (hasBootcamp) {
      if (flags.clearedSideArchivesTokenHash) {
        return {
          playSfx: 'page',
          openTerminal: 'side_archives_token_hash',
          choices: SIDE_REPLAY_CHOICES,
          declineReply: [
            {
              speaker: 'SYSTEM',
              text: '[METRO ARCHIVES 2F // RARE CYBER STACKS] Shelf sealed safely for later study.'
            }
          ],
          pages: [
            {
              speaker: 'SYSTEM',
              text: '[METRO ARCHIVES 2F // RARE CYBER STACKS] Reset Token & Salted Hash Audit (#89) cleared! Reopen in Drill Mode?'
            }
          ]
        };
      }
      if (flags.checkedArchivesKeyIndex) {
        return {
          playSfx: 'page',
          openTerminal: 'side_archives_token_hash',
          clearNavId: 'side_side_archives_token_hash',
          choices: SIDE_OFFER_CHOICES,
          declineReply: [
            {
              speaker: 'SYSTEM',
              text: '[METRO ARCHIVES 2F // RARE CYBER STACKS] Shelf sealed safely for later study.'
            }
          ],
          pages: [
            {
              speaker: 'SYSTEM',
              text: '[METRO ARCHIVES 2F // RARE CYBER STACKS] Legacy token index loaded! Start the Reset Token & Salted Hash Audit (#89)?'
            }
          ]
        };
      }
      if (flags.startedErrandArchivesHash) {
        return {
          playSfx: 'page',
          acceptNav: {
            kind: 'side',
            id: 'side_side_archives_token_hash',
            title: 'Check 1F Archives Stacks',
            desc: 'Grab the legacy token index slip from the 1F Archives Stacks in Metro Archives.',
            destMap: 'west_archives',
            destTarget: 'archives_stacks'
          },
          pages: [
            {
              speaker: 'SYSTEM',
              text: '[METRO ARCHIVES 2F // RARE CYBER STACKS] Go downstairs to the 1F Archives Stacks to retrieve the legacy reset-token index first!'
            }
          ]
        };
      }
      return {
        playSfx: 'page',
        setFlag: 'startedErrandArchivesHash',
        choices: SIDE_ERRAND_CHOICES,
        acceptNav: {
          kind: 'side',
          id: 'side_side_archives_token_hash',
          title: 'Check 1F Archives Stacks',
          desc: 'Grab the legacy token index slip from the 1F Archives Stacks in Metro Archives.',
          destMap: 'west_archives',
          destTarget: 'archives_stacks'
        },
        declineReply: [
          {
            speaker: 'SYSTEM',
            text: '[METRO ARCHIVES 2F // RARE CYBER STACKS] Shelf sealed safely for later study.'
          }
        ],
        pages: [
          {
            speaker: 'SYSTEM',
            text: '[METRO ARCHIVES 2F // RARE CYBER STACKS] A bound ledger needs auditing! Check the 1F Archives Stacks for the old reset-token index, then audit it here (#89)?'
          }
        ]
      };
    }
    return {
      playSfx: 'page',
      pages: [
        {
          speaker: 'SYSTEM',
          text: '[METRO ARCHIVES 2F // RARE CYBER STACKS] Bound editions: "The Morris Worm (1988)", "Relational Databases & Safe Queries", and "Foundations of Zero Trust".'
        },
        {
          speaker: 'CADET',
          text: 'Someone tucked a neat margin note inside: "Always verify inputs with parameterized queries instead of gluing strings together!"'
        }
      ]
    };
  }

  if (targetName === 'archives_2f_catalog') {
    return {
      openSqlHub: true,
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'METRO ARCHIVES 2F // DIGITAL CATALOG KIOSK: Linked directly to the Library SQL Hub & World SQL Replay Archive.'
        }
      ]
    };
  }

  if (targetName === 'archives_2f_study_desk') {
    return {
      playSfx: 'page',
      openTerminal: 'sql_101_basics',
      pages: [
        {
          speaker: 'SYSTEM',
          text: '[2F QUIET STUDY CARREL] Opening the offline SQL 101 Reference Workbench (SELECT, WHERE, ORDER BY & LIMIT)!'
        }
      ]
    };
  }

  // --- WEST STREET STUDENT CTF & PRACTICE ANNEX (TA MARCUS) ---
  if (targetName === 'npc_annex_ta' || targetName === 'npc_prof_vance') {
    if (hasBlueShield) {
      if (flags.clearedSideAnnexNatPat) {
        return {
          openTerminal: 'side_annex_nat_pat',
          choices: SIDE_REPLAY_CHOICES,
          declineReply: [
            {
              speaker: 'TA MARCUS',
              text: 'No problem! I will keep the NAT vs. PAT router rack warmed up for you.'
            }
          ],
          pages: [
            {
              speaker: 'TA MARCUS',
              text: 'Congrats again, Blue Shield Defender! Reopen the NAT vs. PAT Router Lab (#101) anytime?'
            }
          ]
        };
      }
      if (flags.checkedAnnexNatBoard) {
        return {
          openTerminal: 'side_annex_nat_pat',
          clearNavId: 'side_side_annex_nat_pat',
          choices: SIDE_OFFER_CHOICES,
          declineReply: [
            {
              speaker: 'TA MARCUS',
              text: 'Anytime! The router rack stays right here.'
            }
          ],
          pages: [
            {
              speaker: 'TA MARCUS',
              text: 'Nice, you checked the Annex Rules Board! Ready to route live NAT vs. PAT flows (#101)?'
            }
          ]
        };
      }
      if (flags.startedErrandAnnexNat) {
        return {
          acceptNav: {
            kind: 'side',
            id: 'side_side_annex_nat_pat',
            title: 'Check Annex Rules Board',
            desc: 'Inspect the Annex Rules Board inside West Street Defense Annex for TA Marcus.',
            destMap: 'west_annex',
            destTarget: 'annex_rules_board'
          },
          pages: [
            {
              speaker: 'TA MARCUS',
              text: 'Double-check the subnet diagram on the Annex Rules Board over on the wall first, then bring your notes back!'
            }
          ]
        };
      }
      return {
        setFlag: 'startedErrandAnnexNat',
        choices: SIDE_ERRAND_CHOICES,
        acceptNav: {
          kind: 'side',
          id: 'side_side_annex_nat_pat',
          title: 'Check Annex Rules Board',
          desc: 'Inspect the Annex Rules Board inside West Street Defense Annex for TA Marcus.',
          destMap: 'west_annex',
          destTarget: 'annex_rules_board'
        },
        declineReply: [
          {
            speaker: 'TA MARCUS',
            text: 'No problem! I will keep the NAT vs. PAT router rack warmed up for you.'
          }
        ],
        pages: [
          {
            speaker: 'TA MARCUS',
            text: 'Congrats on your Blue Shield License! Check the Annex Rules Board subnet diagram first, then help me route live NAT vs. PAT flows (#101)?'
          }
        ]
      };
    }
    return {
      pages: [
        {
          speaker: 'TA MARCUS',
          text: 'Welcome to the West Street Student Practice Annex, {PLAYER}! I am Marcus, Prof. Vance\'s teaching assistant.'
        },
        {
          speaker: 'TA MARCUS',
          text: 'Prof. Vance is stationed inside Academic Hall 3F on Main Campus. Once you earn all 6 Department Seals and your Blue Shield License, he will put you through his Act 3 Crucible!'
        },
        {
          speaker: 'TA MARCUS',
          text: 'Until then, feel free to drill at the Cyber Expo Gymnasium or learn SQL across the street at Metro Archives!'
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
    if (flags.startedErrandAnnexNat && !flags.checkedAnnexNatBoard && !flags.clearedSideAnnexNatPat) {
      return {
        playSfx: 'page',
        setFlag: 'checkedAnnexNatBoard',
        acceptNav: {
          kind: 'side',
          id: 'side_side_annex_nat_pat',
          title: 'Return to TA Marcus',
          desc: 'Bring the NAT vs. PAT subnet notes back to TA Marcus in West Street Defense Annex.',
          destMap: 'west_annex',
          destTarget: 'npc_annex_ta'
        },
        pages: [
          {
            speaker: 'SYSTEM',
            text: '[ANNEX RULES BOARD] Tucked beside Prof. Vance\'s rules is the subnet chart: "Static 1:1 NAT = dedicated server IP | PAT (Overload) = many LAN hosts sharing 1 public IP via ports!"'
          },
          {
            speaker: 'CADET',
            text: 'Notes locked in! Back to TA Marcus for the NAT vs. PAT Router Lab (#101).'
          }
        ]
      };
    }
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
    if (hasBlueShield) {
      if (flags.clearedSideAnnexIpsec) {
        return {
          openTerminal: 'side_annex_ipsec',
          choices: SIDE_REPLAY_CHOICES,
          declineReply: [
            {
              speaker: 'SYSTEM',
              text: '[ANNEX TERMINAL] IPsec & Patch Priority Lab (#21/#103) standing by.'
            }
          ],
          pages: [
            {
              speaker: 'SYSTEM',
              text: '[ANNEX TERMINAL] IPsec Modes & CVE Patch Priority (#21/#103) cleared! Reopen in Drill Mode?'
            }
          ]
        };
      }
      if (flags.checkedAnnexIpsecNote) {
        return {
          openTerminal: 'side_annex_ipsec',
          clearNavId: 'side_side_annex_ipsec',
          choices: SIDE_OFFER_CHOICES,
          declineReply: [
            {
              speaker: 'SYSTEM',
              text: '[ANNEX TERMINAL] Ready whenever you want to launch the IPsec & Patch Lab.'
            }
          ],
          pages: [
            {
              speaker: 'SYSTEM',
              text: '[ANNEX TERMINAL] Coffee-stained CVE memo loaded! Start IPsec Modes & CVE Patch Priority (#21/#103)?'
            }
          ]
        };
      }
      if (flags.startedErrandAnnexIpsec) {
        return {
          acceptNav: {
            kind: 'side',
            id: 'side_side_annex_ipsec',
            title: 'Grab Coffee Station Memo',
            desc: 'Check the Annex Coffee Station for the misplaced CVE patch memo.',
            destMap: 'west_annex',
            destTarget: 'annex_coffee_station'
          },
          pages: [
            {
              speaker: 'SYSTEM',
              text: '[ANNEX TERMINAL] Someone left the CVE patch priority memo over at the Annex Coffee Station. Grab it first!'
            }
          ]
        };
      }
      return {
        setFlag: 'startedErrandAnnexIpsec',
        choices: SIDE_ERRAND_CHOICES,
        acceptNav: {
          kind: 'side',
          id: 'side_side_annex_ipsec',
          title: 'Grab Coffee Station Memo',
          desc: 'Check the Annex Coffee Station for the misplaced CVE patch memo.',
          destMap: 'west_annex',
          destTarget: 'annex_coffee_station'
        },
        declineReply: [
          {
            speaker: 'SYSTEM',
            text: '[ANNEX TERMINAL] IPsec & Patch Priority Lab (#21/#103) standing by.'
          }
        ],
        pages: [
          {
            speaker: 'SYSTEM',
            text: '[ANNEX TERMINAL] Blue Shield verified! Grab the CVE patch memo at the Annex Coffee Station, then run the IPsec & Patch Priority Lab here (#21/#103)?'
          }
        ]
      };
    }
    const reqBlue = hasBlueShield ? '[X]' : '[ ]';
    return {
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'WEST STREET PRACTICE ANNEX // NOTICE: Prof. Vance\'s Act 3 Crucible HQ is now live inside Academic Hall 3F on Main Campus!'
        },
        {
          speaker: 'SYSTEM',
          text: `PREREQUISITE CHECK: ${reqBlue} Complete Act 2 (6/6 Department Seals + Blue Shield Ceremony), then report to Prof. Vance on Academic Hall 3F.`
        }
      ]
    };
  }

  if (targetName === 'annex_stairs_2f') {
    return {
      pages: [
        {
          speaker: 'SYSTEM',
          text: '[DEFENSE ANNEX 2F - KEYCARD LOCKED] Upper-floor Live Incident Ranges are sealed while Prof. Vance prepares the Act 3 Crucible labs.'
        },
        {
          speaker: 'PROF. VANCE',
          text: 'Eyes front, Cadet. Clear your fundamentals downstairs before you even think about stepping onto my second floor.'
        }
      ]
    };
  }

  if (targetName === 'west_drinking_fountain') {
    return {
      playSfx: 'coffee',
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'West Street Pocket Park Fountain: Crisp, chilled campus water! Refreshing after walking between Metro Archives and Cyber Expo.'
        }
      ]
    };
  }

  // --- UNIVERSITY WEST STREET BUSKING GUITARIST (BUSKER REY) ---
  if (targetName === 'npc_west_busker') {
    const set = BUSKER_SETS[buskerLineIdx % BUSKER_SETS.length];
    buskerLineIdx += 1;
    const bonusLine = hasBlueShield
      ? 'Whoa, is that an official Blue Shield pin? Take a free front-row encore, defender!'
      : 'Need a study breather between Cyber Expo drills and library SQL? You can also swap Campus Radio tracks anytime on your Cadet Phone!';
    return {
      playSfx: 'save',
      pages: [
        {
          speaker: 'BUSKER REY',
          text: `Now playing -> ${set.song}! Thanks for stopping to listen!`
        },
        {
          speaker: 'BUSKER REY',
          text: `${set.banter} ${bonusLine}`
        }
      ]
    };
  }

  return null;
}
