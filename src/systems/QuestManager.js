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

  // --- PROLOGUE & CHAPTER 1: DEPT 1 (ORIENTATION HALL) ---
  if (!flags.readRejectionText) {
    return {
      id: 'q1_check_phone',
      title: 'Check buzzing Desk PC',
      detail: 'Your phone is buzzing on your dorm desk. Walk up to Desk PC and press A / E.',
      targetsByMap: {
        dorm_room: 'desk_pc',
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
        dorm_room: 'door_to_quad',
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
        dorm_room: 'door_to_quad',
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
        dorm_room: 'door_to_quad',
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
        dorm_room: 'door_to_quad',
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
        dorm_room: 'door_to_quad',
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
        dorm_room: 'door_to_quad',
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
        dorm_room: 'door_to_quad',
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
        dorm_room: 'door_to_quad',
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
        dorm_room: 'door_to_quad',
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
        dorm_room: 'door_to_quad',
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
        dorm_room: 'door_to_quad',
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
        dorm_room: 'door_to_quad',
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
        dorm_room: 'door_to_quad',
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
        dorm_room: 'door_to_quad',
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
        dorm_room: 'door_to_quad',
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
        dorm_room: 'door_to_quad',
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

  return {
    id: 'q18_ch4_complete',
    title: 'Ch 4 Clear! Ready for Dept 5',
    detail:
      '4 of 6 Seals earned! Review Field Guide Cards #1-4, explore 2F Robotics Loft, or drill with BitBot before Dept 5 (Forensics & Signals Tower).',
    targetsByMap: {}
  };
}

// Gentle story gates prevent skipping ahead before completing the current step
export function getGateBlockMessage(targetName, flags = {}, earnedSeals = []) {
  const hasIdentitySeal = earnedSeals.includes('identity_seal');
  const hasShellSeal = earnedSeals.includes('shell_seal');
  const hasWebSeal = earnedSeals.includes('web_seal');
  const hasGuardrailSeal = earnedSeals.includes('guardrail_seal');

  if (targetName === 'door_to_quad' && !flags.readRejectionText) {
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

  return null;
}
