import fs from 'fs';
import path from 'path';
import assert from 'assert';

// Minimal browser globals for importing SoundManager/SaveManager in Node
globalThis.window = {
  addEventListener: () => {},
  removeEventListener: () => {},
  AudioContext: class {},
  webkitAudioContext: class {},
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} }
};
globalThis.document = {
  addEventListener: () => {},
  removeEventListener: () => {},
  createElement: () => ({ style: {}, setAttribute: () => {}, appendChild: () => {} }),
  getElementById: () => null,
  body: { appendChild: () => {} },
  head: { appendChild: () => {} },
  hidden: false
};
globalThis.localStorage = globalThis.window.localStorage;
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = () => {};

const { CYBER_SIDE_QUESTS, CYBER_SIDE_QUEST_ORDER, CYBER_DOMAINS } = await import('../src/data/chapters/cyberSideQuests.js');
const { PRE_LESSONS } = await import('../src/data/lessons/index.js');
const { createDefaultSave } = await import('../src/systems/SaveManager.js');
const { InspectorCardMinigame } = await import('../src/overlays/minigames/inspectorCardMinigame.js');
const { CipherLabMinigame } = await import('../src/overlays/minigames/cipherLabMinigame.js');
const { MeterTunerMinigame } = await import('../src/overlays/minigames/meterTunerMinigame.js');
const { RhythmTapMinigame } = await import('../src/overlays/minigames/rhythmTapMinigame.js');
const { BoardLogicMinigame } = await import('../src/overlays/minigames/boardLogicMinigame.js');
const { getDialogueForTarget } = await import('../src/data/dialogues/prologue.js');
const { getWestStreetDialogue } = await import('../src/data/dialogues/westStreet.js');
const { getHarborSideDialogue } = await import('../src/data/dialogues/harborSide.js');

const ROOT = process.cwd();
const errors = [];
const ok = (msg) => console.log('PASS:', msg);
const fail = (msg) => {
  errors.push(msg);
  console.error('FAIL:', msg);
};

// 1. Check 18 cyber side quests, domains, lessons, and engine instantiation
const engineMap = {
  inspector_card: InspectorCardMinigame,
  cipher_lab: CipherLabMinigame,
  meter_tuner: MeterTunerMinigame,
  rhythm_tap: RhythmTapMinigame,
  board_logic: BoardLogicMinigame
};
const engineCounts = {};
const domainCounts = {};

if (CYBER_SIDE_QUEST_ORDER.length !== 18) {
  fail(`Expected 18 cyber side quests, got ${CYBER_SIDE_QUEST_ORDER.length}`);
} else {
  ok('CYBER_SIDE_QUEST_ORDER has 18 quests');
}

