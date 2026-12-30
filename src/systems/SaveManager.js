// Offline-first SaveManager (schemaVersion 1 with integrity checksum)
// Uses localStorage for browser prototyping and keeps a clean adapter boundary for Capacitor SQLite in Step 7

const STORAGE_KEY = 'cyber_academy_save_v1';
const SCHEMA_VERSION = 1;

const VALID_MAPS = new Set([
  'dorm_room',
  'dorm_hallway',
  'campus_quad',
  'orientation_hall',
  'academic_2f',
  'academic_3f',
  'cafe_linux_lab',
  'cafe_2f',
  'south_campus',
  'arcade_merch_wing',
  'ai_robotics_studio',
  'ai_studio_2f',
  'forensics_tower',
  'forensics_2f',
  'soc_command',
  'soc_2f',
  'west_street',
  'west_gymnasium',
  'west_archives',
  'west_archives_2f',
  'west_annex',
  'west_konbini',
  'harbor_side',
  'harbor_post_office',
  'harbor_police_station'
]);

export function createDefaultSave() {
  return {
    schemaVersion: SCHEMA_VERSION,
    savedAt: null,
    player: {
      name: 'Cadet',
      gender: 'male',
      currentMap: 'dorm_room',
      tileX: 7.5,
      tileY: 5.125,
      facing: 'right',
      appearance: {
        base: 'player',
        skin: 'default',
        hair: 'default',
        outfit: 'default',
        acc: 'none',
        accColor: '#38bdf8'
      }
    },
    progress: {
      storyChapter: 1,
      earnedSeals: [],
      completedPuzzles: [],
      journalEntries: [],
      storyFlags: {
        readRejectionText: false,
        metDeanVera: false,
        gotCyberDeck: false,
        cleared101A: false,
        cleared101B: false,
        cleared101C: false,
        cleared101D: false,
        seenAct1AlarmCutscene: false,
        skippedBootcamp: false,
        inspectedOsintBoard: false,
        inspectedRosterBook: false,
        reportedDept1Complete: false,
        talkedKaiCafe: false,
        inspectedCafePhishing: false,
        reportedDept2Complete: false,
        talkedMentorLeo: false,
        inspectedMerchBoard: false,
        reportedDept3Complete: false,
        talkedDrSolisLab: false,
        inspectedAiPolicyBoard: false,
        inspectedProjectNotes: false,
        reportedDept4Complete: false,
        talkedKaelTower: false,
        inspectedCorruptedBanner: false,
        inspectedPcapRack: false,
        reportedDept5Complete: false,
        talkedVeraSoc: false,
        inspectedSocCaseWall: false,
        inspectedSocBadgeLog: false,
        completedBlueShieldCeremony: false,
        seenMikaCh2Cutscene: false,
        seenMikaCh4Cutscene: false,
        talkedMilo2F: false,
        foundStickyTicket2F: false,
        patchedLabServer2F: false,
        talkedTessaCafe2F: false,
        inspectedWifiNotice2F: false,
        clearedCafe2fWifiQuest: false,
        sawMikaAtTower: false,
        unmaskedPhantomPacket: false,
        clearedSql101: false,
        clearedSqlQuest1: false,
        clearedSqlQuest2: false,
        clearedSqlQuest3: false,
        clearedSqlQuestPost2: false,
        solvedHarborPierPuzzle: false,
        claimedHarborPierCache: false,
        clearedLighthouseBeacon: false,
        startedHarborScavenger: false,
        stampedHarborPier: false,
        stampedHarborBar: false,
        stampedHarborTruck: false,
        stampedHarborLighthouse: false,
        completedHarborScavenger: false,
        clearedBeachVolleyball: false,
        clearedSideExtensionLens: false,
        clearedSideFido2Check: false,
        clearedSideDormAtbash: false,
        clearedSideIamTriage: false,
        clearedSideAuthBurst: false,
        startedErrandDormAtbash: false,
        reportedErrandDormAtbash: false,
        startedErrandCafeExt: false,
        foundBenExtChecklist: false,
        startedErrandWestQuishing: false,
        checkedWestQrPhone: false,
        checkedWestQrVending: false,
        reportedErrandWestQuishing: false,
        startedErrandHarborFido2: false,
        capturedBeachPortalSample: false,
        reportedErrandHarborFido2: false,
        clearedSideDroneDualUse: false,
        clearedSideVendingGlitch: false,
        clearedSideCtfCryptoLab: false,
        clearedSideSocRansomware: false,
        clearedSideWestQuishing: false,
        clearedSidePrecinctAntifraud: false,
        clearedSideArchivesTokenHash: false,
        clearedSidePierFiberMeter: false,
        clearedSideAnnexIpsec: false,
        clearedSideAnnexNatPat: false,
        clearedSideExpoCloudResp: false,
        clearedSideExpoEthicsLaw: false,
        clearedSideExpoDeterrence: false,
        startedErrandIamTriage: false,
        checkedIamTicketDesk: false,
        startedErrandAuthBurst: false,
        checkedAuthBadgeLog: false,
        startedErrandDroneDualUse: false,
        checkedDroneFlightBench: false,
        startedErrandVendingGlitch: false,
        checkedArcadeVoucherLog: false,
        startedErrandCtfCrypto: false,
        checkedForensicsSpectrum: false,
        startedErrandSocRansom: false,
        checkedSocTabletopWall: false,
        startedErrandPrecinctFraud: false,
        checkedHarborFraudBooth: false,
        startedErrandPierFiber: false,
        checkedHarborCableSpec: false,
        startedErrandArchivesHash: false,
        checkedArchivesKeyIndex: false,
        startedErrandAnnexNat: false,
        checkedAnnexNatBoard: false,
        startedErrandAnnexIpsec: false,
        checkedAnnexIpsecNote: false,
        startedErrandExpoCloud: false,
        checkedExpoCloudBoard: false,
        startedErrandExpoEthics: false,
        checkedExpoEthicsPodium: false,
        startedErrandExpoDeterrence: false,
        checkedExpoBlindSpot: false
      }
    },
    reviewer: {
      unlockedGuideCards: [],
      drillBestTimesMs: {},
      masteryStars: {},
      triviaBestScore: 0,
      triviaBestStreak: 0,
      arcadeScores: {
        flappy: 0,
        cipherle: 0,
        entropy: 0,
        sweeper: 0,
        invaders: 0,
        chaser: 0,
        volleyball: 0
      }
    },
    checksum: ''
  };
}

