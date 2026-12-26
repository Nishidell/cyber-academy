// Universal Multi-Map BFS Quest Navigator
// Routes the player's directional follow-arrow step-by-step through doors, gates, and stairs
// across all 21 campus & West Street maps without fast travel or auto-walk.

export const MAP_LABELS = {
  dorm_room: 'RM 101 Suite',
  dorm_hallway: 'Dorm Hallway',
  campus_quad: 'Campus Quad',
  orientation_hall: 'Dept 1 (1F)',
  academic_2f: 'Academic Hall 2F',
  academic_3f: 'Academic Hall 3F',
  cafe_linux_lab: 'Dept 2: Cafe Lab',
  cafe_2f: 'Cafe Mezzanine 2F',
  south_campus: 'South Plaza',
  arcade_merch_wing: 'Dept 3: Arcade Wing',
  ai_robotics_studio: 'Dept 4: AI Studio',
  ai_studio_2f: 'AI Studio 2F',
  forensics_tower: 'Dept 5: Forensics',
  forensics_2f: 'Forensics 2F',
  soc_command: 'Dept 6: SOC HQ',
  soc_2f: 'SOC 2F Hall',
  west_street: 'West Street',
  west_archives: 'Metro Archives 1F',
  west_archives_2f: 'Metro Archives 2F',
  west_gymnasium: 'Cyber Expo Gym',
  west_konbini: 'Byte Mart 24H',
  west_annex: 'Defense Annex',
  harbor_side: 'Harbor Side & Beach',
  harbor_post_office: 'Harbor Post Office (1F)',
  harbor_police_station: 'Harbor Police Precinct (1F)'
};

// Directed adjacency list of every walkable exit object across all maps
export const WORLD_MAP_GRAPH = {
  dorm_room: [{ objectName: 'door_to_hallway', to: 'dorm_hallway' }],
  dorm_hallway: [
    { objectName: 'door_to_mc_room', to: 'dorm_room' },
    { objectName: 'door_to_quad', to: 'campus_quad' }
  ],
  campus_quad: [
    { objectName: 'door_to_dorm', to: 'dorm_hallway' },
    { objectName: 'door_to_dept1', to: 'orientation_hall' },
    { objectName: 'door_to_dept2', to: 'cafe_linux_lab' },
    { objectName: 'south_gate', to: 'south_campus' }
  ],
  orientation_hall: [
    { objectName: 'door_to_quad', to: 'campus_quad' },
    { objectName: 'stairs_to_2f', to: 'academic_2f' }
  ],
  academic_2f: [
    { objectName: 'stairs_to_1f', to: 'orientation_hall' },
    { objectName: 'stairs_to_3f', to: 'academic_3f' }
  ],
  academic_3f: [{ objectName: 'stairs_to_2f', to: 'academic_2f' }],
  cafe_linux_lab: [
    { objectName: 'door_to_quad', to: 'campus_quad' },
    { objectName: 'stairs_to_cafe_2f', to: 'cafe_2f' }
  ],
  cafe_2f: [{ objectName: 'stairs_to_cafe_1f', to: 'cafe_linux_lab' }],
  south_campus: [
    { objectName: 'door_to_quad', to: 'campus_quad' },
    { objectName: 'door_to_dept3', to: 'arcade_merch_wing' },
    { objectName: 'door_to_dept4', to: 'ai_robotics_studio' },
    { objectName: 'door_to_dept5', to: 'forensics_tower' },
    { objectName: 'door_to_dept6', to: 'soc_command' },
    { objectName: 'west_expansion_gate', to: 'west_street' }
  ],
  arcade_merch_wing: [{ objectName: 'door_to_south', to: 'south_campus' }],
  ai_robotics_studio: [
    { objectName: 'door_to_south', to: 'south_campus' },
    { objectName: 'stairs_to_ai_2f', to: 'ai_studio_2f' }
  ],
  ai_studio_2f: [{ objectName: 'stairs_to_ai_1f', to: 'ai_robotics_studio' }],
  forensics_tower: [
    { objectName: 'door_to_south', to: 'south_campus' },
    { objectName: 'stairs_to_for_2f', to: 'forensics_2f' }
  ],
  forensics_2f: [{ objectName: 'stairs_to_for_1f', to: 'forensics_tower' }],
  soc_command: [
    { objectName: 'door_to_south', to: 'south_campus' },
    { objectName: 'stairs_to_soc_2f', to: 'soc_2f' }
  ],
  soc_2f: [{ objectName: 'stairs_to_soc_1f', to: 'soc_command' }],
  west_street: [
    { objectName: 'door_to_south', to: 'south_campus' },
    { objectName: 'door_to_archives', to: 'west_archives' },
    { objectName: 'door_to_gymnasium', to: 'west_gymnasium' },
    { objectName: 'door_konbini', to: 'west_konbini' },
    { objectName: 'door_to_annex', to: 'west_annex' },
    { objectName: 'west_bus_stop', to: 'harbor_side' }
  ],
  west_archives: [
    { objectName: 'door_to_west_street', to: 'west_street' },
    { objectName: 'stairs_to_archives_2f', to: 'west_archives_2f' }
  ],
  west_archives_2f: [{ objectName: 'stairs_to_archives_1f', to: 'west_archives' }],
  west_gymnasium: [{ objectName: 'door_to_west_street', to: 'west_street' }],
  west_konbini: [{ objectName: 'door_to_west_street', to: 'west_street' }],
  west_annex: [{ objectName: 'door_to_west_street', to: 'west_street' }],
  harbor_side: [
    { objectName: 'harbor_bus_stop', to: 'west_street' },
    { objectName: 'door_to_post_office', to: 'harbor_post_office' },
    { objectName: 'door_to_police_station', to: 'harbor_police_station' }
  ],
  harbor_post_office: [{ objectName: 'door_to_harbor_side', to: 'harbor_side' }],
  harbor_police_station: [{ objectName: 'door_to_harbor_side', to: 'harbor_side' }]
};