for (const id of CYBER_SIDE_QUEST_ORDER) {
  const q = CYBER_SIDE_QUESTS[id];
  if (!q) {
    fail(`Missing quest spec: ${id}`);
    continue;
  }
  if (!q.cyberDomain || !CYBER_DOMAINS[q.cyberDomain]) {
    fail(`Quest ${id} has invalid cyberDomain: ${q.cyberDomain}`);
  }
  if (q.cyberDomainLabel !== CYBER_DOMAINS[q.cyberDomain]?.label) {
    fail(`Quest ${id} cyberDomainLabel mismatch: ${q.cyberDomainLabel}`);
  }
  domainCounts[q.cyberDomain] = (domainCounts[q.cyberDomain] || 0) + 1;

  const EngineCls = engineMap[q.engine];
  if (!EngineCls) {
    fail(`Quest ${id} has unknown engine: ${q.engine}`);
    continue;
  }
  engineCounts[q.engine] = (engineCounts[q.engine] || 0) + 1;

  try {
    const inst = new EngineCls(q);
    if (typeof inst.render !== 'function' || typeof inst.cleanup !== 'function' || typeof inst.reset !== 'function') {
      fail(`Engine ${q.engine} missing render/cleanup/reset contract for ${id}`);
    }
    inst.cleanup();
  } catch (err) {
    fail(`Engine ${q.engine} failed to instantiate for ${id}: ${err.message}`);
  }

  // Validate payload integrity
  if (q.engine === 'rhythm_tap') {
    const verdictIds = new Set((q.verdicts || []).map((v) => v.id));
    if (!q.items || q.items.length < 4) fail(`rhythm_tap ${id} has fewer than 4 items`);
    for (const item of q.items || []) {
      if (!verdictIds.has(item.answer)) fail(`rhythm_tap ${id} item ${item.id} invalid answer ${item.answer}`);
    }
  }
  if (q.engine === 'board_logic') {
    if (!q.rounds || q.rounds.length < 2) fail(`board_logic ${id} has fewer than 2 rounds`);
    for (const r of q.rounds || []) {
      if (r.mode === 'matrix') {
        const colIds = new Set((r.cols || []).map((c) => c.id));
        for (const row of r.rows || []) {
          if (!colIds.has(row.answer)) fail(`board_logic ${id} matrix ${r.id} row ${row.id} invalid answer ${row.answer}`);
        }
      } else if (r.mode === 'sequence') {
        const tileIds = new Set((r.tiles || []).map((t) => t.id));
        if ((r.answerOrder || []).length !== (r.tiles || []).length) {
          fail(`board_logic ${id} sequence ${r.id} answerOrder length mismatch`);
        }
        for (const tid of r.answerOrder || []) {
          if (!tileIds.has(tid)) fail(`board_logic ${id} sequence ${r.id} missing tile ${tid}`);
        }
      } else {
        fail(`board_logic ${id} round ${r.id} unknown mode ${r.mode}`);
      }
    }
  }

  const lesson = PRE_LESSONS[id];
  if (!lesson || !lesson.slides || lesson.slides.length < 1) {
    fail(`Missing aligned lesson deck for ${id}`);
  }
}
ok(`Engine counts: ${JSON.stringify(engineCounts)}`);
ok(`Domain counts: ${JSON.stringify(domainCounts)}`);

// 2. Check TerminalOverlay wiring
const termSrc = fs.readFileSync(path.join(ROOT, 'src/overlays/TerminalOverlay.js'), 'utf8');
for (const token of ['RhythmTapMinigame', 'BoardLogicMinigame', 'side_rhythm_tap', 'side_board_logic', "spec.engine === 'rhythm_tap'", "spec.engine === 'board_logic'", 'cyberDomainLabel']) {
  if (!termSrc.includes(token)) fail(`TerminalOverlay missing wiring: ${token}`);
}
ok('TerminalOverlay wired for RhythmTap, BoardLogic, stage guides & domain tags');

// 3. Check SaveManager defines all 39 errand flags
const defState = createDefaultSave();
const sf = defState.progress.storyFlags;
const expectedErrandFlags = [
  'startedErrandDormAtbash', 'reportedErrandDormAtbash',
  'startedErrandCafeExt', 'foundBenExtChecklist',
  'startedErrandWestQuishing', 'checkedWestQrPhone', 'checkedWestQrVending', 'reportedErrandWestQuishing',
  'startedErrandHarborFido2', 'capturedBeachPortalSample', 'reportedErrandHarborFido2',
  'startedErrandIamTriage', 'checkedIamTicketDesk',
  'startedErrandAuthBurst', 'checkedAuthBadgeLog',
  'startedErrandDroneDualUse', 'checkedDroneFlightBench',
  'startedErrandVendingGlitch', 'checkedArcadeVoucherLog',
  'startedErrandCtfCrypto', 'checkedForensicsSpectrum',
  'startedErrandSocRansom', 'checkedSocTabletopWall',
  'startedErrandPrecinctFraud', 'checkedHarborFraudBooth',
  'startedErrandPierFiber', 'checkedHarborCableSpec',
  'startedErrandArchivesHash', 'checkedArchivesKeyIndex',
  'startedErrandAnnexNat', 'checkedAnnexNatBoard',
  'startedErrandAnnexIpsec', 'checkedAnnexIpsecNote',
  'startedErrandExpoCloud', 'checkedExpoCloudBoard',
  'startedErrandExpoEthics', 'checkedExpoEthicsPodium',
  'startedErrandExpoDeterrence', 'checkedExpoBlindSpot'
];
for (const fk of expectedErrandFlags) {
  if (!(fk in sf)) fail(`SaveManager missing errand flag: ${fk}`);
}
ok(`SaveManager defines all ${expectedErrandFlags.length} errand flags`);

