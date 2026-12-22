// Incremental Story Quest Manager for Chapter 1 (Prologue + Dept 1: Orientation Hall)
// Keeps progression linear and guided so players follow the story step by step

export function getActiveQuest(flags = {}, earnedSeals = []) {
  const hasIdentitySeal = earnedSeals.includes('identity_seal');

  if (!flags.readRejectionText) {
    return {
      id: 'q1_check_phone',
      title: 'Check buzzing Desk PC',
      detail: 'Your phone is buzzing on your dorm desk. Walk up to Desk PC and press A / E.',
      targetsByMap: {
        dorm_room: 'desk_pc',
        campus_quad: 'door_to_dorm',
        orientation_hall: 'door_to_quad'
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
        orientation_hall: 'door_to_quad'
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
        orientation_hall: nextClue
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
        orientation_hall: 'admin_terminal'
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
        orientation_hall: 'door_to_quad'
      }
    };
  }

  return {
    id: 'q6_ch1_complete',
    title: 'Ch 1 Clear! Ready for Dept 2',
    detail:
      'Chapter 1 complete! Explore campus, review Field Guide Card #1 in DECK, or re-drill Orientation Hall.',
    targetsByMap: {}
  };
}

// Gentle story gates prevent skipping ahead before completing the current step
export function getGateBlockMessage(targetName, flags = {}, earnedSeals = []) {
  const hasIdentitySeal = earnedSeals.includes('identity_seal');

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

  return null;
}