// Exact final destination map & object name for every active main quest ID
const MAIN_QUEST_DEST_MAP = {
  q1_check_phone: { mapKey: 'dorm_room', targetName: 'desk_pc' },
  q2_meet_dean: { mapKey: 'campus_quad', targetName: 'npc_dean_vera' },
  q2b_101a_access: { mapKey: 'dorm_room', targetName: 'desk_pc' },
  q2c_101b_threats: { mapKey: 'academic_2f', targetName: 'study_desk_2f' },
  q2d_101c_network: { mapKey: 'academic_2f', targetName: 'office_whiteboard' },
  q2e_101d_malware: { mapKey: 'academic_3f', targetName: 'campus_radar_3f' },
  q3_gather_clues: { mapKey: 'orientation_hall', dynamicFromTargets: true },
  q4_audit_terminal: { mapKey: 'orientation_hall', targetName: 'admin_terminal' },
  q5_report_dean: { mapKey: 'campus_quad', targetName: 'npc_dean_vera' },
  q6_enter_dept2: { mapKey: 'cafe_linux_lab', targetName: 'npc_kai_cafe' },
  q7_inspect_kiosk: { mapKey: 'cafe_linux_lab', targetName: 'cafe_kiosk_pc' },
  q8_linux_cli: { mapKey: 'cafe_linux_lab', targetName: 'linux_lab_terminal' },
  q9_report_dean_ch2: { mapKey: 'campus_quad', targetName: 'npc_dean_vera' },
  q10_go_south_plaza: { mapKey: 'arcade_merch_wing', targetName: 'npc_mentor_leo' },
  q11_inspect_arcade_clues: { mapKey: 'arcade_merch_wing', targetName: 'arcade_leaderboard' },
  q12_audit_web_kiosk: { mapKey: 'arcade_merch_wing', targetName: 'merch_web_terminal' },
  q13_report_leo_ch3: { mapKey: 'arcade_merch_wing', targetName: 'npc_mentor_leo' },
  q14_enter_dept4: { mapKey: 'ai_robotics_studio', targetName: 'npc_dr_solis_lab' },
  q15_gather_ai_clues: { mapKey: 'ai_robotics_studio', dynamicFromTargets: true },
  q16_audit_ada: { mapKey: 'ai_robotics_studio', targetName: 'ai_guardrail_terminal' },
  q17_report_solis_ch4: { mapKey: 'ai_robotics_studio', targetName: 'npc_dr_solis_lab' },
  q18_enter_dept5: { mapKey: 'forensics_tower', targetName: 'npc_kael_tower' },
  q19_gather_for_clues: { mapKey: 'forensics_tower', dynamicFromTargets: true },
  q20_audit_forensics: { mapKey: 'forensics_tower', targetName: 'forensics_terminal' },
  q21_report_kael_ch5: { mapKey: 'forensics_tower', targetName: 'npc_kael_tower' },
  q22_enter_dept6: { mapKey: 'soc_command', targetName: 'npc_vera_soc' },
  q23_gather_soc_clues: { mapKey: 'soc_command', dynamicFromTargets: true },
  q24_run_soc_siem: { mapKey: 'soc_command', targetName: 'soc_siem_terminal' },
  q25_blue_shield_ceremony: { mapKey: 'soc_command', targetName: 'npc_vera_soc' },
  q26_meet_vance_act3: { mapKey: 'academic_3f', targetName: 'npc_prof_vance_3f' },
  q27_act3_osi: { mapKey: 'cafe_2f', targetName: 'cafe_wifi_router' },
  q28_report_vance_osi: { mapKey: 'academic_3f', targetName: 'npc_prof_vance_3f' },
  q29_act3_firewall: { mapKey: 'soc_2f', targetName: 'purple_team_board' },
  q30_report_vance_fw: { mapKey: 'academic_3f', targetName: 'npc_prof_vance_3f' },
  q31_act3_crypto: { mapKey: 'forensics_2f', targetName: 'for_2f_spectrum' },
  q32_report_vance_finale: { mapKey: 'academic_3f', targetName: 'npc_prof_vance_3f' }
};

