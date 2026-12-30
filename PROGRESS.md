# Cyber Academy: Live Progress & World Context (`PROGRESS.md`)

Shared source of truth for **Cyber Academy** world-building, shipped features, maps, assets, and design rules.
- **Read by:** `cyber-academy-designer` before drafting any map, asset picklist, interior layout, or overworld puzzle.
- **Updated by:** Main dev agent after every major feature, map change, or version bump.

---

## 1. Current Release & Tech Baseline

- **Current Version:** `v1.7.1` (Box 4 Interiors & Byte Mart 3/4 Upgrade, Box 5 Dept 3 & 4 3/4 Sprite Upgrade, 18 Multi-Step Cyber Case Errands & 5 Mini-Game Engines)
- **Shipped in `v1.7.1`:**
  - **Box 4 (University West Street) Interiors & Byte Mart 3/4 North Wall Upgrade (5 Maps):** Extracted 36+ bespoke orthogonal 3/4 LimeZu sprites (`prop_b4_*`) + recessed dark-well Stair `#5` DOWN NORTH (`prop_hc_stairs_5_down_n.png`) with 2-pass interior-hole & floor-shadow transparency cleanup. Upgraded `west_gymnasium.json` (4 glass-partitioned corner breakout labs: `CRYPTO LAB`, `FORENSICS LAB`, `OSINT LAB`, `LINUX LAB`), `west_archives.json` & `west_archives_2f.json` (Grand Reading Table, Curved Circulation Desk, Rare-Book Display Case, extra 2F stacks, recessed `#5` stairs), `west_annex.json` (`ANNEX OPS` board, Bootcamp War Table, Triple-Monitor Crucible Rig, Lockpicking Workbench, Rolling Subnet Whiteboard), and `west_konbini.json` (full 3/4 north wall with Glass Drink Coolers, Double-Door Fridge, Staff Backroom Door, Back Prep & Microwave Counter, Konbini Window, Snack Gondola & Ramen/Bento Shelf).
  - **Box 5 (South Campus Plaza) 3/4 LimeZu Sprite Upgrade - Part 1 (Dept 3 & Dept 4):** Sliced 34 orthogonal 3/4 LimeZu sprites from approved Box 5 Asset Sheets 1 & 2 into `arcade_merch_wing.json`, `ai_robotics_studio.json`, and `ai_studio_2f.json` with clean leg-gap transparency, snug solid base hitboxes, `noFade: true` on mid-room tables/desks, and parked-drone collider on the walkable 2F H-pad.
  - **18/18 Multi-Step Explorative Cyber Side-Quest Errands, 5 Discipline Categories & 2 New Mini-Game Engines:** Upgraded all remaining single-step side quests into multi-step overworld case-story errands (`SaveManager.js` 39 errand flags + live `QuestBookOverlay.js` step trackers & `GO` navigation), tagged every cyber quest under 5 color-coded disciplines (`IAM & Access`, `Forensics & OSINT`, `Network & Wireless`, `Web, App & AI`, `SOC, Crypto & Law`) with Quest Book sub-filters, and shipped `RhythmTap` (`rhythmTapMinigame.js`) and `BoardLogic` (`boardLogicMinigame.js`) across 7 revamped missions.
