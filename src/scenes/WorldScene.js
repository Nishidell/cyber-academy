import Phaser from 'phaser';
import { DialogueBox } from '../systems/DialogueBox.js';
import { WorldHud } from '../systems/WorldHud.js';
import { CutsceneDirector } from '../systems/CutsceneDirector.js';
import { saveManager } from '../systems/SaveManager.js';
import { soundManager } from '../systems/SoundManager.js';
import { getActiveQuest, getGateBlockMessage } from '../systems/QuestManager.js';
import { findRouteToTarget, resolveMainQuestDestination } from '../systems/QuestNavigator.js';
import { getDialogueForTarget } from '../data/dialogues/prologue.js';
import {
  CYBER101_A_DATA,
  CYBER101_B_DATA,
  CYBER101_C_DATA,
  CYBER101_D_DATA
} from '../data/chapters/cyber101_fundamentals.js';
import { DEPT1_DATA } from '../data/chapters/dept1_orientation.js';
import { DEPT2_DATA } from '../data/chapters/dept2_cafe_linux.js';
import { DEPT3_DATA } from '../data/chapters/dept3_arcade_merch.js';
import { DEPT4_DATA } from '../data/chapters/dept4_ai_robotics.js';
import { DEPT5_DATA } from '../data/chapters/dept5_forensics.js';
import { DEPT6_DATA } from '../data/chapters/dept6_soc_command.js';
import {
  ACT3_OSI_DATA,
  ACT3_FIREWALL_DATA,
  ACT3_CRYPTO_DATA
} from '../data/chapters/act3_crucible.js';
import { ALL_SQL_QUESTS } from '../data/chapters/sqlHelperQuests.js';
import { CYBER_SIDE_QUESTS } from '../data/chapters/cyberSideQuests.js';
import { HARBOR_LIGHTHOUSE_DATA, HARBOR_SCAVENGER_SPOTS } from '../data/chapters/harborSideQuests.js';
import { getGuideCardsByIds } from '../data/guide-cards/index.js';
import { touchControls } from '../overlays/TouchControls.js';
import { cyberDeck } from '../overlays/CyberDeckOverlay.js';
import { questBookOverlay } from '../overlays/QuestBookOverlay.js';
import { settingsOverlay } from '../overlays/SettingsOverlay.js';
import { creditsOverlay } from '../overlays/CreditsOverlay.js';
import { terminalOverlay } from '../overlays/TerminalOverlay.js';
import { sqlHubOverlay } from '../overlays/SqlHubOverlay.js';
import { gymTrackOverlay } from '../overlays/GymTrackOverlay.js';
import { tutorialOverlay } from '../overlays/TutorialOverlay.js';
import { wardrobeOverlay } from '../overlays/WardrobeOverlay.js';
import { bitBotTrivia } from '../overlays/BitBotTriviaOverlay.js';
import { arcadeCabinet } from '../overlays/ArcadeCabinetOverlay.js';
import { beachVolleyballOverlay } from '../overlays/BeachVolleyballOverlay.js';
import { harborPhotoAlbumOverlay } from '../overlays/HarborPhotoAlbumOverlay.js';
import { blueShieldCeremony } from '../overlays/BlueShieldCeremonyOverlay.js';
import { elevatorOverlay, ACADEMIC_FLOORS } from '../overlays/ElevatorOverlay.js';
import { busStopOverlay } from '../overlays/BusStopOverlay.js';
import {
  applyPlayerAppearance,
  CUSTOM_PLAYER_ANIM_PREFIX
} from '../systems/PlayerSpriteFactory.js';
import {
  getCrushProfile,
  personalizeDialoguePages,
  personalizeText
} from '../systems/PlayerProfile.js';

const MOVE_SPEED = 80;
const INTERACT_REACH = 9;
const DOOR_COOLDOWN_MS = 2000;

const MAP_TITLES = {
  dorm_room: 'RM 101: YOUR SUITE',
  dorm_hallway: 'CADET DORM HALL 1F',
  campus_quad: 'CAMPUS QUAD',
  orientation_hall: 'ACADEMIC HALL 1F: ORIENTATION',
  academic_2f: 'ACADEMIC HALL 2F: CYBER 101 CLASSROOM',
  academic_3f: 'ACADEMIC HALL 3F: CRUCIBLE SUITE',
  cafe_linux_lab: 'DEPT 2: CAFE & LINUX LAB (1F)',
  cafe_2f: 'CAFE 2F: STUDY & WI-FI LAB',
  south_campus: 'SOUTH CAMPUS PLAZA',
  arcade_merch_wing: 'DEPT 3: ARCADE & MERCH WING',
  ai_robotics_studio: 'DEPT 4: AI & ROBOTICS STUDIO (1F)',
  ai_studio_2f: 'DEPT 4 2F: ROBOTICS SANDBOX LOFT',
  forensics_tower: 'DEPT 5: FORENSICS & SIGNALS TOWER (1F)',
  forensics_2f: 'DEPT 5 2F: SIGNALS OBSERVATORY',
  soc_command: 'DEPT 6: SOC COMMAND (1F)',
  soc_2f: 'DEPT 6 2F: BLUE SHIELD CEREMONY HALL',
  west_street: 'UNIVERSITY WEST STREET',
  west_gymnasium: 'GYMNASIUM & CYBER EXPO',
  west_archives: 'METRO ARCHIVES 1F: LIBRARY',
  west_archives_2f: 'METRO ARCHIVES 2F: RARE STACKS',
  west_annex: 'SECURITY DEFENSE ANNEX',
  west_konbini: 'BYTE MART 24H',
  harbor_side: 'HARBOR SIDE & BEACH PROMENADE',
  harbor_post_office: 'HARBOR POST OFFICE (1F)',
  harbor_police_station: 'HARBOR POLICE PRECINCT (1F)'
};

const CHARACTER_KEYS = [
  'player',
  'npc_adam',
  'npc_amelia',
  'npc_bob',
  'npc_leo',
  'npc_solis',
  'npc_tuxworth',
  'npc_kael',
  'npc_stu_01',
  'npc_stu_02',
  'npc_stu_03',
  'npc_stu_04',
  'npc_stu_05',
  'npc_stu_06',
  'npc_stu_07',
  'npc_stu_08',
  'npc_stu_09',
  'npc_stu_10',
  'npc_stu_11',
  'npc_stu_12',
  'npc_postman_ben',
  'npc_postman_maya'
];

// Depth bands keep layered tiles, ground shadows, Y-sorted trees/characters, and HUD cleanly ordered
const DEPTH_DECAL = 4;
const DEPTH_SHADOW = 5;
const DEPTH_Y_BASE = 100;
const DEPTH_OVERHEAD_LAYER = 1000;
const DEPTH_SIGN = 1100;
const DEPTH_FLYING = 1150;
const DEPTH_HUD = 2000;

export class WorldScene extends Phaser.Scene {
  constructor() {
    super('WorldScene');
    this.mapKey = 'dorm_room';
    this.spawnName = 'player_spawn';
    this.facing = 'down';
    this.interactables = [];
    this.zones = [];
    this.activeZoneTitle = '';
    this.pierCrates = [];
    this.pierBollards = [];
    this.pierPushHoldMs = 0;
    this.pierPushDir = '';
    this.critters = [];
    this.walkingNpcs = [];
    this.activeTarget = null;
    this.dialogueBox = null;
    this.worldHud = null;
    this.navArrow = null;
    this.navRoute = null;
    this.navTargetObj = null;
    this.savedPosition = null;
    this.saveToastTimer = null;
    this.isTransitioning = false;
    this.doorCooldownUntil = 0;
    this.requireActionReleaseAfterDoor = false;
  }

  init(data) {
    this.mapKey = data?.mapKey || 'dorm_room';
    this.spawnName = data?.spawnName || 'player_spawn';
    this.savedPosition = data?.savedPosition || null;
    this.cameFromDoor = Boolean(data?.cameFromDoor);
    this.isTransitioning = false;
    this.doorCooldownUntil = this.cameFromDoor ? performance.now() + DOOR_COOLDOWN_MS : 0;
    this.requireActionReleaseAfterDoor = Boolean(this.cameFromDoor);
    this.activeTarget = null;
    this.navArrow = null;
    this.navRoute = null;
    this.navTargetObj = null;
    this.critters = [];
    this.walkingNpcs = [];
    this.zones = [];
    this.activeZoneTitle = '';
    this.pierCrates = [];
    this.pierBollards = [];
    this.pierPushHoldMs = 0;
    this.pierPushDir = '';

    // Ensure registry defaults exist even if WorldScene starts directly
    if (!this.registry.get('storyFlags')) {
      this.registry.set('storyFlags', {
        readRejectionText: false,
        metDeanVera: false,
        gotCyberDeck: false,
        sawMikaAtTower: false,
        unmaskedPhantomPacket: false
      });
    }
    if (!this.registry.get('earnedSeals')) this.registry.set('earnedSeals', []);
    if (!this.registry.get('completedPuzzles')) this.registry.set('completedPuzzles', []);
    if (!this.registry.get('journalEntries')) this.registry.set('journalEntries', []);
    if (!this.registry.get('unlockedGuideCards')) this.registry.set('unlockedGuideCards', []);
    if (!this.registry.get('guideCards')) this.registry.set('guideCards', []);
    if (!this.registry.get('drillBestTimesMs')) this.registry.set('drillBestTimesMs', {});
    if (!this.registry.get('masteryStars')) this.registry.set('masteryStars', {});
    if (!this.registry.get('triviaBestScore')) this.registry.set('triviaBestScore', 0);
    if (!this.registry.get('triviaBestStreak')) this.registry.set('triviaBestStreak', 0);
    if (!this.registry.get('arcadeScores')) {
      this.registry.set('arcadeScores', {
        flappy: 0,
        cipherle: 0,
        entropy: 0,
        sweeper: 0,
        invaders: 0,
        chaser: 0,
        volleyball: 0
      });
    }
    if (!this.registry.get('playerName')) this.registry.set('playerName', 'Cadet');
    if (!this.registry.get('playerGender')) this.registry.set('playerGender', 'male');
    if (!this.registry.get('playerAppearance')) {
      this.registry.set('playerAppearance', {
        base: 'player',
        skin: 'default',
        hair: 'default',
        outfit: 'default',
        acc: 'none',
        accColor: '#38bdf8'
      });
    }
  }