export function resolveMainQuestDestination(quest) {
  if (!quest || quest.isCompleted) return null;
  const spec = MAIN_QUEST_DEST_MAP[quest.id];
  if (spec) {
    const targetName = spec.dynamicFromTargets
      ? quest.targetsByMap?.[spec.mapKey]
      : spec.targetName;
    if (targetName) {
      return { destMap: spec.mapKey, destTarget: targetName };
    }
  }
  // Fallback: inspect targetsByMap for a non-door objective entry
  const mapEntries = Object.entries(quest.targetsByMap || {});
  for (const [mKey, objName] of mapEntries) {
    if (
      objName &&
      !objName.startsWith('door_') &&
      !objName.startsWith('stairs_') &&
      !objName.endsWith('_gate')
    ) {
      return { destMap: mKey, destTarget: objName };
    }
  }
  return null;
}

// Compute the shortest door/stair path from fromMap to destMap and return the immediate target on fromMap
export function findRouteToTarget(fromMap, destMap, destTarget) {
  if (!fromMap || !destMap || !destTarget) return null;

  if (fromMap === destMap) {
    return {
      sameMap: true,
      targetName: destTarget,
      hops: 0,
      nextMap: destMap,
      hint: `Right here in ${MAP_LABELS[destMap] || destMap}`
    };
  }

  const visited = new Set([fromMap]);
  const queue = [{ map: fromMap, firstExit: null, hops: 0 }];

  while (queue.length > 0) {
    const cur = queue.shift();
    const exits = WORLD_MAP_GRAPH[cur.map] || [];
    for (const edge of exits) {
      if (visited.has(edge.to)) continue;
      const firstExit = cur.firstExit || edge;
      const hops = cur.hops + 1;
      if (edge.to === destMap) {
        const nextLabel = MAP_LABELS[firstExit.to] || firstExit.to;
        const destLabel = MAP_LABELS[destMap] || destMap;
        const hint =
          hops === 1
            ? `Head to ${destLabel}`
            : `Head via ${nextLabel} -> ${destLabel}`;
        return {
          sameMap: false,
          targetName: firstExit.objectName,
          hops,
          nextMap: firstExit.to,
          hint
        };
      }
      visited.add(edge.to);
      queue.push({ map: edge.to, firstExit, hops });
    }
  }

  return null;
}