- **Previously Shipped in `v1.7.0`:**
  - **Box 2 (Campus Quad) Interiors Overhaul (7 Maps):** Rebuilt `dorm_room`, `dorm_hallway`, `orientation_hall`, `academic_2f`, `academic_3f`, `cafe_linux_lab`, and `cafe_2f` to locked LimeZu blueprints with white cutaway borders, flush staircases, enclosed 1F IT auth closet, and locked 2F Wi-Fi sandbox cabinet.
  - **Box 5 (South Campus Plaza) Interiors Overhaul (7 Maps):** Rebuilt `arcade_merch_wing` (22x14 octagon), `ai_robotics_studio` / `ai_studio_2f` (18x12), `forensics_tower` / `forensics_2f` (18x12), and `soc_command` / `soc_2f` (18x13) with dedicated `box5_interiors_16x16.png`, 86 bespoke LimeZu-matched props, Stair `#8` DOWN WEST, true 3/4 sofas/furniture, flush-to-wall stairs, and bottom-center solid hitboxes.
  - **Main Story Learning Curve Revamp (Act 1 to Act 3):** Reordered Act 1 into `academic_2f` (`cyber101_threats` -> `cyber101_access` -> `cyber101_network` -> `cyber101_malware_crypto`), added Act 2 Dept 1 to Dept 6 bridge decks/CLI/HTML/Concurrency warm-ups, upgraded Act 3 Crucible to mastery synthesis, and applied all 8 playthrough QA fixes.
  - **18 Cybersecurity Side Quests & 4 Multi-Step RPG Errands:** Added Quest Book category filters, 3 reusable engines (`InspectorCard`, `CipherLab`, `MeterTuner`), RPG Accept/Decline dialogue choices on all 18 side quests, and 4 multi-step errands (Dorm Fridge Atbash, Cafe 2F Extension Audit, West Street QR Sweep, Harbor Beach Bar Evil Twin Patrol) with dynamic `GO` arrow tracking.
  - **South Campus & Harbor Minigame Polish:** Cleaned `south_arcade.png` rooftop (removed penthouse shed, aligned brick/parapet join), fixed `prop_south_vending_twin` Z-sort over the oak tree, removed central South Plaza kiosk, and polished Harbor Lighthouse/Photo Album/Volleyball mobile UX.