// Fast, deterministic offline checksum (two independent 32-bit FNV-1a passes -> 16-char hex tag)
// Works reliably offline across localhost, file://, and Capacitor Android WebViews
function computeChecksum(payload) {
  const canonical = JSON.stringify({
    schemaVersion: payload.schemaVersion,
    savedAt: payload.savedAt,
    player: payload.player,
    progress: payload.progress,
    reviewer: payload.reviewer
  });

  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < canonical.length; i += 1) {
    const c = canonical.charCodeAt(i);
    h1 ^= c;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= c + ((i + 1) & 0xff);
    h2 = Math.imul(h2, 0x85ebca6b);
  }

  const hex1 = (h1 >>> 0).toString(16).padStart(8, '0');
  const hex2 = (h2 >>> 0).toString(16).padStart(8, '0');
  return `ca1-${hex1}${hex2}`;
}

function normalizeSave(raw) {
  const base = createDefaultSave();
  if (!raw || typeof raw !== 'object') return base;

  const mapName = VALID_MAPS.has(raw.player?.currentMap)
    ? raw.player.currentMap
    : base.player.currentMap;

  return {
    schemaVersion: SCHEMA_VERSION,
    savedAt: typeof raw.savedAt === 'string' ? raw.savedAt : null,
    player: {
      name: typeof raw.player?.name === 'string' ? raw.player.name : base.player.name,
      gender: raw.player?.gender === 'female' ? 'female' : 'male',
      currentMap: mapName,
      tileX: Number.isFinite(raw.player?.tileX) ? raw.player.tileX : base.player.tileX,
      tileY: Number.isFinite(raw.player?.tileY) ? raw.player.tileY : base.player.tileY,
      facing: ['up', 'down', 'left', 'right'].includes(raw.player?.facing)
        ? raw.player.facing
        : 'down',
      appearance: {
        ...base.player.appearance,
        ...(raw.player?.appearance && typeof raw.player.appearance === 'object'
          ? raw.player.appearance
          : {})
      }
    },
    progress: {
      storyChapter: Number.isInteger(raw.progress?.storyChapter) ? raw.progress.storyChapter : 1,
      earnedSeals: Array.isArray(raw.progress?.earnedSeals) ? [...raw.progress.earnedSeals] : [],
      completedPuzzles: Array.isArray(raw.progress?.completedPuzzles)
        ? [...raw.progress.completedPuzzles]
        : [],
      journalEntries: Array.isArray(raw.progress?.journalEntries)
        ? [...raw.progress.journalEntries]
        : [],
      storyFlags: {
        ...base.progress.storyFlags,
        ...(raw.progress?.storyFlags || {})
      }
    },
    reviewer: {
      unlockedGuideCards: Array.isArray(raw.reviewer?.unlockedGuideCards)
        ? [...raw.reviewer.unlockedGuideCards]
        : [],
      drillBestTimesMs:
        raw.reviewer?.drillBestTimesMs && typeof raw.reviewer.drillBestTimesMs === 'object'
          ? { ...raw.reviewer.drillBestTimesMs }
          : {},
      masteryStars:
        raw.reviewer?.masteryStars && typeof raw.reviewer.masteryStars === 'object'
          ? { ...raw.reviewer.masteryStars }
          : {},
      triviaBestScore: Number.isFinite(raw.reviewer?.triviaBestScore)
        ? raw.reviewer.triviaBestScore
        : 0,
      triviaBestStreak: Number.isFinite(raw.reviewer?.triviaBestStreak)
        ? raw.reviewer.triviaBestStreak
        : 0,
      arcadeScores: {
        flappy: Number.isFinite(raw.reviewer?.arcadeScores?.flappy)
          ? raw.reviewer.arcadeScores.flappy
          : 0,
        cipherle: Number.isFinite(raw.reviewer?.arcadeScores?.cipherle)
          ? raw.reviewer.arcadeScores.cipherle
          : 0,
        entropy: Number.isFinite(raw.reviewer?.arcadeScores?.entropy)
          ? raw.reviewer.arcadeScores.entropy
          : 0,
        sweeper: Number.isFinite(raw.reviewer?.arcadeScores?.sweeper)
          ? raw.reviewer.arcadeScores.sweeper
          : 0,
        invaders: Number.isFinite(raw.reviewer?.arcadeScores?.invaders)
          ? raw.reviewer.arcadeScores.invaders
          : 0,
        chaser: Number.isFinite(raw.reviewer?.arcadeScores?.chaser)
          ? raw.reviewer.arcadeScores.chaser
          : 0,
        volleyball: Number.isFinite(raw.reviewer?.arcadeScores?.volleyball)
          ? raw.reviewer.arcadeScores.volleyball
          : 0
      }
    },
    checksum: typeof raw.checksum === 'string' ? raw.checksum : ''
  };
}

