// Interactive Spotlight Tour Scripts for All 26 Minigame Stages (Act 1 Bootcamp + Act 2 Chapters 1-6)
// 100% spoiler-free: highlights exact controls & visuals on screen without giving away security answers!

export const STAGE_TOURS = {
  // --- ACT 1: FRESHMAN BOOTCAMP (CYBER 101) ---
  c101_charter: [
    {
      selector: '.js-charter-cv',
      prefer: 'right',
      title: 'CHARTER, PRIVACY & DEVICES',
      text: 'This highlights whether the current check covers Ethics, Data Privacy, Endpoints/Servers, or Smart IoT devices.'
    },
    {
      selector: '.mg-ticket',
      prefer: 'left',
      title: 'READ THE SCENARIO',
      text: 'Check whether explicit permission is present, how sensitive the data is, or what role the device plays.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'PICK THE BEST MATCH',
      text: 'Tap the matching button down here to clear all 4 Academy Charter & Device checks!'
    }
  ],
  c101_iam: [
    {
      selector: '.js-iam-cv',
      prefer: 'right',
      title: 'THE 4 IAM PILLARS',
      text: 'Each pillar lights up green once matched: Identification, Authentication, Authorization (RBAC), and Accountability.'
    },
    {
      selector: '.mg-ticket',
      prefer: 'left',
      title: 'ACCESS CONTROL EXAMPLE',
      text: 'Decide if the scenario is claiming an ID, proving identity, enforcing role access, or logging actions.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'TAP THE IAM PILLAR',
      text: 'Choose [ID], [AUTHN], [AUTHZ], or [ACCT] down here to complete all 4 IAM pillars!'
    }
  ],
  c101_pwd: [
    {
      selector: '.js-pwd-cv',
      prefer: 'right',
      title: 'LIVE PASSWORD VAULT',
      text: 'Watch your padlock, live password preview, and crack-time meter upgrade in real time as you enable protections.'
    },
    {
      selector: '.js-pwd-builder',
      prefer: 'left',
      title: 'BUILD YOUR OWN PASSPHRASE',
      text: 'Type a strong 12+ character passphrase with uppercase, numbers, and symbols. Watch each requirement tick off live!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'LOCK YOUR ACCOUNT',
      text: 'Once your dorm account is hardened, tap LOCK DORM ACCOUNT down here to verify and continue!'
    }
  ],
  c101_priv: [
    {
      selector: '.js-priv-cv',
      prefer: 'right',
      title: 'GUEST PASS VS. MASTER KEY',
      text: 'Least Privilege means giving Standard access for daily work and Admin Master Keys only when truly needed.'
    },
    {
      selector: '.mg-ticket',
      prefer: 'left',
      title: 'CAMPUS ACCESS REQUEST',
      text: 'Read who is requesting access and what task they need to perform.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'ASSIGN PERMISSION LEVEL',
      text: 'Tap STANDARD USER or ADMIN down here to approve the safest level of access for all 4 roles.'
    }
  ],
  c101_cia: [
    {
      selector: '.js-cia-cv',
      prefer: 'right',
      title: 'THE 3 CIA SHIELDS',
      text: 'C = Keep secrets private, I = Stop tampering/edits, A = Keep systems online and backed up.'
    },
    {
      selector: '.mg-ticket',
      prefer: 'left',
      title: 'REAL-WORLD SCENARIO',
      text: 'Read this campus example and decide which of the 3 shields it protects.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'TAP THE MATCHING SHIELD',
      text: 'Pick [C] Confidential, [I] Integrity, or [A] Availability down here to sort all 6 scenarios!'
    }
  ],
  c101_scams: [
    {
      selector: '.js-scam-cv',
      prefer: 'right',
      title: 'INCOMING ALERT PREVIEW',
      text: 'Check the channel, sender address, and Wi-Fi or portal details carefully for red flags.'
    },
    {
      selector: '.mg-ticket',
      prefer: 'left',
      title: 'MESSAGE & WI-FI DETAILS',
      text: 'Inspect urgency claims, misspelled domains, MFA code requests, or open public Wi-Fi warnings.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'CHOOSE YOUR VERDICT',
      text: 'Tap SAFE / LEGITIMATE or SCAM / UNSAFE WI-FI down here to clear all 6 alerts!'
    }
  ],
  c101_net: [
    {
      selector: '.js-street-cv',
      prefer: 'right',
      title: 'INTERNET STREET MAP',
      text: 'All 7 networking landmarks light up green as you match IP, MAC, DNS, HTTPS, Private LAN IPs, TCP/UDP, and Firewalls.'
    },
    {
      selector: '.mg-ticket',
      prefer: 'left',
      title: 'CONCEPT CLUE & ANALOGY',
      text: 'Read the clue and real-life analogy to figure out which networking building block fits.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'PICK THE BUILDING BLOCK',
      text: 'Tap the matching button down here to complete all 7 Internet fundamentals!'
    }
  ],
  c101_ports: [
    {
      selector: '.js-port-cv',
      prefer: 'right',
      title: 'NUMBERED PORT DOORS',
      text: 'Servers use numbered doors for each service! You can tap directly on any numbered steel door right here.'
    },
    {
      selector: '.mg-ticket',
      prefer: 'left',
      title: 'INCOMING NETWORK VISITOR',
      text: 'Read what kind of traffic is knocking (encrypted web, DNS lookup, SSH shell, or plain HTTP).'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'OR TAP PORT BUTTONS',
      text: 'You can also tap PORT 22, 53, 80, or 443 down here to route all 4 visitors!'
    }
  ],
  c101_malware: [
    {
      selector: '.js-mal-cv',
      prefer: 'right',
      title: 'MALWARE SANDBOX TANK',
      text: 'Each specimen is safely isolated inside glass so you can inspect how it behaves.'
    },
    {
      selector: '.mg-ticket',
      prefer: 'left',
      title: 'OBSERVED BEHAVIOR',
      text: 'Read how the threat enters or acts (disguised gift, locking files, spying, self-spreading, or waiting for a trigger).'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'CLASSIFY THE THREAT',
      text: 'Tap the matching malware type down here to seal all 5 specimens!'
    }
  ],
  c101_crypto: [
    {
      selector: '.js-box-cv',
      prefer: 'right',
      title: '3 SECRET BOXES',
      text: 'Tap directly on ENCODING (no key), HASHING (one-way fingerprint), or ENCRYPTION (secret key) right here!'
    },
    {
      selector: '.mg-ticket',
      prefer: 'left',
      title: 'SAMPLE CASE',
      text: 'Read whether the data needs a secret key and whether it can be reversed back to original text.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'OR TAP BOX BUTTONS',
      text: 'Tap the matching button down here to clear all 4 cases and earn your Freshman Rookie Pass!'
    }
  ],

  // --- ACT 2: CHAPTER 1 (DEPT 1: ORIENTATION HALL) ---
  dept1_intro: [
    {
      selector: '.js-roster-grid',
      prefer: 'bottom',
      title: 'COMPARE VERIFIED ROSTER',
      text: 'Compare official Campus Roster accounts against today\'s new entries. Tap the suspicious unverified account to flag it!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'START LIVE LOG CHUTE',
      text: 'Once you flag the rogue account, tap LAUNCH FALLING LOG SORTER down here to begin sorting!'
    }
  ],
  dept1_triage: [
    {
      selector: '.js-sorter-canvas',
      prefer: 'bottom',
      title: 'FALLING SECURITY LOGS',
      text: 'Read each falling Event ID and account name! Tap the left or right half of the mailroom to steer it into a chute.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'STEER & DROP CONTROLS',
      text: 'Steer normal logins LEFT (APPROVE), rogue accounts RIGHT (QUARANTINE), and tap DROP to send it fast!'
    },
    {
      selector: '.term-hearts',
      prefer: 'bottom',
      title: 'ACCURACY HEARTS & HINT',
      text: 'Watch your 3 Hearts! If you ever drop to 1 Heart, the HINT button right beside them unlocks a concept clue.'
    }
  ],
  dept1_switchboard: [
    {
      selector: '.js-rack-canvas',
      prefer: 'right',
      title: 'LIVE SERVER BLADE RACK',
      text: 'Each server blade updates live as you adjust account status, admin privileges, and the onboarding password padlock.'
    },
    {
      selector: '.mg-split-ctrl',
      prefer: 'left',
      title: 'ACCOUNT & PASSWORD SWITCHES',
      text: 'Tap ACTIVE, ADMIN, and DEFAULT buttons to enforce Least Privilege without disabling real users.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'APPLY & VERIFY AUDIT',
      text: 'When every switch matches campus security policy, tap APPLY SWITCHBOARD down here!'
    }
  ],

  // --- ACT 2: CHAPTER 2 (DEPT 2: CAFE & LINUX LAB) ---
  dept2_kiosk: [
    {
      selector: '.mg-subtabs',
      prefer: 'bottom',
      title: 'BROWSER & HTML SOURCE TABS',
      text: 'Switch between BROWSER VIEW and HTML SOURCE to uncover all 3 hidden phishing traps.'
    },
    {
      selector: '.mg-scan-area',
      prefer: 'top',
      title: 'TAP SUSPICIOUS EVIDENCE',
      text: 'Tap directly on the fake URL bar or dangerous HTML tags! Avoid tapping normal harmless lines.'
    }
  ],
  dept2_runner: [
    {
      selector: '.js-runner-canvas',
      prefer: 'bottom',
      title: '3-LANE PACKET HIGHWAY',
      text: 'Steer your drone across 3 lanes (tap any lane directly!) to collect 4 GREEN safe packets and dodge RED hooks!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'MOVE UP / DOWN CONTROLS',
      text: 'Tap MOVE UP or MOVE DOWN down here (or use Arrow keys) to dodge phishing hooks in time!'
    }
  ],
  dept2_cli: [
    {
      selector: '.mg-split-vis',
      prefer: 'right',
      title: 'LINUX GOALS & LIVE CONSOLE',
      text: 'Complete the 4 safe inspection goals listed at the top (including grep auth.log) and read command outputs right below.'
    },
    {
      selector: '.mg-split-ctrl',
      prefer: 'left',
      title: 'COMMAND TOKEN BUILDER',
      text: 'Tap green words below (or type) to build a Linux command, then tap RUN! Use CLR/DEL anytime (never run rm!).'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'UNLOCK PERMISSION VAULT',
      text: 'Once all 4 Linux clues turn green, tap here to open the 9-Bit chmod Permission Vault!'
    }
  ],
  dept2_vault: [
    {
      selector: '.js-vault-canvas',
      prefer: 'right',
      title: 'LIVE OCTAL VAULT DOOR',
      text: 'Watch the 3 octal tumbler digits and sliding steel locking bolts update live as you harden kiosk.conf.'
    },
    {
      selector: '.mg-vault-grid',
      prefer: 'left',
      title: '9-BIT rwx PERMISSION SWITCHES',
      text: 'Tap R (+4), W (+2), and X (+1) for Owner, Group, and Others to remove unsafe write and execute access.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'LOCK THE VAULT',
      text: 'When your octal code is safe for a text config file, tap APPLY chmod down here!'
    }
  ],

  // --- ACT 2: CHAPTER 3 (DEPT 3: ARCADE & MERCH WING) ---
  dept3_enum: [
    {
      selector: '.js-routes',
      prefer: 'bottom',
      title: 'WEB ROUTE EXPLORER',
      text: 'Tap GET /robots.txt up here first to inspect public crawler rules and uncover hidden staging routes.'
    },
    {
      selector: '.mg-route-pane',
      prefer: 'top',
      title: 'INSPECT RESPONSE & IDOR',
      text: 'Tap any leaked route line inside /robots.txt, then test cadet_id values to capture an IDOR leak!'
    }
  ],
  dept3_defense: [
    {
      selector: '.mg-guards-grid',
      prefer: 'bottom',
      title: 'PICK ALL 3 SERVER DEFENSES',
      text: 'Choose the safe option on each row (Staging Route, API Ownership, and Redeem Lock). Launch unlocks once all 3 rows are picked!'
    },
    {
      selector: '.js-race-canvas',
      prefer: 'top',
      title: '5-PACKET BURST ARENA',
      text: 'During the burst test, wait for GREEN Legit #1 to cross the gold gate first, then slam the lock before Red #2-#5 arrive!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'VERIFY, LAUNCH & SLAM LOCK',
      text: 'Tap VERIFY & LAUNCH once all 3 defenses are chosen, then tap SLAM BLAST DOOR right after Legit #1 passes!'
    }
  ],

  // --- ACT 2: CHAPTER 4 (DEPT 4: AI & ROBOTICS STUDIO) ---
  dept4_uv: [
    {
      selector: '.js-uv-canvas',
      prefer: 'bottom',
      title: 'UV FLASHLIGHT SCANNER',
      text: 'Drag your finger or mouse slowly across blank areas of project_notes.txt to reveal invisible white-on-white injections!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'TAG EXPOSED INJECTIONS',
      text: 'When hidden text glows under your UV beam, tap directly on it (or tap this glowing button) until you find all 3!'
    }
  ],
  dept4_firewall: [
    {
      selector: '.js-ai-canvas',
      prefer: 'right',
      title: 'A.D.A. PROMPT FIREWALL',
      text: 'Watch incoming chat bubbles and document scrolls flying toward A.D.A.\'s AI Core.'
    },
    {
      selector: '.mg-ticket',
      prefer: 'left',
      title: 'INSPECT INCOMING PROMPT',
      text: 'Read the text carefully to spot Direct or Indirect Prompt Injections versus harmless study questions.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'QUARANTINE OR ALLOW',
      text: 'Fire the QUARANTINE laser at prompt attacks and ALLOW genuine student messages safely through!'
    }
  ],
  dept4_guardrails: [
    {
      selector: '.js-guard-list',
      prefer: 'bottom',
      title: 'AI GUARDRAIL STEPPERS',
      text: 'Tap the < and > arrow buttons on each of the 3 rows to choose secure AI policies for Secrets, Files, and Tools.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'RUN RED-TEAM TEST',
      text: 'Once all 3 guardrails are configured, tap RUN RED-TEAM TEST down here to verify and restore A.D.A.!'
    }
  ],

  // --- ACT 2: CHAPTER 5 (DEPT 5: FORENSICS & SIGNALS TOWER) ---
  dept5_hex: [
    {
      selector: '.js-png-canvas',
      prefer: 'right',
      title: 'CORRUPTED IMAGE PREVIEW',
      text: 'showcase_banner.png is scrambled because its first 2 file signature bytes were overwritten!'
    },
    {
      selector: '.mg-split-ctrl',
      prefer: 'left',
      title: 'CYCLE MAGIC HEX BYTES',
      text: 'Tap the 2 pulsing hex buttons to cycle values until they match a valid PNG header signature.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'LOCK & REPAIR HEADER',
      text: 'Tap LOCK PNG MAGIC BYTES down here to repair the file and snap the Showcase Banner back into focus!'
    }
  ],
  dept5_polyglot: [
    {
      selector: '.js-xray-canvas',
      prefer: 'bottom',
      title: 'X-RAY FILE CUTAWAY',
      text: 'Inspect all 3 compartments inside the PNG! Remember where normal image viewers stop reading, and tap a section to carve it.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'OR TAP COMPARTMENT BUTTONS',
      text: 'You can also tap the matching hex offset button down here to run Binwalk on that section!'
    }
  ],
  dept5_dns: [
    {
      selector: '.js-dns-canvas',
      prefer: 'bottom',
      title: 'SATELLITE DNS RADAR',
      text: 'Move the gold capture box across 3 protocol lanes (or tap any lane directly). Wait for suspicious DNS packets to enter the gold box!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'MOVE & CAPTURE IN ZONE',
      text: 'When a packet enters the gold box, the middle button lights up! Capture all 4 tunnel chunks while ignoring normal traffic.'
    }
  ],
  dept5_chef: [
    {
      selector: '.mg-chef-grid',
      prefer: 'bottom',
      title: 'CAPTURED DNS PAYLOAD',
      text: 'Inspect the encoded string on the left (notice its trailing padding and that zero secret key was needed!).'
    },
    {
      selector: '.js-dec-opts',
      prefer: 'top',
      title: 'BAKE A CYBERCHEF RECIPE',
      text: 'Tap BAKE on the right decoding operation to turn the payload into readable plaintext!'
    }
  ],

  // --- ACT 2: CHAPTER 6 FINALE (DEPT 6: SOC COMMAND) ---
  dept6_siem: [
    {
      selector: '.js-siem-cv',
      prefer: 'right',
      title: 'SOC TELEMETRY RADAR',
      text: 'Track incoming campus alerts through the SOC queue across all 4 incidents.'
    },
    {
      selector: '.mg-ticket',
      prefer: 'left',
      title: 'ALERT HOST, TIME & DETAIL',
      text: 'Check whether the activity matches an approved ticket/backup or shows unapproved Phantom Packet signatures.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'CLOSE OR ESCALATE',
      text: 'Tap CLOSE (BENIGN) for harmless noise and ESCALATE (TRUE LEAD) for the real attack!'
    }
  ],
  dept6_board: [
    {
      selector: '.js-board-cv',
      prefer: 'bottom',
      title: 'EVIDENCE CORRELATION BOARD',
      text: 'Tap any card on the left OR right first, then tap its matching record across the board that shares the same MAC, Time, or User-Agent.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'STEP-BY-STEP CORRELATION',
      text: 'Link all 3 shared evidence pairs (MAC, Study Annex Time, and User-Agent) to unlock the Final SOC Report!'
    }
  ],
  dept6_report: [
    {
      selector: '.js-rep-list',
      prefer: 'bottom',
      title: 'EVIDENCE ATTRIBUTION STEPPERS',
      text: 'Tap < and > on each row to select the True Lead, verified leader, and proper SOC response based strictly on your linked evidence.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'UNMASK PHANTOM PACKET',
      text: 'Tap SUBMIT FINAL SOC REPORT down here to earn your 6th Seal and trigger the finale reveal!'
    }
  ],

  // --- METRO ARCHIVES COZY SQL HELPER QUESTS (PREREQUISITE SQL 101 + 3 ERRANDS) ---
  sql_101_select: [
    {
      selector: '.sql-goal-box',
      prefer: 'bottom',
      title: 'LIBRARY HELPER GOAL',
      text: 'Read Archivist Iris\'s request here. Tap SCHEMA in the top right anytime to inspect table and column names!'
    },
    {
      selector: '.sql-editor-box',
      prefer: 'bottom',
      title: 'TAP CHIPS OR TYPE SQL',
      text: 'Tap SQL chips to assemble your query cleanly with zero mobile keyboard clutter, or tap TYPE SQL to write by hand!'
    },
    {
      selector: '.sql-result-box',
      prefer: 'top',
      title: 'LIVE DATABASE RESULTS',
      text: 'Tap RUN QUERY to see real library rows appear right here. Exploring queries never costs a heart!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'RUN & VERIFY CONTROLS',
      text: 'Use CLEAR to reset, RUN QUERY to preview results, and VERIFY STAGE when your output matches Iris\'s request!'
    }
  ],
  sql_101_where: [
    {
      selector: '.sql-goal-box',
      prefer: 'bottom',
      title: 'FILTER WITH WHERE & AND',
      text: 'Combine two filters using WHERE ... AND ... so only matching Cyber books that are available appear!'
    },
    {
      selector: '.sql-editor-box',
      prefer: 'bottom',
      title: 'TEXT QUOTES IN CHIPS',
      text: 'Notice text values like \'Cyber\' and \'YES\' use single quotes. Tap UNDO if you want to remove the last chip!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'PREVIEW THEN VERIFY',
      text: 'Tap RUN QUERY to confirm exactly 3 open Cyber books appear, then tap VERIFY STAGE!'
    }
  ],
  sql_101_order: [
    {
      selector: '.sql-goal-box',
      prefer: 'bottom',
      title: 'SORT & PICK THE #1 BOOK',
      text: 'Use ORDER BY with DESC (highest first) and LIMIT 1 to spotlight the single top-rated book!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'COMPLETE SQL 101',
      text: 'Run your sorted query and tap VERIFY & FINISH to earn your SQL Basics Guide Card and unlock Errand #1!'
    }
  ],
  sql_quest_store: [
    {
      selector: '.sql-goal-box',
      prefer: 'bottom',
      title: 'BYTE MART RESTOCK ERRAND',
      text: 'Query store_inventory for low-stock Drinks (< 5), then inspect the suppliers table to find who delivers it!'
    },
    {
      selector: '.sql-editor-box',
      prefer: 'bottom',
      title: 'EXPLORE FREELY',
      text: 'Run as many queries as you want across both tables (tap SCHEMA to see all column names). Exploring never costs a heart!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'SEND THE RESTOCK ORDER',
      text: 'Once you know the drink and supplier from your SQL results, tap SUBMIT REPORT down here!'
    }
  ],
  sql_quest_post: [
    {
      selector: '.sql-goal-box',
      prefer: 'bottom',
      title: 'POST OFFICE JOIN (TEMPLATE)',
      text: 'Tap chips below to fill the 5 blanks in this guided INNER JOIN query, then tap RUN QUERY!'
    },
    {
      selector: '.sql-result-box',
      prefer: 'top',
      title: 'INSPECT JOINED ROWS',
      text: 'Your joined table shows both the parcel item and the student\'s dorm_room side by side!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'SEND PICKUP SLIP',
      text: 'Once you find the owner and dorm room, tap SEND PICKUP SLIP down here to complete Post Office #1!'
    }
  ],
  sql_post_route_load: [
    {
      selector: '.sql-goal-box',
      prefer: 'bottom',
      title: 'HARBOR EXPRESS VAN WEIGHTS',
      text: 'Fill in the template blanks to sum weight_kg per Harbor zone using GROUP BY zone and sort DESC!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'VERIFY VAN LOAD',
      text: 'Tap RUN QUERY to check all 4 coastal zone totals, then tap VERIFY VAN LOAD to advance!'
    }
  ],
  sql_post_route_box: [
    {
      selector: '.sql-goal-box',
      prefer: 'bottom',
      title: 'FREEFORM P.O. BOX JOIN',
      text: 'Build a JOIN query linking mail_routes and po_boxes on box_no with WHERE priority = \'URGENT\'!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'DISPATCH CARRIER BEN',
      text: 'Once your joined results reveal Box #144\'s landmark and pickup code, tap DISPATCH EXPRESS VAN!'
    }
  ],
  harbor_beacon_morse: [
    {
      selector: '.js-lh-canvas',
      prefer: 'bottom',
      title: 'WATCH THE LIGHTHOUSE BEAM',
      text: 'Watch the pulsing golden light flashes (Short = dot, Long = dash) and tap REPLAY BEAM anytime!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'DECODE THE SIGNAL',
      text: 'Match the flash rhythm to the Coastal Signal Chart and tap the matching ferry code down here!'
    }
  ],
  harbor_beacon_parity: [
    {
      selector: '.term-body',
      prefer: 'bottom',
      title: 'COUNT THE 1-BITS (EVEN PARITY)',
      text: 'Add up every 1 across Data + Parity [P]. EVEN total (0, 2, 4) = VALID; ODD total (1, 3, 5) = CORRUPTED!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'VERIFY OR REPAIR',
      text: 'Triage 3 buoy frames, then tap [P] on Harbor Point\'s main relay to flip it to EVEN parity and transmit!'
    }
  ],
  sql_quest_fair_group: [
    {
      selector: '.sql-goal-box',
      prefer: 'bottom',
      title: 'TALLY SIGNUPS WITH GROUP BY',
      text: 'Use SELECT club, COUNT(*) with GROUP BY club to count how many students signed up for each booth!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'VERIFY CLUB TALLY',
      text: 'Tap RUN QUERY to check all 4 club totals, then tap VERIFY TALLY to move to Stage 2!'
    }
  ],
  sql_quest_fair_safe: [
    {
      selector: '.sql-goal-box',
      prefer: 'bottom',
      title: 'INSPECT SEARCH LOGS WITH LIKE',
      text: 'Filter search_logs using LIKE \'%OR%\' (or rows_returned > 10) to spot the quirky input that dumped 99 rows!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'PATCH THE SEARCH BOX',
      text: 'After checking the log row, tap PATCH SEARCH BOX down here to pick the safe SQL fix and finish Errand #3!'
    }
  ],

  // --- ACT 3: PROF. VANCE'S THE CRUCIBLE (TRIAL 1: OSI & FIBER L1) ---
  act3_osi_encap: [
    {
      selector: '.js-osi-encap-cv',
      prefer: 'right',
      title: '7-FLOOR TOWER & ENCAP ONION',
      text: 'Watch the yellow elevator ride from Floor 7 (Application) down to Floor 1 (Physical) while colored shells wrap your packet!'
    },
    {
      selector: '.js-encap-opts',
      prefer: 'left',
      title: 'SNAP THE LAYER MODULE',
      text: 'Read the active floor clue above and tap the matching networking module to wrap that OSI shell!'
    }
  ],
  act3_osi_fiber: [
    {
      selector: '.js-fiber-cv',
      prefer: 'right',
      title: 'OPTICAL POWER OSCILLOSCOPE',
      text: 'Drag directly across this live fiber trace (or use the slider) to hunt for a sudden RED signal drop below -10 dBm!'
    },
    {
      selector: '.js-fiber-slider-row',
      prefer: 'left',
      title: 'FINE-TUNE THE PROBE',
      text: 'Use the slider or -5m / +5m buttons to center your scanner right inside the bend-tap dip.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'LOCK THE LAYER 1 FAULT',
      text: 'Once the scope flashes ALERT: BEND-TAP DIP, tap LOCK FIBER BEND-TAP down here!'
    }
  ],
  act3_osi_fault: [
    {
      selector: '.js-fault-cv',
      prefer: 'right',
      title: 'INTERACTIVE 7-LAYER TOWER',
      text: 'Tap directly on the failing OSI floor right here on the tower to verify root cause without blind reboots!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'OR TAP LAYER BUTTONS',
      text: 'You can also pick L1 through L7 down here to resolve all 5 campus outage & Act 2 artifact tickets!'
    }
  ],

  // --- ACT 3: TRIAL 2 (FIREWALL GATEKEEPER) ---
  act3_fw_conveyor: [
    {
      selector: '.js-fw-belt-cv',
      prefer: 'right',
      title: 'LIVE CONVEYOR FIREWALL (#44)',
      text: 'Watch incoming packet capsules roll into the golden Scan Gate! You can tap the 3 glowing chutes directly or use the buttons below.'
    },
    {
      selector: '.mg-ticket',
      prefer: 'left',
      title: 'PACKET BADGE & POLICY KEY',
      text: 'Match the packet\'s port and state against the 3-line Policy Key: CAMPUS LAN, DMZ SANDBOX, or DROP SHIELD!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'ROUTE EACH PACKET',
      text: 'Tap ALLOW CAMPUS, ROUTE DMZ, or DROP SHIELD down here to sort all 7 packets (L3/L4, L5 PAT, DMZ & L7 WAF) cleanly!'
    }
  ],
  act3_fw_order: [
    {
      selector: '.js-fw-laser-cv',
      prefer: 'right',
      title: 'FIRST-MATCH LASER SCANNER',
      text: 'Watch the test laser scan strictly from Rule #1 down to #4 and stop at the VERY FIRST matching rule!'
    },
    {
      selector: '.js-rule-rack',
      prefer: 'left',
      title: 'DRAG & DROP TO REORDER',
      text: 'Drag any rule row up or down (or tap two rows to swap) so specific DENY sits ABOVE broad ALLOW, with DEFAULT DENY at #4!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'FIRE TEST LASER',
      text: 'Once your clipboard is ordered cleanly, tap FIRE TEST LASER down here to test First-Match!'
    }
  ],
  act3_fw_hockey: [
    {
      selector: '.js-hockey-cv',
      prefer: 'bottom',
      title: 'AIR HOCKEY FILTER (#108)',
      text: 'Drag directly across the rink to slide your Cyan Shield! Deflect RED probes (:22/:23/SYN) and let GREEN HTTPS/Replies score into the Campus Goal!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'OR USE LEFT / RIGHT BUTTONS',
      text: 'You can also hold MOVE LEFT or MOVE RIGHT down here (or arrow keys) to steer your firewall paddle!'
    }
  ],

  // --- ACT 3: TRIAL 3 (ENCRYPTION & PADLOCK VAULT) ---
  act3_crypto_wheel: [
    {
      selector: '.js-caesar-cv',
      prefer: 'right',
      title: 'ROTATING CAESAR WHEEL (#84)',
      text: 'Watch the inner blue alphabet ring spin and the decrypted text morph in real time as you change the shift!'
    },
    {
      selector: '.js-caesar-ctrl',
      prefer: 'left',
      title: 'DIAL THE SHIFT KEY',
      text: 'Drag the slider or tap -1 / +1 until clear English campus words turn green!'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'LOCK PLAINTEXT',
      text: 'Once readable English appears, tap LOCK PLAINTEXT down here to advance to XOR!'
    }
  ],
  act3_crypto_xor: [
    {
      selector: '.js-xor-cv',
      prefer: 'right',
      title: 'LIVE XOR BYTE DECODER (#87)',
      text: 'Every hex byte is XORed live with your chosen key (CIPHER ^ KEY = ASCII) right here!'
    },
    {
      selector: '.js-xor-keys',
      prefer: 'left',
      title: 'TEST HEX KEY CHIPS',
      text: 'Tap each hex key chip freely (previewing never costs a heart!) until a clean 6-letter English word turns green.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'LOCK XOR KEY',
      text: 'Tap LOCK XOR KEY down here once you crack the readable ASCII word!'
    }
  ],
  act3_crypto_padlock: [
    {
      selector: '.js-padlock-cv',
      prefer: 'right',
      title: 'LIVE WI-FI SPY WIRE',
      text: 'Watch your locked box travel across the wire right past the Wi-Fi spy toward Prof. Vance\'s desk!'
    },
    {
      selector: '.js-pad-opts',
      prefer: 'left',
      title: 'CHOOSE YOUR KEY STRATEGY',
      text: 'Public Keys lock, Private Keys unlock, Hybrid TLS swaps AES safely, and CA Certificates prove server identity!'
    }
  ],
  act3_crypto_bench: [
    {
      selector: '.js-bench-cv',
      prefer: 'right',
      title: 'CRYPTO SECURITY BENCH',
      text: 'Each tool bay lists its exact role! Tap the matching bay directly on the canvas to solve all 4 campus cases.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'OR TAP TOOL BUTTONS',
      text: 'You can also pick Salted Hash, Symmetric AES, Asymmetric Pub, or Digital Sign down here!'
    }
  ],

  // --- PHASE 2 PILOT: REUSABLE CYBERSECURITY SIDE QUESTS ---
  side_cafe_extension_lens: [
    {
      selector: '.js-ic-cv',
      prefer: 'right',
      title: 'EXTENSION MANIFEST PREVIEW',
      text: 'Check the add-on badge, requested permissions, host scope, and outbound network telemetry right here.'
    },
    {
      selector: '.mg-ticket',
      prefer: 'left',
      title: 'AUDIT PERMISSION SCOPE',
      text: 'Compare what the extension claims to do against what it asks for (cookies, <all_urls>, clipboardRead, or scripting).'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'KEEP OR REMOVE ADD-ON',
      text: 'Tap SAFE / KEEP or MALICIOUS / REMOVE (or press 1 / 2) to audit all 5 extensions!'
    }
  ],
  side_harbor_fido2_check: [
    {
      selector: '.js-ic-cv',
      prefer: 'right',
      title: 'FIDO2 KEY & ORIGIN VERIFIER',
      text: 'Inspect the HTTPS scheme, exact domain, and RP ID binding check between the portal and your hardware passkey.'
    },
    {
      selector: '.mg-ticket',
      prefer: 'left',
      title: 'CHECK FOR PHISH OR DOWNGRADE',
      text: 'Watch for HTTP, "rn" typosquats, AiTM proxy domains, or urgent prompts asking to skip your key for an SMS code.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'ALLOW OR BLOCK SIGN-IN',
      text: 'Tap TAP KEY (ALLOW) or BLOCK (or press 1 / 2) to clear all 5 coastal kiosk checks!'
    }
  ],
  side_inspector_card: [
    {
      selector: '.js-ic-cv',
      prefer: 'right',
      title: 'CASE EVIDENCE MONITOR',
      text: 'Inspect the structured artifact readout here alongside the ticket details.'
    },
    {
      selector: '.mg-ticket',
      prefer: 'left',
      title: 'READ THE SECURITY DETAILS',
      text: 'Compare headers, roles, risk signals, or policy rules carefully before deciding.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'PICK YOUR VERDICT',
      text: 'Tap the matching verdict button (or press 1 / 2 / 3) to clear every case!'
    }
  ],
  side_cipher_lab: [
    {
      selector: '.js-cl-cv',
      prefer: 'right',
      title: 'LIVE CIPHER & LOGIC BENCH',
      text: 'Watch Atbash mirrors, recipe previews, token comparisons, or cart payloads update live right here.'
    },
    {
      selector: '.mg-ticket',
      prefer: 'left',
      title: 'PREVIEW OR ANALYZE',
      text: 'Use free preview toggles/chips inside the ticket when available, then confirm the best answer.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'LOCK YOUR ANSWER',
      text: 'Tap the matching button down here (or press 1 / 2 / 3 / Enter) to finish each round!'
    }
  ],
  side_meter_tuner: [
    {
      selector: '.js-mt-cv',
      prefer: 'right',
      title: 'LIVE METER & GATEWAY SCOPE',
      text: 'Watch optical dBm power, NAT/PAT routes, or policy deterrence target zones update live.'
    },
    {
      selector: '.mg-ticket',
      prefer: 'left',
      title: 'TUNE SLIDERS OR READ FLOW',
      text: 'Slide controls to hit red dips or green target zones cleanly before locking.'
    },
    {
      selector: '.term-footer-slot',
      prefer: 'top',
      title: 'VERIFY & LOCK',
      text: 'Tap LOCK / VERIFY (or press 1 / 2 / 3 on NAT/PAT rounds) to complete every check!'
    }
  ]
};