// 4. End-to-end simulation of all 14 newly-errandized cases + map prop checks
const mapCache = {};
const hasProp = (mapName, objName) => {
  if (!mapCache[mapName]) {
    mapCache[mapName] = JSON.parse(fs.readFileSync(path.join(ROOT, `public/assets/maps/${mapName}.json`), 'utf8'));
  }
  return mapCache[mapName].layers
    .filter((l) => l.type === 'objectgroup')
    .flatMap((l) => l.objects || [])
    .some((o) => o.name === objName);
};

const errandCases = [
  { id: 'side_iam_triage', fn: getDialogueForTarget, giverMap: 'academic_2f', giver: 'npc_saki', clueMap: 'academic_2f', clue: 'study_desk_2f', started: 'startedErrandIamTriage', checked: 'checkedIamTicketDesk', cleared: 'clearedSideIamTriage', baseFlags: { cleared101A: true, cleared101B: true, cleared101C: true, cleared101D: true }, seals: [] },
  { id: 'side_auth_burst', fn: getDialogueForTarget, giverMap: 'orientation_hall', giver: 'cadet_pc', clueMap: 'orientation_hall', clue: 'osint_board', started: 'startedErrandAuthBurst', checked: 'checkedAuthBadgeLog', cleared: 'clearedSideAuthBurst', baseFlags: { cleared101A: true, cleared101B: true, cleared101C: true, cleared101D: true }, seals: ['identity_seal'] },
  { id: 'side_drone_dual_use', fn: getDialogueForTarget, giverMap: 'south_campus', giver: 'npc_dr_solis', clueMap: 'ai_studio_2f', clue: 'ai_2f_drone_bench', started: 'startedErrandDroneDualUse', checked: 'checkedDroneFlightBench', cleared: 'clearedSideDroneDualUse', baseFlags: {}, seals: ['guardrail_seal'] },
  { id: 'side_vending_glitch', fn: getDialogueForTarget, giverMap: 'arcade_merch_wing', giver: 'merch_display', clueMap: 'arcade_merch_wing', clue: 'arcade_leaderboard', started: 'startedErrandVendingGlitch', checked: 'checkedArcadeVoucherLog', cleared: 'clearedSideVendingGlitch', baseFlags: {}, seals: ['web_seal'] },
  { id: 'side_ctf_crypto_lab', fn: getDialogueForTarget, giverMap: 'forensics_2f', giver: 'npc_for_2f_mara', clueMap: 'forensics_2f', clue: 'for_2f_spectrum', started: 'startedErrandCtfCrypto', checked: 'checkedForensicsSpectrum', cleared: 'clearedSideCtfCryptoLab', baseFlags: {}, seals: ['forensics_seal'] },
  { id: 'side_soc_ransomware', fn: getDialogueForTarget, giverMap: 'soc_2f', giver: 'npc_soc_2f_chloe', clueMap: 'soc_command', clue: 'soc_case_wall', started: 'startedErrandSocRansom', checked: 'checkedSocTabletopWall', cleared: 'clearedSideSocRansomware', baseFlags: { inspectedSocCaseWall: true }, seals: ['soc_seal'] },
  { id: 'side_precinct_antifraud', fn: getHarborSideDialogue, giverMap: 'harbor_police_station', giver: 'police_evidence_locker', clueMap: 'harbor_side', clue: 'harbor_phone_booth', started: 'startedErrandPrecinctFraud', checked: 'checkedHarborFraudBooth', cleared: 'clearedSidePrecinctAntifraud', baseFlags: { cleared101A: true, cleared101B: true, cleared101C: true, cleared101D: true }, seals: [] },
  { id: 'side_pier_fiber_meter', fn: getHarborSideDialogue, giverMap: 'harbor_side', giver: 'harbor_pier_cache', clueMap: 'harbor_side', clue: 'harbor_notice_board', started: 'startedErrandPierFiber', checked: 'checkedHarborCableSpec', cleared: 'clearedSidePierFiberMeter', baseFlags: { solvedHarborPierPuzzle: true, claimedHarborPierCache: true, stampedHarborPier: true }, seals: [] },
  { id: 'side_archives_token_hash', fn: getWestStreetDialogue, giverMap: 'west_archives_2f', giver: 'archives_2f_rare_shelf', clueMap: 'west_archives', clue: 'archives_stacks', started: 'startedErrandArchivesHash', checked: 'checkedArchivesKeyIndex', cleared: 'clearedSideArchivesTokenHash', baseFlags: { cleared101A: true, cleared101B: true, cleared101C: true, cleared101D: true }, seals: [] },
  { id: 'side_annex_nat_pat', fn: getWestStreetDialogue, giverMap: 'west_annex', giver: 'npc_annex_ta', clueMap: 'west_annex', clue: 'annex_rules_board', started: 'startedErrandAnnexNat', checked: 'checkedAnnexNatBoard', cleared: 'clearedSideAnnexNatPat', baseFlags: { completedBlueShieldCeremony: true }, seals: ['soc_seal'] },
  { id: 'side_annex_ipsec', fn: getWestStreetDialogue, giverMap: 'west_annex', giver: 'annex_crucible_terminal', clueMap: 'west_annex', clue: 'annex_coffee_station', started: 'startedErrandAnnexIpsec', checked: 'checkedAnnexIpsecNote', cleared: 'clearedSideAnnexIpsec', baseFlags: { completedBlueShieldCeremony: true }, seals: ['soc_seal'] },
  { id: 'side_expo_cloud_resp', fn: getWestStreetDialogue, giverMap: 'west_gymnasium', giver: 'npc_expo_visitor_1', clueMap: 'west_gymnasium', clue: 'gym_expo_board', started: 'startedErrandExpoCloud', checked: 'checkedExpoCloudBoard', cleared: 'clearedSideExpoCloudResp', baseFlags: { completedBlueShieldCeremony: true }, seals: ['soc_seal'] },
  { id: 'side_expo_ethics_law', fn: getWestStreetDialogue, giverMap: 'west_gymnasium', giver: 'npc_expo_visitor_2', clueMap: 'west_gymnasium', clue: 'expo_checkin_podium', started: 'startedErrandExpoEthics', checked: 'checkedExpoEthicsPodium', cleared: 'clearedSideExpoEthicsLaw', baseFlags: { completedBlueShieldCeremony: true }, seals: ['soc_seal'] },
  { id: 'side_expo_deterrence', fn: getWestStreetDialogue, giverMap: 'west_gymnasium', giver: 'npc_expo_visitor_3', clueMap: 'west_gymnasium', clue: 'expo_vending', started: 'startedErrandExpoDeterrence', checked: 'checkedExpoBlindSpot', cleared: 'clearedSideExpoDeterrence', baseFlags: { completedBlueShieldCeremony: true }, seals: ['soc_seal'] }
];

