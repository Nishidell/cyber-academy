// Incremental Story Quest Manager for Chapters 1, 2, & 3
// Keeps progression linear and guided so players follow the story step by step

// Temporary testing toggles: allow direct exploration of South Plaza & 1-tap Chapter Quick-Jump in Settings.
// Flip both back to false when locking final linear chapter progression for release.
export const FREE_ACCESS_SOUTH_PLAZA = true;
export const ENABLE_QA_QUICK_JUMP = true;

export function getActiveQuest(flags = {}, earnedSeals = []) {
  const hasIdentitySeal = earnedSeals.includes('identity_seal');
  const hasShellSeal = earnedSeals.includes('shell_seal');
  const hasWebSeal = earnedSeals.includes('web_seal');
  const hasGuardrailSeal = earnedSeals.includes('guardrail_seal');
  const hasForensicsSeal = earnedSeals.includes('forensics_seal');
  const hasSocSeal = earnedSeals.includes('soc_seal');

  // --- PROLOGUE & CHAPTER 1: DEPT 1 (ORIENTATION HALL) ---
  if (!flags.readRejectionText) {
    return {
      id: 'q1_check_phone',
      title: 'Check buzzing Desk PC',
      detail: 'Your phone is buzzing on your dorm desk. Walk up to Desk PC and press A / E.',
      targetsByMap: {
        dorm_room: 'desk_pc',
        dorm_hallway: 'door_to_mc_room',
        campus_quad: 'door_to_dorm',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_quad',
        arcade_merch_wing: 'door_to_south'
      }
    };
  }

  if (!flags.metDeanVera) {
    return {
      id: 'q2_meet_dean',
      title: 'Meet Dean Vera in Quad',
      detail: 'Exit your Dorm into the Campus Quad and check in with Dean Vera in the central courtyard.',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'npc_dean_vera',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_quad',
        arcade_merch_wing: 'door_to_south'
      }
    };
  }

  // --- ACT 1: FRESHMAN BOOTCAMP (CYBER 101 BEGINNER FUNDAMENTALS - 4 STATIONS!) ---
  const bootcampDone = Boolean(
    flags.skippedBootcamp ||
      (flags.cleared101A && flags.cleared101B && flags.cleared101C && flags.cleared101D) ||
      earnedSeals.length > 0
  );

  if (!bootcampDone) {
    if (!flags.cleared101A) {
      return {
        id: 'q2b_101a_access',
        title: 'Act 1 (1/4): Dorm 101-A',
        detail:
          'Freshman Bootcamp! Open your Dorm Desk PC to master Strong Passwords, MFA, & Least Privilege.',
        targetsByMap: {
          dorm_room: 'desk_pc',
          dorm_hallway: 'door_to_mc_room',
          campus_quad: 'door_to_dorm',
          orientation_hall: 'door_to_quad',
          academic_2f: 'stairs_to_1f',
          academic_3f: 'stairs_to_2f',
          cafe_linux_lab: 'door_to_quad',
          cafe_2f: 'stairs_to_cafe_1f',
          south_campus: 'door_to_quad',
          arcade_merch_wing: 'door_to_south',
          ai_robotics_studio: 'door_to_south',
          ai_studio_2f: 'stairs_to_ai_1f',
          forensics_tower: 'door_to_south',
          forensics_2f: 'stairs_to_for_1f',
          soc_command: 'door_to_south',
          soc_2f: 'stairs_to_soc_1f'
        }
      };
    }

    if (!flags.cleared101B) {
      return {
        id: 'q2c_101b_threats',
        title: 'Act 1 (2/4): 2F Study 101-B',
        detail:
          'Enter Academic Hall 1F -> go upstairs to 2F (Stairs or Elevator) -> open the Study Desk for Cyber 101-B!',
        targetsByMap: {
          dorm_room: 'door_to_hallway',
          dorm_hallway: 'door_to_quad',
          campus_quad: 'door_to_dept1',
          orientation_hall: 'stairs_to_2f',
          academic_2f: 'study_desk_2f',
          academic_3f: 'stairs_to_2f',
          cafe_linux_lab: 'door_to_quad',
          cafe_2f: 'stairs_to_cafe_1f',
          south_campus: 'door_to_quad',
          arcade_merch_wing: 'door_to_south',
          ai_robotics_studio: 'door_to_south',
          ai_studio_2f: 'stairs_to_ai_1f',
          forensics_tower: 'door_to_south',
          forensics_2f: 'stairs_to_for_1f',
          soc_command: 'door_to_south',
          soc_2f: 'stairs_to_soc_1f'
        }
      };
    }

    if (!flags.cleared101C) {
      return {
        id: 'q2d_101c_network',
        title: 'Act 1 (3/4): 2F Board 101-C',
        detail:
          'Right on Academic Hall 2F! Open the Port Whiteboard for Cyber 101-C: How the Internet Works (IP, MAC, DNS, HTTPS, & Ports)!',
        targetsByMap: {
          dorm_room: 'door_to_hallway',
          dorm_hallway: 'door_to_quad',
          campus_quad: 'door_to_dept1',
          orientation_hall: 'stairs_to_2f',
          academic_2f: 'office_whiteboard',
          academic_3f: 'stairs_to_2f',
          cafe_linux_lab: 'door_to_quad',
          cafe_2f: 'stairs_to_cafe_1f',
          south_campus: 'door_to_quad',
          arcade_merch_wing: 'door_to_south',
          ai_robotics_studio: 'door_to_south',
          ai_studio_2f: 'stairs_to_ai_1f',
          forensics_tower: 'door_to_south',
          forensics_2f: 'stairs_to_for_1f',
          soc_command: 'door_to_south',
          soc_2f: 'stairs_to_soc_1f'
        }
      };
    }

    if (!flags.cleared101D) {
      return {
        id: 'q2e_101d_malware',
        title: 'Act 1 (4/4): 3F Radar 101-D',
        detail:
          'Head up to Academic Hall 3F (Stairs or Elevator) and use the Campus Radar Console for Cyber 101-D: Malware Zoo & 3-Box Decoder!',
        targetsByMap: {
          dorm_room: 'door_to_hallway',
          dorm_hallway: 'door_to_quad',
          campus_quad: 'door_to_dept1',
          orientation_hall: 'stairs_to_2f',
          academic_2f: 'stairs_to_3f',
          academic_3f: 'campus_radar_3f',
          cafe_linux_lab: 'door_to_quad',
          cafe_2f: 'stairs_to_cafe_1f',
          south_campus: 'door_to_quad',
          arcade_merch_wing: 'door_to_south',
          ai_robotics_studio: 'door_to_south',
          ai_studio_2f: 'stairs_to_ai_1f',
          forensics_tower: 'door_to_south',
          forensics_2f: 'stairs_to_for_1f',
          soc_command: 'door_to_south',
          soc_2f: 'stairs_to_soc_1f'
        }
      };
    }
  }

  // --- ACT 2: THE BADGE TRIAL (CHAPTER 1: DEPT 1 ORIENTATION HALL) ---
  const clueCount =
    (flags.inspectedOsintBoard ? 1 : 0) + (flags.inspectedRosterBook ? 1 : 0);

  if (!hasIdentitySeal && clueCount < 2) {
    const nextClue = !flags.inspectedOsintBoard ? 'osint_board' : 'checkin_desk';
    return {
      id: 'q3_gather_clues',
      title: `Gather Orientation clues (${clueCount}/2)`,
      detail:
        'Enter Dept 1: Orientation Hall and inspect both the Notice Board and Roster Book for OSINT clues.',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'door_to_dept1',
        orientation_hall: nextClue,
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_quad',
        arcade_merch_wing: 'door_to_south'
      }
    };
  }

  if (!hasIdentitySeal) {
    return {
      id: 'q4_audit_terminal',
      title: 'Audit Event Terminal (4720)',
      detail:
        'Use the center Event Terminal in Orientation Hall to filter logs and earn the Identity Seal.',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'door_to_dept1',
        orientation_hall: 'admin_terminal',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_quad',
        arcade_merch_wing: 'door_to_south'
      }
    };
  }

  if (!flags.reportedDept1Complete) {
    return {
      id: 'q5_report_dean',
      title: 'Report to Dean Vera',
      detail: 'Return to the Campus Quad and show Dean Vera your newly earned Identity Seal!',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'npc_dean_vera',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_quad',
        arcade_merch_wing: 'door_to_south'
      }
    };
  }

  // --- CHAPTER 2: DEPT 2 (CAMPUS CAFE & LINUX LAB) ---
  if (!flags.talkedKaiCafe && !hasShellSeal) {
    return {
      id: 'q6_enter_dept2',
      title: 'Check on Kai in Dept 2',
      detail:
        'Dean Vera cleared you for Chapter 2! Enter Dept 2: Cafe & Linux Lab (East Wing) and talk to Kai.',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'door_to_dept2',
        orientation_hall: 'door_to_quad',
        cafe_linux_lab: 'npc_kai_cafe',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_quad',
        arcade_merch_wing: 'door_to_south'
      }
    };
  }

  if (!flags.inspectedCafePhishing && !hasShellSeal) {
    return {
      id: 'q7_inspect_kiosk',
      title: 'Inspect Fake Cafe Kiosk',
      detail:
        'Check the Cafe Kiosk PC browser URL and HTML Page Source to expose the phishing trap and find the Linux path.',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'door_to_dept2',
        orientation_hall: 'door_to_quad',
        cafe_linux_lab: 'cafe_kiosk_pc',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_quad',
        arcade_merch_wing: 'door_to_south'
      }
    };
  }

  if (!hasShellSeal) {
    return {
      id: 'q8_linux_cli',
      title: 'Fix Kiosk in Linux CLI',
      detail:
        'Use the green Linux Lab Terminal (ls -la, cat, grep, chmod) to secure /opt/cafe-kiosk and earn the Shell Seal.',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'door_to_dept2',
        orientation_hall: 'door_to_quad',
        cafe_linux_lab: 'linux_lab_terminal',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_quad',
        arcade_merch_wing: 'door_to_south'
      }
    };
  }

  if (!flags.reportedDept2Complete) {
    return {
      id: 'q9_report_dean_ch2',
      title: 'Report Shell Seal to Dean',
      detail: 'Return to the Campus Quad and report your Chapter 2 Linux audit to Dean Vera!',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'npc_dean_vera',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_quad',
        arcade_merch_wing: 'door_to_south'
      }
    };
  }

  // --- CHAPTER 3: SOUTH CAMPUS PLAZA & DEPT 3 (ARCADE & MERCH WING) ---
  if (!flags.talkedMentorLeo && !hasWebSeal) {
    return {
      id: 'q10_go_south_plaza',
      title: 'Head to South Plaza (Dept 3)',
      detail:
        'Walk through the South Gate at the bottom of Main Quad into South Plaza, enter Dept 3: Arcade & Merch Wing, and meet Mentor Leo!',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'south_gate',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        south_campus: 'door_to_dept3',
        arcade_merch_wing: 'npc_mentor_leo'
      }
    };
  }

  if (!flags.inspectedMerchBoard && !hasWebSeal) {
    return {
      id: 'q11_inspect_arcade_clues',
      title: 'Check Arcade Prize Rules',
      detail:
        'Inspect the Prize Rules & Leaderboard on the north wall of Arcade & Merch Wing to verify voucher limits.',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'south_gate',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        south_campus: 'door_to_dept3',
        arcade_merch_wing: 'arcade_leaderboard'
      }
    };
  }

  if (!hasWebSeal) {
    return {
      id: 'q12_audit_web_kiosk',
      title: 'Audit Merch Web Kiosk',
      detail:
        'Use the Merch Kiosk monitor to inspect /robots.txt, catch the IDOR parameter bug, spot the 5-hit race condition, and earn the Web Seal!',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'south_gate',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        south_campus: 'door_to_dept3',
        arcade_merch_wing: 'merch_web_terminal'
      }
    };
  }

  if (!flags.reportedDept3Complete) {
    return {
      id: 'q13_report_leo_ch3',
      title: 'Report Web Seal to Mentor Leo',
      detail:
        'You earned the Web Seal! Talk to Mentor Leo inside Arcade & Merch Wing to log your Chapter 3 completion.',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'south_gate',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        south_campus: 'door_to_dept3',
        arcade_merch_wing: 'npc_mentor_leo'
      }
    };
  }

  // --- CHAPTER 4: DEPT 4 (AI & ROBOTICS STUDIO - GUARDRAIL SEAL) ---
  if (!flags.talkedDrSolisLab && !hasGuardrailSeal) {
    return {
      id: 'q14_enter_dept4',
      title: 'Meet Dr. Solis in Dept 4',
      detail:
        'Enter Dept 4: AI & Robotics Studio (NE South Plaza) and talk to Dr. Solis about pirate-speaking bot A.D.A.!',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'south_gate',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_dept4',
        arcade_merch_wing: 'door_to_south',
        ai_robotics_studio: 'npc_dr_solis_lab',
        ai_studio_2f: 'stairs_to_ai_1f'
      }
    };
  }

  const aiClueCount =
    (flags.inspectedAiPolicyBoard ? 1 : 0) + (flags.inspectedProjectNotes ? 1 : 0);

  if (!hasGuardrailSeal && aiClueCount < 2) {
    const nextAiClue = !flags.inspectedAiPolicyBoard ? 'ai_policy_board' : 'project_notes_desk';
    return {
      id: 'q15_gather_ai_clues',
      title: `Inspect AI Studio clues (${aiClueCount}/2)`,
      detail:
        'Inspect the AI Policy Board on the north wall and project_notes.txt on the researcher desk to trace the injection!',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'south_gate',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_dept4',
        arcade_merch_wing: 'door_to_south',
        ai_robotics_studio: nextAiClue,
        ai_studio_2f: 'stairs_to_ai_1f'
      }
    };
  }

  if (!hasGuardrailSeal) {
    return {
      id: 'q16_audit_ada',
      title: 'Fix A.D.A. Guardrail Console',
      detail:
        'Use the Guardrail Console beside A.D.A. to filter prompt injections, lock down 3 AI guardrails, and earn the Guardrail Seal!',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'south_gate',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_dept4',
        arcade_merch_wing: 'door_to_south',
        ai_robotics_studio: 'ai_guardrail_terminal',
        ai_studio_2f: 'stairs_to_ai_1f'
      }
    };
  }

  if (!flags.reportedDept4Complete) {
    return {
      id: 'q17_report_solis_ch4',
      title: 'Report Guardrail Seal to Solis',
      detail:
        'A.D.A. is restored! Report your Guardrail Seal to Dr. Solis inside Dept 4: AI & Robotics Studio.',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'south_gate',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_dept4',
        arcade_merch_wing: 'door_to_south',
        ai_robotics_studio: 'npc_dr_solis_lab',
        ai_studio_2f: 'stairs_to_ai_1f'
      }
    };
  }

  // --- CHAPTER 5: DEPT 5 (FORENSICS & SIGNALS TOWER - FORENSICS SEAL) ---
  if (!flags.talkedKaelTower && !hasForensicsSeal) {
    return {
      id: 'q18_enter_dept5',
      title: 'Meet Prof. Kael in Dept 5',
      detail:
        'Enter Dept 5: Forensics & Signals Tower (SW South Plaza) and talk to Prof. Kael about the corrupted banner & DNS signals!',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'south_gate',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_dept5',
        arcade_merch_wing: 'door_to_south',
        ai_robotics_studio: 'door_to_south',
        ai_studio_2f: 'stairs_to_ai_1f',
        forensics_tower: 'npc_kael_tower',
        forensics_2f: 'stairs_to_for_1f'
      }
    };
  }

  const forClueCount =
    (flags.inspectedCorruptedBanner ? 1 : 0) + (flags.inspectedPcapRack ? 1 : 0);

  if (!hasForensicsSeal && forClueCount < 2) {
    const nextForClue = !flags.inspectedCorruptedBanner
      ? 'corrupted_banner_easel'
      : 'pcap_capture_rack';
    return {
      id: 'q19_gather_for_clues',
      title: `Gather Forensics clues (${forClueCount}/2)`,
      detail:
        'Inspect showcase_banner.png on the north wall and the DNS Packet Capture Rack beside the workstation!',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'south_gate',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_dept5',
        arcade_merch_wing: 'door_to_south',
        ai_robotics_studio: 'door_to_south',
        ai_studio_2f: 'stairs_to_ai_1f',
        forensics_tower: nextForClue,
        forensics_2f: 'stairs_to_for_1f'
      }
    };
  }

  if (!hasForensicsSeal) {
    return {
      id: 'q20_audit_forensics',
      title: 'Run Forensics & DNS Console',
      detail:
        'Use the Forensics Console to repair PNG magic bytes (89 50), Binwalk carve past IEND, intercept DNS tunneling, and earn the Forensics Seal!',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'south_gate',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_dept5',
        arcade_merch_wing: 'door_to_south',
        ai_robotics_studio: 'door_to_south',
        ai_studio_2f: 'stairs_to_ai_1f',
        forensics_tower: 'forensics_terminal',
        forensics_2f: 'stairs_to_for_1f'
      }
    };
  }

  if (!flags.reportedDept5Complete) {
    return {
      id: 'q21_report_kael_ch5',
      title: 'Report Forensics Seal to Kael',
      detail:
        'Forensics Seal earned! Report your findings to Prof. Kael inside Dept 5: Forensics & Signals Tower.',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'south_gate',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_dept5',
        arcade_merch_wing: 'door_to_south',
        ai_robotics_studio: 'door_to_south',
        ai_studio_2f: 'stairs_to_ai_1f',
        forensics_tower: 'npc_kael_tower',
        forensics_2f: 'stairs_to_for_1f'
      }
    };
  }

  // --- CHAPTER 6 FINALE: DEPT 6 (SOC COMMAND - SOC SEAL & BLUE SHIELD LICENSE!) ---
  if (!flags.talkedVeraSoc && !hasSocSeal) {
    return {
      id: 'q22_enter_dept6',
      title: 'Enter Dept 6: SOC Command',
      detail:
        'Final Trial! Enter Dept 6: SOC Command (SE South Plaza) and check in with Dean Vera for the SIEM Finale!',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'south_gate',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_dept6',
        arcade_merch_wing: 'door_to_south',
        ai_robotics_studio: 'door_to_south',
        ai_studio_2f: 'stairs_to_ai_1f',
        forensics_tower: 'door_to_south',
        forensics_2f: 'stairs_to_for_1f',
        soc_command: 'npc_vera_soc',
        soc_2f: 'stairs_to_soc_1f'
      }
    };
  }

  const socClueCount =
    (flags.inspectedSocCaseWall ? 1 : 0) + (flags.inspectedSocBadgeLog ? 1 : 0);

  if (!hasSocSeal && socClueCount < 2) {
    const nextSocClue = !flags.inspectedSocCaseWall ? 'soc_case_wall' : 'soc_badge_log';
    return {
      id: 'q23_gather_soc_clues',
      title: `Gather SOC Evidence (${socClueCount}/2)`,
      detail:
        'Inspect the 5-Wing Case Wall on the north wall and the Campus Badge & DHCP Log Rack beside the SIEM Console!',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'south_gate',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_dept6',
        arcade_merch_wing: 'door_to_south',
        ai_robotics_studio: 'door_to_south',
        ai_studio_2f: 'stairs_to_ai_1f',
        forensics_tower: 'door_to_south',
        forensics_2f: 'stairs_to_for_1f',
        soc_command: nextSocClue,
        soc_2f: 'stairs_to_soc_1f'
      }
    };
  }

  if (!hasSocSeal) {
    return {
      id: 'q24_run_soc_siem',
      title: 'Unmask Phantom Packet (SIEM)',
      detail:
        'Use the SOC SIEM Console to triage alerts, link the Red-String Evidence Board, and unmask the Phantom Packet leader!',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'south_gate',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_dept6',
        arcade_merch_wing: 'door_to_south',
        ai_robotics_studio: 'door_to_south',
        ai_studio_2f: 'stairs_to_ai_1f',
        forensics_tower: 'door_to_south',
        forensics_2f: 'stairs_to_for_1f',
        soc_command: 'soc_siem_terminal',
        soc_2f: 'stairs_to_soc_1f'
      }
    };
  }

  if (!flags.completedBlueShieldCeremony) {
    return {
      id: 'q25_blue_shield_ceremony',
      title: 'Phantom Reveal & Ceremony!',
      detail:
        'Phantom Packet is unmasked! Talk to Dean Vera (and your childhood friend!) inside SOC Command to receive your Blue Shield License!',
      targetsByMap: {
        dorm_room: 'door_to_hallway',
        dorm_hallway: 'door_to_quad',
        campus_quad: 'south_gate',
        orientation_hall: 'door_to_quad',
        academic_2f: 'stairs_to_1f',
        academic_3f: 'stairs_to_2f',
        cafe_linux_lab: 'door_to_quad',
        cafe_2f: 'stairs_to_cafe_1f',
        south_campus: 'door_to_dept6',
        arcade_merch_wing: 'door_to_south',
        ai_robotics_studio: 'door_to_south',
        ai_studio_2f: 'stairs_to_ai_1f',
        forensics_tower: 'door_to_south',
        forensics_2f: 'stairs_to_for_1f',
        soc_command: 'npc_vera_soc',
        soc_2f: 'stairs_to_soc_1f'
      }
    };
  }

  // --- ACT 3: PROF. VANCE'S "THE CRUCIBLE" (INSIDE CAMPUS UPPER FLOORS) ---
  if (!flags.startedAct3Crucible) {
    return {
      id: 'q26_meet_vance_act3',
      title: 'Act 3: Meet Prof. Vance (3F)',
      detail:
        'Blue Shield earned! Take the Academic Hall Elevator or Stairs up to 3F to report to Prof. Vance for Act 3: The Crucible.',
      targetsByMap: {
        academic_3f: 'npc_prof_vance_3f'
      }
    };
  }

  if (!flags.clearedAct3Osi) {
    return {
      id: 'q27_act3_osi',
      title: 'Act 3 (1/3): OSI Signal Tower',
      detail:
        'Head upstairs to Dept 2: Campus Cafe 2F and inspect the 2F Wi-Fi Router Rack to complete Prof. Vance\'s OSI 7-Layer & Fiber Trial!',
      targetsByMap: {
        cafe_2f: 'cafe_wifi_router'
      }
    };
  }

  if (!flags.reportedAct3Osi) {
    return {
      id: 'q28_report_vance_osi',
      title: 'Report OSI Trial to Vance',
      detail:
        'OSI 7-Layer & Fiber Bend-Tap cleared! Return to Academic Hall 3F and show Prof. Vance your root-cause diagnostics.',
      targetsByMap: {
        academic_3f: 'npc_prof_vance_3f'
      }
    };
  }

  if (!flags.clearedAct3Firewall) {
    return {
      id: 'q29_act3_firewall',
      title: 'Act 3 (2/3): SOC 2F Firewalls',
      detail:
        'Head upstairs inside Dept 6: SOC Command 2F and use the Firewall Console beside your partner to beat Prof. Vance\'s Firewall Gatekeeper trial!',
      targetsByMap: {
        soc_2f: 'purple_team_board'
      }
    };
  }

  if (!flags.reportedAct3Firewall) {
    return {
      id: 'q30_report_vance_fw',
      title: 'Report Firewall Trial to Vance',
      detail:
        'Firewall Conveyor, First-Match Rule Order, & Air Hockey Filter cleared! Return to Academic Hall 3F to unlock Trial 3!',
      targetsByMap: {
        academic_3f: 'npc_prof_vance_3f'
      }
    };
  }

  if (!flags.clearedAct3Crypto) {
    return {
      id: 'q31_act3_crypto',
      title: 'Act 3 (3/3): Encryption Vault',
      detail:
        'Final Trial! Head upstairs inside Dept 5: Forensics Tower 2F and use the Signals Spectrum Console to master Caesar, XOR, & Public Padlocks!',
      targetsByMap: {
        forensics_2f: 'for_2f_spectrum'
      }
    };
  }

  if (!flags.completedAct3Crucible) {
    return {
      id: 'q32_report_vance_finale',
      title: 'Act 3 Finale: Report to Vance',
      detail:
        'All 3 Crucible Trials cleared! Return to Academic Hall 3F to receive Prof. Vance\'s official Crucible Commendation!',
      targetsByMap: {
        academic_3f: 'npc_prof_vance_3f'
      }
    };
  }

  return {
    id: 'q33_act3_complete',
    isCompleted: true,
    title: 'All Main Story Quests Completed!',
    detail:
      'Blue Shield (6/6 Seals) & Act 3 Crucible Commendation earned! Check Side Quests or your Completed archive, or explore campus freely.',
    targetsByMap: {}
  };
}

