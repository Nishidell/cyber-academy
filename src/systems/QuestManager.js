// Incremental Story Quest Manager for Chapters 1 & 2
// Keeps progression linear and guided so players follow the story step by step

export function getActiveQuest(flags = {}, earnedSeals = []) {
  const hasIdentitySeal = earnedSeals.includes('identity_seal');
  const hasShellSeal = earnedSeals.includes('shell_seal');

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
        cafe_linux_lab: 'door_to_quad'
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
        cafe_linux_lab: 'door_to_quad'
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
        cafe_linux_lab: 'door_to_quad'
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
        cafe_linux_lab: 'door_to_quad'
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
        cafe_linux_lab: 'door_to_quad'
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
        cafe_linux_lab: 'npc_kai_cafe'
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
        cafe_linux_lab: 'cafe_kiosk_pc'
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
        cafe_linux_lab: 'linux_lab_terminal'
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
        cafe_linux_lab: 'door_to_quad'
      }
    };
  }

  return {
    id: 'q10_ch2_complete',
    title: 'Ch 2 Clear! Ready for Dept 3',
    detail:
      'Chapters 1 & 2 complete! Review Field Guide Cards #1-2 in your Phone or replay labs in Drill Mode.',
    targetsByMap: {}
  };
}

// Gentle story gates prevent skipping ahead before completing the current step
export function getGateBlockMessage(targetName, flags = {}, earnedSeals = []) {
  const hasIdentitySeal = earnedSeals.includes('identity_seal');
  const hasShellSeal = earnedSeals.includes('shell_seal');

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

  return null;
}