class SaveManager {
  constructor() {
    this.lastStatus = 'NEW GAME';
  }

  load() {
    try {
      const text = window.localStorage.getItem(STORAGE_KEY);
      if (!text) {
        this.lastStatus = 'NEW GAME';
        return { ok: true, isNew: true, data: createDefaultSave() };
      }

      const parsed = JSON.parse(text);
      if (parsed.schemaVersion !== SCHEMA_VERSION) {
        console.warn('[SaveManager] Unsupported schema version, resetting to default save.');
        this.lastStatus = 'SCHEMA RESET';
        return { ok: false, isNew: true, data: createDefaultSave() };
      }

      const normalized = normalizeSave(parsed);
      const rawExpected = computeChecksum(parsed);
      const normExpected = computeChecksum(normalized);
      const checksumOk = parsed.checksum === rawExpected || normalized.checksum === normExpected;
      if (!checksumOk) {
        console.warn('[SaveManager] Save integrity checksum mismatch! Falling back to fresh save.');
        this.lastStatus = 'CHECKSUM MISMATCH';
        return { ok: false, isNew: true, data: createDefaultSave() };
      }

      this.lastStatus = 'VERIFIED';
      return { ok: true, isNew: false, data: normalized };
    } catch (err) {
      console.warn('[SaveManager] Failed to load local save:', err);
      this.lastStatus = 'LOAD ERROR';
      return { ok: false, isNew: true, data: createDefaultSave() };
    }
  }

  save(state) {
    const normalized = normalizeSave(state);
    normalized.savedAt = new Date().toISOString();
    normalized.checksum = computeChecksum(normalized);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      this.lastStatus = 'VERIFIED';
      return { ok: true, data: normalized };
    } catch (err) {
      console.error('[SaveManager] Failed to save locally:', err);
      this.lastStatus = 'WRITE ERROR';
      return { ok: false, data: normalized };
    }
  }

  reset() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      console.warn('[SaveManager] Could not clear localStorage:', err);
    }
    this.lastStatus = 'NEW GAME';
    return createDefaultSave();
  }
}

export const saveManager = new SaveManager();