- **Previously Shipped in `v1.6.0`:** Full **Harbor Side & Beach Promenade** expansion built and visually locked from `.agents/blueprints/harbor-side/`, complete with full coastal gameplay content:
  - **Maps & Visual Polish:** `harbor_side.json` (50x34 with overlapping northern treeline, continuous stepped diagonal Lighthouse cliff + seafoam boulders, Post Office rooftop mail sign + envelope doormats, dynamic curved sand-to-water cove shoreline, 3 LimeZu swimwear beachgoers, 4-direction scattered swimmers), `harbor_post_office.json` (16x12 1F + ceiling-flush 2F stairs), and `harbor_police_station.json` (18x13 1F + ceiling-flush 2F stairs + L-shaped oak detective nook + West-facing east-wall lounge sofa + north-wall anchored kiosk/flyer rack/coffee row).
  - **Harbor Side Gameplay Content (Cozy Coastal Side Quests):**
    1. **Post Office SQL Suite:** Upgraded `SQL_QUEST_POST` (*Post Office Parcel Match*) to DataCamp-style template fill-in-the-blank `INNER JOIN` mode + added 2nd Post Office SQL Quest `SQL_QUEST_POST_ROUTE` (*Harbor Express Route & P.O. Box Dispatch*: Stage 1 template `GROUP BY zone` + `SUM(weight_kg) DESC`, Stage 2 freeform `JOIN mail_routes + po_boxes WHERE priority = 'URGENT'` -> Box #144 `BEACON-44`, triggered via Carrier Ben / Delivery Van / P.O. Boxes).
    2. **Harbor Point Lighthouse Signal Decoder (`harbor_lighthouse_beacon`):** 2-stage interactive coastal mini-game at the Lighthouse Plaque (Stage 1 animated twilight Lighthouse Morse beam decoder + Stage 2 Even-Parity buoy triage & bit-flip repair) + Field Guide card `guide_harbor_beacon`.
    3. **Photographer Ren's 4-Landmark Coastal Photo Stamp Walk:** Overworld exploration quest tracking stamps at Scoops & Bytes Truck, Shark Cove Bar, West Freight Pier Cache, and Harbor Point Lighthouse Plaque.
    4. **Beach Volleyball Packet Rally (`BeachVolleyballOverlay.js`):** Mobile-first one-tap TCP packet timing rally with Spiker Kia & Setter Devon, persistent `arcadeScores.volleyball` high score, and 10+ point Quest Book clear.
    5. **West Freight Pier Cargo Shift:** Push 2 of 3 wooden crates onto yellow pads -> permanently lowers dock bollards -> unlocks Harbor Relay Cache.
  - **Save Fix:** Added `west_archives_2f`, `harbor_side`, `harbor_post_office`, and `harbor_police_station` to `SaveManager.js` `VALID_MAPS` + persisted all Harbor story flags and volleyball high score.
- **Engine & Stack:** Phaser 4 (`^4.3.0`), Vite 8, Tiled 16x16 JSON maps, Capacitor 8 (offline Android APK via GitHub Actions), vanilla JavaScript.
- **Hardware & APK Constraints:** Offline-first mobile game developed on a 4GB RAM laptop. Keep extracted asset footprint in `public/assets/` lean (only slice/copy what is actively used; `raw_assets/` is gitignored and excluded from APK builds).
- **Text Style Constraint:** Never use em-dashes or en-dashes in UI text, dialogue, documentation, or code comments. Never use `border-left:` CSS.

---

## 2. World Architecture & Travel Topology

### Macro Grid Plan (6-Box Campus & City Concept)
- **Box 1 (North/West Campus Reserve):** Reserved for future campus expansion (flagpole, basketball court, school signals). Not built yet.
- **Box 2 (Main Campus Quad - `campus_quad.json`):** North campus hub with Cadet Dorm, Orientation Hall (Dept 1), Campus Cafe & Linux Lab (Dept 2), central fountain, Eco-Pond, and South Gate.
- **Box 5 (South Campus Plaza - `south_campus.json`):** South campus courtyard with Dept 3 (Arcade & Merch), Dept 4 (AI & Robotics Studio), Dept 5 (Forensics Tower), Dept 6 (SOC Command), statue fountain, hovering AI drone, and West Expansion Gate.
- **Box 4 (University West Street - `west_street.json`):** Urban off-campus city strip connected west of South Campus. Features 2-way animated street traffic, sidewalks, Route 44 Bus Shelter, South Pocket Park (Busker Rey + drinking fountain), Metro Archives Library, Cyber Expo / Gymnasium, Security Defense Annex, and Byte Mart 24H.
- **Off-Campus Coastal Zone (Bus-Only Access):** **Harbor Side / Beach Side** (NOT stitched directly to the campus grid; accessed exclusively via the Route 44 Coastal Express Bus Stop on West Street). **Status: Shipped in `v1.6.0` (`harbor_side.json`, `harbor_post_office.json`, `harbor_police_station.json` + full coastal gameplay suite).**

---

## 3. Complete Map Registry (25 Maps Total: 22 Shipped + 3 New Harbor Side)

### Exterior Maps (4)
| Map Key (`public/assets/maps/`) | Size (16px tiles) | Connections / Warps | Key Landmarks & Highlights |
| :--- | :--- | :--- | :--- |
| `campus_quad.json` | 32x24 | `dorm_hallway`, `orientation_hall`, `cafe_linux_lab`, `south_campus` | Central fountain, Eco-Pond, Dean Vera, BitBot, Kai, dynamic campus benches |
| `south_campus.json` | 32x26 | `campus_quad`, `arcade_merch_wing`, `ai_robotics_studio`, `forensics_tower`, `soc_command`, `west_street` | Central statue fountain, dynamic benches with randomized sitting/walking students, hovering AI drone outside Dept 4 |
| `west_street.json` | 34x24 | `south_campus`, `west_archives`, `west_gymnasium`, `west_annex`, `west_konbini`, Route 44 Bus Stop (`BusStopOverlay`) | Two-way animated cars + teal/blue Route 44 bus, Busker Rey + amp, centered drinking fountain, 2 perched roof pigeons, curb-edge street lamps |
| `harbor_side.json` | 50x34 | Route 44 Bus Stop (`west_street`), `harbor_post_office`, `harbor_police_station` | 2-story sage Post Office + open-rear Delivery Van, Compact 2-story teal Police Precinct + Patrol Car + STOP barrier, East-facing Ice Cream Truck, West-facing Bus Shelter, stocked Tiki Beach Bar, expanded Grassy Lighthouse Headland (1-way trail + front fences + perched peak gull), West Freight Pier push-crate puzzle + west-slip boat, Beach Volleyball live rally + 7 beach/headland NPCs, Swimming Cove |

### Interior Maps (21)
| Map Key | Size | Floors / Stairs | Role & Contents |
| :--- | :--- | :--- | :--- |
| `dorm_hallway.json` | 26x16 | 1F (leads to `dorm_room` & `campus_quad`) | True Reverse-L cutaway, far-west oak switchback 2F stairs (no rope), single `RM 101` door (RM 102 removed), mailboxes, TV lounge, cream-tile kitchenette |
| `dorm_room.json` | 14x13 | Personal Suite | Stepped L-shape suite, honey-oak planks, blue bed, oak PC desk + swivel chair, wardrobe, single reading-alcove rug + armchair + mug table, open south `WELCOME` exit |
| `orientation_hall.json` | 22x12 | 1F -> `academic_2f` | Academic Hall 1F Orientation Lobby, sandstone/emerald-teal walls, NW elevator, U-shaped Admissions Desk, Welcome Shield screen, Glass Auth Showcase, welcome lounge, top-right Stair `#1` UP North |
| `academic_2f.json` | 22x12 | 2F <-> `orientation_hall`, `academic_3f` | Private 3-zone floor: NW elevator hall, walled 12-tile Cyber 101 Classroom (chalkboard, podium, 2x2+2x2 student desks, Milo & Saki), East Stair Hall (`#4` UP West + `#7` DOWN South) |
| `academic_3f.json` | 22x12 | 3F -> `academic_2f` | Crucible Executive Suite, dark charcoal-slate floor, walnut/slate-navy walls, NW elevator, trophy case, 2x2 telemetry grid, crimson-and-gold rug, 180-deg north-facing U-shaped Executive Desk (Prof. Vance), Stair `#6` DOWN East, solid south wall |
| `cafe_linux_lab.json` | 20x12 | 1F -> `cafe_2f` | Cafe 70% (oak espresso bar, glass pastry case, coolers, 3 cozy tables) + private walled glass-windowed Linux Server Room (single south door, compute + patch racks, 1 admin desk, Tuxworth) + SE Stair `#2` UP East |
| `cafe_2f.json` | 20x12 | 2F -> `cafe_linux_lab` | Study Loft (coffee vending, pastry counter, bookshelf, oak divider rail, beige sofa + study table, Tessa) + Wi-Fi Lab (chalkboard, analyzer desk, compute rack, NE router shelf, 2 center laptop desks, Ben) + SE Stair `#6` DOWN East |
| `arcade_merch_wing.json` | 22x14 | 1F only | Dept 3 Web Seal + Retro Cyber Arcade (stepped octagon, 3/4 LimeZu CRT cabinets, claw machine, BitBot standee, illuminated merch shelves & L-counter) |
| `ai_robotics_studio.json` | 18x12 | 1F -> `ai_studio_2f` | Dept 4 Guardrail Seal, centered Bot A.D.A. hazard pad, Dr. Solis, 3/4 LimeZu 3D printer, dual-arm robotic bench, guardrail console, flush SE `#2` UP EAST |
| `ai_studio_2f.json` | 18x12 | 2F -> `ai_robotics_studio` | Centered glowing cyan Holographic Neural Pillar, 3/4 LimeZu drone bench, H helipad + parked drone, white lounge, flush SE `#6` DOWN EAST |
| `forensics_tower.json` | 18x12 | 1F -> `forensics_2f` | Dept 5 Forensics Seal, Prof. Kael, Banner Easel, Signal Scope, imaging/reel-to-reel bench, UV table, flush SW `#4` UP WEST |
| `forensics_2f.json` | 18x12 | 2F -> `forensics_tower` | Observatory windows & telescope, RF spectrum bench, woven rug, Mara, Chesterfield nook, flush SW `#8` DOWN WEST |
| `soc_command.json` | 18x13 | 1F -> `soc_2f` | Dept 6 SOC Seal, solid Holo Board dais, SIEM console, ONLY NE glass server vault, coffee bar, flush SE `#2` UP EAST |
| `soc_2f.json` | 18x13 | 2F -> `soc_command` | Blue Shield Ceremony Hall, navy/gold honor rug, podium & flags, banquet & medal tables, VIP lounge, flush SE `#6` DOWN EAST |
| `west_archives.json` | 20x15 | 1F -> `west_archives_2f` | Metro Archives Library 1F (Grand Reading Table, Curved Circulation Desk, Tall Ladder Bookshelf, SQL 101 + Library SQL PC, flush NE `#1` UP NORTH) |
| `west_archives_2f.json` | 20x15 | 2F -> `west_archives` | Metro Archives Library 2F (recessed NE `#5` DOWN NORTH dark-well stairs, Rare-Book Display Case, extra stacks, Double Study Carrel, Cafe Booth, SQL Catalog Kiosk) |
| `west_gymnasium.json` | 26x18 | 1F + blocked 2F stair cue | Cyber Expo Hall & Gymnasium (4 glass-partitioned corner breakout rooms: Crypto, Forensics, OSINT, Linux + North Cloud Stage, flush `#1` UP NORTH + velvet rope, 8 NPCs) |
| `west_annex.json` | 22x16 | 1F + closed future 2F stair cue | Security Defense Annex (`ANNEX OPS` board, Espresso alcove, Bootcamp War Table, Triple-Monitor Crucible Rig, Lockpicking Workbench, Rolling Whiteboard, flush `#1` UP NORTH) |
| `west_konbini.json` | 14x12 | 1F only (verified gold-standard cozy interior!) | Byte Mart 24H convenience store (full 3/4 north wall Drink Coolers, Fridge, Backroom Door, Prep/Microwave Counter, Gondola & Bento Shelves, SQL Store Snackers) |
| `harbor_post_office.json` | 16x12 | 1F + restricted 2F sorting stair cue | Harbor Post Office 1F, Clerk Maya, Cadet Sora Tan, live `SQL_QUEST_POST` Parcel Database PC, Fragile Hold table (`P-404`), P.O. Boxes |
| `harbor_police_station.json` | 18x13 | 1F + restricted 2F dispatch stair cue | Harbor Police Precinct 1F, Desk Sgt. Reyes, Officer Lin (Evil Twin Wi-Fi tips), detective nook, evidence lockers, safety kiosk & waiting sofa |

---

## 4. Story, Quests & Minigame Progress

### Shipped Main Story (Complete)
- **Prologue:** MC dorm check-in, Mika's rejection phone message (with phone frame + past chat history), Dean Vera & BitBot intro.
- **Act 1 (Cyber 101 Fundamentals - 4 Modules):**
  - `cyber101_access`: Passwords, MFA & Least Privilege (interactive passphrase builder)
  - `cyber101_threats`: CIA Triad, Scams & Public Wi-Fi Safety
  - `cyber101_network`: Street Map of the Internet (IP, MAC, DNS, Ports)
  - `cyber101_malware_crypto`: Malware Zoo & 3-Box Decoder
- **Act 2 (The Badge Trial - 6 Departments / Blue Shield License):**
  - Dept 1 Orientation Hall (Identity Seal: Event Logs, OSINT, Access Audit)
  - Dept 2 Cafe & Linux Lab (Shell Seal: Phishing Inspect, Kiosk Password Rotation, Linux CLI, 9-Bit RWX Vault)
  - Dept 3 Arcade & Merch Wing (Web Seal: `robots.txt`, IDOR, Atomic Lock Race Condition)
  - Dept 4 AI & Robotics Studio (Guardrail Seal: Direct/Indirect Prompt Injection, Guardrails)
  - Dept 5 Forensics Tower (Forensics Seal: 4-File Hex Carver, Binwalk Polyglot Peel, DNS Radar, Base64)
  - Dept 6 SOC Command (SOC Seal: Log Triage, Red String Evidence Correlation, Escalation Triage -> Mika = Phantom Packet reveal)
- **Act 3 (Terror Professor Crucible - 3 Trials):**
  - `act3_osi_tower`: OSI 7-Layer Signal Tower (drag-and-drop)
  - `act3_firewall_gate`: Firewall Gatekeeper & Rule Order
  - `act3_crypto_vault`: Encryption, Decryption & Padlock Vault

### Shipped Side Quests & Activities
- **SQL Helper Quests (White-background SQL Lab, `the_cafe.mp3` BGM):**
  - `SQL 101` (DataCamp-style fill-in-the-blank template chips, prerequisite in Metro Archives Library)
  - `ByteMart 24H Snackers` (inside `west_konbini.json`)
  - `Library Book Order` (inside `west_archives.json`)
  - `Campus Cyber Fair` (inside `west_gymnasium.json` / Library archive replay)
  - `Post Office Parcel Quest` (`SQL_QUEST_POST` live inside `harbor_post_office.json`, DataCamp-style template fill-in-the-blank INNER JOIN on parcels & students!)
  - `Harbor Express Route & P.O. Box Dispatch` (`SQL_QUEST_POST_ROUTE` via Carrier Ben / Delivery Van / P.O. Boxes after `SQL_QUEST_POST`: Stage 1 template `GROUP BY SUM DESC`, Stage 2 freeform `JOIN + WHERE` -> Box #144)
- **Harbor Side Coastal Activities & Overworld Exploration:**
  - **Harbor Pier Cargo Shift** (Pilot push-crate puzzle on `harbor_side.json` West Freight Pier: push 2 of 3 wooden crates onto yellow loading pads via Action tap or steady walk-push -> lowers retractable dock bollards permanently -> unlocks Pier Tip Overlook & Harbor Relay Cache).
  - **Harbor Point Lighthouse Signal Decoder** (`harbor_lighthouse_beacon` at the Lighthouse Plaque: animated twilight Morse beam flashes + Even-Parity integrity check & bit repair).
  - **Coastal Photo Stamp Walk** (Photographer Ren's 4-landmark exploration walk across Ice Cream Truck, Shark Cove Bar, West Pier Cache, and Lighthouse Plaque).
  - **Beach Volleyball Packet Rally** (`BeachVolleyballOverlay.js` via Spiker Kia / Setter Devon: mobile one-tap TCP packet timing rally with persistent high score & 10+ point side quest).
- **Retro Cyber Arcade:** Botnet Invaders, Log Sweeper, Packet Chaser (`ArcadeCabinetOverlay.js`).
- **BitBot Trivia & Speedrun Drills:** Campus quiz + mastery stars.
- **Street Ambience:** Busker Rey on West Street + hovering campus drone + Quest Navigation follow-arrow.

### Shipped Global UI & QA Systems
- Khaki & brown parchment UI system for Quest Book, Settings, and Credits (`QuestBookOverlay.js`, `SettingsOverlay.js`, `CreditsOverlay.js`).
- Teal/ocean-blue Route 44 Bus Transit overlay (`BusStopOverlay.js`) color-matched to `veh_bus_left_drive.png`.
- Phone UI (`CyberDeckOverlay.js`) with `DEV MODE` QA story jumper (Acts 1 to 3, main story only).
- 2-second door cooldown + tap-release guard, Android vibration bridge (`CyberHaptics`), app minimize audio pause.

---

## 5. Local Asset Inventory (Use Strictly Local Assets Only)

### Already Extracted in `public/assets/`
- **Buildings (13):** `campus_dorm.png`, `campus_academic.png`, `campus_cafe.png`, `south_arcade.png`, `south_ai_studio.png`, `south_forensics_tower.png`, `south_soc_hq.png`, `bldg_archives.png`, `bldg_gymnasium.png`, `bldg_annex.png`, `bldg_konbini.png`, `bldg_harbor_post.png`, `bldg_harbor_police.png`.
- **Tilesets (10):** `west_street_16x16.png`, `harbor_side_16x16.png` (includes LimeZu green/flowering hedge autotiles GID 193..205), `harbor_interiors_16x16.png` (vertical honey-oak wood planks, cream plaster + oak wainscot walls, precinct ceramic tiles), `campus_cobble.png`, `Serene_Village_16x16.png`, `Interiors_free_16x16.png`, `dorm_tiles.png`, `dorm_bed.png`, `kitchen_more_16x16.png`, `atlas_16x.png`.
- **NPC Sprites (19):** `npc_tuxworth.png`, `npc_leo.png`, `npc_solis.png`, `npc_kael.png`, `npc_busker_guitar.png`, `npc_postman_ben.png`, `npc_postman_maya.png`, `npc_stu_01.png` through `npc_stu_12.png`.
- **Props (111):** Includes all campus/West Street props, 35 Harbor Side coastal props & animated strips (`prop_harbor_delivery_truck`, `prop_harbor_police_car`, `prop_harbor_police_box`, `prop_harbor_stop_barrier`, `prop_harbor_bus_south`, `prop_harbor_bus_shelter_west`, `prop_harbor_ice_cream_truck`, `prop_harbor_boat`, `prop_harbor_lighthouse`, `prop_harbor_shark_bar_west`, `prop_harbor_tiki_bar`, `prop_harbor_beach_arch`, `prop_harbor_palm`, umbrellas, towels, sandcastle, volleyball, upgraded roofed `prop_harbor_notice_board`, double-globe lamp, red phone booth, blue/tan shipping containers, mailbox, parcels, upgraded slatted `prop_harbor_crate`, animated buoys, seagulls, crabs, and swimmers), PLUS 23 reusable LimeZu-matched coastal/interior props (`prop_hc_*`: 3/4 wooden stairs, glass double doors, brown/blue WELCOME doormats, red velvet stanchion, wooden officer gate, Post Office oak counter, Police teal counter, 3-tier parcel rack, side-facing P.O. boxes, fragile hold & packing tables, detective computer desk, swivel chair, 4-screen CCTV wall grid, cork investigation pinboard, steel evidence shelf, navy waiting sofa, brochure stand, round trash bin, dock reset switch post, palm planter ring, and beach bar stools; `6.9 KB` total).
- **Audio BGM (10):** `soothing_backyard.mp3`, `panorama.mp3`, `traffic_lights.mp3`, `36734__moxobna__citystreet3.mp3` (West Street ambient), `bus_shelter_jazz.mp3`, `the_cafe.mp3` (SQL minigames), `whiteboard_sprint.mp3` (Cyber minigames), `lets_go.mp3`, `party_tonight.mp3`, `slow_ride.mp3`.
- **Audio SFX (5):** `birdsong.wav`, `clock_chime.wav`, `coffee_pour.wav`, `door_knock.wav`, `page_turn.wav`.

### Raw Owned Local Source Packs (`raw_assets/` - Inspect Before Slicing)
- **`raw_assets/LimeZU/Modern_Exteriors_16x16/ME_Theme_Sorter_16x16/`** (24 themed sprite sheets + individual 16x16 singles folders!):
  - `1_Terrains_and_Fences_16x16.png` | `2_City_Terrains_16x16.png` | `3_City_Props_16x16.png`
  - `4_Generic_Buildings_16x16.png` | `5_Floor_Modular_Buildings_16x16.png` | `6_Garage_Sales_16x16.png`
  - `7_Villas_16x16.png` | `8_Worksite_16x16.png` | `9_Shopping_Center_and_Markets_16x16.png`
  - `10_Vehicles_16x16.png` | `11_Camping_16x16.png` | `12_Hotel_and_Hospital_16x16.png`
  - `13_School_16x16.png` | `14_Swimming_Pool_16x16.png` | `15_Police_Station_16x16.png`
  - `16_Office_16x16.png` | `17_Garden_16x16.png` | `18_Fire_Station_16x16.png`
  - `19_Graveyard_16x16.png` | `20_Subway_and_Train_Station_16x16.png` | `21_Beach_16x16.png`
  - `22_Post_Office_16x16.png` | `23_MIlitary_Base_16x16.png` | `24_Additional_Houses_16x16.png`
- **`raw_assets/LimeZU/Modern_Exteriors_16x16/Animated_16x16/`**: `Animated_sheets_16x16/`, `Animated_Terrains_16x16/`, `Vehicles_16x16/`.
- **`raw_assets/LimeZU/Modern_Exteriors_16x16/Character_Generator_Addons_16x16/`** & **`Modern_Exteriors_RPG_Maker_MV/Characters/`**: Extra characters (police, postal, beachgoers, musicians, etc.).
- **`raw_assets/LimeZU/Kitchen and more tileset [16x16]/`**: Extra interior counters, appliances, shelves.
- **`raw_assets/LimeZU/SERENE_VILLAGE_REVAMPED/`** & **`Serene Village/`**: Nature, paths, village exteriors.
- **`raw_assets/asset for UI and banner/`**: Pixel UI frames, buttons, book/phone icons.

---

## 6. Hard Design Standards (Learned from User QA)

Every blueprint from `cyber-academy-designer` MUST enforce these rules:
1. **3/4 Perspective & Depth:** Buildings, vehicles, and props MUST have roof/side depth (no flat 2D cutouts, no clipped tops/wheels, no accidental stray pixels on left/right edges).
2. **Blueprint Story Consistency:** Exterior building story height MUST match interior floors (either playable 2F via stairs like `west_archives`, or a realistic closed/restricted 2F stair cue like `west_gymnasium` and `west_annex`).
3. **Cozy Interiors (Zero Dead Space):** Size interiors tightly to match exterior scale (reference gold standard: `west_konbini.json` at 14x12). Pull chairs tight to tables, mount wall monitors cleanly on walls (never floating or on floor), keep walkways unobstructed, and avoid repeating the exact same server/prop sprite side by side.
4. **Effortless Walkability:** Maintain clear straight 2+ tile walking lanes on all sidewalks and pathways. Place street lamps on the curb edge (never in the road and never blocking sidewalk center). Keep standing NPCs off narrow bottlenecks. Always place player spawns on sidewalks or plazas (never in active car lanes).
5. **Snug Base-Footprint Collisions:** Hitboxes cover only the bottom base/feet of buildings, props, trees, and NPCs so players can walk naturally behind roofs/canopies (with building/tree/lamp opacity fade behind tall objects).
6. **Multi-Directional Realism (New Priority):** Avoid placing every building facing strictly south in a flat row whenever local LimeZu assets allow east-facing, west-facing, or varied-angle coastal/city block composition.
7. **Do Not Modify Verified Areas Unless Asked:** Keep `west_konbini.json`, `west_gymnasium.json` 1F layout, and Campus Quad / South Campus nature style intact.

---

## 7. Active Roadmap (Priority Order)

1. **[SHIPPED IN v1.6.0 / v1.7.0 / v1.7.1] Harbor Side, Box 2/4/5 Interiors, Learning Curve & 18 Multi-Step Cyber Case Errands:**
   - Harbor Side coastal zone (`v1.6.0`), Box 2 & Box 5 layouts + Act 1 to 3 learning curve (`v1.7.0`), and Box 4 full 3/4 interior + Byte Mart north wall upgrade, Box 5 Part 1 (Dept 3 & Dept 4) 3/4 sprite upgrade, 5 side-quest mini-game engines, 5 discipline categories, and 18/18 multi-step errands (`v1.7.1`) are live.
2. **Box 5 Part 2 3/4 LimeZu Sprite Upgrade (Next Up):** Swap programmer-drawn props in Dept 5 (`forensics_tower.json`, `forensics_2f.json`) and Dept 6 (`soc_command.json`, `soc_2f.json`) with orthogonal 3/4 LimeZu asset sheets once image generation quota resets.
3. **Overworld Navigation Puzzles (Pokemon-Style):** Reusable interactive map puzzles (pushable crates/boulders, switch plates, path puzzles) designed for mobile touch D-pad + Action button.
4. **Multi-Directional Building Orientations & Box 1 Campus Reserve:** Roll out east/west-facing facades incrementally across existing exterior maps, and plan Box 1 (flagpole, basketball court, campus expansion).
5. **[ARCHIVED - DO NOT BUILD YET] Newspaper Office (Git & GitHub Side Quest):** Major optional side quest teaching staging, commit, push, and revert via newspaper publishing.
