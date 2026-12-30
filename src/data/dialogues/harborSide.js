// Dialogue scripts & speaker colors for Harbor Side & Beach Promenade,
// Harbor Post Office 1F (SQL_QUEST_POST & SQL_QUEST_POST_ROUTE), and Harbor Police Precinct 1F
import { countHarborStamps } from '../chapters/harborSideQuests.js';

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

export const HARBOR_SPEAKER_COLORS = {
  'CARRIER BEN': '#60a5fa',
  'CLERK MAYA': '#38bdf8',
  'CADET SORA TAN': '#f472b6',
  'SGT. REYES': '#2dd4bf',
  'OFFICER LIN': '#4ade80',
  'VENDOR MILO': '#fb7185',
  'PROMENADE JOGGER': '#34d399',
  'HARBOR FISHERMAN': '#fbbf24',
  'SPIKER KIA': '#fb923c',
  'SETTER DEVON': '#38bdf8',
  'BARTENDER KAIRO': '#facc15',
  'CADET LUNA': '#f472b6',
  'SAND ARCHITECT TEO': '#fbbf24',
  'SUNBATHER NINA': '#c084fc',
  'SURFER MARCO': '#2dd4bf',
  'BEACHGOER KOBE': '#fb923c',
  'SWIMMER CORAL': '#fb7185',
  'PHOTOGRAPHER REN': '#34d399',
  'HARBOR SIGN': '#fde047',
  'DOCK CONTROL': '#38bdf8'
};

let iceCreamIdx = 0;
const ICE_CREAM_SCOOPS = [
  'Grabbed a chilled [SEA-SALT SQL SWIRL]! Vendor Milo grins: "Two scoops, zero SQL injection!"',
  'Grabbed a waffle cone of [MINT FIREWALL CHIP]! Vendor Milo says: "Best eaten on the promenade while watching the gulls."',
  'Grabbed a cup of [STRAWBERRY PACKET SORBET]! Vendor Milo waves: "Route 44 bus drivers stop here every lunch break!"'
];

let policeCoffeeIdx = 0;
const PRECINCT_COFFEES = [
  'Dispensed [HARBOR WATCH ROAST] (Steaming Hot)! Sgt. Reyes nods approvingly from the front desk.',
  'Dispensed [MIDNIGHT DISPATCH LATTE]! Keeps coastal patrol officers sharp during late-night shifts.'
];