// Gentle story gates prevent skipping ahead before completing the current step
export function getGateBlockMessage(targetName, flags = {}, earnedSeals = []) {
  const hasIdentitySeal = earnedSeals.includes('identity_seal');
  const hasShellSeal = earnedSeals.includes('shell_seal');
  const hasWebSeal = earnedSeals.includes('web_seal');
  const hasGuardrailSeal = earnedSeals.includes('guardrail_seal');
  const hasForensicsSeal = earnedSeals.includes('forensics_seal');
  const hasSocSeal = earnedSeals.includes('soc_seal');

  if ((targetName === 'door_to_quad' || targetName === 'door_to_hallway') && !flags.readRejectionText) {
    return [
      {
        speaker: 'CADET',
        text: 'Wait! My phone is buzzing on my Desk PC. Better check the message before heading outside.'
      }
    ];
  }

  if (targetName === 'door_to_dept1' && !flags.metDeanVera) {
    return [
      {
        speaker: 'CADET',
        text: 'Dean Vera is waiting in the central courtyard. I should check in for my Trial briefing first!'
      }
    ];
  }

  const bootcampDone = Boolean(
    flags.skippedBootcamp ||
      (flags.cleared101A && flags.cleared101B && flags.cleared101C && flags.cleared101D) ||
      earnedSeals.length > 0
  );

  if (targetName === 'admin_terminal' && !hasIdentitySeal && !bootcampDone) {
    return [
      {
        speaker: 'CADET',
        text: 'Let me finish Act 1: Freshman Bootcamp (Cyber 101-A through 101-D) first - or tap SKIP BOOTCAMP inside any Cyber 101 monitor!'
      }
    ];
  }

  if (
    targetName === 'admin_terminal' &&
    !hasIdentitySeal &&
    (!flags.inspectedOsintBoard || !flags.inspectedRosterBook)
  ) {
    const missing = !flags.inspectedOsintBoard ? 'Notice Board' : 'Roster Book';
    return [
      {
        speaker: 'CADET',
        text: `Hold on! Dean Vera said prove everything with evidence. Let me inspect the ${missing} first to gather OSINT clues.`
      }
    ];
  }

  if (targetName === 'door_to_dept2') {
    if (!hasIdentitySeal) {
      return [
        {
          speaker: 'SYSTEM',
          text: 'CAFE & LINUX LAB: Earn the Identity Seal inside Dept 1: Orientation Hall first!'
        }
      ];
    }
    if (!flags.reportedDept1Complete) {
      return [
        {
          speaker: 'CADET',
          text: 'Dean Vera is waiting in the central courtyard! Better report my Identity Seal before heading into Dept 2.'
        }
      ];
    }
  }

  if (targetName === 'cafe_kiosk_pc' && !flags.talkedKaiCafe && !hasShellSeal) {
    return [
      {
        speaker: 'CADET',
        text: 'Whoa, Kai is standing right beside that kiosk about to type his password! I should stop and talk to Kai first.'
      }
    ];
  }

  if (targetName === 'linux_lab_terminal' && !flags.inspectedCafePhishing && !hasShellSeal) {
    return [
      {
        speaker: 'CADET',
        text: 'I should inspect the suspicious Cafe Kiosk browser and its HTML Page Source first so I know which Linux path to audit!'
      }
    ];
  }

  if (targetName === 'south_gate' && !FREE_ACCESS_SOUTH_PLAZA) {
    if (!hasShellSeal) {
      return [
        {
          speaker: 'SYSTEM',
          text: 'SOUTH CAMPUS PLAZA: Earn the Identity Seal (Dept 1) and Shell Seal (Dept 2) before heading south!'
        }
      ];
    }
    if (!flags.reportedDept2Complete) {
      return [
        {
          speaker: 'CADET',
          text: 'Dean Vera is waiting in the central courtyard! Let me report my Shell Seal before unlocking the South Gate.'
        }
      ];
    }
  }

  if (targetName === 'merch_web_terminal' && !hasWebSeal) {
    if (!flags.talkedMentorLeo) {
      return [
        {
          speaker: 'CADET',
          text: 'Mentor Leo is standing right by the Merch Counter. Let me get briefed on the missing vouchers first!'
        }
      ];
    }
    if (!flags.inspectedMerchBoard) {
      return [
        {
          speaker: 'CADET',
          text: 'Better check the Prize Rules board on the north wall first so I know the official hoodie voucher limits!'
        }
      ];
    }
  }

  if (targetName === 'door_to_dept4' && !FREE_ACCESS_SOUTH_PLAZA) {
    if (!hasWebSeal) {
      return [
        {
          speaker: 'SYSTEM',
          text: 'AI & ROBOTICS STUDIO: Earn the Web Seal inside Dept 3: Arcade & Merch Wing first!'
        }
      ];
    }
    if (!flags.reportedDept3Complete) {
      return [
        {
          speaker: 'CADET',
          text: 'Better report my Web Seal to Mentor Leo inside Arcade & Merch Wing before starting Dept 4!'
        }
      ];
    }
  }

  if (targetName === 'ai_guardrail_terminal' && !hasGuardrailSeal) {
    if (!flags.talkedDrSolisLab) {
      return [
        {
          speaker: 'CADET',
          text: 'Dr. Solis is right beside A.D.A. looking stressed! Let me get briefed on what went wrong first.'
        }
      ];
    }
    if (!flags.inspectedAiPolicyBoard || !flags.inspectedProjectNotes) {
      const missing = !flags.inspectedAiPolicyBoard ? 'AI Policy Board' : 'project_notes.txt Desk';
      return [
        {
          speaker: 'CADET',
          text: `Prove it with evidence! Let me inspect the ${missing} first so I know where the prompt injection came from.`
        }
      ];
    }
  }

  if (targetName === 'door_to_dept5' && !FREE_ACCESS_SOUTH_PLAZA) {
    if (!hasGuardrailSeal) {
      return [
        {
          speaker: 'SYSTEM',
          text: 'FORENSICS & SIGNALS TOWER: Earn the Guardrail Seal inside Dept 4: AI & Robotics Studio first!'
        }
      ];
    }
    if (!flags.reportedDept4Complete) {
      return [
        {
          speaker: 'CADET',
          text: 'Better report my Guardrail Seal to Dr. Solis inside Dept 4 before heading into Signals Tower!'
        }
      ];
    }
  }

  if (targetName === 'forensics_terminal' && !hasForensicsSeal) {
    if (!flags.talkedKaelTower) {
      return [
        {
          speaker: 'CADET',
          text: 'Prof. Kael is standing right here by the Oscilloscope. Let me get briefed on the corrupted banner first!'
        }
      ];
    }
    if (!flags.inspectedCorruptedBanner || !flags.inspectedPcapRack) {
      const missing = !flags.inspectedCorruptedBanner
        ? 'showcase_banner.png display'
        : 'DNS Packet Capture Rack';
      return [
        {
          speaker: 'CADET',
          text: `Better inspect the ${missing} first so I have the exact hex & traffic clues before running the Forensics Console!`
        }
      ];
    }
  }

  if (targetName === 'door_to_dept6' && !FREE_ACCESS_SOUTH_PLAZA) {
    if (!hasForensicsSeal) {
      return [
        {
          speaker: 'SYSTEM',
          text: 'SOC COMMAND: Earn Seals 1 through 5 (including Forensics Seal in Dept 5) before entering the Final Trial!'
        }
      ];
    }
    if (!flags.reportedDept5Complete) {
      return [
        {
          speaker: 'CADET',
          text: 'Better report my Forensics Seal to Prof. Kael inside Dept 5 before entering SOC Command!'
        }
      ];
    }
  }

  if (targetName === 'soc_siem_terminal' && !hasSocSeal) {
    if (!flags.talkedVeraSoc) {
      return [
        {
          speaker: 'CADET',
          text: 'Dean Vera is standing right in the center of SOC Command. Let me check in for the final SIEM briefing first!'
        }
      ];
    }
    if (!flags.inspectedSocCaseWall || !flags.inspectedSocBadgeLog) {
      const missing = !flags.inspectedSocCaseWall
        ? '5-Wing Case Wall'
        : 'Campus Badge & DHCP Log Rack';
      return [
        {
          speaker: 'CADET',
          text: `Dean Vera's golden rule: prove it with evidence! Let me inspect the ${missing} first before opening the SIEM Console.`
        }
      ];
    }
  }

  return null;
}