for (const ec of errandCases) {
  if (!hasProp(ec.giverMap, ec.giver)) fail(`Missing giver prop ${ec.giverMap}:${ec.giver}`);
  if (!hasProp(ec.clueMap, ec.clue)) fail(`Missing clue prop ${ec.clueMap}:${ec.clue}`);

  const callDlg = (target, extra) => {
    const flags = { ...ec.baseFlags, ...extra };
    return ec.fn === getDialogueForTarget
      ? ec.fn(target, flags, '', ec.seals)
      : ec.fn(target, flags, ec.seals);
  };

  // Step 1: fresh offer
  const offer = callDlg(ec.giver, {});
  if (!offer || offer.setFlag !== ec.started || !offer.choices?.length || offer.acceptNav?.destTarget !== ec.clue) {
    fail(`${ec.id} fresh offer invalid: setFlag=${offer?.setFlag}, nav=${offer?.acceptNav?.destTarget}`);
  }
  // Step 2: reminder while in progress
  const remind = callDlg(ec.giver, { [ec.started]: true });
  if (!remind || remind.openTerminal || remind.acceptNav?.destTarget !== ec.clue) {
    fail(`${ec.id} reminder invalid`);
  }
  // Step 3: clue discovery
  const clueDlg = callDlg(ec.clue, { [ec.started]: true });
  if (!clueDlg || clueDlg.setFlag !== ec.checked || clueDlg.acceptNav?.destTarget !== ec.giver) {
    fail(`${ec.id} clue step invalid: setFlag=${clueDlg?.setFlag}, nav=${clueDlg?.acceptNav?.destTarget}`);
  }
  // Step 4: ready to open terminal
  const ready = callDlg(ec.giver, { [ec.started]: true, [ec.checked]: true });
  if (!ready || ready.openTerminal !== ec.id || ready.clearNavId !== `side_${ec.id}`) {
    fail(`${ec.id} ready step invalid: openTerminal=${ready?.openTerminal}, clearNavId=${ready?.clearNavId}`);
  }
  // Step 5: replay when cleared
  const replay = callDlg(ec.giver, { [ec.cleared]: true });
  if (!replay || replay.openTerminal !== ec.id) {
    fail(`${ec.id} replay step invalid`);
  }
}
ok('All 14 newly-errandized side quests pass 5-step dialogue & map-prop simulation!');