export function getHarborSideDialogue(targetName, flags = {}, earnedSeals = []) {
  // ======================================================
  // 1. HARBOR SIDE EXTERIOR NPCS & LANDMARKS
  // ======================================================
  if (targetName === 'npc_carrier_ben') {
    if (flags.clearedSqlQuestPost2) {
      return {
        openTerminal: 'sql_quest_post_route',
        pages: [
          {
            speaker: 'CARRIER BEN',
            text: 'Hey {PLAYER}! Thanks to your GROUP BY SUM + JOIN manifest, the Lighthouse Crew already picked up their urgent Bulb Kit from Box #144 (BEACON-44)!'
          },
          {
            speaker: 'CARRIER BEN',
            text: 'Opening my Harbor Express Route tablet in case you want to replay the coastal SQL dispatch challenge!'
          }
        ]
      };
    }
    if (flags.clearedSqlQuest2) {
      return {
        openTerminal: 'sql_quest_post_route',
        pages: [
          {
            speaker: 'CARRIER BEN',
            text: 'Awesome SQL work inside with Clerk Maya, {PLAYER}! Sora Tan\'s Glass Lens Kit is safely strapped in the express van.'
          },
          {
            speaker: 'CARRIER BEN',
            text: 'Got one more quick coastal favor! My morning van manifest has 7 harbor crates and an URGENT P.O. Box shipment mixed together.'
          },
          {
            speaker: 'CARRIER BEN',
            text: 'Check my Express Dispatch tablet to sum cargo weights per zone (GROUP BY SUM) and JOIN mail_routes with po_boxes so I deliver the urgent crate first!'
          }
        ]
      };
    }
    return {
      pages: [
        {
          speaker: 'CARRIER BEN',
          text: 'Welcome to Harbor Side, {PLAYER}! Fresh ocean breeze sure hits different after city traffic on West Street, huh?'
        },
        {
          speaker: 'CARRIER BEN',
          text: 'Step inside Harbor Post Office right behind me first: Clerk Maya has a smudged fragile parcel on hold! Once you help her, swing back by my van for a second coastal SQL route challenge!'
        }
      ]
    };
  }

  if (targetName === 'npc_vendor_milo') {
    const scoop = ICE_CREAM_SCOOPS[iceCreamIdx % ICE_CREAM_SCOOPS.length];
    iceCreamIdx += 1;
    const needPhoto = !flags.stampedHarborTruck;
    return {
      playSfx: 'coffee',
      ...(needPhoto ? { openPhotoCamera: 'truck' } : {}),
      pages: [
        {
          speaker: 'VENDOR MILO',
          text: 'Step right up to Scoops & Bytes Ice Cream, {PLAYER}! Best cones on the Harbor Promenade!'
        },
        {
          speaker: 'HARBOR SIGN',
          text: needPhoto
            ? `${scoop} Raising Ren's Retro Harbor Camera to snap this landmark...`
            : scoop
        }
      ]
    };
  }

  if (targetName === 'npc_harbor_jogger') {
    return {
      pages: [
        {
          speaker: 'PROMENADE JOGGER',
          text: 'Whew! Three laps from the West Freight Pier to the Lighthouse trail and back, {PLAYER}!'
        },
        {
          speaker: 'PROMENADE JOGGER',
          text: 'Love how wide and clear this seawall promenade is. No hopping over benches just to catch the sea breeze!'
        }
      ]
    };
  }

  if (targetName === 'npc_harbor_fisherman') {
    if (flags.solvedHarborPierPuzzle) {
      return {
        pages: [
          {
            speaker: 'HARBOR FISHERMAN',
            text: 'Ha! Nice cargo work down on the West Freight Pier, {PLAYER}! Lowering those retractable bollards opened up the best sea-view bench in town.'
          },
          {
            speaker: 'HARBOR FISHERMAN',
            text: 'Did you check the Harbor Relay Cache at the tip of the pier? Old coastal radio crews used to leave postcards in there.'
          }
        ]
      };
    }
    return {
      pages: [
        {
          speaker: 'HARBOR FISHERMAN',
          text: 'Ahoy, {PLAYER}! Want to reach the quiet scenic overlook at the tip of the West Freight Pier?'
        },
        {
          speaker: 'HARBOR FISHERMAN',
          text: 'Walk down the timber deck and push 2 of the 3 wooden cargo crates onto the 2 painted yellow loading pads! Walk into a crate or tap Action facing it to slide it.'
        },
        {
          speaker: 'HARBOR FISHERMAN',
          text: 'If a crate ever gets wedged in a corner, just tap the Dock Reset Switch right at the pier entrance to reset all 3 crates cleanly!'
        }
      ]
    };
  }

  if (targetName === 'npc_beach_volley_n') {
    return {
      openVolleyball: true,
      pages: [
        {
          speaker: 'SPIKER KIA',
          text: 'Heads up, {PLAYER}! Devon and I are running a TCP Packet Rally right over the cove net!'
        },
        {
          speaker: 'SPIKER KIA',
          text: 'Jump in on the right court! Tap SPIKE / PASS when the timing bar hits GREEN or GOLD to score 10+ points without dropping a packet!'
        }
      ]
    };
  }

  if (targetName === 'npc_beach_volley_s') {
    return {
      openVolleyball: true,
      pages: [
        {
          speaker: 'SETTER DEVON',
          text: 'Mine! Got it! Hey {PLAYER}, want to tag in for a quick Beach Volleyball Packet Rally?'
        },
        {
          speaker: 'SETTER DEVON',
          text: 'Time your hits for PERFECT (+2) spikes and watch out for crabs when a ball hits the sand!'
        }
      ]
    };
  }

  if (targetName === 'npc_beach_bartender') {
    const needPhoto = !flags.stampedHarborBar;
    return {
      playSfx: 'coffee',
      ...(needPhoto ? { openPhotoCamera: 'bar' } : {}),
      pages: [
        {
          speaker: 'BARTENDER KAIRO',
          text: 'Welcome to Shark Cove Beach Bar, {PLAYER}! Ice-cold coconut water and pineapple fizz fresh off the ice bucket!'
        },
        {
          speaker: 'BARTENDER KAIRO',
          text: needPhoto
            ? 'Quick tip from Officer Lin at the Precinct: our bar has NO public Wi-Fi, so steer clear of "Free_Beach_Bar_WiFi"! Hold up, want to snap a postcard photo of our Tiki Bar for Ren\'s Album?'
            : 'Quick tip from Officer Lin at the Precinct: our bar has NO public Wi-Fi, so if your phone spots "Free_Beach_Bar_WiFi", steer clear! That is a classic Evil Twin trap.'
        }
      ]
    };
  }

  if (targetName === 'npc_beach_patron') {
    return {
      pages: [
        {
          speaker: 'CADET LUNA',
          text: 'Whew, this pineapple fizz hits the spot, {PLAYER}! Riding Route 44 out here after clearing Professor Crucible\'s trials feels like a real vacation.'
        },
        {
          speaker: 'CADET LUNA',
          text: 'Have you walked up the grassy cliff path to Harbor Point Lighthouse yet? You can see the whole beach from behind the white fence!'
        }
      ]
    };
  }

  if (targetName === 'npc_beach_builder') {
    return {
      pages: [
        {
          speaker: 'SAND ARCHITECT TEO',
          text: 'Behold my Sandcastle Firewall, {PLAYER}! Outer sand moat for rate-limiting, thick turret walls for packet filtering, and a backup bucket ready if a wave gets through!'
        },
        {
          speaker: 'SAND ARCHITECT TEO',
          text: 'Defense-in-depth works on servers AND at high tide!'
        }
      ]
    };
  }

  if (targetName === 'npc_beach_lounger') {
    return {
      pages: [
        {
          speaker: 'SUNBATHER NINA',
          text: 'Hey {PLAYER}! Grab some shade under one of the beach umbrellas whenever you need a break from terminal screens.'
        },
        {
          speaker: 'SUNBATHER NINA',
          text: 'I put my phone in airplane mode on the sand so no rogue beach hotspot can try auto-connecting while I relax.'
        }
      ]
    };
  }

  if (targetName === 'npc_beach_surfer') {
    return {
      pages: [
        {
          speaker: 'SURFER MARCO',
          text: 'Chill tide out in the bay today, {PLAYER}! Perfect weather to catch some sun by the west umbrellas before paddling out.'
        },
        {
          speaker: 'SURFER MARCO',
          text: 'Pro beach tip: keep your phone zipped inside a dry pouch AND lock it with a strong passphrase so saltwater and shoulder-surfers both strike out!'
        }
      ]
    };
  }

  if (targetName === 'npc_beach_trunks') {
    return {
      pages: [
        {
          speaker: 'BEACHGOER KOBE',
          text: 'Whoa, did you see that spike from Kia, {PLAYER}? Those two have been keeping that volleyball off the sand for ten minutes straight!'
        },
        {
          speaker: 'BEACHGOER KOBE',
          text: 'I am cooling off by the water before challenging the winner to the next set!'
        }
      ]
    };
  }

  if (targetName === 'npc_beach_swimmer_f') {
    return {
      pages: [
        {
          speaker: 'SWIMMER CORAL',
          text: 'Just finished a long swim inside the buoy line, {PLAYER}! The water near the curved cove bay stays super calm all afternoon.'
        },
        {
          speaker: 'SWIMMER CORAL',
          text: 'If you grab a coconut fizz at Shark Cove Bar, remember Officer Lin\'s warning and stay off that sketchy open Wi-Fi!'
        }
      ]
    };
  }

  if (targetName === 'npc_lighthouse_hiker') {
    const st = countHarborStamps(flags);
    if (flags.completedHarborScavenger) {
      return {
        openPhotoAlbum: true,
        pages: [
          {
            speaker: 'PHOTOGRAPHER REN',
            text: 'Our 4-photo Harbor Side Sunset Postcard Album looks awesome in print, {PLAYER}! Opening your Photo Album so you can view any Polaroid full-size!'
          }
        ]
      };
    }
    if (st.count >= 4) {
      return {
        setFlag: 'completedHarborScavenger',
        playSfx: 'seal',
        openPhotoAlbum: true,
        journalEntry:
          'Completed Photographer Ren\'s Harbor Side Coastal Photo Album (4/4 Sunset Polaroids with GPS EXIF scrubbed: Scoops & Bytes Truck, Shark Cove Bar, West Freight Pier, and Harbor Point Lighthouse)!',
        pages: [
          {
            speaker: 'PHOTOGRAPHER REN',
            text: 'WHOA! You snapped ALL 4/4 Harbor Side coastal Polaroids, {PLAYER}!! And every photo has its GPS EXIF metadata scrubbed clean!'
          },
          {
            speaker: 'PHOTOGRAPHER REN',
            text: 'Opening the completed Sunset Postcard Album right now! Tap any Polaroid to admire your coastal photography!'
          }
        ]
      };
    }
    return {
      setFlag: 'startedHarborScavenger',
      openPhotoAlbum: true,
      pages: [
        {
          speaker: 'PHOTOGRAPHER REN',
          text: `Hey {PLAYER}! I am building a 4-photo Harbor Side Sunset Postcard Album for the campus magazine (${st.count}/4 snapped so far)!`
        },
        {
          speaker: 'PHOTOGRAPHER REN',
          text: 'Take my Retro Harbor Camera! Visit each landmark shown in my Album to frame & snap its Polaroid (GPS EXIF tags are scrubbed automatically so public pics stay private). Opening the Photo Album now!'
        }
      ]
    };
  }

  if (targetName === 'harbor_delivery_truck_sign') {
    if (flags.clearedSqlQuest2) {
      return {
        openTerminal: 'sql_quest_post_route',
        pages: [
          {
            speaker: 'HARBOR SIGN',
            text: 'HARBOR EXPRESS PARCEL VAN: Opening Carrier Ben\'s Coastal Route Manifest & P.O. Box Dispatch Console...'
          }
        ]
      };
    }
    return {
      pages: [
        {
          speaker: 'HARBOR SIGN',
          text: 'HARBOR EXPRESS PARCEL VAN: Rear doors open for campus-bound boxes. Clear Clerk Maya\'s Parcel Match inside Harbor Post Office first to unlock Carrier Ben\'s Route SQL Manifest!'
        }
      ]
    };
  }

  if (targetName === 'harbor_ice_cream_truck_sign') {
    const needPhoto = !flags.stampedHarborTruck;
    return {
      ...(needPhoto ? { openPhotoCamera: 'truck' } : {}),
      pages: [
        {
          speaker: 'HARBOR SIGN',
          text: needPhoto
            ? 'SCOOPS & BYTES COASTAL TRUCK: Bright pastel awning & sunny coastal scoops! Raising Ren\'s Retro Harbor Camera...'
            : 'SCOOPS & BYTES COASTAL TRUCK: Serving Sea-Salt SQL Swirl, Mint Firewall Chip, & Strawberry Packet Sorbet! Talk to Vendor Milo for a cone.'
        }
      ]
    };
  }

  if (targetName === 'harbor_phone_booth') {
    if (flags.startedErrandPrecinctFraud && !flags.checkedHarborFraudBooth && !flags.clearedSidePrecinctAntifraud) {
      return {
        playSfx: 'tap',
        setFlag: 'checkedHarborFraudBooth',
        acceptNav: {
          kind: 'side',
          id: 'side_side_precinct_antifraud',
          title: 'Return to Evidence Locker',
          desc: 'Bring the spoofed scammer flyer back to the Evidence Locker in Harbor Police Precinct.',
          destMap: 'harbor_police_station',
          destTarget: 'police_evidence_locker'
        },
        pages: [
          {
            speaker: 'HARBOR SIGN',
            text: '[COASTAL PAYPHONE #44] Taped inside the booth is a fake "URGENT POLICE CRYPTO FINE" sticker matching the Precinct\'s spoofed caller complaints!'
          },
          {
            speaker: 'CADET',
            text: 'Photographed the flyer cleanly! Back to the Harbor Police Precinct Evidence Locker to run Anti-Fraud Live Dispatch (#115).'
          }
        ]
      };
    }
    return {
      playSfx: 'tap',
      pages: [
        {
          speaker: 'HARBOR SIGN',
          text: 'COASTAL PAYPHONE #44: Coin slot smells faintly of sea salt. An etched sticker inside reads: "Never read your MFA code out loud on a public phone!"'
        }
      ]
    };
  }

  if (targetName === 'harbor_notice_board') {
    if (flags.startedErrandPierFiber && !flags.checkedHarborCableSpec && !flags.clearedSidePierFiberMeter) {
      return {
        playSfx: 'page',
        setFlag: 'checkedHarborCableSpec',
        acceptNav: {
          kind: 'side',
          id: 'side_side_pier_fiber_meter',
          title: 'Scan West Pier Cache',
          desc: 'Bring the optical cable spec back to the West Freight Pier Relay Cache.',
          destMap: 'harbor_side',
          destTarget: 'harbor_pier_cache'
        },
        pages: [
          {
            speaker: 'HARBOR SIGN',
            text: '[HARBOR NOTICE BOARD] Posted maintenance card: "West Pier Fiber Healthy = -2.2 dBm. Any drop below -9.5 dBm means a pinched conduit or bend-tap!"'
          },
          {
            speaker: 'CADET',
            text: 'Baseline spec logged! Back to the West Freight Pier Relay Cache to scan both fiber trunks (#104).'
          }
        ]
      };
    }
    return {
      pages: [
        {
          speaker: 'HARBOR SIGN',
          text: 'HARBOR SIDE COMMUNITY BOARD: Route 44 Coastal Express runs free for Cyber Academy Cadets between University West Street and Harbor Side!'
        },
        {
          speaker: 'HARBOR SIGN',
          text: 'LOCAL HIGHLIGHTS: Harbor Post Office (Parcel SQL Help Needed) | Harbor Police Precinct (Coastal Wi-Fi Tips) | West Pier Cargo Shift Challenge.'
        }
      ]
    };
  }

  if (targetName === 'harbor_police_box') {
    return {
      pages: [
        {
          speaker: 'HARBOR SIGN',
          text: 'HARBOR POLICE CALL BOX: Direct coastal emergency line to Desk Sergeant Reyes inside the Teal Precinct next door.'
        }
      ]
    };
  }

  if (targetName === 'harbor_beach_bar') {
    const needPhoto = !flags.stampedHarborBar;
    if (flags.startedErrandHarborFido2 && !flags.capturedBeachPortalSample && !flags.clearedSideFido2Check) {
      return {
        playSfx: 'success',
        setFlag: 'capturedBeachPortalSample',
        ...(needPhoto ? { openPhotoCamera: 'bar' } : {}),
        acceptNav: {
          kind: 'side',
          id: 'side_side_harbor_fido2_check',
          title: 'Test Sample at Police Kiosk',
          desc: 'Bring the captured portal sample to the Coastal Safety Kiosk inside Harbor Police Precinct.',
          destMap: 'harbor_police_station',
          destTarget: 'police_kiosk_interact'
        },
        pages: [
          {
            speaker: 'HARBOR SIGN',
            text: needPhoto
              ? 'SHARK COVE BEACH BAR: Spot-on coastal angle! Raising Ren\'s Retro Harbor Camera first...'
              : 'SHARK COVE BEACH BAR: Staff confirm "Free_Beach_Bar_WiFi" is NOT their hotspot! You captured a safe sample of the spoofed login page.'
          },
          {
            speaker: 'CADET',
            text: 'Got the Evil Twin portal sample for Officer Lin! Time to head back inside Harbor Police Precinct and test it at the Coastal Safety Kiosk.'
          }
        ]
      };
    }
    return {
      playSfx: 'coffee',
      ...(needPhoto ? { openPhotoCamera: 'bar' } : {}),
      pages: [
        {
          speaker: 'HARBOR SIGN',
          text: needPhoto
            ? 'SHARK COVE BEACH BAR: Chilled coconut fizz beneath swaying palms! Raising Ren\'s Retro Harbor Camera...'
            : 'SHARK COVE BEACH BAR: Chilled coconut water and pineapple fizz on ice! Sign on the counter warns: "Free_Beach_Bar_WiFi is NOT ours! Ask Police Precinct about Evil Twin hotspots."'
        }
      ]
    };
  }

  if (targetName === 'harbor_lighthouse_plaque') {
    const needPhoto = !flags.stampedHarborLighthouse;
    return {
      ...(needPhoto ? { openPhotoCamera: 'lighthouse' } : {}),
      openTerminal: 'harbor_lighthouse_beacon',
      pages: [
        {
          speaker: 'HARBOR SIGN',
          text: needPhoto
            ? 'HARBOR POINT LIGHTHOUSE (EST. 1968): Golden-hour view of the red-and-white tower! Raising Ren\'s Retro Harbor Camera before opening the Beacon Console...'
            : 'HARBOR POINT LIGHTHOUSE (EST. 1968): Automated coastal beacon relay console detected!'
        },
        {
          speaker: 'SYSTEM',
          text: needPhoto
            ? 'Snap your Lighthouse Polaroid first, then tap CONTINUE to enter the Beacon Signal & Parity Console!'
            : 'Opening Harbor Point Lighthouse Signal & Even-Parity Integrity Console...'
        }
      ]
    };
  }

  if (targetName === 'harbor_pier_cache') {
    const needPhoto = !flags.stampedHarborPier;
    if (!flags.claimedHarborPierCache) {
      return {
        playSfx: 'seal',
        ...(needPhoto ? { openPhotoCamera: 'pier' } : { setFlag: 'claimedHarborPierCache' }),
        journalEntry:
          'Solved the West Freight Pier Cargo Shift puzzle on Harbor Side and discovered the vintage Coastal Packet Postcard inside the Harbor Relay Cache!',
        pages: [
          {
            speaker: 'DOCK CONTROL',
            text: 'You unlatch the weatherproof Harbor Relay Cache at the tip of the West Freight Pier!'
          },
          {
            speaker: 'HARBOR SIGN',
            text: 'Inside sits a vintage Lighthouse postcard with a note: "Every strong network starts with clean logistics. Great push-crate navigation, Cadet!"'
          },
          {
            speaker: 'SYSTEM',
            text: 'What a view of the moored coastal skiff! Raising Ren\'s Retro Harbor Camera...'
          }
        ]
      };
    }
    if (flags.solvedHarborPierPuzzle && !needPhoto) {
      if (flags.clearedSidePierFiberMeter) {
        return {
          openTerminal: 'side_pier_fiber_meter',
          choices: SIDE_REPLAY_CHOICES,
          declineReply: [
            {
              speaker: 'HARBOR SIGN',
              text: 'HARBOR RELAY CACHE: Optical relay trunk stays sealed until you want to run the scan.'
            }
          ],
          pages: [
            {
              speaker: 'HARBOR SIGN',
              text: 'HARBOR RELAY CACHE: Pier Fiber Light Meter (#104) cleared! Reopen in Drill Mode?'
            }
          ]
        };
      }
      if (flags.checkedHarborCableSpec) {
        return {
          openTerminal: 'side_pier_fiber_meter',
          clearNavId: 'side_side_pier_fiber_meter',
          choices: SIDE_OFFER_CHOICES,
          declineReply: [
            {
              speaker: 'HARBOR SIGN',
              text: 'HARBOR RELAY CACHE: Come back anytime to scan the coastal fiber lines.'
            }
          ],
          pages: [
            {
              speaker: 'HARBOR SIGN',
              text: 'HARBOR RELAY CACHE: Baseline optical spec loaded! Start Pier Fiber Cable Inspection (#104)?'
            }
          ]
        };
      }
      if (flags.startedErrandPierFiber) {
        return {
          acceptNav: {
            kind: 'side',
            id: 'side_side_pier_fiber_meter',
            title: 'Check Harbor Notice Board',
            desc: 'Read the fiber baseline spec on the Harbor Side Community Notice Board.',
            destMap: 'harbor_side',
            destTarget: 'harbor_notice_board'
          },
          pages: [
            {
              speaker: 'HARBOR SIGN',
              text: 'HARBOR RELAY CACHE: Check the Harbor Community Notice Board first to grab the healthy dBm baseline spec!'
            }
          ]
        };
      }
      return {
        setFlag: 'startedErrandPierFiber',
        choices: SIDE_ERRAND_CHOICES,
        acceptNav: {
          kind: 'side',
          id: 'side_side_pier_fiber_meter',
          title: 'Check Harbor Notice Board',
          desc: 'Read the fiber baseline spec on the Harbor Side Community Notice Board.',
          destMap: 'harbor_side',
          destTarget: 'harbor_notice_board'
        },
        declineReply: [
          {
            speaker: 'HARBOR SIGN',
            text: 'HARBOR RELAY CACHE: Optical relay trunk stays sealed until you want to run the scan.'
          }
        ],
        pages: [
          {
            speaker: 'HARBOR SIGN',
            text: 'HARBOR RELAY CACHE: Optical relay trunk needs a bend-tap sweep! Check the Harbor Notice Board for the cable spec, then scan here (#104)?'
          }
        ]
      };
    }
    return {
      ...(needPhoto ? { openPhotoCamera: 'pier' } : {}),
      pages: [
        {
          speaker: 'HARBOR SIGN',
          text: needPhoto
            ? 'HARBOR RELAY CACHE: Great angle of the moored fishing boat & timber pier! Raising Ren\'s Retro Harbor Camera...'
            : 'HARBOR RELAY CACHE: The sea breeze ripples past the moored fishing boat. You already snapped the West Freight Pier Polaroid!'
        }
      ]
    };
  }

  // ======================================================
  // 2. HARBOR POST OFFICE 1F (harbor_post_office)
  // ======================================================
  if (targetName === 'npc_clerk_maya') {
    if (flags.clearedSqlQuest2) {
      return {
        pages: [
          {
            speaker: 'CLERK MAYA',
            text: 'Thank you again, {PLAYER}! Sora Tan was so relieved to get her Glass Lens Kit safely matched to Dorm 2F-204!'
          },
          {
            speaker: 'CLERK MAYA',
            text: 'Feel free to replay the Post Office SQL INNER JOIN challenge anytime on the Parcel Database PC right beside me (or at Metro Archives\' Replay Archive).'
          }
        ]
      };
    }

    if (!flags.clearedSql101) {
      return {
        pages: [
          {
            speaker: 'CLERK MAYA',
            text: 'Welcome to Harbor Post Office, {PLAYER}! We handle all coastal mail and campus parcel deliveries.'
          },
          {
            speaker: 'CLERK MAYA',
            text: 'We have a tricky parcel (P-404) on HOLD with a smudged recipient label, so we need someone who knows SQL JOIN to match it with the Campus Dorm Directory.'
          },
          {
            speaker: 'CLERK MAYA',
            text: 'Take Route 44 back to West Street and finish SQL 101 with Archivist Iris at Metro Archives & Library first, then hop on my Parcel Database PC right here!'
          }
        ]
      };
    }

    return {
      pages: [
        {
          speaker: 'CLERK MAYA',
          text: 'Oh wonderful, {PLAYER}! Carrier Ben told me you cleared SQL 101 at Metro Archives!'
        },
        {
          speaker: 'CLERK MAYA',
          text: 'A FRAGILE parcel on HOLD (sitting on our Fragile Hold table to the left) had its ink smudged in sea spray. Cadet Sora Tan is waiting on the bench hoping it is hers!'
        },
        {
          speaker: 'CLERK MAYA',
          text: 'Step up to the Parcel Database PC right next to my counter and use INNER JOIN on parcels and students to confirm who owns it and which dorm room gets the pickup slip!'
        }
      ]
    };
  }

  if (targetName === 'post_parcel_terminal') {
    if (!flags.clearedSql101) {
      return {
        playSfx: 'error',
        pages: [
          {
            speaker: 'CLERK MAYA',
            text: 'Hold on, {PLAYER}! Our Parcel Database needs SQL JOIN queries across two tables.'
          },
          {
            speaker: 'CLERK MAYA',
            text: 'Complete SQL 101 with Archivist Iris at Metro Archives & Library on West Street first, then come right back to unlock this terminal!'
          }
        ]
      };
    }
    return {
      openTerminal: 'sql_quest_post',
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'Opening Harbor Post Office Parcel Database (SQL Side Quest: Post Office Parcel Match)...'
        }
      ]
    };
  }

  if (targetName === 'npc_sora_tan') {
    if (flags.clearedSqlQuest2) {
      return {
        pages: [
          {
            speaker: 'CADET SORA TAN',
            text: 'You found my Glass Lens Kit! Dorm 2F-204 pickup slip confirmed, zero cracks! Thank you so much, {PLAYER}!'
          },
          {
            speaker: 'CADET SORA TAN',
            text: 'Now I can finally snap golden-hour photos of the Harbor Point Lighthouse for Photo Club!'
          }
        ]
      };
    }
    return {
      pages: [
        {
          speaker: 'CADET SORA TAN',
          text: 'Fingers crossed, {PLAYER}... I ordered a fragile Glass Lens Kit for Photo Club, and Clerk Maya said a parcel on HOLD had its address smudged!'
        },
        {
          speaker: 'CADET SORA TAN',
          text: 'If you check the Parcel Database PC at the counter, could you verify whether parcel P-404 belongs to Dorm 2F-204?'
        }
      ]
    };
  }

  if (targetName === 'post_fragile_hold') {
    return {
      pages: [
        {
          speaker: 'HARBOR SIGN',
          text: 'FRAGILE HOLD TABLE: Box #P-404 marked "FRAGILE - HANDLE WITH CARE". The student name is smudged by salt spray, leaving only status = HOLD and fragile = YES!'
        }
      ]
    };
  }

  if (targetName === 'post_stamp_kiosk') {
    return {
      playSfx: 'tap',
      pages: [
        {
          speaker: 'HARBOR SIGN',
          text: 'SELF-SERVICE POSTAGE KIOSK: Commemorative Harbor Lighthouse & Blue Shield stamps now in stock! (Always verify HTTPS locks before paying at digital kiosks.)'
        }
      ]
    };
  }

  if (targetName === 'post_po_boxes') {
    if (flags.clearedSqlQuest2) {
      return {
        openTerminal: 'sql_quest_post_route',
        pages: [
          {
            speaker: 'HARBOR SIGN',
            text: 'HARBOR P.O. BOXES #101 to #160: Box #144 is reserved for Harbor Point Lighthouse maintenance. Opening Harbor Express Route & P.O. Box Dispatch Console...'
          }
        ]
      };
    }
    return {
      pages: [
        {
          speaker: 'HARBOR SIGN',
          text: 'HARBOR P.O. BOXES #101 to #160: Rows of brushed steel coastal mail lockers. Box #144 is reserved for Harbor Point Lighthouse maintenance. Clear Clerk Maya\'s Parcel Match first to unlock the P.O. Box Dispatch quest!'
        }
      ]
    };
  }

  if (targetName === 'post_2f_stairs_sign') {
    return {
      playSfx: 'knock',
      pages: [
        {
          speaker: 'HARBOR SIGN',
          text: '2F REGIONAL SORTING ARCHIVE - POSTAL STAFF ONLY. Authorized Harbor Post personnel and sorting conveyors beyond this rope barrier.'
        }
      ]
    };
  }

  // ======================================================
  // 3. HARBOR POLICE PRECINCT 1F (harbor_police_station)
  // ======================================================
  if (targetName === 'npc_sgt_reyes') {
    return {
      pages: [
        {
          speaker: 'SGT. REYES',
          text: 'Welcome to Harbor Police Precinct, {PLAYER}! Dean Vera lets Cyber Academy Cadets stop by whenever you ride Route 44 out to the coast.'
        },
        {
          speaker: 'SGT. REYES',
          text: 'Things stay peaceful down by the beach, though tourists keep connecting to fake "Free_Beach_WiFi" hotspots. Chat with Officer Lin by the detective desks for our coastal cyber briefing!'
        }
      ]
    };
  }

  if (targetName === 'npc_officer_lin') {
    const bootcampDone = Boolean(
      flags.skippedBootcamp ||
        (flags.cleared101A && flags.cleared101B && flags.cleared101C && flags.cleared101D) ||
        earnedSeals.length > 0
    );
    if (bootcampDone) {
      if (flags.clearedSideFido2Check && flags.startedErrandHarborFido2 && !flags.reportedErrandHarborFido2) {
        return {
          setFlag: 'reportedErrandHarborFido2',
          playSfx: 'success',
          clearNavId: 'side_side_harbor_fido2_check',
          journalEntry:
            "Completed Officer Lin's Coastal Evil Twin Patrol (#100): captured the spoofed Beach Bar hotspot and verified FIDO2 origin binding.",
          pages: [
            {
              speaker: 'OFFICER LIN',
              text: 'Outstanding coastal patrol, Cadet {PLAYER}! Your Beach Bar sample and FIDO2 kiosk report just helped us shut down a real tourist phishing trap.'
            },
            {
              speaker: 'OFFICER LIN',
              text: 'Stop by the north-wall kiosk anytime if you want to replay FIDO2 Key Check (#100) in Drill Mode!'
            }
          ]
        };
      }
      if (flags.clearedSideFido2Check) {
        return {
          pages: [
            {
              speaker: 'OFFICER LIN',
              text: 'Thanks again for securing the boardwalk, {PLAYER}! You can replay the FIDO2 Key Check (#100) on the Coastal Safety Kiosk along the north wall anytime.'
            }
          ]
        };
      }
      if (flags.capturedBeachPortalSample) {
        return {
          acceptNav: {
            kind: 'side',
            id: 'side_side_harbor_fido2_check',
            title: 'Test Sample at Police Kiosk',
            desc: 'Bring the captured portal sample to the Coastal Safety Kiosk inside Harbor Police Precinct.',
            destMap: 'harbor_police_station',
            destTarget: 'police_kiosk_interact'
          },
          pages: [
            {
              speaker: 'OFFICER LIN',
              text: 'You captured the spoofed Beach Bar portal! Head right over to the Coastal Safety Kiosk on our north wall to test it with a FIDO2 hardware key!'
            }
          ]
        };
      }
      if (flags.startedErrandHarborFido2) {
        return {
          acceptNav: {
            kind: 'side',
            id: 'side_side_harbor_fido2_check',
            title: 'Shark Cove Hotspot Sample',
            desc: 'Walk to Shark Cove Beach Bar on Harbor Side and capture the spoofed Wi-Fi portal sample.',
            destMap: 'harbor_side',
            destTarget: 'harbor_beach_bar'
          },
          pages: [
            {
              speaker: 'OFFICER LIN',
              text: 'Walk down the stairs to Shark Cove Beach Bar on Harbor Side to capture a sample of the fake "Free_Beach_Bar_WiFi" portal, then bring it to our north-wall kiosk!'
            }
          ]
        };
      }
      return {
        setFlag: 'startedErrandHarborFido2',
        choices: SIDE_ERRAND_CHOICES,
        acceptNav: {
          kind: 'side',
          id: 'side_side_harbor_fido2_check',
          title: 'Shark Cove Hotspot Sample',
          desc: 'Walk to Shark Cove Beach Bar on Harbor Side and capture the spoofed Wi-Fi portal sample.',
          destMap: 'harbor_side',
          destTarget: 'harbor_beach_bar'
        },
        declineReply: [
          {
            speaker: 'OFFICER LIN',
            text: 'No problem, Cadet! Check back in with me anytime you are ready for coastal patrol duty.'
          }
        ],
        pages: [
          {
            speaker: 'OFFICER LIN',
            text: 'Hey Cadet {PLAYER}! Tourists at Shark Cove Beach Bar keep hitting a fake "Free_Beach_Bar_WiFi" login portal (classic Evil Twin attack).'
          },
          {
            speaker: 'OFFICER LIN',
            text: 'Can you walk out to the Beach Bar, capture a safe sample of the spoofed portal, test it on our Precinct Kiosk (#100), and report back?'
          }
        ]
      };
    }
    return {
      pages: [
        {
          speaker: 'OFFICER LIN',
          text: 'Hey Cadet {PLAYER}! Working a coastal cyber-awareness bulletin right now on Evil Twin Wi-Fi attacks.'
        },
        {
          speaker: 'OFFICER LIN',
          text: 'An Evil Twin is a rogue hotspot that copies a legit cafe or beach SSID name. Once a tourist connects, the attacker can sniff unencrypted traffic or spoof a fake login screen!'
        },
        {
          speaker: 'OFFICER LIN',
          text: 'Three coastal rules: (1) Confirm exact official SSIDs with staff, (2) Never enter bank or campus credentials on open Wi-Fi without HTTPS + VPN, and (3) Turn off auto-join for public networks!'
        },
        {
          speaker: 'OFFICER LIN',
          text: 'Oh, and if you finished Act 1, stop by my desk to volunteer for our Evil Twin Beach Patrol & FIDO2 Key Check (#100)!'
        }
      ]
    };
  }

  if (targetName === 'police_2f_stairs_sign') {
    return {
      playSfx: 'knock',
      pages: [
        {
          speaker: 'HARBOR SIGN',
          text: '2F HARBOR DISPATCH & BRIEFING ROOM - OFFICERS ONLY. Restricted upper floor for live harbor radar and patrol radio operations.'
        }
      ]
    };
  }

  if (targetName === 'police_evidence_locker') {
    const bootcampDone = Boolean(
      flags.skippedBootcamp ||
        (flags.cleared101A && flags.cleared101B && flags.cleared101C && flags.cleared101D) ||
        earnedSeals.length > 0
    );
    if (bootcampDone) {
      if (flags.clearedSidePrecinctAntifraud) {
        return {
          openTerminal: 'side_precinct_antifraud',
          choices: SIDE_REPLAY_CHOICES,
          declineReply: [
            {
              speaker: 'HARBOR SIGN',
              text: 'EVIDENCE & ANTI-FRAUD DESK: Dispatch console closed for now.'
            }
          ],
          pages: [
            {
              speaker: 'HARBOR SIGN',
              text: 'EVIDENCE & ANTI-FRAUD DESK: Anti-Fraud Live Dispatch (#115) cleared! Reopen in Drill Mode?'
            }
          ]
        };
      }
      if (flags.checkedHarborFraudBooth) {
        return {
          openTerminal: 'side_precinct_antifraud',
          clearNavId: 'side_side_precinct_antifraud',
          choices: SIDE_OFFER_CHOICES,
          declineReply: [
            {
              speaker: 'HARBOR SIGN',
              text: 'EVIDENCE & ANTI-FRAUD DESK: Return anytime to triage the hotline queue.'
            }
          ],
          pages: [
            {
              speaker: 'HARBOR SIGN',
              text: 'EVIDENCE & ANTI-FRAUD DESK: Payphone scam sticker logged! Launch Anti-Fraud Live Dispatch (#115)?'
            }
          ]
        };
      }
      if (flags.startedErrandPrecinctFraud) {
        return {
          acceptNav: {
            kind: 'side',
            id: 'side_side_precinct_antifraud',
            title: 'Inspect Harbor Payphone',
            desc: 'Check Coastal Payphone #44 outside on Harbor Side for a spoofed police scam flyer.',
            destMap: 'harbor_side',
            destTarget: 'harbor_phone_booth'
          },
          pages: [
            {
              speaker: 'HARBOR SIGN',
              text: 'EVIDENCE & ANTI-FRAUD DESK: Head outside to Coastal Payphone #44 to inspect the spoofed scam flyer first!'
            }
          ]
        };
      }
      return {
        setFlag: 'startedErrandPrecinctFraud',
        choices: SIDE_ERRAND_CHOICES,
        acceptNav: {
          kind: 'side',
          id: 'side_side_precinct_antifraud',
          title: 'Inspect Harbor Payphone',
          desc: 'Check Coastal Payphone #44 outside on Harbor Side for a spoofed police scam flyer.',
          destMap: 'harbor_side',
          destTarget: 'harbor_phone_booth'
        },
        declineReply: [
          {
            speaker: 'HARBOR SIGN',
            text: 'EVIDENCE & ANTI-FRAUD DESK: Dispatch console closed for now.'
          }
        ],
        pages: [
          {
            speaker: 'HARBOR SIGN',
            text: 'EVIDENCE & ANTI-FRAUD DESK: Residents reported a fake fine sticker at Coastal Payphone #44. Inspect it outside, then triage the Anti-Fraud Live Dispatch (#115)?'
          }
        ]
      };
    }
    return {
      pages: [
        {
          speaker: 'HARBOR SIGN',
          text: 'EVIDENCE & LOST-AND-FOUND: Sealed steel cabinets. Tag #08 lists three unclaimed beach sunglasses and one suspicious USB stick found in the sand (properly isolated, never plugged in!).'
        }
      ]
    };
  }

  if (targetName === 'police_kiosk_interact') {
    const bootcampDone = Boolean(
      flags.skippedBootcamp ||
        (flags.cleared101A && flags.cleared101B && flags.cleared101C && flags.cleared101D) ||
        earnedSeals.length > 0
    );
    if (flags.clearedSideFido2Check) {
      return {
        openTerminal: 'side_harbor_fido2_check',
        choices: SIDE_REPLAY_CHOICES,
        declineReply: [
          {
            speaker: 'HARBOR SIGN',
            text: 'COASTAL CYBER SAFETY KIOSK: Ready whenever you want another FIDO2 drill.'
          }
        ],
        pages: [
          {
            speaker: 'HARBOR SIGN',
            text: 'COASTAL CYBER SAFETY KIOSK: FIDO2 Key Check (#100) PASSED! Reopen in Drill Mode to practice spotting Evil Twin & AiTM proxy domains?'
          }
        ]
      };
    }
    if (bootcampDone && flags.capturedBeachPortalSample) {
      return {
        openTerminal: 'side_harbor_fido2_check',
        choices: [
          { label: 'RUN FIDO2 CHECK (#100)', value: 'accept', cls: 'is-accept' },
          { label: 'NOT YET', value: 'decline', cls: 'is-decline' }
        ],
        declineReply: [
          {
            speaker: 'HARBOR SIGN',
            text: 'COASTAL CYBER SAFETY KIOSK: Captured sample saved safely in the Precinct test sandbox.'
          }
        ],
        pages: [
          {
            speaker: 'HARBOR SIGN',
            text: 'COASTAL CYBER SAFETY KIOSK: Spoofed Beach Bar portal sample loaded! Ready to run Officer Lin\'s FIDO2 Key Check (#100)?'
          },
          {
            speaker: 'CADET',
            text: 'Let\'s test how a hardware passkey verifies exact HTTPS origin binding against cloned Evil Twin logins and AiTM proxy traps!'
          }
        ]
      };
    }
    if (bootcampDone) {
      return {
        acceptNav: {
          kind: 'side',
          id: 'side_side_harbor_fido2_check',
          title: 'Talk to Officer Lin',
          desc: 'Speak with Officer Lin at the Precinct front desk to start the Beach Bar Evil Twin patrol.',
          destMap: 'harbor_police_station',
          destTarget: 'npc_officer_lin'
        },
        pages: [
          {
            speaker: 'HARBOR SIGN',
            text: 'COASTAL CYBER SAFETY KIOSK: No active portal sample loaded yet. Talk to Officer Lin at the front desk to volunteer for the Beach Bar Evil Twin patrol!'
          }
        ]
      };
    }
    return {
      playSfx: 'tap',
      pages: [
        {
          speaker: 'HARBOR SIGN',
          text: 'COASTAL CYBER SAFETY KIOSK: "Found a stray USB drive on the boardwalk? Turn it in to the Precinct instead of plugging it into your laptop! Rubber Ducky payloads run in seconds."'
        },
        {
          speaker: 'SYSTEM',
          text: '(Complete Act 1: Cyber 101 in Academic Hall 2F to unlock Officer Lin\'s interactive FIDO2 Key Check #100 on this kiosk!)'
        }
      ]
    };
  }

  if (targetName === 'police_coffee_interact') {
    const cup = PRECINCT_COFFEES[policeCoffeeIdx % PRECINCT_COFFEES.length];
    policeCoffeeIdx += 1;
    return {
      playSfx: 'coffee',
      pages: [
        {
          speaker: 'HARBOR SIGN',
          text: cup
        }
      ]
    };
  }

  return null;
}