  create() {
    touchControls.init();
    touchControls.reset();
    touchControls.setGameplayHudVisible(true);
    touchControls.setMenuHandler(() => this.openCyberDeck('home'));
    touchControls.setQuestBookHandler(() => this.openQuestBook());
    touchControls.setSettingsHandler(() => this.openSettings());

    // Play selected Campus Radio track (or Harbor Side coastal BGM) + zone-specific outdoor ambience
    const ambienceMode =
      this.mapKey === 'west_street'
        ? 'city'
        : this.mapKey === 'campus_quad' || this.mapKey === 'south_campus'
          ? 'campus'
          : 'none';
    if (this.mapKey === 'harbor_side') {
      soundManager.setMapBgmOverride('assets/audio/bgm/panorama.mp3', 0.42);
    } else if (this.mapKey === 'harbor_post_office' || this.mapKey === 'harbor_police_station') {
      soundManager.setMapBgmOverride('assets/audio/bgm/bus_shelter_jazz.mp3', 0.4);
    } else {
      soundManager.setMapBgmOverride(null);
    }
    soundManager.playBgm();
    soundManager.setZoneAmbience(ambienceMode);

    if (!this.cache.tilemap.exists(this.mapKey)) {
      console.warn(`[WorldScene] Map "${this.mapKey}" not yet cached; reloading BootScene.`);
      this.scene.start('BootScene');
      return;
    }

    const map = this.make.tilemap({ key: this.mapKey });
    this.physics.world.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

    // Register only the tilesets referenced by this map
    const mapTilesets = map.tilesets
      .map((ts) => map.addTilesetImage(ts.name, ts.name))
      .filter(Boolean);

    // Layered Tiled architecture: ground -> paths/walls -> buildings -> furniture -> Y-sorted entities -> overhead
    this.createLayerIfPresent(map, 'ground', mapTilesets, 0);
    this.createLayerIfPresent(map, 'walls', mapTilesets, 1);
    this.createLayerIfPresent(map, 'floor_decor', mapTilesets, 2);
    this.createLayerIfPresent(map, 'furniture', mapTilesets, 3);
    this.createLayerIfPresent(map, 'overhead', mapTilesets, DEPTH_OVERHEAD_LAYER);

    this.colliders = this.physics.add.staticGroup();
    this.buildCollisions(map);

    this.ensureCharacterAnimations();
    this.ensureNatureAnimations();

    this.interactables = [];
    this.zones = [];
    this.occluders = [];
    this.loadObjects(map);
    if (this.mapKey === 'harbor_side') {
      this.initHarborPierPuzzle();
    }

    this.createPlayer(map);
    this.separateWalkersFromPlayerSpawn();
    this.physics.add.collider(this.player, this.colliders);

    // Smooth camera follow with smart centering for compact rooms and edge-to-edge fullscreen outdoors
    this.currentMap = map;
    this.updateCameraLayout();
    this.cameras.main.startFollow(this.player, true, 0.18, 0.18);
    this.cameras.main.fadeIn(180, 20, 24, 36);

    this.setupInput();
    this.createHud();
    this.createQuestMarker();
    this.createNavArrow();
    this.refreshQuestHud();
    this.dialogueBox = new DialogueBox(this, DEPTH_HUD + 10);
    this.cutscene = new CutsceneDirector(this);

    this.handleResize = () => {
      this.updateCameraLayout();
      this.layoutHud();
      this.dialogueBox?.layout();
    };
    this.scale.on('resize', this.handleResize);

    // Auto-save exact spawn coordinates when arriving at a new map through a door
    if (this.cameFromDoor) {
      this.persistSave(false);
    }

    // Trigger Pokemon-style live Mika / Ren story cutscenes on arrival in Chapters 2 & 4
    this.time.delayedCall(340, () => {
      this.checkArrivalCutscenes();
    });

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', this.handleResize);
      touchControls.setDialogueMode(false);
      questBookOverlay.close();
      settingsOverlay.close();
      creditsOverlay.close();
      beachVolleyballOverlay.close();
      harborPhotoAlbumOverlay.close();
      this.cutscene?.destroy();
      this.dialogueBox?.destroy();
      this.worldHud?.destroy();
    });
  }

  updateCameraLayout() {
    if (!this.currentMap) return;
    const vw = this.scale.width;
    const vh = this.scale.height;
    const mapW = this.currentMap.widthInPixels;
    const mapH = this.currentMap.heightInPixels;
    const isOutdoor =
      this.mapKey === 'campus_quad' ||
      this.mapKey === 'south_campus' ||
      this.mapKey === 'west_street' ||
      this.mapKey === 'harbor_side';

    // Reserve clean clearance beneath the top-left HUD so upper-left room furniture & "!" markers are NEVER covered!
    const topHudReserve = isOutdoor ? 0 : 28;
    const bottomReserve = isOutdoor ? 0 : 12;
    const padX = vw > mapW ? (vw - mapW) / 2 : 0;

    if (!isOutdoor && vh >= mapH + topHudReserve) {
      const usableH = vh - topHudReserve - bottomReserve;
      const topPad = topHudReserve + Math.max(0, Math.floor((usableH - mapH) / 2));
      const botPad = Math.max(bottomReserve, vh - mapH - topPad);
      this.cameras.main.setBounds(-padX, -topPad, mapW + padX * 2, mapH + topPad + botPad);
    } else if (!isOutdoor) {
      this.cameras.main.setBounds(
        -padX,
        -topHudReserve,
        mapW + padX * 2,
        mapH + topHudReserve + bottomReserve
      );
    } else {
      const padY = vh > mapH ? (vh - mapH) / 2 : 0;
      this.cameras.main.setBounds(-padX, -padY, mapW + padX * 2, mapH + padY * 2);
    }
  }

  createLayerIfPresent(map, layerName, tilesets, depth) {
    if (!map.getLayer(layerName)) return null;
    const layer = map.createLayer(layerName, tilesets, 0, 0);
    if (layer) layer.setDepth(depth);
    return layer;
  }

  buildCollisions(map) {
    const collisionLayer = map.getLayer('collisions');
    if (!collisionLayer) return;

    for (let row = 0; row < collisionLayer.height; row += 1) {
      for (let col = 0; col < collisionLayer.width; col += 1) {
        const tile = collisionLayer.data[row][col];
        if (!tile || tile.index <= 0) continue;

        const cx = tile.pixelX + tile.width / 2;
        const cy = tile.pixelY + tile.height / 2;
        const block = this.add.rectangle(cx, cy, tile.width, tile.height, 0x000000, 0);
        this.physics.add.existing(block, true);
        this.colliders.add(block);
      }
    }
  }

  buildAmbientPlazaOverrides(mapKey) {
    const pickShuffled = (list) => {
      const copy = [...list];
      for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };

    const configs = {
      south_campus: {
        npcs: [
          'npc_study_a',
          'npc_study_b',
          'npc_east_patio',
          'npc_texting_student',
          'npc_stroll_south_1',
          'npc_stroll_south_2'
        ],
        seatedSlots: [
          { x: 64, y: 172, mode: 'sit-right', facing: 'right' },
          { x: 64, y: 190, mode: 'sit-right', facing: 'right' },
          { x: 432, y: 172, mode: 'sit-left', facing: 'left' },
          { x: 432, y: 190, mode: 'sit-left', facing: 'left' },
          { x: 194, y: 180, mode: 'sit-right', facing: 'right' },
          { x: 304, y: 180, mode: 'sit-left', facing: 'left' }
        ],
        roamingSlots: [
          {
            x: 148,
            y: 152,
            facing: 'right',
            walkSpeed: 26,
            patrol: '104,154;256,154;408,154;256,154'
          },
          {
            x: 180,
            y: 260,
            facing: 'right',
            walkSpeed: 24,
            patrol: '180,260;312,260;312,358;180,358'
          },
          {
            x: 112,
            y: 218,
            facing: 'right',
            walkSpeed: 24,
            patrol: '96,218;180,218;96,218'
          },
          {
            x: 356,
            y: 218,
            facing: 'left',
            walkSpeed: 24,
            patrol: '348,218;420,218;348,218'
          }
        ],
        minSeated: 3,
        maxSeated: 4
      },
      campus_quad: {
        npcs: [
          'npc_quad_patio',
          'npc_quad_patio_2',
          'npc_stroll_quad_1',
          'npc_stroll_quad_2',
          'npc_quad_coffee'
        ],
        seatedSlots: [
          { x: 366, y: 232, mode: 'sit-right', facing: 'right' },
          { x: 434, y: 232, mode: 'sit-left', facing: 'left' }
        ],
        roamingSlots: [
          {
            x: 88,
            y: 168,
            facing: 'right',
            walkSpeed: 26,
            patrol: '88,172;256,172;424,172;256,172'
          },
          {
            x: 312,
            y: 214,
            facing: 'down',
            walkSpeed: 22,
            patrol: '210,212;312,212;312,286;210,286;312,286;312,212'
          },
          { x: 444, y: 128, mode: 'phone', facing: 'left' },
          { x: 148, y: 238, mode: 'phone', facing: 'left' }
        ],
        minSeated: 1,
        maxSeated: 2
      }
    };

    const cfg = configs[mapKey];
    if (!cfg) return null;

    // Rotate away from the previous visit's seated set so re-entering the plaza visibly feels alive
    const lastKey = `ambientSeated_${mapKey}`;
    const prevSeated = this.registry.get(lastKey) || [];
    let orderedNpcs = pickShuffled(cfg.npcs);
    const seatedCount = Phaser.Math.Between(cfg.minSeated, cfg.maxSeated);
    if (prevSeated.length > 0) {
      // Bias previously walking NPCs toward sitting next, while still keeping randomness
      const prevSet = new Set(prevSeated);
      const freshSitters = pickShuffled(cfg.npcs.filter((n) => !prevSet.has(n)));
      const prevSitters = pickShuffled(cfg.npcs.filter((n) => prevSet.has(n)));
      orderedNpcs = [...freshSitters, ...prevSitters];
    }

    const seatedSlots = pickShuffled(cfg.seatedSlots);
    const roamingSlots = pickShuffled(cfg.roamingSlots);
    const overrides = new Map();
    const nextSeated = [];

    orderedNpcs.forEach((npcName, idx) => {
      if (idx < seatedCount && idx < seatedSlots.length) {
        overrides.set(npcName, seatedSlots[idx]);
        nextSeated.push(npcName);
      } else {
        const roamIdx = idx - seatedCount;
        const slot = roamingSlots[roamIdx % roamingSlots.length];
        overrides.set(npcName, slot);
      }
    });

    this.registry.set(lastKey, nextSeated);
    return overrides;
  }

  loadObjects(map) {
    const objectLayer = map.getObjectLayer('objects');
    if (!objectLayer) return;

    const ambientOverrides = this.buildAmbientPlazaOverrides(this.mapKey);

    for (const obj of objectLayer.objects) {
      const props = extractProperties(obj.properties);

      if (obj.type === 'collider') {
        const cw = Math.max(2, obj.width || 8);
        const ch = Math.max(2, obj.height || 8);
        const box = this.add.rectangle(obj.x + cw / 2, obj.y + ch / 2, cw, ch, 0x000000, 0);
        this.physics.add.existing(box, true);
        this.colliders.add(box);
        continue;
      }

      if (obj.type === 'nature') {
        this.spawnNatureObject(obj, props);
        continue;
      }

      if (obj.type === 'zone') {
        this.zones.push({
          title: props.title || obj.name,
          left: obj.x,
          top: obj.y,
          right: obj.x + obj.width,
          bottom: obj.y + obj.height
        });
        continue;
      }

      if (obj.type === 'sign') {
        this.add
          .text(obj.x, obj.y, props.text || obj.name, {
            fontFamily: "'Pixelify Sans', monospace",
            fontSize: '7.5px',
            color: '#ffffff',
            backgroundColor: '#1e293b',
            padding: { x: 3, y: 1 }
          })
          .setOrigin(0.5)
          .setDepth(DEPTH_SIGN);
        continue;
      }

      if (obj.type === 'npc') {
        const ov = ambientOverrides?.get(obj.name);
        if (ov) {
          const placedObj = { ...obj, x: ov.x, y: ov.y };
          const placedProps = { ...props };
          delete placedProps.mode;
          delete placedProps.patrol;
          delete placedProps.walkSpeed;
          if (ov.mode) placedProps.mode = ov.mode;
          if (ov.facing) placedProps.facing = ov.facing;
          if (ov.patrol) placedProps.patrol = ov.patrol;
          if (ov.walkSpeed) placedProps.walkSpeed = ov.walkSpeed;
          this.spawnNpc(placedObj, placedProps);
        } else {
          this.spawnNpc(obj, props);
        }
        continue;
      }

      if (obj.type === 'door') {
        this.interactables.push({
          kind: 'door',
          name: obj.name,
          label: props.label || 'ENTER',
          targetMap: props.targetMap,
          targetSpawn: props.targetSpawn || 'player_spawn',
          x: obj.x + obj.width / 2,
          y: obj.y + obj.height / 2,
          width: obj.width,
          height: obj.height
        });
        continue;
      }

      if (obj.type === 'interactable') {
        this.interactables.push({
          kind: 'interactable',
          name: obj.name,
          label: props.label || obj.name,
          promptText: props.promptText || `Interacted with ${obj.name}.`,
          x: obj.x + obj.width / 2,
          y: obj.y + obj.height / 2,
          width: obj.width,
          height: obj.height
        });
      }
    }
  }

  spawnNatureObject(obj, props) {
    const key = props.key;
    if (!key || !this.textures.exists(key)) return;

    const anchorX = props.anchorX ?? 8;
    const anchorY = props.anchorY ?? 8;
    const topLeftX = obj.x - anchorX;
    const topLeftY = obj.y - anchorY;

    if (props.shadow) {
      const [rx, ry, dx, dy] = props.shadow.split(',').map(Number);
      this.add
        .ellipse(obj.x + dx, obj.y + dy, rx * 2, ry * 2, 0x0f172a, 0.24)
        .setDepth(DEPTH_SHADOW);
    }

    let sprite;
    if (props.anim && this.anims.exists(props.anim)) {
      sprite = this.add.sprite(topLeftX, topLeftY, key, 0).setOrigin(0, 0);
      sprite.play(props.anim);
      sprite.anims.setProgress(Math.random());
    } else {
      sprite = this.add.image(topLeftX, topLeftY, key).setOrigin(0, 0);
    }

    if (props.critter === 'butterfly') {
      sprite.setDepth(DEPTH_FLYING);
      this.critters.push({
        kind: 'butterfly',
        sprite,
        originX: topLeftX,
        originY: topLeftY,
        range: props.range || 24,
        phase: Math.random() * Math.PI * 2,
        speed: Phaser.Math.FloatBetween(0.7, 1.1)
      });
    } else if (props.critter === 'hover_drone') {
      sprite.setDepth(DEPTH_FLYING);
      const droneShadow = this.add
        .ellipse(topLeftX + 8, topLeftY + 34, 12, 5, 0x0f172a, 0.28)
        .setDepth(DEPTH_SHADOW);
      this.critters.push({
        kind: 'hover_drone',
        sprite,
        shadow: droneShadow,
        originX: topLeftX,
        originY: topLeftY,
        range: props.range || 22,
        phase: Math.random() * Math.PI * 2,
        speed: 0.72
      });
    } else if (props.critter === 'pigeon') {
      const depthOffset = props.depthOffset || 0;
      sprite.setDepth(DEPTH_Y_BASE + obj.y + depthOffset);
    } else if (props.critter === 'harbor_bob') {
      sprite.setDepth(DEPTH_Y_BASE + obj.y);
      this.critters.push({
        kind: 'harbor_bob',
        sprite,
        originY: topLeftY,
        phase: Math.random() * Math.PI * 2,
        amp: props.amp || 1.6,
        speed: props.speed || 1.8
      });
    } else if (props.critter === 'beach_crab') {
      sprite.setDepth(DEPTH_Y_BASE + obj.y);
      this.critters.push({
        kind: 'beach_crab',
        sprite,
        originX: topLeftX,
        range: props.range || 20,
        dir: Math.random() < 0.5 ? 1 : -1,
        speed: 14,
        pauseTimer: Phaser.Math.FloatBetween(0.4, 1.4)
      });
    } else if (props.critter === 'volleyball_rally') {
      sprite.setDepth(DEPTH_Y_BASE + (props.arcCenterY || obj.y) + 60);
      const ballShadow = this.add
        .ellipse(obj.x, obj.y + 8, 9, 4, 0x2a2c3e, 0.28)
        .setDepth(DEPTH_SHADOW);
      this.critters.push({
        kind: 'volleyball_rally',
        sprite,
        shadow: ballShadow,
        x1: props.x1 ?? topLeftX - 10,
        y1: props.y1 ?? topLeftY - 18,
        x2: props.x2 ?? topLeftX + 10,
        y2: props.y2 ?? topLeftY + 22,
        arcHeight: props.arcHeight || 28,
        speed: props.speed || 1.45
      });
    } else if (props.critter === 'duck') {
      sprite.setDepth(DEPTH_Y_BASE + obj.y);
      this.critters.push({
        kind: 'duck',
        sprite,
        originX: topLeftX,
        originY: topLeftY,
        range: props.range || 20,
        dir: 1,
        speed: 10
      });
    } else if (props.critter === 'traffic_car') {
      const dir = props.dir ?? 1;
      const vehW = obj.width || 80;
      const boxW = Math.max(24, vehW - 10);
      const boxH = vehW > 100 ? 16 : 14;
      sprite.setDepth(DEPTH_Y_BASE + obj.y);
      const bodyBox = this.add.rectangle(
        topLeftX + vehW / 2,
        obj.y - boxH / 2,
        boxW,
        boxH,
        0x000000,
        0
      );
      this.physics.add.existing(bodyBox, true);
      this.colliders.add(bodyBox);
      this.critters.push({
        kind: 'traffic_car',
        sprite,
        bodyBox,
        boxW,
        boxH,
        width: vehW,
        baseY: obj.y,
        dir,
        lane: props.lane || (dir === 1 ? 'south' : 'north'),
        speed: props.speed || 42,
        curSpeed: props.stopX != null && Math.abs(topLeftX - props.stopX) < 10 ? 0 : (props.speed || 42),
        minX: props.minX ?? -140,
        maxX: props.maxX ?? 600,
        stopX: props.stopX ?? null,
        stopDuration: props.stopDuration ?? 4.5,
        stopTimer: props.stopX != null && Math.abs(topLeftX - props.stopX) < 10 ? 3.5 : 0,
        stopCooldown: 0,
        animKey: props.anim || null
      });
    } else if (props.flat) {
      sprite.setDepth(DEPTH_DECAL);
    } else {
      const depthOffset = props.depthOffset || 0;
      sprite.setDepth(DEPTH_Y_BASE + obj.y + depthOffset);
      // Register tall outdoor props/buildings/trees/lamps for smooth behind-prop opacity fading!
      if (sprite.height >= 24 && !props.noFade) {
        this.occluders.push({ sprite });
      }
    }

    if (props.solid) {
      const hitW = props.hitboxW || 14;
      const hitH = props.hitboxH || 10;
      const hitOffX = props.hitboxOffsetX || 0;
      const hitOffY = props.hitboxOffsetY || 0;
      const box = this.add.rectangle(obj.x + hitOffX, obj.y - hitH / 2 + 2 + hitOffY, hitW, hitH, 0x000000, 0);
      this.physics.add.existing(box, true);
      this.colliders.add(box);
    }
  }

  spawnNpc(obj, props) {
    const flags = this.registry.get('storyFlags') || {};
    const earnedSeals = this.registry.get('earnedSeals') || [];
    // Realism: Once Chapter 1 (Identity Seal) is cleared, Kai has ALREADY sprinted into Dept 2: Cafe & Linux Lab!
    if (
      this.mapKey === 'campus_quad' &&
      obj.name === 'npc_kai' &&
      (earnedSeals.includes('identity_seal') || flags.reportedDept1Complete)
    ) {
      return;
    }
    // Realism: Once Chapter 5 is reported and the finale gathers in SOC Command, Kai moves from Dept 2 to SOC HQ!
    if (
      this.mapKey === 'cafe_linux_lab' &&
      obj.name === 'npc_kai_cafe' &&
      (flags.reportedDept5Complete || earnedSeals.includes('soc_seal'))
    ) {
      return;
    }

    // Dynamically swap childhood-friend NPC (Mika for Male Cadet, Ren for Female Cadet)
    const isCrushNpc =
      obj.name === 'npc_mika' ||
      obj.name === 'npc_mika_tower' ||
      obj.name === 'npc_mika_soc' ||
      obj.name === 'npc_mika_soc2f';
    const crush = isCrushNpc ? getCrushProfile(this.registry.get('playerGender')) : null;
    const spriteKey = isCrushNpc ? crush.spriteKey : props.sprite || 'npc_bob';
    const npcLabel = isCrushNpc ? crush.name : props.label || obj.name;
    const facing = props.facing || 'down';
    const cx = obj.x + (obj.width || 16) / 2;
    const cy = obj.y + (obj.height || 16) / 2;

    const isCustom = Boolean(props.customAnim);
    const isSeated = props.mode === 'sit-right' || props.mode === 'sit-left';
    const texH = this.textures.get(spriteKey)?.getSourceImage?.()?.height || 24;
    const spriteY = isCustom ? (texH >= 30 ? cy - 8 : cy - 4) : isSeated ? cy - 11 : cy - 8;
    const npcSprite = this.add.sprite(cx, spriteY, spriteKey, isCustom ? 0 : 42);
    if (props.tint) {
      npcSprite.setTint(Number(props.tint));
    }
    npcSprite.setDepth(DEPTH_Y_BASE + cy + 8);
    if (isCustom && this.anims.exists(props.customAnim)) {
      npcSprite.play(props.customAnim);
    } else if (props.mode && this.anims.exists(`${spriteKey}-${props.mode}`)) {
      npcSprite.play(`${spriteKey}-${props.mode}`);
    } else {
      npcSprite.play(`${spriteKey}-idle-${facing}`);
    }

    if (props.musicNotes) {
      const noteText = this.add
        .text(cx + 8, spriteY - 8, '♪', {
          fontFamily: "'Pixelify Sans', monospace",
          fontSize: '10px',
          fontStyle: 'bold',
          color: '#fde047',
          stroke: '#1e1b4b',
          strokeThickness: 2
        })
        .setOrigin(0.5)
        .setDepth(DEPTH_Y_BASE + cy + 20);
      this.critters.push({
        kind: 'music_note',
        sprite: noteText,
        originX: cx + 8,
        originY: spriteY - 6,
        phase: Math.random() * Math.PI * 2
      });
    }

    const bodyBox = this.add.rectangle(cx, cy + 4, 10, 6, 0x000000, 0);
    this.physics.add.existing(bodyBox, true);
    this.colliders.add(bodyBox);

    const interactable = {
      kind: 'npc',
      name: obj.name,
      label: npcLabel,
      promptText: props.promptText || `${npcLabel}: Hello, Cadet!`,
      sprite: npcSprite,
      colliderBody: bodyBox,
      hidden: false,
      spriteKey,
      customAnim: props.customAnim || null,
      lockedPose: isSeated,
      x: cx,
      y: cy,
      width: 16,
      height: 16
    };
    this.interactables.push(interactable);

    if (obj.name === 'npc_mika_soc' || obj.name === 'npc_mika_soc2f') {
      const flags = this.registry.get('storyFlags') || {};
      const showReveal = Boolean(flags.completedBlueShieldCeremony);
      npcSprite.setVisible(showReveal);
      if (bodyBox.body) bodyBox.body.enable = showReveal;
      interactable.hidden = !showReveal;
    }

    if (props.patrol && !isCustom && !isSeated) {
      const waypoints = String(props.patrol)
        .split(';')
        .map((pair) => pair.trim().split(',').map(Number))
        .filter(([wx, wy]) => Number.isFinite(wx) && Number.isFinite(wy))
        .map(([x, y]) => ({ x, y }));

      if (waypoints.length >= 2) {
        // Randomize direction (clockwise vs reverse), starting segment, & progress so NPCs never race in sync
        const ordered = Math.random() < 0.5 ? waypoints : [...waypoints].reverse();
        const segIdx = Phaser.Math.Between(0, ordered.length - 1);
        const nextIdx = (segIdx + 1) % ordered.length;
        const a = ordered[segIdx];
        const b = ordered[nextIdx];
        const t = Math.random();
        const startX = a.x + (b.x - a.x) * t;
        const startY = a.y + (b.y - a.y) * t;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const initFacing =
          Math.abs(dx) >= Math.abs(dy)
            ? dx >= 0
              ? 'right'
              : 'left'
            : dy >= 0
              ? 'down'
              : 'up';
        const startsPaused = Math.random() < 0.45;
        const checkingPhone = startsPaused && Math.random() < 0.5;

        npcSprite.setPosition(startX, startY - 8);
        npcSprite.setDepth(DEPTH_Y_BASE + startY + 8);
        interactable.x = startX;
        interactable.y = startY;
        bodyBox.setPosition(startX, startY + 4);
        bodyBox.body?.updateFromGameObject();
        npcSprite.play(
          checkingPhone ? `${spriteKey}-phone` : `${spriteKey}-idle-${initFacing}`,
          true
        );

        const baseSpeed = Number(props.walkSpeed) || 26;
        this.walkingNpcs.push({
          sprite: npcSprite,
          spriteKey,
          bodyBox,
          interactable,
          waypoints: ordered,
          nextIdx,
          x: startX,
          y: startY,
          facing: initFacing,
          speed: Math.max(18, baseSpeed + Phaser.Math.Between(-3, 3)),
          pauseMs: startsPaused ? Phaser.Math.Between(700, 2400) : 0,
          checkingPhone
        });
      }
    }
  }

  ensureCharacterAnimations() {
    const specs = [
      { suffix: 'idle-right', start: 24, end: 29, frameRate: 6 },
      { suffix: 'idle-up', start: 30, end: 35, frameRate: 6 },
      { suffix: 'idle-left', start: 36, end: 41, frameRate: 6 },
      { suffix: 'idle-down', start: 42, end: 47, frameRate: 6 },
      { suffix: 'walk-right', start: 48, end: 53, frameRate: 10 },
      { suffix: 'walk-up', start: 54, end: 59, frameRate: 10 },
      { suffix: 'walk-left', start: 60, end: 65, frameRate: 10 },
      { suffix: 'walk-down', start: 66, end: 71, frameRate: 10 },
      { suffix: 'sit-right', start: 120, end: 125, frameRate: 4 },
      { suffix: 'sit-left', start: 126, end: 131, frameRate: 4 },
      { suffix: 'phone', start: 144, end: 152, frameRate: 5 }
    ];

    for (const key of CHARACTER_KEYS) {
      if (this.anims.exists(`${key}-idle-down`)) continue;
      for (const spec of specs) {
        this.anims.create({
          key: `${key}-${spec.suffix}`,
          frames: this.anims.generateFrameNumbers(key, {
            start: spec.start,
            end: spec.end
          }),
          frameRate: spec.frameRate,
          repeat: -1
        });
      }
    }
  }

  ensureNatureAnimations() {
    if (this.anims.exists('hf-oak-rustle')) return;

    const natureSpecs = [
      { key: 'hf-oak-rustle', sheet: 'hf_oak_rustle', end: 3, frameRate: 4 },
      { key: 'hf-tulip-sway', sheet: 'hf_tulip_sway', end: 3, frameRate: 4 },
      { key: 'hf-tuft1-sway', sheet: 'hf_tuft1_sway', end: 3, frameRate: 4 },
      { key: 'hf-tuft3-sway', sheet: 'hf_tuft3_sway', end: 3, frameRate: 4 },
      { key: 'hf-reeds-sway', sheet: 'hf_reeds_sway', end: 3, frameRate: 4 },
      { key: 'hf-water-shimmer', sheet: 'hf_water_shimmer', end: 7, frameRate: 3 },
      { key: 'hf-butterfly', sheet: 'hf_butterfly', end: 3, frameRate: 8 },
      { key: 'hf-duck-left', sheet: 'hf_duck_left', end: 3, frameRate: 4 },
      { key: 'hf-duck-right', sheet: 'hf_duck_right', end: 3, frameRate: 4 },
      { key: 'hf-sparrow-peck-left', sheet: 'hf_sparrow_peck_left', end: 3, frameRate: 4 },
      { key: 'hf-sparrow-peck-right', sheet: 'hf_sparrow_peck_right', end: 3, frameRate: 4 },
      { key: 'bitbot-hover', sheet: 'bitbot', end: 3, frameRate: 5 },
      { key: 'veh-bus-left-drive', sheet: 'veh_bus_left_drive', end: 5, frameRate: 8 },
      { key: 'veh-car-red-drive', sheet: 'veh_car_red_drive', end: 5, frameRate: 10 },
      { key: 'veh-car-blue-drive', sheet: 'veh_car_blue_drive', end: 5, frameRate: 10 },
      { key: 'veh-car-yellow-drive', sheet: 'veh_car_yellow_drive', end: 5, frameRate: 10 },
      { key: 'veh-car-green-left', sheet: 'veh_car_green_left', end: 5, frameRate: 10 },
      { key: 'veh-car-white-left', sheet: 'veh_car_white_left', end: 5, frameRate: 10 },
      { key: 'quad-fountain-loop', sheet: 'prop_quad_fountain', end: 5, frameRate: 6 },
      { key: 'south-fountain-loop', sheet: 'prop_south_statue_fountain', end: 5, frameRate: 6 },
      { key: 'busker-guitar-play', sheet: 'npc_busker_guitar', end: 11, frameRate: 7 },
      { key: 'pigeon-1-peck', sheet: 'prop_pigeon_1', end: 5, frameRate: 5 },
      { key: 'pigeon-2-peck', sheet: 'prop_pigeon_2', end: 5, frameRate: 5 },
      { key: 'drinking-fountain-flow', sheet: 'prop_drinking_fountain', end: 3, frameRate: 6 },
      { key: 'campus-drone-hover', sheet: 'prop_campus_drone', end: 2, frameRate: 14 },
      { key: 'harbor-buoy-line', sheet: 'prop_harbor_buoy_line', end: 7, frameRate: 5 },
      { key: 'harbor-buoy-channel', sheet: 'prop_harbor_buoy_channel', end: 7, frameRate: 5 },
      { key: 'harbor-seagull-idle', sheet: 'prop_harbor_seagull', end: 5, frameRate: 4 },
      { key: 'harbor-crab-walk', sheet: 'prop_harbor_crab', end: 5, frameRate: 7 },
      { key: 'harbor-swimmer-1', sheet: 'prop_harbor_swimmers', start: 0, end: 5, frameRate: 5 },
      { key: 'harbor-swimmer-2', sheet: 'prop_harbor_swimmers', start: 42, end: 47, frameRate: 5 },
      { key: 'harbor-swimmer-3', sheet: 'prop_harbor_swimmers', start: 60, end: 65, frameRate: 5 },
      { key: 'harbor-swimmer-4', sheet: 'prop_harbor_swimmers', start: 78, end: 83, frameRate: 5 }
    ];

    for (const spec of natureSpecs) {
      this.anims.create({
        key: spec.key,
        frames: this.anims.generateFrameNumbers(spec.sheet, {
          start: spec.start || 0,
          end: spec.end
        }),
        frameRate: spec.frameRate,
        repeat: -1
      });
    }
  }

  createPlayer(map) {
    let spawnX = 152;
    let spawnY = 96;
    this.facing = 'down';

    if (this.savedPosition) {
      const clampedX = Phaser.Math.Clamp(this.savedPosition.x, 24, map.widthInPixels - 24);
      const clampedY = Phaser.Math.Clamp(this.savedPosition.y, 32, map.heightInPixels - 24);
      // Save-safety check: if a map layout expanded/remodeled and old saved coords sit on a blocked tile,
      // gracefully snap to the map's clean player_spawn so players never load stuck inside a wall!
      const colLayer = map.getLayer('collisions');
      const tileX = Math.floor(clampedX / 16);
      const tileY = Math.floor((clampedY + 9) / 16);
      const isBlocked =
        !colLayer ||
        tileX < 0 ||
        tileX >= colLayer.width ||
        tileY < 0 ||
        tileY >= colLayer.height ||
        (colLayer.data[tileY]?.[tileX]?.index || 0) > 0;

      if (!isBlocked) {
        spawnX = clampedX;
        spawnY = clampedY;
        this.facing = this.savedPosition.facing || 'down';
      } else {
        const objectLayer = map.getObjectLayer('objects');
        const fallback = objectLayer?.objects.find((obj) => obj.name === 'player_spawn');
        const fProps = extractProperties(fallback?.properties);
        this.facing = fProps.facing || 'down';
        if (fallback) {
          spawnX = fallback.x;
          spawnY = fallback.y;
        }
      }
    } else {
      const objectLayer = map.getObjectLayer('objects');
      const spawn =
        objectLayer?.objects.find((obj) => obj.name === this.spawnName) ||
        objectLayer?.objects.find((obj) => obj.name === 'player_spawn');

      const props = extractProperties(spawn?.properties);
      this.facing = props.facing || 'down';
      if (spawn) {
        spawnX = spawn.x;
        spawnY = spawn.y;
      }
    }

    this.player = this.physics.add.sprite(spawnX, spawnY, 'player', 42);
    this.player.setCollideWorldBounds(true);

    this.player.body.setSize(10, 10);
    this.player.body.setOffset(3, 20);
    this.player.setDepth(DEPTH_Y_BASE + this.player.y + 16);
    applyPlayerAppearance(
      this,
      this.registry.get('playerAppearance'),
      this.player,
      this.facing
    );
  }

  setupInput() {
    this.input.keyboard.disableGlobalCapture();
    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys(
      {
        up: Phaser.Input.Keyboard.KeyCodes.W,
        down: Phaser.Input.Keyboard.KeyCodes.S,
        left: Phaser.Input.Keyboard.KeyCodes.A,
        right: Phaser.Input.Keyboard.KeyCodes.D
      },
      false
    );
    this.interactKeys = this.input.keyboard.addKeys(
      {
        e: Phaser.Input.Keyboard.KeyCodes.E,
        space: Phaser.Input.Keyboard.KeyCodes.SPACE,
        enter: Phaser.Input.Keyboard.KeyCodes.ENTER
      },
      false
    );
    this.keyEsc = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC, false);
  }

  createHud() {
    const title = MAP_TITLES[this.mapKey] || this.mapKey.toUpperCase();
    this.worldHud = new WorldHud();
    this.worldHud.setLocation(title);
    this.worldHud.setQuestClickHandler(() => this.openQuestBook());
    this.worldHud.setNavigateClickHandler(() => this.toggleBannerNavigation());
    this.layoutHud();
  }

  createNavArrow() {
    // Generate 8 crisp pixel-art directional golden arrow frames once (E, SE, S, SW, W, NW, N, NE)
    if (!this.textures.exists('nav_arrow_0')) {
      const palette = {
        '#': '#241207',
        G: '#f59e0b',
        Y: '#fde047',
        W: '#fefce8'
      };
      const cardinalEast = [
        '...........',
        '.....##....',
        '.....#G#...',
        '.#####YG#..',
        '.#GGYYWW#..',
        '.#GYYYYWW#.',
        '.#GGYYWW#..',
        '.#####YG#..',
        '.....#G#...',
        '.....##....',
        '...........'
      ];
      const diagSE = [
        '...........',
        '..###......',
        '.#GG#......',
        '.#GYG#..##.',
        '..#GYG##G#.',
        '...#GYYYG#.',
        '....#GYYW#.',
        '...##YYWW#.',
        '...#GGWWW#.',
        '...#######.',
        '...........'
      ];

      const rotateCW = (grid) => {
        const size = grid.length;
        const out = Array.from({ length: size }, () => Array(size).fill('.'));
        for (let y = 0; y < size; y += 1) {
          for (let x = 0; x < size; x += 1) {
            out[x][size - 1 - y] = grid[y][x];
          }
        }
        return out.map((row) => row.join(''));
      };

      const frames = [];
      let c = cardinalEast;
      let d = diagSE;
      for (let i = 0; i < 4; i += 1) {
        frames[i * 2] = c;
        frames[i * 2 + 1] = d;
        c = rotateCW(c);
        d = rotateCW(d);
      }

      frames.forEach((grid, idx) => {
        const key = `nav_arrow_${idx}`;
        const tex = this.textures.createCanvas(key, 11, 11);
        const ctx = tex.getContext();
        ctx.clearRect(0, 0, 11, 11);
        for (let y = 0; y < 11; y += 1) {
          for (let x = 0; x < 11; x += 1) {
            const ch = grid[y][x];
            if (palette[ch]) {
              ctx.fillStyle = palette[ch];
              ctx.fillRect(x, y, 1, 1);
            }
          }
        }
        tex.refresh();
      });
    }

    this.navArrow = this.add
      .image(0, 0, 'nav_arrow_0')
      .setOrigin(0.5)
      .setDepth(DEPTH_HUD - 15)
      .setVisible(false);
  }

  startQuestNavigation(navSpec) {
    if (!navSpec || !navSpec.destMap || !navSpec.destTarget) return;
    this.registry.set('activeNav', {
      kind: navSpec.kind || 'main',
      id: navSpec.id || `nav_${navSpec.destMap}_${navSpec.destTarget}`,
      title: navSpec.title || 'Quest Target',
      desc: navSpec.desc || '',
      destMap: navSpec.destMap,
      destTarget: navSpec.destTarget
    });
    this.refreshNavigationState();
  }

  stopQuestNavigation(silent = false) {
    if (!this.registry.get('activeNav')) return;
    this.registry.set('activeNav', null);
    if (!silent) soundManager.playSfx('tap');
    this.refreshNavigationState();
  }

  toggleBannerNavigation() {
    const activeNav = this.registry.get('activeNav');
    if (activeNav) {
      this.stopQuestNavigation(false);
      return;
    }
    const flags = this.registry.get('storyFlags') || {};
    const seals = this.registry.get('earnedSeals') || [];
    const quest = getActiveQuest(flags, seals);
    const dest = resolveMainQuestDestination(quest);
    if (!dest) {
      soundManager.playSfx('tap');
      this.openQuestBook('side');
      return;
    }
    soundManager.playSfx('interact');
    this.startQuestNavigation({
      kind: 'main',
      id: `main_${quest.id}`,
      title: quest.title,
      desc: quest.detail,
      destMap: dest.destMap,
      destTarget: dest.destTarget
    });
  }

  refreshNavigationState() {
    let activeNav = this.registry.get('activeNav') || null;

    // Keep main quest navigation synced with live story progress (or clear once all main quests complete)
    if (activeNav && activeNav.kind === 'main') {
      const flags = this.registry.get('storyFlags') || {};
      const seals = this.registry.get('earnedSeals') || [];
      const quest = getActiveQuest(flags, seals);
      const dest = resolveMainQuestDestination(quest);
      if (!dest) {
        activeNav = null;
        this.registry.set('activeNav', null);
      } else if (activeNav.id !== `main_${quest.id}`) {
        activeNav = {
          kind: 'main',
          id: `main_${quest.id}`,
          title: quest.title,
          desc: quest.detail,
          destMap: dest.destMap,
          destTarget: dest.destTarget
        };
        this.registry.set('activeNav', activeNav);
      }
    }

    if (!activeNav) {
      this.navRoute = null;
      this.navTargetObj = null;
      if (this.navArrow) this.navArrow.setVisible(false);
      this.worldHud?.setNavigationState(null);
      return;
    }

    const route = findRouteToTarget(this.mapKey, activeNav.destMap, activeNav.destTarget);
    this.navRoute = route;
    this.navTargetObj = route
      ? this.interactables.find((item) => item.name === route.targetName && !item.hidden) || null
      : null;

    this.worldHud?.setNavigationState({
      ...activeNav,
      routeHint: route?.hint || ''
    });

    if (!this.navTargetObj && this.navArrow) {
      this.navArrow.setVisible(false);
    }
  }

  updateNavArrow(time) {
    if (!this.navArrow) return;
    if (
      this.isTransitioning ||
      this.cutscene?.isPlaying ||
      this.dialogueBox?.isOpen ||
      !this.navTargetObj ||
      !this.navRoute ||
      !this.player
    ) {
      this.navArrow.setVisible(false);
      return;
    }

    const px = this.player.x;
    const py = this.player.y + 11; // Anchor compass at the character's feet (16x32 sprite shoes sit at y+11..y+15)
    const tx = this.navTargetObj.x;
    const ty = this.navTargetObj.y;
    const dx = tx - px;
    const dy = ty - py;
    const dist = Math.hypot(dx, dy);

    // Once standing right beside the final destination target, point downward right above it
    if (this.navRoute.sameMap && dist <= 26) {
      const bobY = Math.sin(time / 150) * 2.2;
      const offsetY = this.navTargetObj.kind === 'npc' ? 24 : 16;
      this.navArrow.setTexture('nav_arrow_2');
      this.navArrow.setPosition(Math.round(tx), Math.round(Math.max(10, ty - offsetY + bobY)));
      this.navArrow.setVisible(true);
      return;
    }

    const angle = Math.atan2(dy, dx);
    const octant = Math.round(((angle + Math.PI * 2) % (Math.PI * 2)) / (Math.PI / 4)) % 8;
    const pulse = Math.sin(time / 150) * 1.8;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    let ax;
    let ay;
    if (sin >= 0) {
      // Foot-level front/side orbit (clears shoes cleanly for E, SE, S, SW, W)
      ax = px + cos * (16.5 + pulse);
      ay = py + sin * (14 + pulse);
    } else {
      // Upper hemisphere: push cleanly outside shoulders on NE/NW and clear above head on straight N
      const upLift = Math.pow(-sin, 2.2);
      const horizReach = 16 + Math.abs(sin) * 5 + pulse;
      ax = px + cos * horizReach;
      ay = py - upLift * (34 + pulse);
    }

    this.navArrow.setTexture(`nav_arrow_${octant}`);
    this.navArrow.setPosition(Math.round(ax), Math.round(ay));
    this.navArrow.setVisible(true);
  }

  createQuestMarker() {
    // Rounded green objective badge with crisp white "!" bouncing over the active quest target
    const bg = this.add.graphics();
    bg.fillStyle(0x16a34a, 1);
    bg.fillRoundedRect(-6, -7, 12, 14, 4);
    bg.lineStyle(1, 0x86efac, 0.95);
    bg.strokeRoundedRect(-6, -7, 12, 14, 4);

    const bang = this.add
      .text(0, 0, '!', {
        fontFamily: "'Silkscreen', 'Pixelify Sans', monospace",
        fontSize: '9px',
        fontStyle: 'bold',
        color: '#ffffff'
      })
      .setOrigin(0.5);

    this.questMarker = this.add
      .container(0, 0, [bg, bang])
      .setDepth(DEPTH_HUD - 20)
      .setVisible(false);

    this.questMarkerBaseY = 0;
  }

  refreshQuestHud() {
    const flags = this.registry.get('storyFlags') || {};
    const seals = this.registry.get('earnedSeals') || [];
    const quest = getActiveQuest(flags, seals);

    if (this.worldHud) {
      this.worldHud.setQuest(quest.title, quest.detail, {
        isCompleted: Boolean(quest.isCompleted)
      });
    }

    if (!this.questMarker) {
      this.refreshNavigationState();
      return;
    }
    let targetName = quest.targetsByMap?.[this.mapKey];
    if (!targetName) {
      const mainDest = resolveMainQuestDestination(quest);
      const fallbackRoute = mainDest
        ? findRouteToTarget(this.mapKey, mainDest.destMap, mainDest.destTarget)
        : null;
      targetName = fallbackRoute?.targetName || null;
    }
    const target = targetName
      ? this.interactables.find((item) => item.name === targetName && !item.hidden)
      : null;

    if (target) {
      const markerY = target.kind === 'npc' ? target.y - 26 : target.y - 16;
      this.questMarkerBaseY = Math.max(14, markerY);
      this.questMarker.setPosition(target.x, this.questMarkerBaseY);
      this.questMarker.setVisible(true);
    } else {
      this.questMarker.setVisible(false);
    }

    this.refreshNavigationState();
  }

  layoutHud() {
    // Native DOM WorldHud responds directly to CSS viewport safe areas
  }

  update(time, delta) {
    this.updateCritters(time, delta);
    this.updateOccluders(delta);
    if (this.questMarker?.visible) {
      this.questMarker.y = this.questMarkerBaseY + Math.sin(time / 220) * 2.5;
    }
    this.updateNavArrow(time);
    if (this.isTransitioning) {
      touchControls.consumeAction();
      return;
    }

    if (this.requireActionReleaseAfterDoor && !this.isActionHeld()) {
      this.requireActionReleaseAfterDoor = false;
    }

    // Pause world movement and actions cleanly while Phone, Settings, Credits, Monitor, Wardrobe, Trivia, Arcade, Ceremony, Elevator, or Tutorial is open
    const overlayActive =
      cyberDeck.isOpen ||
      questBookOverlay.isOpen ||
      settingsOverlay.isOpen ||
      creditsOverlay.isOpen ||
      terminalOverlay.isOpen ||
      sqlHubOverlay.isOpen ||
      gymTrackOverlay.isOpen ||
      tutorialOverlay.isOpen ||
      wardrobeOverlay.isOpen ||
      bitBotTrivia.isOpen ||
      arcadeCabinet.isOpen ||
      beachVolleyballOverlay.isOpen ||
      harborPhotoAlbumOverlay.isOpen ||
      blueShieldCeremony.isOpen ||
      elevatorOverlay.isOpen ||
      busStopOverlay.isOpen;
    if (this.input.keyboard) {
      this.input.keyboard.enabled = !overlayActive;
    }
    if (overlayActive) {
      this.player.setVelocity(0, 0);
      this.pauseWalkingNpcAnims();
      this.worldHud?.setNearHint('');
      this.worldHud?.setDialogueMode(false);
      touchControls.setDialogueMode(false);
      touchControls.consumeAction();
      return;
    }

    const actionPressed = this.isActionJustPressed();

    // During live Pokemon-style cutscenes, lock player movement & hide D-pad while letting taps advance dialogue
    if (this.cutscene?.isPlaying) {
      this.player.setVelocity(0, 0);
      this.pauseWalkingNpcAnims();
      this.worldHud?.setNearHint('');
      this.worldHud?.setDialogueMode(true);
      touchControls.setDialogueMode(true);
      if (this.dialogueBox.isOpen && actionPressed) {
        this.dialogueBox.advance();
      }
      return;
    }

    // Auto-hide D-pad and lock movement while retro dialogue box is open
    this.worldHud?.setDialogueMode(this.dialogueBox.isOpen);
    touchControls.setDialogueMode(this.dialogueBox.isOpen);
    if (this.dialogueBox.isOpen) {
      this.player.setVelocity(0, 0);
      this.pauseWalkingNpcAnims();
      this.worldHud?.setNearHint('');
      const animPrefix = this.anims.exists(`${CUSTOM_PLAYER_ANIM_PREFIX}-idle-${this.facing}`)
        ? CUSTOM_PLAYER_ANIM_PREFIX
        : 'player';
      const idleKey = `${animPrefix}-idle-${this.facing}`;
      if (this.player.anims.currentAnim?.key !== idleKey) {
        this.player.play(idleKey, true);
      }
      if (this.dialogueBox.isShowingChoices()) {
        const prevPressed =
          Phaser.Input.Keyboard.JustDown(this.cursors.left) ||
          Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
          Phaser.Input.Keyboard.JustDown(this.wasd.left) ||
          Phaser.Input.Keyboard.JustDown(this.wasd.up);
        const nextPressed =
          Phaser.Input.Keyboard.JustDown(this.cursors.right) ||
          Phaser.Input.Keyboard.JustDown(this.cursors.down) ||
          Phaser.Input.Keyboard.JustDown(this.wasd.right) ||
          Phaser.Input.Keyboard.JustDown(this.wasd.down);
        if (prevPressed) {
          this.dialogueBox.moveChoice(-1);
        } else if (nextPressed) {
          this.dialogueBox.moveChoice(1);
        } else if (actionPressed) {
          this.dialogueBox.confirmChoice();
        } else if (this.keyEsc && Phaser.Input.Keyboard.JustDown(this.keyEsc)) {
          this.dialogueBox.cancelChoice();
        }
      } else if (actionPressed) {
        this.dialogueBox.advance();
      }
      return;
    }

    this.handleMovement();
    this.updatePierCratePush(delta);
    this.updateWalkingNpcs(delta);
    this.player.setDepth(DEPTH_Y_BASE + this.player.body.bottom);
    this.updateZoneBanner();
    this.updateNearbyInteractable();

    if (actionPressed) {
      this.triggerInteraction();
    }
  }

  isActionHeld() {
    const keyHeld = Boolean(
      this.interactKeys?.e?.isDown ||
        this.interactKeys?.space?.isDown ||
        this.interactKeys?.enter?.isDown
    );
    return keyHeld || touchControls.isActionHeld();
  }

  isDoorTransitionLocked() {
    return (
      this.isTransitioning ||
      this.requireActionReleaseAfterDoor ||
      performance.now() < this.doorCooldownUntil
    );
  }

  isActionJustPressed() {
    const keyHit =
      Phaser.Input.Keyboard.JustDown(this.interactKeys.e) ||
      Phaser.Input.Keyboard.JustDown(this.interactKeys.space) ||
      Phaser.Input.Keyboard.JustDown(this.interactKeys.enter);
    const touchHit = touchControls.consumeAction();
    return keyHit || touchHit;
  }

  updateZoneBanner() {
    if (this.zones.length === 0) return;
    const px = this.player.body.center.x;
    const py = this.player.body.center.y;

    let matched = '';
    for (const z of this.zones) {
      if (px >= z.left && px <= z.right && py >= z.top && py <= z.bottom) {
        matched = z.title;
        break;
      }
    }

    if (matched === this.activeZoneTitle) return;
    this.activeZoneTitle = matched;

    if (matched) {
      this.worldHud?.setZoneBanner(matched);
    } else {
      this.worldHud?.setZoneBanner('');
    }
  }

  separateWalkersFromPlayerSpawn() {
    if (!this.walkingNpcs.length || !this.player) return;
    const px = this.player.x;
    const py = this.player.y;
    for (const npc of this.walkingNpcs) {
      if (Math.hypot(npc.x - px, npc.y - py) >= 34) continue;
      // Pick the waypoint farthest from the player's entry door so they never overlap on spawn
      let bestIdx = 0;
      let bestDist = -1;
      npc.waypoints.forEach((wp, idx) => {
        const d = Math.hypot(wp.x - px, wp.y - py);
        if (d > bestDist) {
          bestDist = d;
          bestIdx = idx;
        }
      });
      const wp = npc.waypoints[bestIdx];
      npc.x = wp.x;
      npc.y = wp.y;
      npc.nextIdx = (bestIdx + 1) % npc.waypoints.length;
      npc.sprite.setPosition(npc.x, npc.y - 8);
      npc.sprite.setDepth(DEPTH_Y_BASE + npc.y + 8);
      npc.interactable.x = npc.x;
      npc.interactable.y = npc.y;
      npc.bodyBox.setPosition(npc.x, npc.y + 2);
      npc.bodyBox.body?.updateFromGameObject();
    }
  }

  pauseWalkingNpcAnims() {
    for (const npc of this.walkingNpcs) {
      const curKey = npc.sprite.anims.currentAnim?.key || '';
      if (curKey.includes('-walk-')) {
        npc.sprite.play(`${npc.spriteKey}-idle-${npc.facing}`, true);
      }
    }
  }

  updateWalkingNpcs(delta) {
    if (!this.walkingNpcs.length || !this.player?.body) return;
    const dt = Math.min(delta, 50) / 1000;
    const px = this.player.body.center.x;
    const py = this.player.body.center.y;

    for (const npc of this.walkingNpcs) {
      if (npc.pauseMs > 0) {
        npc.pauseMs -= delta;
        const targetAnim = npc.checkingPhone
          ? `${npc.spriteKey}-phone`
          : `${npc.spriteKey}-idle-${npc.facing}`;
        if (npc.sprite.anims.currentAnim?.key !== targetAnim && this.anims.exists(targetAnim)) {
          npc.sprite.play(targetAnim, true);
        }
        continue;
      }

      const target = npc.waypoints[npc.nextIdx];
      const dx = target.x - npc.x;
      const dy = target.y - npc.y;
      const dist = Math.hypot(dx, dy);

      if (dist <= 2) {
        npc.x = target.x;
        npc.y = target.y;
        npc.nextIdx = (npc.nextIdx + 1) % npc.waypoints.length;
        npc.pauseMs = Phaser.Math.Between(1500, 2900);
        npc.checkingPhone = Math.random() < 0.45;
        npc.sprite.setPosition(npc.x, npc.y - 8);
        npc.sprite.setDepth(DEPTH_Y_BASE + npc.y + 8);
        npc.interactable.x = npc.x;
        npc.interactable.y = npc.y;
        npc.bodyBox.setPosition(npc.x, npc.y + 2);
        npc.bodyBox.body?.updateFromGameObject();
        continue;
      }

      const ux = dx / dist;
      const uy = dy / dist;
      npc.facing =
        Math.abs(dx) >= Math.abs(dy)
          ? dx >= 0
            ? 'right'
            : 'left'
          : dy >= 0
            ? 'down'
            : 'up';

      // Yield politely if the Cadet is standing in front of this strolling student
      const toPlayerX = px - npc.x;
      const toPlayerY = py - npc.y;
      const playerDist = Math.hypot(toPlayerX, toPlayerY);
      const aheadDot = toPlayerX * ux + toPlayerY * uy;
      if (playerDist < 22 && (aheadDot > 0 || playerDist < 17)) {
        const idleKey = `${npc.spriteKey}-idle-${npc.facing}`;
        if (npc.sprite.anims.currentAnim?.key !== idleKey) {
          npc.sprite.play(idleKey, true);
        }
        continue;
      }

      const step = Math.min(dist, npc.speed * dt);
      npc.x += ux * step;
      npc.y += uy * step;
      npc.checkingPhone = false;

      npc.sprite.setPosition(npc.x, npc.y - 8);
      npc.sprite.setDepth(DEPTH_Y_BASE + npc.y + 8);
      npc.interactable.x = npc.x;
      npc.interactable.y = npc.y;
      npc.bodyBox.setPosition(npc.x, npc.y + 2);
      npc.bodyBox.body?.updateFromGameObject();

      const walkKey = `${npc.spriteKey}-walk-${npc.facing}`;
      if (npc.sprite.anims.currentAnim?.key !== walkKey) {
        npc.sprite.play(walkKey, true);
      }
    }
  }

  updateCritters(time, delta) {
    if (this.critters.length === 0) return;
    const t = time / 1000;
    const dt = delta / 1000;

    for (const c of this.critters) {
      if (c.kind === 'music_note') {
        const cycle = ((t * 0.65 + c.phase) % 1 + 1) % 1;
        c.sprite.x = c.originX + Math.sin(cycle * Math.PI * 2) * 4;
        c.sprite.y = c.originY - cycle * 15;
        c.sprite.setAlpha(Math.sin(cycle * Math.PI));
      } else if (c.kind === 'butterfly') {
        c.sprite.x = c.originX + Math.sin(t * c.speed + c.phase) * c.range;
        c.sprite.y = c.originY + Math.sin(t * c.speed * 1.7 + c.phase) * (c.range * 0.45);
      } else if (c.kind === 'hover_drone') {
        const dx = Math.sin(t * c.speed + c.phase) * c.range;
        const dy = Math.sin(t * c.speed * 2 + c.phase) * (c.range * 0.28);
        const bob = Math.sin(t * 4.5 + c.phase) * 1.8;
        c.sprite.x = c.originX + dx;
        c.sprite.y = c.originY + dy + bob;
        if (c.shadow) {
          c.shadow.x = c.originX + dx + 8;
          c.shadow.y = c.originY + dy + 34;
        }
      } else if (c.kind === 'harbor_bob') {
        c.sprite.y = c.originY + Math.sin(t * c.speed + c.phase) * c.amp;
      } else if (c.kind === 'beach_crab') {
        if (c.pauseTimer > 0) {
          c.pauseTimer -= dt;
        } else {
          c.sprite.x += c.dir * c.speed * dt;
          if (c.sprite.x > c.originX + c.range) {
            c.dir = -1;
            c.pauseTimer = Phaser.Math.FloatBetween(0.9, 2.2);
          } else if (c.sprite.x < c.originX - c.range) {
            c.dir = 1;
            c.pauseTimer = Phaser.Math.FloatBetween(0.9, 2.2);
          }
        }
      } else if (c.kind === 'volleyball_rally') {
        // Smooth parabolic volley arcing back and forth over the beach volleyball net
        const cycle = (t * c.speed) % 2;
        const p = cycle <= 1 ? cycle : 2 - cycle;
        const groundX = c.x1 + (c.x2 - c.x1) * p;
        const groundY = c.y1 + (c.y2 - c.y1) * p;
        const lift = 4 * p * (1 - p) * c.arcHeight;
        c.sprite.x = groundX;
        c.sprite.y = groundY - lift;
        if (c.shadow) {
          c.shadow.x = groundX + 8;
          c.shadow.y = groundY + 18;
          const s = 1 - (lift / (c.arcHeight * 2.2));
          c.shadow.setScale(Math.max(0.55, s));
        }
      } else if (c.kind === 'duck') {
        c.sprite.x += c.dir * c.speed * dt;
        c.sprite.y = c.originY + Math.sin(t * 1.5) * 1.5;
        if (c.sprite.x > c.originX + c.range) {
          c.dir = -1;
          c.sprite.play('hf-duck-left', true);
        } else if (c.sprite.x < c.originX - 4) {
          c.dir = 1;
          c.sprite.play('hf-duck-right', true);
        }
      } else if (c.kind === 'traffic_car') {
        let targetSpeed = c.speed;

        // Optional scheduled bus stop pause at the yellow BUS bay!
        if (c.stopCooldown > 0) c.stopCooldown = Math.max(0, c.stopCooldown - dt);
        if (c.stopTimer > 0) {
          c.stopTimer = Math.max(0, c.stopTimer - dt);
          targetSpeed = 0;
          if (c.stopTimer === 0) c.stopCooldown = 10;
        } else if (c.stopX != null && c.stopCooldown <= 0) {
          const distToStop = (c.stopX - c.sprite.x) * c.dir;
          if (distToStop >= -6 && distToStop <= 8) {
            c.stopTimer = c.stopDuration;
            targetSpeed = 0;
          }
        }

        // Politely brake whenever the player is crossing in front of or touching this vehicle's lane!
        if (targetSpeed > 0 && this.player) {
          const px = this.player.x;
          const py = this.player.y + 8;
          const laneCenterY = c.baseY - c.boxH / 2;
          const laneMatch = Math.abs(py - laneCenterY) < 17;
          if (laneMatch) {
            if (c.dir === 1 && px >= c.sprite.x - 10 && px <= c.sprite.x + c.width + 46) {
              targetSpeed = 0;
            } else if (c.dir === -1 && px <= c.sprite.x + c.width + 10 && px >= c.sprite.x - 46) {
              targetSpeed = 0;
            }
          }
        }

        // Keep a polite bumper-to-bumper following distance behind any vehicle ahead in the SAME lane!
        if (targetSpeed > 0) {
          for (const other of this.critters) {
            if (other === c || other.kind !== 'traffic_car' || other.lane !== c.lane) continue;
            const gap =
              c.dir === 1
                ? other.sprite.x - (c.sprite.x + c.width)
                : c.sprite.x - (other.sprite.x + other.width);
            if (gap > -10 && gap < 48) {
              targetSpeed = Math.min(targetSpeed, other.curSpeed);
              if (gap < 24) targetSpeed = 0;
            }
          }
        }

        c.curSpeed += (targetSpeed - c.curSpeed) * Math.min(1, dt * 8);
        if (c.curSpeed < 2 && targetSpeed === 0) c.curSpeed = 0;
        c.sprite.x += c.dir * c.curSpeed * dt;

        // Wrap cleanly off-screen only when the entry end of the lane is clear (no car stacking!)
        if (c.dir === 1 && c.sprite.x > c.maxX) {
          const entryBlocked = this.critters.some(
            (o) => o !== c && o.kind === 'traffic_car' && o.lane === c.lane && o.sprite.x < c.minX + c.width + 64
          );
          if (!entryBlocked) c.sprite.x = c.minX;
        } else if (c.dir === -1 && c.sprite.x < c.minX) {
          const entryBlocked = this.critters.some(
            (o) => o !== c && o.kind === 'traffic_car' && o.lane === c.lane && o.sprite.x > c.maxX - o.width - 64
          );
          if (!entryBlocked) c.sprite.x = c.maxX;
        }

        // Sync solid chassis collider cleanly to moving vehicle sprite!
        if (c.bodyBox) {
          c.bodyBox.setPosition(c.sprite.x + c.width / 2, c.baseY - c.boxH / 2);
          c.bodyBox.body?.updateFromGameObject();
        }

        if (c.curSpeed < 4) {
          if (c.sprite.anims.isPlaying) {
            c.sprite.anims.pause();
            c.sprite.setFrame(0);
          }
        } else if (c.animKey && (!c.sprite.anims.isPlaying || c.sprite.anims.isPaused)) {
          c.sprite.play(c.animKey, true);
        }
      }
    }
  }

  updateOccluders(delta) {
    if (!this.occluders || this.occluders.length === 0 || !this.player) return;
    const pLeft = this.player.x - 6;
    const pRight = this.player.x + 6;
    const pTop = this.player.y - 12;
    const pBot = this.player.y + 8;
    const pDepth = this.player.depth;
    const rate = Math.min(1, (delta / 1000) * 11);

    for (const item of this.occluders) {
      const s = item.sprite;
      if (!s || !s.active) continue;
      const occluded =
        s.depth > pDepth &&
        pRight > s.x + 2 &&
        pLeft < s.x + s.displayWidth - 2 &&
        pBot > s.y + 2 &&
        pTop < s.y + s.displayHeight - 2;
      const targetAlpha = occluded ? 0.42 : 1;
      if (Math.abs(s.alpha - targetAlpha) > 0.01) {
        s.alpha += (targetAlpha - s.alpha) * rate;
      } else {
        s.alpha = targetAlpha;
      }
    }
  }

  handleMovement() {
    const left = this.cursors.left.isDown || this.wasd.left.isDown || touchControls.state.left;
    const right = this.cursors.right.isDown || this.wasd.right.isDown || touchControls.state.right;
    const up = this.cursors.up.isDown || this.wasd.up.isDown || touchControls.state.up;
    const down = this.cursors.down.isDown || this.wasd.down.isDown || touchControls.state.down;

    let vx = 0;
    let vy = 0;

    if (left && !right) {
      vx = -MOVE_SPEED;
      this.facing = 'left';
    } else if (right && !left) {
      vx = MOVE_SPEED;
      this.facing = 'right';
    } else if (up && !down) {
      vy = -MOVE_SPEED;
      this.facing = 'up';
    } else if (down && !up) {
      vy = MOVE_SPEED;
      this.facing = 'down';
    }

    this.player.setVelocity(vx, vy);

    const animPrefix = this.anims.exists(`${CUSTOM_PLAYER_ANIM_PREFIX}-idle-${this.facing}`)
      ? CUSTOM_PLAYER_ANIM_PREFIX
      : 'player';
    const animKey =
      vx !== 0 || vy !== 0 ? `${animPrefix}-walk-${this.facing}` : `${animPrefix}-idle-${this.facing}`;
    if (this.player.anims.currentAnim?.key !== animKey) {
      this.player.play(animKey, true);
    }
  }

  updateNearbyInteractable() {
    const feetX = this.player.body.center.x;
    const feetY = this.player.body.center.y;

    let closest = null;
    let bestDist = Infinity;

    for (const item of this.interactables) {
      if (item.hidden) continue;
      const dist = distanceToRect(feetX, feetY, item);
      if (dist <= INTERACT_REACH && dist < bestDist) {
        closest = item;
        bestDist = dist;
      }
    }

    this.activeTarget = closest;

    const isWarpTarget = Boolean(
      closest &&
        (closest.kind === 'door' ||
          closest.name === 'elevator_academic' ||
          closest.name === 'west_bus_stop' ||
          closest.name === 'harbor_bus_stop')
    );
    if (closest && !(isWarpTarget && this.isDoorTransitionLocked())) {
      const prefix =
        closest.kind === 'door' ||
        closest.name === 'west_bus_stop' ||
        closest.name === 'harbor_bus_stop'
          ? '[E] GO:'
          : '[E]';
      this.worldHud?.setNearHint(`${prefix} ${closest.label}`);
    } else if (this.mapKey === 'harbor_side' && this.findPushableCrateAhead()) {
      this.worldHud?.setNearHint('[E] PUSH CRATE');
    } else {
      this.worldHud?.setNearHint('');
    }
  }

  triggerInteraction() {
    if (!this.activeTarget) {
      if (this.mapKey === 'harbor_side') {
        const hit = this.findPushableCrateAhead();
        if (hit) {
          this.tryPushCrate(hit.crate, hit.dx, hit.dy);
        }
      }
      return;
    }

    const isWarpTarget =
      this.activeTarget.kind === 'door' ||
      this.activeTarget.name === 'elevator_academic' ||
      this.activeTarget.name === 'west_bus_stop' ||
      this.activeTarget.name === 'harbor_bus_stop';
    if (isWarpTarget && this.isDoorTransitionLocked()) {
      return;
    }

    const flags = this.registry.get('storyFlags') || {};
    const earnedSeals = this.registry.get('earnedSeals') || [];
    const playerName = this.registry.get('playerName') || 'Cadet';
    const playerGender = this.registry.get('playerGender') || 'male';

    // Enforce incremental story progression gates before doors or terminals
    const blockPages = getGateBlockMessage(this.activeTarget.name, flags, earnedSeals);
    if (blockPages) {
      soundManager.playSfx(this.activeTarget.kind === 'door' ? 'knock' : 'error');
      this.dialogueBox.open(personalizeDialoguePages(blockPages, playerName, playerGender));
      return;
    }

    if (this.activeTarget.kind === 'door' && this.activeTarget.targetMap) {
      soundManager.playSfx('door');
      this.transitionToMap(this.activeTarget.targetMap, this.activeTarget.targetSpawn);
      return;
    }

    if (this.activeTarget.name === 'harbor_pier_reset') {
      this.resetHarborPierCrates();
      return;
    }

    if (this.activeTarget.name === 'west_bus_stop' || this.activeTarget.name === 'harbor_bus_stop') {
      soundManager.playSfx('tap');
      touchControls.reset();
      busStopOverlay.open({
        currentMap: this.mapKey,
        onBoard: (targetMap, targetSpawn) => {
          this.transitionToMap(targetMap, targetSpawn);
        }
      });
      return;
    }

    if (this.activeTarget.name === 'elevator_academic') {
      soundManager.playSfx('tap');
      touchControls.reset();
      elevatorOverlay.open({
        buildingTitle: 'MAIN ACADEMIC HALL',
        currentMap: this.mapKey,
        floors: ACADEMIC_FLOORS,
        onSelectFloor: (targetMap, targetSpawn) => {
          this.transitionToMap(targetMap, targetSpawn);
        }
      });
      return;
    }

    const tName = this.activeTarget.name;
    // Arrived at the navigated final destination! Clear the follow-arrow cleanly as the interaction starts
    if (this.navRoute?.sameMap && this.navTargetObj && tName === this.navTargetObj.name) {
      this.stopQuestNavigation(true);
    }
    if (
      [
        'bookshelf',
        'checkin_desk',
        'osint_board',
        'arcade_leaderboard',
        'sticky_note_desk',
        'study_desk_2f',
        'office_whiteboard',
        'dean_office_desk',
        'cafe_wifi_notice',
        'cafe_2f_study_notes',
        'ai_policy_board',
        'project_notes_desk',
        'ai_2f_cheatsheet',
        'corrupted_banner_easel',
        'forensics_hex_notes',
        'for_2f_board',
        'soc_case_wall',
        'soc_badge_log',
        'purple_team_board'
      ].includes(tName)
    ) {
      soundManager.playSfx('page');
    } else if (
      [
        'snack_fridge',
        'cafe_counter',
        'office_coffee',
        'cafe_2f_espresso',
        'vending_arcade',
        'konbini_drinks_cooler',
        'konbini_snack_aisle',
        'konbini_microwave'
      ].includes(tName)
    ) {
      soundManager.playSfx('coffee');
    } else {
      soundManager.playSfx('interact');
    }

    if (
      this.activeTarget.kind === 'npc' &&
      this.activeTarget.sprite &&
      !this.activeTarget.customAnim &&
      !this.activeTarget.lockedPose
    ) {
      const dir = directionToward(
        this.activeTarget.x,
        this.activeTarget.y,
        this.player.body.center.x,
        this.player.body.center.y
      );
      this.activeTarget.sprite.play(`${this.activeTarget.spriteKey}-idle-${dir}`, true);
    }

    // If Ch 6 SIEM is solved and player talks to Dean Vera before seeing the Reveal Cutscene, run the full live cutscene!
    if (
      this.activeTarget.name === 'npc_vera_soc' &&
      earnedSeals.includes(DEPT6_DATA.sealId) &&
      !flags.completedBlueShieldCeremony
    ) {
      this.playCh6RevealCutscene();
      return;
    }

    const dialogue = getDialogueForTarget(
      this.activeTarget.name,
      flags,
      this.activeTarget.promptText,
      earnedSeals
    );

    console.log(`[WorldScene] Opening dialogue for "${this.activeTarget.name}"`);
    const personalizedPages = personalizeDialoguePages(dialogue.pages, playerName, playerGender);
    this.dialogueBox.open(personalizedPages, (choiceValue) => {
      if (dialogue.choices && choiceValue === 'decline') {
        if (Array.isArray(dialogue.declineReply) && dialogue.declineReply.length > 0) {
          this.dialogueBox.open(
            personalizeDialoguePages(dialogue.declineReply, playerName, playerGender)
          );
        }
        return;
      }

      let shouldAutoSave = Boolean(dialogue.triggerSave);
      if (dialogue.setFlag && !flags[dialogue.setFlag]) {
        flags[dialogue.setFlag] = true;
        this.registry.set('storyFlags', flags);
        shouldAutoSave = true;
      }
      if (dialogue.playSfx) {
        soundManager.playSfx(dialogue.playSfx);
      }
      if (dialogue.journalEntry) {
        this.addJournalEntry(personalizeText(dialogue.journalEntry, playerName, playerGender));
        shouldAutoSave = true;
      }
      this.syncStoryNpcs();
      this.refreshQuestHud();
      if (shouldAutoSave) {
        this.persistSave(true);
      }
      if (dialogue.clearNavId && this.registry.get('activeNav')?.id === dialogue.clearNavId) {
        this.stopQuestNavigation(true);
      }
      if (dialogue.acceptNav) {
        this.startQuestNavigation(dialogue.acceptNav);
      }
      if (dialogue.openPhotoCamera) {
        this.openHarborPhotoCamera(dialogue.openPhotoCamera, dialogue.openTerminal || null);
      } else if (dialogue.openPhotoAlbum) {
        this.openHarborPhotoAlbum();
      } else if (dialogue.openTerminal) {
        this.openTerminal(dialogue.openTerminal);
      }
      if (dialogue.openSqlHub) {
        this.openSqlHub();
      }
      if (dialogue.openGymTrack) {
        this.openGymTrack(dialogue.openGymTrack);
      }
      if (dialogue.openWardrobe) {
        this.openWardrobe();
      }
      if (dialogue.openBitBotTrivia) {
        this.openBitBotTrivia();
      }
      if (dialogue.openArcade) {
        this.openArcade();
      }
      if (dialogue.openVolleyball) {
        this.openBeachVolleyball();
      }
      if (dialogue.openCeremony) {
        this.openBlueShieldCeremony();
      }
    }, dialogue.choices || null);
  }

  // ======================================================
  // PILOT OVERWORLD PUZZLE: HARBOR PIER CARGO SHIFT (WEST FREIGHT PIER)
  // Reusable 16x16 grid push-crate mechanics with dual Action-tap + Walk-push mobile ergonomics
  // ======================================================
  initHarborPierPuzzle() {
    this.pierPads = [
      { tx: 6, ty: 22 },
      { tx: 8, ty: 22 }
    ];
    this.pierCrates = [];
    this.pierBollards = [];
    this.pierPushHoldMs = 0;
    this.pierPushDir = '';

    const flags = this.registry.get('storyFlags') || {};
    const solved = Boolean(flags.solvedHarborPierPuzzle);
    const startCoords = solved
      ? [
          { tx: 6, ty: 22 },
          { tx: 8, ty: 22 },
          { tx: 6, ty: 19 }
        ]
      : [
          { tx: 6, ty: 20 },
          { tx: 7, ty: 20 },
          { tx: 7, ty: 21 }
        ];

    for (const pos of startCoords) {
      const sprite = this.add
        .image(pos.tx * 16, pos.ty * 16 - 2, 'prop_harbor_crate')
        .setOrigin(0, 0)
        .setDepth(DEPTH_Y_BASE + pos.ty * 16 + 16);
      const box = this.add.rectangle(pos.tx * 16 + 8, pos.ty * 16 + 8, 14, 14, 0x000000, 0);
      this.physics.add.existing(box, true);
      this.colliders.add(box);
      const crate = { tx: pos.tx, ty: pos.ty, sprite, box, moving: false };
      this.updateCrateVisualState(crate);
      this.pierCrates.push(crate);
    }

    // Spawn 3 Retractable Dock Bollards across Row 24 (Cols 6..8) when puzzle is not yet solved
    for (const bx of [6, 7, 8]) {
      const cx = bx * 16 + 8;
      const cy = 24 * 16 + 8;
      const cont = this.add.container(cx, cy).setDepth(DEPTH_Y_BASE + cy + 2);
      const base = this.add.rectangle(0, 0, 12, 12, 0x1e293b);
      const body = this.add.rectangle(0, 0, 10, 10, 0xeab308);
      const stripe1 = this.add.rectangle(0, -1, 10, 2, 0x1e293b);
      const stripe2 = this.add.rectangle(0, 3, 10, 2, 0x1e293b);
      const led = this.add.rectangle(0, -4, 4, 2, 0xef4444);
      cont.add([base, body, stripe1, stripe2, led]);

      const box = this.add.rectangle(cx, cy, 16, 14, 0x000000, 0);
      this.physics.add.existing(box, true);
      this.colliders.add(box);

      if (solved) {
        cont.setVisible(false);
        if (box.body) box.body.enable = false;
      }
      this.pierBollards.push({ cont, box });
    }
  }

  isPierPadTile(tx, ty) {
    return (this.pierPads || []).some((p) => p.tx === tx && p.ty === ty);
  }

  updateCrateVisualState(crate) {
    const onPad = this.isPierPadTile(crate.tx, crate.ty);
    if (onPad) {
      crate.sprite.setTint(0xfef08a);
    } else {
      crate.sprite.clearTint();
    }
  }

  findPushableCrateAhead() {
    if (!this.pierCrates?.length || !this.player?.body) return null;
    const dirs = {
      left: { dx: -1, dy: 0 },
      right: { dx: 1, dy: 0 },
      up: { dx: 0, dy: -1 },
      down: { dx: 0, dy: 1 }
    };
    const vec = dirs[this.facing];
    if (!vec) return null;
    const px = this.player.body.center.x;
    const py = this.player.body.center.y;
    const probeX = px + vec.dx * 13;
    const probeY = py + vec.dy * 13;

    let best = null;
    let bestD = Infinity;
    for (const c of this.pierCrates) {
      if (c.moving) continue;
      const cx = c.tx * 16 + 8;
      const cy = c.ty * 16 + 8;
      const d = Math.hypot(probeX - cx, probeY - cy);
      if (d <= 12 && d < bestD) {
        best = c;
        bestD = d;
      }
    }
    return best ? { crate: best, dx: vec.dx, dy: vec.dy } : null;
  }

  updatePierCratePush(delta) {
    if (this.mapKey !== 'harbor_side' || !this.pierCrates?.length || !this.player?.body) return;
    const left = this.cursors.left.isDown || this.wasd.left.isDown || touchControls.state.left;
    const right = this.cursors.right.isDown || this.wasd.right.isDown || touchControls.state.right;
    const up = this.cursors.up.isDown || this.wasd.up.isDown || touchControls.state.up;
    const down = this.cursors.down.isDown || this.wasd.down.isDown || touchControls.state.down;
    const activeDir =
      left && !right ? 'left' : right && !left ? 'right' : up && !down ? 'up' : down && !up ? 'down' : '';

    if (!activeDir) {
      this.pierPushHoldMs = 0;
      this.pierPushDir = '';
      return;
    }

    const hit = this.findPushableCrateAhead();
    if (!hit || activeDir !== this.facing) {
      this.pierPushHoldMs = 0;
      this.pierPushDir = '';
      return;
    }

    if (this.pierPushDir !== activeDir) {
      this.pierPushDir = activeDir;
      this.pierPushHoldMs = 0;
    }
    this.pierPushHoldMs += delta;
    if (this.pierPushHoldMs >= 190) {
      this.pierPushHoldMs = 0;
      this.tryPushCrate(hit.crate, hit.dx, hit.dy);
    }
  }

  tryPushCrate(crate, dx, dy) {
    if (!crate || crate.moving) return false;
    const ntx = crate.tx + dx;
    const nty = crate.ty + dy;

    // Keep crates strictly inside the West Freight Pier timber cargo deck (Cols 5..8, Rows 19..23)
    const inBounds = ntx >= 5 && ntx <= 8 && nty >= 19 && nty <= 23;
    const occupied = this.pierCrates.some((other) => other !== crate && other.tx === ntx && other.ty === nty);
    if (!inBounds || occupied) {
      soundManager.playSfx('knock');
      return false;
    }

    crate.moving = true;
    crate.tx = ntx;
    crate.ty = nty;
    soundManager.playSfx('tap');
    soundManager.vibrate(12);

    crate.box.setPosition(ntx * 16 + 8, nty * 16 + 8);
    crate.box.body?.updateFromGameObject();
    crate.sprite.setDepth(DEPTH_Y_BASE + nty * 16 + 16);

    this.tweens.add({
      targets: crate.sprite,
      x: ntx * 16,
      y: nty * 16 - 2,
      duration: 135,
      ease: 'Quad.easeOut',
      onComplete: () => {
        crate.moving = false;
        this.updateCrateVisualState(crate);
        this.checkHarborPierSolved();
      }
    });
    return true;
  }

  resetHarborPierCrates() {
    const flags = this.registry.get('storyFlags') || {};
    if (flags.solvedHarborPierPuzzle) {
      soundManager.playSfx('tap');
      this.dialogueBox.open([
        {
          speaker: 'DOCK CONTROL',
          text: 'The retractable dock bollards are already lowered! Head down to the Pier Tip Overlook anytime.'
        }
      ]);
      return;
    }

    const defaults = [
      { tx: 6, ty: 20 },
      { tx: 7, ty: 20 },
      { tx: 7, ty: 21 }
    ];
    this.pierCrates.forEach((c, idx) => {
      const target = defaults[idx];
      if (!target) return;
      c.moving = false;
      c.tx = target.tx;
      c.ty = target.ty;
      c.sprite.setPosition(target.tx * 16, target.ty * 16 - 2);
      c.sprite.setDepth(DEPTH_Y_BASE + target.ty * 16 + 16);
      c.box.setPosition(target.tx * 16 + 8, target.ty * 16 + 8);
      c.box.body?.updateFromGameObject();
      this.updateCrateVisualState(c);
    });
    soundManager.playSfx('chime');
    this.dialogueBox.open([
      {
        speaker: 'DOCK CONTROL',
        text: 'Dock crane reset! All 3 wooden cargo crates have returned to their starting tiles. Push 2 crates onto the painted yellow loading pads to lower the pier gate!'
      }
    ]);
  }

  checkHarborPierSolved() {
    const flags = this.registry.get('storyFlags') || {};
    if (flags.solvedHarborPierPuzzle) return;
    const allCovered = (this.pierPads || []).every((pad) =>
      this.pierCrates.some((c) => c.tx === pad.tx && c.ty === pad.ty)
    );
    if (!allCovered) return;

    flags.solvedHarborPierPuzzle = true;
    this.registry.set('storyFlags', flags);
    soundManager.playSfx('seal');

    for (const bol of this.pierBollards) {
      if (bol.box?.body) bol.box.body.enable = false;
      this.tweens.add({
        targets: bol.cont,
        alpha: 0,
        scaleY: 0.1,
        duration: 280,
        ease: 'Quad.easeIn',
        onComplete: () => bol.cont.setVisible(false)
      });
    }

    this.refreshQuestHud();
    this.persistSave(true);

    this.time.delayedCall(300, () => {
      if (!this.dialogueBox || this.dialogueBox.isOpen) return;
      this.dialogueBox.open([
        {
          speaker: 'DOCK CONTROL',
          text: 'BOTH LOADING PADS LOCKED! Retractable pier bollards lowered permanently!'
        },
        {
          speaker: 'SYSTEM',
          text: 'West Freight Pier Overlook unlocked! Walk south past the green floor plates to inspect the Harbor Relay Cache.'
        }
      ]);
    });
  }

  openWardrobe() {
    if (this.isTransitioning || this.dialogueBox?.isOpen) return;
    touchControls.reset();
    wardrobeOverlay.open({
      scene: this,
      currentAppearance: this.registry.get('playerAppearance'),
      onSaveLook: (newAppearance) => {
        this.registry.set('playerAppearance', newAppearance);
        applyPlayerAppearance(this, newAppearance, this.player, this.facing);
        this.persistSave(true);
      }
    });
  }

  openBitBotTrivia() {
    if (this.isTransitioning || this.dialogueBox?.isOpen) return;
    touchControls.reset();
    bitBotTrivia.open({
      getState: () => ({
        earnedSeals: this.registry.get('earnedSeals') || [],
        triviaBestScore: this.registry.get('triviaBestScore') || 0,
        triviaBestStreak: this.registry.get('triviaBestStreak') || 0
      }),
      onRecordResult: (score, maxStreak) => {
        const prevScore = this.registry.get('triviaBestScore') || 0;
        const prevStreak = this.registry.get('triviaBestStreak') || 0;
        if (score > prevScore) this.registry.set('triviaBestScore', score);
        if (maxStreak > prevStreak) this.registry.set('triviaBestStreak', maxStreak);
        this.persistSave(true);
      }
    });
  }

  openArcade() {
    if (this.isTransitioning || this.dialogueBox?.isOpen) return;
    touchControls.reset();
    arcadeCabinet.open({
      getScores: () =>
        this.registry.get('arcadeScores') || {
          flappy: 0,
          cipherle: 0,
          entropy: 0,
          sweeper: 0,
          invaders: 0,
          chaser: 0
        },
      onRecordScore: (key, value) => {
        const prev = {
          flappy: 0,
          cipherle: 0,
          entropy: 0,
          sweeper: 0,
          invaders: 0,
          chaser: 0,
          volleyball: 0,
          ...(this.registry.get('arcadeScores') || {})
        };
        if (value > (prev[key] || 0)) {
          prev[key] = value;
          this.registry.set('arcadeScores', prev);
          this.persistSave(false);
        }
      }
    });
  }

  openBeachVolleyball() {
    if (this.isTransitioning || this.dialogueBox?.isOpen) return;
    touchControls.reset();
    beachVolleyballOverlay.open({
      getBestScore: () => Number(this.registry.get('arcadeScores')?.volleyball || 0),
      onRecordScore: (score) => {
        const prev = {
          flappy: 0,
          cipherle: 0,
          entropy: 0,
          sweeper: 0,
          invaders: 0,
          chaser: 0,
          volleyball: 0,
          ...(this.registry.get('arcadeScores') || {})
        };
        if (score > (prev.volleyball || 0)) {
          prev.volleyball = score;
          this.registry.set('arcadeScores', prev);
          this.persistSave(false);
        }
      },
      onQuestGoalReached: (score) => {
        const flags = { ...(this.registry.get('storyFlags') || {}) };
        if (!flags.clearedBeachVolleyball) {
          flags.clearedBeachVolleyball = true;
          this.registry.set('storyFlags', flags);
          this.addJournalEntry(
            `Rallied ${score} TCP packets over the net with Spiker Kia & Setter Devon on Harbor Side's Swimming Beach Cove!`
          );
          this.refreshQuestHud();
          this.persistSave(true);
        }
      }
    });
  }

  openHarborPhotoAlbum() {
    if (this.isTransitioning || this.dialogueBox?.isOpen) return;
    touchControls.reset();
    soundManager.playSfx('page');
    harborPhotoAlbumOverlay.openAlbum({
      getFlags: () => this.registry.get('storyFlags') || {},
      onNavigate: (spec) => this.startQuestNavigation(spec)
    });
  }

  openHarborPhotoCamera(spotId, afterTerminalId = null) {
    if (this.isTransitioning || this.dialogueBox?.isOpen) return;
    touchControls.reset();
    harborPhotoAlbumOverlay.openCamera({
      spotId,
      getFlags: () => this.registry.get('storyFlags') || {},
      onNavigate: (spec) => this.startQuestNavigation(spec),
      onCapture: (capturedId) => {
        const spot = HARBOR_SCAVENGER_SPOTS.find((s) => s.id === capturedId);
        if (!spot) return;
        const flags = { ...(this.registry.get('storyFlags') || {}) };
        flags[spot.flagKey] = true;
        if (capturedId === 'pier') {
          flags.claimedHarborPierCache = true;
        }
        this.registry.set('storyFlags', flags);
        this.refreshQuestHud();
        this.persistSave(true);
      },
      onContinueAfterSnap: afterTerminalId ? () => this.openTerminal(afterTerminalId) : null
    });
  }

  syncStoryNpcs() {
    const flags = this.registry.get('storyFlags') || {};
    const earnedSeals = this.registry.get('earnedSeals') || [];

    const setNpcActive = (npcName, visible) => {
      const npc = this.interactables.find((i) => i.name === npcName);
      if (!npc) return;
      npc.hidden = !visible;
      npc.sprite?.setVisible(visible);
      if (npc.colliderBody?.body) {
        npc.colliderBody.body.enable = visible;
      }
    };

    if (this.mapKey === 'campus_quad') {
      const showKaiQuad = !(earnedSeals.includes('identity_seal') || flags.reportedDept1Complete);
      setNpcActive('npc_kai', showKaiQuad);
    }
    if (this.mapKey === 'cafe_linux_lab') {
      const showKaiCafe = !(flags.reportedDept5Complete || earnedSeals.includes('soc_seal'));
      setNpcActive('npc_kai_cafe', showKaiCafe);
    }
    this.syncSocRevealNpc();
  }

  syncSocRevealNpc() {
    for (const key of ['npc_mika_soc', 'npc_mika_soc2f']) {
      const mikaNpc = this.interactables.find((i) => i.name === key);
      if (!mikaNpc) continue;
      const flags = this.registry.get('storyFlags') || {};
      const show = Boolean(flags.completedBlueShieldCeremony);
      mikaNpc.hidden = !show;
      mikaNpc.sprite?.setVisible(show);
      if (mikaNpc.colliderBody?.body) {
        mikaNpc.colliderBody.body.enable = show;
      }
    }
  }

  makePlayerActor() {
    const animPrefix = this.anims.exists(`${CUSTOM_PLAYER_ANIM_PREFIX}-walk-down`)
      ? CUSTOM_PLAYER_ANIM_PREFIX
      : 'player';
    return {
      sprite: this.player,
      animPrefix,
      x: this.player.x,
      y: this.player.y,
      yOffset: 0,
      facing: this.facing,
      isPlayer: true
    };
  }

  makeNpcActor(name) {
    const npc = this.interactables.find((i) => i.name === name);
    if (!npc?.sprite) return null;
    return {
      ref: npc,
      sprite: npc.sprite,
      animPrefix: npc.spriteKey,
      x: npc.x,
      y: npc.y,
      yOffset: -8,
      facing: 'down'
    };
  }

  checkArrivalCutscenes() {
    if (this.isTransitioning || !this.cutscene || this.cutscene.isPlaying) return;
    const flags = this.registry.get('storyFlags') || {};
    const seals = this.registry.get('earnedSeals') || [];

    // Chapter 2 Arrival Cutscene (Dept 2: Campus Cafe & Linux Lab)
    if (
      this.mapKey === 'cafe_linux_lab' &&
      !flags.seenMikaCh2Cutscene &&
      !seals.includes(DEPT2_DATA.sealId)
    ) {
      this.playCh2MikaCutscene();
      return;
    }

    // Chapter 4 Arrival Cutscene (Dept 4: AI & Robotics Studio)
    if (
      this.mapKey === 'ai_robotics_studio' &&
      !flags.seenMikaCh4Cutscene &&
      !seals.includes(DEPT4_DATA.sealId)
    ) {
      this.playCh4MikaCutscene();
    }
  }

  // --- CHAPTER 2 POKEMON-STYLE LIVE CUTSCENE: MIKA / REN AT CAMPUS CAFE ---
  playCh2MikaCutscene() {
    if (!this.cutscene || this.cutscene.isPlaying) return;
    const crush = getCrushProfile(this.registry.get('playerGender'));
    const playerActor = this.makePlayerActor();

    this.cutscene.run(async (cs) => {
      touchControls.reset();
      cs.face(playerActor, 'up');

      const mika = cs.spawnTempActor({
        x: 128,
        y: 96,
        spriteKey: crush.spriteKey,
        facing: 'right'
      });

      await cs.wait(260);
      cs.face(mika, 'down');
      await cs.showEmote(mika, '!', '#facc15', 620);
      await cs.walkActor(mika, [{ x: 128, y: 124 }], 60);
      cs.face(mika, 'down');

      await cs.say([
        {
          speaker: 'MIKA',
          text: 'Oh! Hey, Cadet! Didn\'t expect to bump into you here at the Campus Cafe!'
        },
        {
          speaker: 'MIKA',
          text: 'Wait - you already earned the Identity Seal in Orientation Hall?! Seriously impressive... just watch out for that sketchy "free coffee" kiosk over there!'
        }
      ]);

      await cs.showEmote(mika, '...', '#38bdf8', 580);
      await cs.say([
        {
          speaker: 'MIKA',
          text: 'Oops, my phone just pinged for a club meeting! Gotta run - good luck in Dept 2, Cadet!'
        }
      ]);

      await cs.walkActor(mika, [{ x: 128, y: 168 }], 68);
      soundManager.playSfx('door');
      await cs.fadeOutActor(mika, 200);

      const flags = { ...(this.registry.get('storyFlags') || {}), seenMikaCh2Cutscene: true };
      this.registry.set('storyFlags', flags);
      this.persistSave(false);
    });
  }

  // --- CHAPTER 4 POKEMON-STYLE LIVE CUTSCENE: MIKA / REN AT AI & ROBOTICS STUDIO ---
  playCh4MikaCutscene() {
    if (!this.cutscene || this.cutscene.isPlaying) return;
    const crush = getCrushProfile(this.registry.get('playerGender'));
    const playerActor = this.makePlayerActor();

    this.cutscene.run(async (cs) => {
      touchControls.reset();
      cs.face(playerActor, 'up');

      const mika = cs.spawnTempActor({
        x: 192,
        y: 106,
        spriteKey: crush.spriteKey,
        facing: 'left'
      });

      await cs.wait(220);
      await cs.say([
        {
          speaker: 'A.D.A.',
          text: 'ARRR!! Ahoy mateys! Hand over the Academy treasure map or walk the digital plank!'
        }
      ]);

      cs.face(mika, 'down');
      await cs.showEmote(mika, '!', '#facc15', 620);
      await cs.walkActor(mika, [{ x: 192, y: 136 }, { x: 144, y: 136 }], 62);
      cs.face(mika, 'down');

      await cs.say([
        {
          speaker: 'MIKA',
          text: 'Whoa, hey Cadet! Good timing - poor A.D.A. suddenly turned into a pirate right after someone uploaded project_notes.txt!'
        },
        {
          speaker: 'MIKA',
          text: 'You\'re already at 3 Seals?! Honestly, watching you lock in this hard is kinda awesome. Dr. Solis needs a hand - catch you later!'
        }
      ]);

      await cs.walkActor(mika, [{ x: 160, y: 136 }, { x: 160, y: 156 }, { x: 144, y: 178 }], 68);
      soundManager.playSfx('door');
      await cs.fadeOutActor(mika, 200);

      const flags = { ...(this.registry.get('storyFlags') || {}), seenMikaCh4Cutscene: true };
      this.registry.set('storyFlags', flags);
      this.persistSave(false);
    });
  }

  // --- CHAPTER 6 FINALE POKEMON-STYLE REVEAL & BLUE SHIELD CEREMONY CUTSCENE ---
  playCh6RevealCutscene() {
    if (!this.cutscene || this.cutscene.isPlaying) return;
    const crush = getCrushProfile(this.registry.get('playerGender'));
    const playerActor = this.makePlayerActor();
    const veraActor = this.makeNpcActor('npc_vera_soc');
    const kaiActor = this.makeNpcActor('npc_kai_soc');

    this.cutscene.run(async (cs) => {
      touchControls.reset();

      // Move Player & Dean Vera cleanly into War Room center stage below central dais (18x13)
      await Promise.all([
        cs.walkActor(playerActor, [{ x: 164, y: 152 }], 72),
        veraActor ? cs.walkActor(veraActor, [{ x: 124, y: 152 }], 56) : Promise.resolve()
      ]);
      cs.face(playerActor, 'down');
      if (veraActor) cs.face(veraActor, 'down');

      // Pan camera toward the southern entrance -> Door chime -> Mika / Ren walks in!
      await cs.panCamera(144, 170, 420);
      soundManager.playSfx('door');

      const mika = cs.spawnTempActor({
        x: 144,
        y: 194,
        spriteKey: crush.spriteKey,
        facing: 'up'
      });
      await cs.walkActor(mika, [{ x: 144, y: 170 }], 56);
      await cs.showEmote(mika, '...', '#38bdf8', 620);

      await cs.say([
        {
          speaker: 'DEAN VERA',
          text: 'Remarkable work, Cadet! You filtered authorized maintenance, ignored noisy typos, and correlated MAC AA:42:7C + Study Annex Badge 09:41 + PhantomCrew-Run/1.0!'
        },
        {
          speaker: 'MIKA',
          text: '...Heh. Busted fair and square! Hey, Cadet... I guess I owe you the real explanation for my text this morning.'
        },
        {
          speaker: 'MIKA',
          text: 'I wasn\'t trying to ghost you. I secretly led the Phantom Packet student Red-Team crew to stress-test sloppy campus configs before the Showcase - and I didn\'t want to drag you into trouble before your Trial!'
        }
      ]);

      // Kai runs across the open lower floor with a dramatic "!" emote!
      if (kaiActor) {
        await cs.showEmote(kaiActor, '!', '#4ade80', 540);
        await cs.walkActor(kaiActor, [{ x: 180, y: 170 }], 98);
        cs.face(kaiActor, 'left');
      }
      cs.face(mika, 'left');

      await cs.say([
        {
          speaker: 'KAI',
          text: 'WAIT A SECOND!! YOU WERE PHANTOM PACKET?! You almost stole my free latte password AND turned A.D.A. into a pirate!!'
        },
        {
          speaker: 'MIKA',
          text: 'Relax Kai, we never kept a single password - every prank had a safe exit!'
        }
      ]);

      cs.face(mika, 'up');
      await cs.showEmote(mika, '♪', '#f472b6', 540);
      await cs.say([
        {
          speaker: 'MIKA',
          text: 'Still, I never imagined you would clear all 5 wings AND track my Annex laptop by MAC and badge logs, Cadet...'
        },
        {
          speaker: 'CADET',
          text: 'Honestly? Locking in on cybersecurity was the best thing I ever did. I didn\'t pass this Trial just to impress you - I actually love defending these systems!'
        },
        {
          speaker: 'MIKA',
          text: 'Haha... THAT is the Cadet I grew up with! Next semester, how about we skip the secret pranks and run an official Purple Team club together?'
        }
      ]);

      if (veraActor) cs.face(veraActor, 'right');
      cs.face(playerActor, 'left');
      await cs.say([
        {
          speaker: 'DEAN VERA',
          text: 'Now THAT is the spirit of Cyber Academy! With all 6 Department Seals verified, I hereby award you the official BLUE SHIELD LICENSE!'
        }
      ]);

      // In-world celebration confetti + fanfare!
      soundManager.playSfx('seal');
      cs.spawnWorldConfetti(playerActor.x, playerActor.y - 8, 30);
      await cs.wait(780);

      // Return NPCs smoothly to their home spots & persist completion
      await Promise.all([
        cs.walkActor(mika, [{ x: 208, y: 116 }], 68),
        kaiActor ? cs.walkActor(kaiActor, [{ x: 48, y: 116 }], 76) : Promise.resolve(),
        veraActor ? cs.walkActor(veraActor, [{ x: 112, y: 72 }], 60) : Promise.resolve()
      ]);
      if (kaiActor) cs.face(kaiActor, 'right');
      if (veraActor) cs.face(veraActor, 'down');
      await cs.returnCamera(340);

      const flags = {
        ...(this.registry.get('storyFlags') || {}),
        unmaskedPhantomPacket: true,
        completedBlueShieldCeremony: true
      };
      this.registry.set('storyFlags', flags);
      const pName = this.registry.get('playerName') || 'Cadet';
      const pGender = this.registry.get('playerGender') || 'male';
      this.addJournalEntry(
        personalizeText(
          'BLUE SHIELD LICENSE AWARDED! Unmasked Mika as the secret Red-Team leader of Phantom Packet, turned heartbreak into real cybersecurity mastery, and became a Certified Blue Shield Defender!',
          pName,
          pGender
        )
      );
      this.syncSocRevealNpc();
      this.syncStoryNpcs();
      this.refreshQuestHud();
      this.persistSave(true);

      // Launch the official holographic Blue Shield License Certificate!
      this.time.delayedCall(180, () => {
        this.openBlueShieldCeremony();
      });
    });
  }

  // --- ACT 1 -> ACT 2 LIVE ALARM CUTSCENE (FRESHMAN ROOKIE PASS -> PHANTOM PACKET HITS ORIENTATION HALL!) ---
  playAct1AlarmCutscene() {
    if (!this.cutscene || this.cutscene.isPlaying) return;
    const playerActor = this.makePlayerActor();

    this.cutscene.run(async (cs) => {
      touchControls.reset();
      cs.face(playerActor, 'down');

      soundManager.playSfx('seal');
      cs.spawnWorldConfetti(playerActor.x, playerActor.y - 8, 22);
      await cs.wait(560);

      // Emergency campus alarm rings!
      soundManager.playSfx('error');
      this.cameras.main.shake(220, 0.004);
      await cs.showEmote(playerActor, '!', '#ef4444', 650);

      await cs.say([
        {
          speaker: 'SYSTEM',
          text: '*BEEP-BEEP!* CAMPUS ALERT: Orientation Hall 1F Welcome Screen was just locked out by an unknown group signing themselves "THE PHANTOM PACKET"!'
        },
        {
          speaker: 'DEAN VERA',
          text: '[COMMS] Cadet! You just earned your Freshman Rookie Pass with perfect timing! Freshman Bootcamp is officially complete!'
        },
        {
          speaker: 'DEAN VERA',
          text: '[COMMS] Welcome to Act 2: The Badge Trial! Head downstairs to Orientation Hall 1F, inspect the Notice Board & Roster for clues, and audit the Event Logs!'
        },
        {
          speaker: 'CADET',
          text: 'Ethics, IAM, Passwords, Networking, Malware, and Crypto - I actually know the fundamentals now! Heading down to 1F for Act 2!'
        }
      ]);

      const flags = {
        ...(this.registry.get('storyFlags') || {}),
        seenAct1AlarmCutscene: true
      };
      this.registry.set('storyFlags', flags);
      this.syncStoryNpcs();
      this.refreshQuestHud();
      this.persistSave(true);
    });
  }

  openBlueShieldCeremony() {
    if (this.isTransitioning || this.dialogueBox?.isOpen) return;
    touchControls.reset();
    blueShieldCeremony.open({
      scene: this,
      onContinueAct3: () => {
        const flags = this.registry.get('storyFlags') || {};
        const seals = this.registry.get('earnedSeals') || [];
        const quest = getActiveQuest(flags, seals);
        const dest = resolveMainQuestDestination(quest) || {
          destMap: 'academic_3f',
          destTarget: 'npc_prof_vance_3f'
        };
        this.startQuestNavigation({
          kind: 'main',
          id: `main_${quest?.id || 'act3_start'}`,
          title: quest?.title || 'Act 3: The Crucible',
          desc: quest?.detail || 'Visit Prof. Vance on Academic Hall 3F!',
          destMap: dest.destMap,
          destTarget: dest.destTarget
        });
      },
      state: {
        playerName: this.registry.get('playerName') || 'Cadet',
        playerGender: this.registry.get('playerGender') || 'male',
        playerAppearance: this.registry.get('playerAppearance'),
        masteryStars: this.registry.get('masteryStars') || {},
        triviaBestScore: this.registry.get('triviaBestScore') || 0,
        arcadeScores: this.registry.get('arcadeScores') || {
          flappy: 0,
          cipherle: 0,
          entropy: 0,
          sweeper: 0,
          invaders: 0,
          chaser: 0,
          volleyball: 0
        }
      }
    });
  }

  addJournalEntry(entry) {
    const journal = this.registry.get('journalEntries') || [];
    if (!journal.includes(entry)) {
      journal.push(entry);
      this.registry.set('journalEntries', journal);
    }
  }

  openTerminal(terminalId) {
    if (this.isTransitioning || this.dialogueBox?.isOpen) return;
    touchControls.reset();

    const readState = () => ({
      playerName: this.registry.get('playerName') || 'Cadet',
      playerGender: this.registry.get('playerGender') || 'male',
      earnedSeals: this.registry.get('earnedSeals') || [],
      storyFlags: this.registry.get('storyFlags') || {},
      masteryStars: this.registry.get('masteryStars') || {}
    });

    const recordStars = (sealId, stars = 3) => {
      const map = { ...(this.registry.get('masteryStars') || {}) };
      map[sealId] = Math.max(map[sealId] || 0, Math.max(1, Math.min(3, stars)));
      this.registry.set('masteryStars', map);
    };

    const skipBootcamp = () => {
      const flags = { ...(this.registry.get('storyFlags') || {}), skippedBootcamp: true };
      this.registry.set('storyFlags', flags);
      this.syncStoryNpcs();
      this.refreshQuestHud();
      this.persistSave(true);
    };

    if (terminalId === 'cyber101_access') {
      terminalOverlay.open({
        mode: 'cyber101_access',
        getState: readState,
        onSkipBootcamp: skipBootcamp,
        onCyber101ASolved: () => {
          const flags = { ...(this.registry.get('storyFlags') || {}), cleared101A: true };
          this.registry.set('storyFlags', flags);
          const cardIds = this.registry.get('unlockedGuideCards') || [];
          if (!cardIds.includes(CYBER101_A_DATA.guideCard.id)) {
            cardIds.push(CYBER101_A_DATA.guideCard.id);
            this.registry.set('unlockedGuideCards', cardIds);
            this.registry.set('guideCards', getGuideCardsByIds(cardIds));
          }
          this.addJournalEntry(CYBER101_A_DATA.journalEntry);
          this.syncStoryNpcs();
      this.refreshQuestHud();
          this.persistSave(true);
        }
      });
      return;
    }

    if (terminalId === 'cyber101_threats') {
      terminalOverlay.open({
        mode: 'cyber101_threats',
        getState: readState,
        onSkipBootcamp: skipBootcamp,
        onCyber101BSolved: () => {
          const flags = { ...(this.registry.get('storyFlags') || {}), cleared101B: true };
          this.registry.set('storyFlags', flags);
          const cardIds = this.registry.get('unlockedGuideCards') || [];
          if (!cardIds.includes(CYBER101_B_DATA.guideCard.id)) {
            cardIds.push(CYBER101_B_DATA.guideCard.id);
            this.registry.set('unlockedGuideCards', cardIds);
            this.registry.set('guideCards', getGuideCardsByIds(cardIds));
          }
          this.addJournalEntry(CYBER101_B_DATA.journalEntry);
          this.syncStoryNpcs();
      this.refreshQuestHud();
          this.persistSave(true);
        }
      });
      return;
    }

    if (terminalId === 'cyber101_network') {
      terminalOverlay.open({
        mode: 'cyber101_network',
        getState: readState,
        onSkipBootcamp: skipBootcamp,
        onCyber101CSolved: () => {
          const flags = { ...(this.registry.get('storyFlags') || {}), cleared101C: true };
          this.registry.set('storyFlags', flags);
          const cardIds = this.registry.get('unlockedGuideCards') || [];
          if (!cardIds.includes(CYBER101_C_DATA.guideCard.id)) {
            cardIds.push(CYBER101_C_DATA.guideCard.id);
            this.registry.set('unlockedGuideCards', cardIds);
            this.registry.set('guideCards', getGuideCardsByIds(cardIds));
          }
          this.addJournalEntry(CYBER101_C_DATA.journalEntry);
          this.syncStoryNpcs();
      this.refreshQuestHud();
          this.persistSave(true);
        }
      });
      return;
    }

    if (terminalId === 'cyber101_malware_crypto') {
      let justFinished101D = false;
      terminalOverlay.open({
        mode: 'cyber101_malware_crypto',
        getState: readState,
        onSkipBootcamp: skipBootcamp,
        onCyber101DSolved: () => {
          const curFlags = this.registry.get('storyFlags') || {};
          if (!curFlags.cleared101D) justFinished101D = true;
          const flags = { ...curFlags, cleared101D: true };
          this.registry.set('storyFlags', flags);
          const cardIds = this.registry.get('unlockedGuideCards') || [];
          if (!cardIds.includes(CYBER101_D_DATA.guideCard.id)) {
            cardIds.push(CYBER101_D_DATA.guideCard.id);
            this.registry.set('unlockedGuideCards', cardIds);
            this.registry.set('guideCards', getGuideCardsByIds(cardIds));
          }
          this.addJournalEntry(CYBER101_D_DATA.journalEntry);
          this.syncStoryNpcs();
      this.refreshQuestHud();
          this.persistSave(true);
        },
        onClose: () => {
          const flags = this.registry.get('storyFlags') || {};
          const seals = this.registry.get('earnedSeals') || [];
          if (justFinished101D && !flags.seenAct1AlarmCutscene && seals.length === 0) {
            this.time.delayedCall(260, () => {
              this.playAct1AlarmCutscene();
            });
          }
        }
      });
      return;
    }

    if (terminalId === 'dept1_terminal') {
      terminalOverlay.open({
        mode: 'dept1_terminal',
        getState: readState,
        onDept1Solved: (stars = 3) => {
          const seals = this.registry.get('earnedSeals') || [];
          if (!seals.includes(DEPT1_DATA.sealId)) {
            seals.push(DEPT1_DATA.sealId);
            this.registry.set('earnedSeals', seals);
          }
          recordStars(DEPT1_DATA.sealId, stars);
          const puzzles = this.registry.get('completedPuzzles') || [];
          if (!puzzles.includes(DEPT1_DATA.id)) {
            puzzles.push(DEPT1_DATA.id);
            this.registry.set('completedPuzzles', puzzles);
          }
          const cardIds = this.registry.get('unlockedGuideCards') || [];
          if (!cardIds.includes(DEPT1_DATA.guideCard.id)) {
            cardIds.push(DEPT1_DATA.guideCard.id);
            this.registry.set('unlockedGuideCards', cardIds);
            this.registry.set('guideCards', getGuideCardsByIds(cardIds));
          }
          this.addJournalEntry(DEPT1_DATA.journalEntry);
          this.syncStoryNpcs();
      this.refreshQuestHud();
          this.persistSave(true);
        }
      });
      return;
    }

    if (terminalId === 'dept2_cafe_kiosk') {
      terminalOverlay.open({
        mode: 'dept2_cafe_kiosk',
        getState: readState,
        onDept2KioskVerified: () => {
          const flags = this.registry.get('storyFlags') || {};
          if (!flags.inspectedCafePhishing) {
            flags.inspectedCafePhishing = true;
            this.registry.set('storyFlags', flags);
          }
          this.syncStoryNpcs();
      this.refreshQuestHud();
          this.persistSave(true);
        }
      });
      return;
    }

    if (terminalId === 'dept2_linux_cli') {
      terminalOverlay.open({
        mode: 'dept2_linux_cli',
        getState: readState,
        onDept2CliSolved: (stars = 3) => {
          const seals = this.registry.get('earnedSeals') || [];
          if (!seals.includes(DEPT2_DATA.sealId)) {
            seals.push(DEPT2_DATA.sealId);
            this.registry.set('earnedSeals', seals);
          }
          recordStars(DEPT2_DATA.sealId, stars);
          const puzzles = this.registry.get('completedPuzzles') || [];
          if (!puzzles.includes(DEPT2_DATA.id)) {
            puzzles.push(DEPT2_DATA.id);
            this.registry.set('completedPuzzles', puzzles);
          }
          const cardIds = this.registry.get('unlockedGuideCards') || [];
          if (!cardIds.includes(DEPT2_DATA.guideCard.id)) {
            cardIds.push(DEPT2_DATA.guideCard.id);
            this.registry.set('unlockedGuideCards', cardIds);
            this.registry.set('guideCards', getGuideCardsByIds(cardIds));
          }
          this.addJournalEntry(DEPT2_DATA.journalEntry);
          this.syncStoryNpcs();
      this.refreshQuestHud();
          this.persistSave(true);
        }
      });
      return;
    }

    if (terminalId === 'dept3_web_inspector') {
      terminalOverlay.open({
        mode: 'dept3_web_inspector',
        getState: readState,
        onDept3Solved: (stars = 3) => {
          const seals = this.registry.get('earnedSeals') || [];
          if (!seals.includes(DEPT3_DATA.sealId)) {
            seals.push(DEPT3_DATA.sealId);
            this.registry.set('earnedSeals', seals);
          }
          recordStars(DEPT3_DATA.sealId, stars);
          const puzzles = this.registry.get('completedPuzzles') || [];
          if (!puzzles.includes(DEPT3_DATA.id)) {
            puzzles.push(DEPT3_DATA.id);
            this.registry.set('completedPuzzles', puzzles);
          }
          const cardIds = this.registry.get('unlockedGuideCards') || [];
          if (!cardIds.includes(DEPT3_DATA.guideCard.id)) {
            cardIds.push(DEPT3_DATA.guideCard.id);
            this.registry.set('unlockedGuideCards', cardIds);
            this.registry.set('guideCards', getGuideCardsByIds(cardIds));
          }
          this.addJournalEntry(DEPT3_DATA.journalEntry);
          this.syncStoryNpcs();
      this.refreshQuestHud();
          this.persistSave(true);
        }
      });
      return;
    }

    if (terminalId === 'dept4_ai_guardrail') {
      terminalOverlay.open({
        mode: 'dept4_ai_guardrail',
        getState: readState,
        onDept4Solved: (stars = 3) => {
          const seals = this.registry.get('earnedSeals') || [];
          if (!seals.includes(DEPT4_DATA.sealId)) {
            seals.push(DEPT4_DATA.sealId);
            this.registry.set('earnedSeals', seals);
          }
          recordStars(DEPT4_DATA.sealId, stars);
          const puzzles = this.registry.get('completedPuzzles') || [];
          if (!puzzles.includes(DEPT4_DATA.id)) {
            puzzles.push(DEPT4_DATA.id);
            this.registry.set('completedPuzzles', puzzles);
          }
          const cardIds = this.registry.get('unlockedGuideCards') || [];
          if (!cardIds.includes(DEPT4_DATA.guideCard.id)) {
            cardIds.push(DEPT4_DATA.guideCard.id);
            this.registry.set('unlockedGuideCards', cardIds);
            this.registry.set('guideCards', getGuideCardsByIds(cardIds));
          }
          this.addJournalEntry(DEPT4_DATA.journalEntry);
          this.syncStoryNpcs();
      this.refreshQuestHud();
          this.persistSave(true);
        }
      });
      return;
    }

    if (terminalId === 'dept5_forensics') {
      terminalOverlay.open({
        mode: 'dept5_forensics',
        getState: readState,
        onDept5Solved: (stars = 3) => {
          const seals = this.registry.get('earnedSeals') || [];
          if (!seals.includes(DEPT5_DATA.sealId)) {
            seals.push(DEPT5_DATA.sealId);
            this.registry.set('earnedSeals', seals);
          }
          recordStars(DEPT5_DATA.sealId, stars);
          const puzzles = this.registry.get('completedPuzzles') || [];
          if (!puzzles.includes(DEPT5_DATA.id)) {
            puzzles.push(DEPT5_DATA.id);
            this.registry.set('completedPuzzles', puzzles);
          }
          const cardIds = this.registry.get('unlockedGuideCards') || [];
          if (!cardIds.includes(DEPT5_DATA.guideCard.id)) {
            cardIds.push(DEPT5_DATA.guideCard.id);
            this.registry.set('unlockedGuideCards', cardIds);
            this.registry.set('guideCards', getGuideCardsByIds(cardIds));
          }
          this.addJournalEntry(DEPT5_DATA.journalEntry);
          this.syncStoryNpcs();
      this.refreshQuestHud();
          this.persistSave(true);
        }
      });
      return;
    }

    if (terminalId === 'dept6_soc_command') {
      let justSolvedCh6 = false;
      terminalOverlay.open({
        mode: 'dept6_soc_command',
        getState: readState,
        onDept6Solved: (stars = 3) => {
          const seals = this.registry.get('earnedSeals') || [];
          const wasSolved = seals.includes(DEPT6_DATA.sealId);
          if (!wasSolved) {
            seals.push(DEPT6_DATA.sealId);
            this.registry.set('earnedSeals', seals);
            justSolvedCh6 = true;
          }
          recordStars(DEPT6_DATA.sealId, stars);
          const puzzles = this.registry.get('completedPuzzles') || [];
          if (!puzzles.includes(DEPT6_DATA.id)) {
            puzzles.push(DEPT6_DATA.id);
            this.registry.set('completedPuzzles', puzzles);
          }
          const cardIds = this.registry.get('unlockedGuideCards') || [];
          if (!cardIds.includes(DEPT6_DATA.guideCard.id)) {
            cardIds.push(DEPT6_DATA.guideCard.id);
            this.registry.set('unlockedGuideCards', cardIds);
            this.registry.set('guideCards', getGuideCardsByIds(cardIds));
          }
          const flags = { ...(this.registry.get('storyFlags') || {}), unmaskedPhantomPacket: true };
          this.registry.set('storyFlags', flags);
          const pName = this.registry.get('playerName') || 'Cadet';
          const pGender = this.registry.get('playerGender') || 'male';
          this.addJournalEntry(personalizeText(DEPT6_DATA.journalEntry, pName, pGender));
          this.syncStoryNpcs();
      this.refreshQuestHud();
          this.persistSave(true);
        },
        onClose: () => {
          const flags = this.registry.get('storyFlags') || {};
          if (justSolvedCh6 && !flags.completedBlueShieldCeremony) {
            this.time.delayedCall(260, () => {
              this.playCh6RevealCutscene();
            });
          }
        }
      });
      return;
    }

    if (CYBER_SIDE_QUESTS[terminalId]) {
      const sideQuest = CYBER_SIDE_QUESTS[terminalId];
      terminalOverlay.open({
        mode: terminalId,
        getState: readState,
        onCyberSideQuestSolved: (solvedId, stars = 3) => {
          const q = CYBER_SIDE_QUESTS[solvedId] || sideQuest;
          const flags = { ...(this.registry.get('storyFlags') || {}), [q.flagKey]: true };
          this.registry.set('storyFlags', flags);
          recordStars(q.starKey, stars);
          const puzzles = this.registry.get('completedPuzzles') || [];
          if (!puzzles.includes(q.id)) {
            puzzles.push(q.id);
            this.registry.set('completedPuzzles', puzzles);
          }
          if (q.guideCard?.id) {
            const cardIds = this.registry.get('unlockedGuideCards') || [];
            if (!cardIds.includes(q.guideCard.id)) {
              cardIds.push(q.guideCard.id);
              this.registry.set('unlockedGuideCards', cardIds);
              this.registry.set('guideCards', getGuideCardsByIds(cardIds));
            }
          }
          if (q.journalEntry) {
            this.addJournalEntry(q.journalEntry);
          }
          // Auto-guide report-back errands to the quest-giver NPC once their terminal clears
          const reportBackTargets = {
            side_dorm_atbash: {
              startedFlag: 'startedErrandDormAtbash',
              reportedFlag: 'reportedErrandDormAtbash',
              destMap: 'dorm_hallway',
              destTarget: 'npc_dorm_toby',
              title: 'Report Back to Toby',
              desc: "Tell Toby in Dorm 1F that you decoded his mirrored fridge note!"
            },
            side_west_quishing: {
              startedFlag: 'startedErrandWestQuishing',
              reportedFlag: 'reportedErrandWestQuishing',
              destMap: 'west_street',
              destTarget: 'npc_west_commuter',
              title: 'Report Back to Jules',
              desc: 'Report back to Jules at the Route 44 Bus Stop after sweeping West Street!'
            },
            side_harbor_fido2_check: {
              startedFlag: 'startedErrandHarborFido2',
              reportedFlag: 'reportedErrandHarborFido2',
              destMap: 'harbor_police_station',
              destTarget: 'npc_officer_lin',
              title: 'Report Back to Officer Lin',
              desc: 'Share the FIDO2 portal test results with Officer Lin inside Harbor Police Precinct!'
            }
          };
          const rb = reportBackTargets[q.id];
          if (rb && flags[rb.startedFlag] && !flags[rb.reportedFlag]) {
            this.startQuestNavigation({
              kind: 'side',
              id: `side_${q.id}`,
              title: rb.title,
              desc: rb.desc,
              destMap: rb.destMap,
              destTarget: rb.destTarget
            });
          } else if (this.registry.get('activeNav')?.id === `side_${q.id}`) {
            this.stopQuestNavigation(true);
          }
          this.syncStoryNpcs();
          this.refreshQuestHud();
          this.persistSave(true);
        }
      });
      return;
    }

    if (ALL_SQL_QUESTS[terminalId]) {
      const sqlQuest = ALL_SQL_QUESTS[terminalId];
      terminalOverlay.open({
        mode: terminalId,
        getState: readState,
        onSqlQuestSolved: (solvedId, stars = 3) => {
          const q = ALL_SQL_QUESTS[solvedId] || sqlQuest;
          const flags = { ...(this.registry.get('storyFlags') || {}), [q.flagKey]: true };
          this.registry.set('storyFlags', flags);
          recordStars(q.starKey, stars);
          const puzzles = this.registry.get('completedPuzzles') || [];
          if (!puzzles.includes(q.id)) {
            puzzles.push(q.id);
            this.registry.set('completedPuzzles', puzzles);
          }
          if (q.guideCard?.id) {
            const cardIds = this.registry.get('unlockedGuideCards') || [];
            if (!cardIds.includes(q.guideCard.id)) {
              cardIds.push(q.guideCard.id);
              this.registry.set('unlockedGuideCards', cardIds);
              this.registry.set('guideCards', getGuideCardsByIds(cardIds));
            }
          }
          if (q.journalEntry) {
            this.addJournalEntry(q.journalEntry);
          }
          this.syncStoryNpcs();
          this.refreshQuestHud();
          this.persistSave(true);
        }
      });
      return;
    }

    if (terminalId === 'act3_osi_tower') {
      terminalOverlay.open({
        mode: 'act3_osi_tower',
        getState: readState,
        onAct3OsiSolved: (stars = 3) => {
          const flags = { ...(this.registry.get('storyFlags') || {}) };
          flags.clearedAct3Osi = true;
          this.registry.set('storyFlags', flags);

          const mastery = { ...(this.registry.get('masteryStars') || {}) };
          mastery[ACT3_OSI_DATA.starKey] = Math.max(mastery[ACT3_OSI_DATA.starKey] || 0, stars);
          this.registry.set('masteryStars', mastery);

          const puzzles = this.registry.get('completedPuzzles') || [];
          if (!puzzles.includes(ACT3_OSI_DATA.id)) {
            puzzles.push(ACT3_OSI_DATA.id);
            this.registry.set('completedPuzzles', puzzles);
          }

          const cardIds = this.registry.get('unlockedGuideCards') || [];
          if (!cardIds.includes(ACT3_OSI_DATA.guideCard.id)) {
            cardIds.push(ACT3_OSI_DATA.guideCard.id);
            this.registry.set('unlockedGuideCards', cardIds);
            this.registry.set('guideCards', getGuideCardsByIds(cardIds));
          }

          this.addJournalEntry(
            'Act 3 Trial 1 Cleared! Completed OSI 7-Layer Signal Tower (#102 Encap Onion) & Layer 1 Fiber Light Meter (#104) on Cafe 2F. Report back to Prof. Vance on Academic Hall 3F!'
          );
          this.syncStoryNpcs();
          this.refreshQuestHud();
          this.persistSave(true);
        }
      });
      return;
    }

    if (terminalId === 'act3_firewall_gate') {
      terminalOverlay.open({
        mode: 'act3_firewall_gate',
        getState: readState,
        onAct3FirewallSolved: (stars = 3) => {
          const flags = { ...(this.registry.get('storyFlags') || {}) };
          flags.clearedAct3Firewall = true;
          this.registry.set('storyFlags', flags);

          const mastery = { ...(this.registry.get('masteryStars') || {}) };
          mastery[ACT3_FIREWALL_DATA.starKey] = Math.max(
            mastery[ACT3_FIREWALL_DATA.starKey] || 0,
            stars
          );
          this.registry.set('masteryStars', mastery);

          const puzzles = this.registry.get('completedPuzzles') || [];
          if (!puzzles.includes(ACT3_FIREWALL_DATA.id)) {
            puzzles.push(ACT3_FIREWALL_DATA.id);
            this.registry.set('completedPuzzles', puzzles);
          }

          const cardIds = this.registry.get('unlockedGuideCards') || [];
          if (!cardIds.includes(ACT3_FIREWALL_DATA.guideCard.id)) {
            cardIds.push(ACT3_FIREWALL_DATA.guideCard.id);
            this.registry.set('unlockedGuideCards', cardIds);
            this.registry.set('guideCards', getGuideCardsByIds(cardIds));
          }

          this.addJournalEntry(
            'Act 3 Trial 2 Cleared! Completed Conveyor Firewall (#44), First-Match Rule Order, & Air Hockey Filter (#108) on SOC 2F. Report back to Prof. Vance on Academic Hall 3F!'
          );
          this.syncStoryNpcs();
          this.refreshQuestHud();
          this.persistSave(true);
        }
      });
      return;
    }

    if (terminalId === 'act3_crypto_vault') {
      terminalOverlay.open({
        mode: 'act3_crypto_vault',
        getState: readState,
        onAct3CryptoSolved: (stars = 3) => {
          const flags = { ...(this.registry.get('storyFlags') || {}) };
          flags.clearedAct3Crypto = true;
          this.registry.set('storyFlags', flags);

          const mastery = { ...(this.registry.get('masteryStars') || {}) };
          mastery[ACT3_CRYPTO_DATA.starKey] = Math.max(
            mastery[ACT3_CRYPTO_DATA.starKey] || 0,
            stars
          );
          this.registry.set('masteryStars', mastery);

          const puzzles = this.registry.get('completedPuzzles') || [];
          if (!puzzles.includes(ACT3_CRYPTO_DATA.id)) {
            puzzles.push(ACT3_CRYPTO_DATA.id);
            this.registry.set('completedPuzzles', puzzles);
          }

          const cardIds = this.registry.get('unlockedGuideCards') || [];
          if (!cardIds.includes(ACT3_CRYPTO_DATA.guideCard.id)) {
            cardIds.push(ACT3_CRYPTO_DATA.guideCard.id);
            this.registry.set('unlockedGuideCards', cardIds);
            this.registry.set('guideCards', getGuideCardsByIds(cardIds));
          }

          this.addJournalEntry(
            'Act 3 Trial 3 Cleared! Completed Caesar Dial (#84), XOR Key Breaker (#87), Padlock Vault Wire, & Crypto Bench on Forensics 2F. Report to Prof. Vance on Academic Hall 3F for your Finale Commendation!'
          );
          this.syncStoryNpcs();
          this.refreshQuestHud();
          this.persistSave(true);
        }
      });
      return;
    }

    if (terminalId === 'harbor_lighthouse_beacon') {
      terminalOverlay.open({
        mode: 'harbor_lighthouse_beacon',
        getState: readState,
        onHarborLighthouseSolved: (stars = 3) => {
          const flags = {
            ...(this.registry.get('storyFlags') || {}),
            clearedLighthouseBeacon: true,
            stampedHarborLighthouse: true
          };
          this.registry.set('storyFlags', flags);
          recordStars(HARBOR_LIGHTHOUSE_DATA.starKey, stars);

          const puzzles = this.registry.get('completedPuzzles') || [];
          if (!puzzles.includes(HARBOR_LIGHTHOUSE_DATA.id)) {
            puzzles.push(HARBOR_LIGHTHOUSE_DATA.id);
            this.registry.set('completedPuzzles', puzzles);
          }

          const cardIds = this.registry.get('unlockedGuideCards') || [];
          if (!cardIds.includes(HARBOR_LIGHTHOUSE_DATA.guideCard.id)) {
            cardIds.push(HARBOR_LIGHTHOUSE_DATA.guideCard.id);
            this.registry.set('unlockedGuideCards', cardIds);
            this.registry.set('guideCards', getGuideCardsByIds(cardIds));
          }

          this.addJournalEntry(HARBOR_LIGHTHOUSE_DATA.journalEntry);
          this.syncStoryNpcs();
          this.refreshQuestHud();
          this.persistSave(true);
        }
      });
    }
  }

  openSqlHub() {
    touchControls.reset();
    sqlHubOverlay.open({
      getState: () => ({
        storyFlags: this.registry.get('storyFlags') || {},
        masteryStars: this.registry.get('masteryStars') || {}
      }),
      onLaunchQuest: (questId) => {
        this.openTerminal(questId);
      }
    });
  }

  openGymTrack(trackKey) {
    touchControls.reset();
    gymTrackOverlay.open({
      trackId: trackKey === 'overview' ? null : trackKey,
      getState: () => ({
        completedPuzzles: this.registry.get('completedPuzzles') || [],
        masteryStars: this.registry.get('masteryStars') || {},
        drillBestTimesMs: this.registry.get('drillBestTimesMs') || {}
      }),
      onDrillCleared: ({ drillId, stars, elapsedMs, guideCardId, journalEntry }) => {
        const puzzles = this.registry.get('completedPuzzles') || [];
        if (!puzzles.includes(drillId)) {
          puzzles.push(drillId);
          this.registry.set('completedPuzzles', puzzles);
        }
        const starsMap = { ...(this.registry.get('masteryStars') || {}) };
        starsMap[drillId] = Math.max(starsMap[drillId] || 0, Math.max(1, Math.min(3, stars || 3)));
        this.registry.set('masteryStars', starsMap);

        if (Number.isFinite(elapsedMs) && elapsedMs > 0) {
          const timesMap = { ...(this.registry.get('drillBestTimesMs') || {}) };
          if (!timesMap[drillId] || elapsedMs < timesMap[drillId]) {
            timesMap[drillId] = Math.round(elapsedMs);
            this.registry.set('drillBestTimesMs', timesMap);
          }
        }

        if (guideCardId) {
          const cardIds = this.registry.get('unlockedGuideCards') || [];
          if (!cardIds.includes(guideCardId)) {
            cardIds.push(guideCardId);
            this.registry.set('unlockedGuideCards', cardIds);
            this.registry.set('guideCards', getGuideCardsByIds(cardIds));
          }
        }

        if (journalEntry) {
          this.addJournalEntry(journalEntry);
        }
        this.persistSave(true);
      }
    });
  }

  persistSave(showToast = false, overridePlayer = null) {
    const playerPayload = overridePlayer || {
      name: this.registry.get('playerName') || 'Cadet',
      gender: this.registry.get('playerGender') || 'male',
      currentMap: this.mapKey,
      tileX: Number((this.player.x / 16).toFixed(2)),
      tileY: Number((this.player.y / 16).toFixed(2)),
      facing: this.facing,
      appearance: this.registry.get('playerAppearance')
    };

    const currentFlags = this.registry.get('storyFlags') || {};
    const result = saveManager.save({
      player: {
        ...playerPayload,
        name: playerPayload.name || this.registry.get('playerName') || 'Cadet',
        gender: playerPayload.gender || this.registry.get('playerGender') || 'male',
        appearance: playerPayload.appearance || this.registry.get('playerAppearance')
      },
      progress: {
        storyChapter:
          currentFlags.reportedDept5Complete || (this.registry.get('earnedSeals') || []).includes('soc_seal')
            ? 6
            : currentFlags.reportedDept4Complete
              ? 5
              : currentFlags.reportedDept3Complete
                ? 4
                : currentFlags.reportedDept2Complete
                  ? 3
                  : currentFlags.reportedDept1Complete
                    ? 2
                    : 1,
        earnedSeals: this.registry.get('earnedSeals') || [],
        completedPuzzles: this.registry.get('completedPuzzles') || [],
        journalEntries: this.registry.get('journalEntries') || [],
        storyFlags: currentFlags
      },
      reviewer: {
        unlockedGuideCards: this.registry.get('unlockedGuideCards') || [],
        drillBestTimesMs: this.registry.get('drillBestTimesMs') || {},
        masteryStars: this.registry.get('masteryStars') || {},
        triviaBestScore: this.registry.get('triviaBestScore') || 0,
        triviaBestStreak: this.registry.get('triviaBestStreak') || 0,
        arcadeScores: this.registry.get('arcadeScores') || {
          flappy: 0,
          cipherle: 0,
          entropy: 0,
          sweeper: 0,
          invaders: 0,
          chaser: 0,
          volleyball: 0
        }
      }
    });

    if (result.ok) {
      this.registry.set('savedAt', result.data.savedAt);
      this.registry.set('saveChecksum', result.data.checksum);
      if (showToast && this.worldHud) {
        soundManager.playSfx('save');
        this.worldHud.setSaveToastVisible(true);
        if (this.saveToastTimer) this.saveToastTimer.remove(false);
        this.saveToastTimer = this.time.delayedCall(1500, () => {
          this.worldHud?.setSaveToastVisible(false);
        });
      }
    }

    return result.ok;
  }

  openQuestBook(initialTab = 'main') {
    if (
      this.isTransitioning ||
      this.cutscene?.isPlaying ||
      this.dialogueBox?.isOpen ||
      cyberDeck.isOpen ||
      settingsOverlay.isOpen ||
      creditsOverlay.isOpen ||
      terminalOverlay.isOpen ||
      sqlHubOverlay.isOpen ||
      gymTrackOverlay.isOpen ||
      wardrobeOverlay.isOpen ||
      bitBotTrivia.isOpen ||
      arcadeCabinet.isOpen ||
      beachVolleyballOverlay.isOpen ||
      harborPhotoAlbumOverlay.isOpen ||
      blueShieldCeremony.isOpen ||
      elevatorOverlay.isOpen ||
      busStopOverlay.isOpen
    ) {
      return;
    }
    touchControls.reset();
    soundManager.playSfx('page');
    questBookOverlay.open({
      initialTab,
      onNavigate: (spec) => this.startQuestNavigation(spec),
      onStopNavigate: () => this.stopQuestNavigation(false),
      getState: () => {
        const flags = this.registry.get('storyFlags') || {};
        const earnedSeals = this.registry.get('earnedSeals') || [];
        return {
          playerGender: this.registry.get('playerGender') || 'male',
          activeQuest: getActiveQuest(flags, earnedSeals),
          activeNav: this.registry.get('activeNav') || null,
          storyFlags: flags,
          earnedSeals,
          masteryStars: this.registry.get('masteryStars') || {},
          completedPuzzles: this.registry.get('completedPuzzles') || [],
          arcadeScores: this.registry.get('arcadeScores') || {},
          triviaBestScore: this.registry.get('triviaBestScore') || 0,
          triviaBestStreak: this.registry.get('triviaBestStreak') || 0,
          journalEntries: this.registry.get('journalEntries') || []
        };
      }
    });
  }

  openSettings() {
    if (
      this.isTransitioning ||
      this.cutscene?.isPlaying ||
      this.dialogueBox?.isOpen ||
      cyberDeck.isOpen ||
      questBookOverlay.isOpen ||
      creditsOverlay.isOpen ||
      terminalOverlay.isOpen ||
      sqlHubOverlay.isOpen ||
      gymTrackOverlay.isOpen ||
      wardrobeOverlay.isOpen ||
      bitBotTrivia.isOpen ||
      arcadeCabinet.isOpen ||
      beachVolleyballOverlay.isOpen ||
      harborPhotoAlbumOverlay.isOpen ||
      blueShieldCeremony.isOpen ||
      elevatorOverlay.isOpen ||
      busStopOverlay.isOpen
    ) {
      return;
    }
    touchControls.reset();
    settingsOverlay.open({
      getState: () => ({
        playerName: this.registry.get('playerName') || 'Cadet',
        mapTitle: MAP_TITLES[this.mapKey] || this.mapKey.toUpperCase(),
        earnedSeals: this.registry.get('earnedSeals') || [],
        triviaBestScore: this.registry.get('triviaBestScore') || 0,
        triviaBestStreak: this.registry.get('triviaBestStreak') || 0,
        savedAt: this.registry.get('savedAt') || null,
        saveStatus: saveManager.lastStatus
      }),
      onManualSave: () => this.persistSave(true),
      onOpenTutorial: () => tutorialOverlay.open(),
      onReturnTitle: () => {
        this.persistSave(false);
        this.scene.start('TitleScene');
      },
      onResetSave: () => {
        saveManager.reset();
        this.scene.start('TitleScene');
      }
    });
  }

  openCyberDeck(initialApp = 'home') {
    if (
      this.isTransitioning ||
      this.cutscene?.isPlaying ||
      this.dialogueBox?.isOpen ||
      questBookOverlay.isOpen ||
      settingsOverlay.isOpen ||
      creditsOverlay.isOpen ||
      terminalOverlay.isOpen ||
      sqlHubOverlay.isOpen ||
      gymTrackOverlay.isOpen ||
      wardrobeOverlay.isOpen ||
      bitBotTrivia.isOpen ||
      arcadeCabinet.isOpen ||
      beachVolleyballOverlay.isOpen ||
      harborPhotoAlbumOverlay.isOpen ||
      blueShieldCeremony.isOpen ||
      elevatorOverlay.isOpen ||
      busStopOverlay.isOpen
    ) {
      return;
    }
    touchControls.reset();
    cyberDeck.open({
      initialApp,
      getState: () => {
        const flags = this.registry.get('storyFlags') || {};
        const earnedSeals = this.registry.get('earnedSeals') || [];
        return {
          playerName: this.registry.get('playerName') || 'Cadet',
          playerGender: this.registry.get('playerGender') || 'male',
          currentMap: this.mapKey,
          mapTitle: MAP_TITLES[this.mapKey] || this.mapKey.toUpperCase(),
          activeQuest: getActiveQuest(flags, earnedSeals),
          storyFlags: flags,
          earnedSeals,
          journalEntries: this.registry.get('journalEntries') || [],
          guideCards: this.registry.get('guideCards') || [],
          masteryStars: this.registry.get('masteryStars') || {},
          triviaBestScore: this.registry.get('triviaBestScore') || 0,
          triviaBestStreak: this.registry.get('triviaBestStreak') || 0
        };
      },
      onFastTravel: (targetMap, targetSpawn) => {
        this.transitionToMap(targetMap, targetSpawn);
      },
      onQuickJumpChapter: (presetId) => {
        this.applyQaChapterPreset(presetId);
      }
    });
  }

  applyQaChapterPreset(presetId) {
    this.registry.set('activeNav', null);
    // QA Developer Mode story checkpoint loader (Acts 1-3 Main Story ONLY, preserving Cadet Name & Outfit)
    const baseFlags = {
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
      startedAct3Crucible: false,
      clearedAct3Osi: false,
      reportedAct3Osi: false,
      clearedAct3Firewall: false,
      reportedAct3Firewall: false,
      clearedAct3Crypto: false,
      completedAct3Crucible: false
    };

    const seals = [];
    const puzzles = [];
    const cardIds = [];
    const stars = {};
    const journal = [];
    let targetMap = 'dorm_room';
    let targetSpawn = 'player_spawn';

    const clearPrologue = () => {
      baseFlags.readRejectionText = true;
      baseFlags.metDeanVera = true;
      baseFlags.gotCyberDeck = true;
      journal.push("Status: Time to lock in. At least packets don't ghost me.");
    };
    const clear101A = () => {
      baseFlags.cleared101A = true;
      puzzles.push(CYBER101_A_DATA.id);
      if (CYBER101_A_DATA.guideCard?.id) cardIds.push(CYBER101_A_DATA.guideCard.id);
      if (CYBER101_A_DATA.journalEntry) journal.push(CYBER101_A_DATA.journalEntry);
    };
    const clear101B = () => {
      baseFlags.cleared101B = true;
      puzzles.push(CYBER101_B_DATA.id);
      if (CYBER101_B_DATA.guideCard?.id) cardIds.push(CYBER101_B_DATA.guideCard.id);
      if (CYBER101_B_DATA.journalEntry) journal.push(CYBER101_B_DATA.journalEntry);
    };
    const clear101C = () => {
      baseFlags.cleared101C = true;
      puzzles.push(CYBER101_C_DATA.id);
      if (CYBER101_C_DATA.guideCard?.id) cardIds.push(CYBER101_C_DATA.guideCard.id);
      if (CYBER101_C_DATA.journalEntry) journal.push(CYBER101_C_DATA.journalEntry);
    };
    const clear101D = () => {
      baseFlags.cleared101D = true;
      baseFlags.seenAct1AlarmCutscene = true;
      puzzles.push(CYBER101_D_DATA.id);
      if (CYBER101_D_DATA.guideCard?.id) cardIds.push(CYBER101_D_DATA.guideCard.id);
      if (CYBER101_D_DATA.journalEntry) journal.push(CYBER101_D_DATA.journalEntry);
    };
    const clearAct1All = () => {
      clearPrologue();
      clear101A();
      clear101B();
      clear101C();
      clear101D();
    };
    const clearCh1 = () => {
      baseFlags.inspectedOsintBoard = true;
      baseFlags.inspectedRosterBook = true;
      baseFlags.reportedDept1Complete = true;
      seals.push(DEPT1_DATA.sealId);
      puzzles.push(DEPT1_DATA.id);
      cardIds.push(DEPT1_DATA.guideCard.id);
      stars[DEPT1_DATA.sealId] = 3;
      journal.push(DEPT1_DATA.journalEntry);
    };
    const clearCh2 = () => {
      baseFlags.seenMikaCh2Cutscene = true;
      baseFlags.talkedKaiCafe = true;
      baseFlags.inspectedCafePhishing = true;
      baseFlags.reportedDept2Complete = true;
      seals.push(DEPT2_DATA.sealId);
      puzzles.push(DEPT2_DATA.id);
      cardIds.push(DEPT2_DATA.guideCard.id);
      stars[DEPT2_DATA.sealId] = 3;
      journal.push(DEPT2_DATA.journalEntry);
    };
    const clearCh3 = () => {
      baseFlags.talkedMentorLeo = true;
      baseFlags.inspectedMerchBoard = true;
      baseFlags.reportedDept3Complete = true;
      seals.push(DEPT3_DATA.sealId);
      puzzles.push(DEPT3_DATA.id);
      cardIds.push(DEPT3_DATA.guideCard.id);
      stars[DEPT3_DATA.sealId] = 3;
      journal.push(DEPT3_DATA.journalEntry);
    };
    const clearCh4 = () => {
      baseFlags.seenMikaCh4Cutscene = true;
      baseFlags.talkedDrSolisLab = true;
      baseFlags.inspectedAiPolicyBoard = true;
      baseFlags.inspectedProjectNotes = true;
      baseFlags.reportedDept4Complete = true;
      seals.push(DEPT4_DATA.sealId);
      puzzles.push(DEPT4_DATA.id);
      cardIds.push(DEPT4_DATA.guideCard.id);
      stars[DEPT4_DATA.sealId] = 3;
      journal.push(DEPT4_DATA.journalEntry);
    };
    const clearCh5 = () => {
      baseFlags.sawMikaAtTower = true;
      baseFlags.talkedKaelTower = true;
      baseFlags.inspectedCorruptedBanner = true;
      baseFlags.inspectedPcapRack = true;
      baseFlags.reportedDept5Complete = true;
      seals.push(DEPT5_DATA.sealId);
      puzzles.push(DEPT5_DATA.id);
      cardIds.push(DEPT5_DATA.guideCard.id);
      stars[DEPT5_DATA.sealId] = 3;
      journal.push(DEPT5_DATA.journalEntry);
    };
    const clearCh6 = () => {
      baseFlags.talkedVeraSoc = true;
      baseFlags.inspectedSocCaseWall = true;
      baseFlags.inspectedSocBadgeLog = true;
      baseFlags.unmaskedPhantomPacket = true;
      baseFlags.completedBlueShieldCeremony = true;
      seals.push(DEPT6_DATA.sealId);
      puzzles.push(DEPT6_DATA.id);
      cardIds.push(DEPT6_DATA.guideCard.id);
      stars[DEPT6_DATA.sealId] = 3;
      journal.push(
        personalizeText(
          DEPT6_DATA.journalEntry,
          this.registry.get('playerName') || 'Cadet',
          this.registry.get('playerGender') || 'male'
        )
      );
    };
    const clearAct2All = () => {
      clearAct1All();
      clearCh1();
      clearCh2();
      clearCh3();
      clearCh4();
      clearCh5();
      clearCh6();
    };
    const clearAct3T1 = () => {
      baseFlags.startedAct3Crucible = true;
      baseFlags.clearedAct3Osi = true;
      baseFlags.reportedAct3Osi = true;
      puzzles.push(ACT3_OSI_DATA.id);
      if (ACT3_OSI_DATA.guideCard?.id) cardIds.push(ACT3_OSI_DATA.guideCard.id);
      stars[ACT3_OSI_DATA.starKey] = 3;
    };
    const clearAct3T2 = () => {
      baseFlags.clearedAct3Firewall = true;
      baseFlags.reportedAct3Firewall = true;
      puzzles.push(ACT3_FIREWALL_DATA.id);
      if (ACT3_FIREWALL_DATA.guideCard?.id) cardIds.push(ACT3_FIREWALL_DATA.guideCard.id);
      stars[ACT3_FIREWALL_DATA.starKey] = 3;
    };
    const clearAct3T3 = () => {
      baseFlags.clearedAct3Crypto = true;
      puzzles.push(ACT3_CRYPTO_DATA.id);
      if (ACT3_CRYPTO_DATA.guideCard?.id) cardIds.push(ACT3_CRYPTO_DATA.guideCard.id);
      stars[ACT3_CRYPTO_DATA.starKey] = 3;
    };

    if (presetId === 'prologue') {
      targetMap = 'dorm_room';
      targetSpawn = 'player_spawn';
    } else if (presetId === 'act1' || presetId === 'act1_101a') {
      clearPrologue();
      targetMap = 'academic_2f';
      targetSpawn = 'from_elevator';
    } else if (presetId === 'act1_101b') {
      clearPrologue();
      clear101B();
      targetMap = 'academic_2f';
      targetSpawn = 'from_elevator';
    } else if (presetId === 'act1_101c') {
      clearPrologue();
      clear101B();
      clear101A();
      targetMap = 'academic_2f';
      targetSpawn = 'from_elevator';
    } else if (presetId === 'act1_101d') {
      clearPrologue();
      clear101B();
      clear101A();
      clear101C();
      targetMap = 'academic_2f';
      targetSpawn = 'from_elevator';
    } else if (presetId === 'ch1') {
      clearAct1All();
      targetMap = 'orientation_hall';
      targetSpawn = 'from_quad';
    } else if (presetId === 'ch2') {
      clearAct1All();
      clearCh1();
      targetMap = 'cafe_linux_lab';
      targetSpawn = 'from_quad';
    } else if (presetId === 'ch3') {
      clearAct1All();
      clearCh1();
      clearCh2();
      targetMap = 'arcade_merch_wing';
      targetSpawn = 'from_south';
    } else if (presetId === 'ch4') {
      clearAct1All();
      clearCh1();
      clearCh2();
      clearCh3();
      targetMap = 'ai_robotics_studio';
      targetSpawn = 'from_south';
    } else if (presetId === 'ch5') {
      clearAct1All();
      clearCh1();
      clearCh2();
      clearCh3();
      clearCh4();
      targetMap = 'forensics_tower';
      targetSpawn = 'from_south';
    } else if (presetId === 'ch6') {
      clearAct1All();
      clearCh1();
      clearCh2();
      clearCh3();
      clearCh4();
      clearCh5();
      targetMap = 'soc_command';
      targetSpawn = 'from_south';
    } else if (presetId === 'all6') {
      clearAct2All();
      targetMap = 'soc_2f';
      targetSpawn = 'player_spawn';
    } else if (presetId === 'act3') {
      clearAct2All();
      targetMap = 'academic_3f';
      targetSpawn = 'from_elevator';
    } else if (presetId === 'act3_t1') {
      clearAct2All();
      baseFlags.startedAct3Crucible = true;
      targetMap = 'cafe_2f';
      targetSpawn = 'player_spawn';
    } else if (presetId === 'act3_t2') {
      clearAct2All();
      clearAct3T1();
      targetMap = 'soc_2f';
      targetSpawn = 'player_spawn';
    } else if (presetId === 'act3_t3') {
      clearAct2All();
      clearAct3T1();
      clearAct3T2();
      targetMap = 'forensics_2f';
      targetSpawn = 'player_spawn';
    } else if (presetId === 'act3_finale') {
      clearAct2All();
      clearAct3T1();
      clearAct3T2();
      clearAct3T3();
      targetMap = 'academic_3f';
      targetSpawn = 'from_elevator';
    } else if (presetId === 'act3_complete') {
      clearAct2All();
      clearAct3T1();
      clearAct3T2();
      clearAct3T3();
      baseFlags.completedAct3Crucible = true;
      targetMap = 'campus_quad';
      targetSpawn = 'player_spawn';
    } else {
      clearAct1All();
      targetMap = 'orientation_hall';
      targetSpawn = 'from_quad';
    }

    this.registry.set('storyFlags', baseFlags);
    this.registry.set('earnedSeals', seals);
    this.registry.set('completedPuzzles', puzzles);
    this.registry.set('unlockedGuideCards', cardIds);
    this.registry.set('guideCards', getGuideCardsByIds(cardIds));
    this.registry.set('masteryStars', stars);
    this.registry.set('journalEntries', journal);

    this.persistSave(false, {
      name: this.registry.get('playerName') || 'Cadet',
      gender: this.registry.get('playerGender') || 'male',
      currentMap: targetMap,
      tileX: targetMap === 'south_campus' ? 16 : 10,
      tileY: targetMap === 'south_campus' ? 14 : 7,
      facing: targetMap === 'south_campus' ? 'down' : 'up',
      appearance: this.registry.get('playerAppearance')
    });
    this.transitionToMap(targetMap, targetSpawn);
  }

  transitionToMap(targetMap, targetSpawn) {
    if (this.isTransitioning) return;
    this.isTransitioning = true;
    this.player?.setVelocity(0, 0);
    this.worldHud?.setNearHint('');
    touchControls.reset();

    this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => {
      this.scene.restart({
        mapKey: targetMap,
        spawnName: targetSpawn,
        cameFromDoor: true
      });
    });

    this.cameras.main.fadeOut(180, 20, 24, 36);
  }
}

function extractProperties(propertiesList) {
  const result = {};
  if (!Array.isArray(propertiesList)) return result;
  for (const prop of propertiesList) {
    result[prop.name] = prop.value;
  }
  return result;
}

function distanceToRect(px, py, rect) {
  const left = rect.x - rect.width / 2;
  const right = rect.x + rect.width / 2;
  const top = rect.y - rect.height / 2;
  const bottom = rect.y + rect.height / 2;

  const clampedX = Phaser.Math.Clamp(px, left, right);
  const clampedY = Phaser.Math.Clamp(py, top, bottom);
  return Phaser.Math.Distance.Between(px, py, clampedX, clampedY);
}

function directionToward(fromX, fromY, toX, toY) {
  const dx = toX - fromX;
  const dy = toY - fromY;
  if (Math.abs(dx) > Math.abs(dy)) {
    return dx >= 0 ? 'right' : 'left';
  }
  return dy >= 0 ? 'down' : 'up';
}