// 5. Verify inactive errands do NOT hijack main-story/SQL/Act 3 triggers
const act3Crypto = getDialogueForTarget(
  'for_2f_spectrum',
  { reportedAct3Firewall: true, clearedAct3Crypto: false, startedErrandCtfCrypto: true },
  '',
  ['forensics_seal']
);
assert.strictEqual(act3Crypto.openTerminal, 'act3_crypto_vault');
const sqlStacks = getWestStreetDialogue('archives_stacks', {}, []);
assert.strictEqual(sqlStacks.openTerminal, 'sql_101_basics');
const s101Access = getDialogueForTarget('study_desk_2f', {}, '', []);
assert.strictEqual(s101Access.openTerminal, 'cyber101_access');
ok('Main-story, Act 3 Crucible, and SQL 101 triggers preserved cleanly!');

// 6. Hygiene check: ZERO em-dashes, ZERO en-dashes, ZERO border-left: across touched files
const touched = [
  'src/overlays/minigames/rhythmTapMinigame.js',
  'src/overlays/minigames/boardLogicMinigame.js',
  'src/overlays/TerminalOverlay.js',
  'src/overlays/QuestBookOverlay.js',
  'src/data/chapters/cyberSideQuests.js',
  'src/data/chapters/cyberSideQuestsPhase3.js',
  'src/data/dialogues/prologue.js',
  'src/data/dialogues/westStreet.js',
  'src/data/dialogues/harborSide.js',
  'src/systems/SaveManager.js'
];
for (const rel of touched) {
  const txt = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  if (txt.includes('\u2014')) fail(`Em-dash found in ${rel}`);
  if (txt.includes('\u2013')) fail(`En-dash found in ${rel}`);
  if (/border-left\s*:/i.test(txt)) fail(`border-left CSS found in ${rel}`);
}
ok('Zero em-dashes, zero en-dashes, zero border-left CSS across all 10 touched files!');

if (errors.length) {
  console.error(`\nTOTAL ERRORS: ${errors.length}`);
  process.exit(1);
}
console.log('\nALL SIDE QUEST V2 CHECKS PASSED!');
