import Phaser from 'phaser';
import { saveManager } from '../systems/SaveManager.js';
import { soundManager } from '../systems/SoundManager.js';
import { getGuideCardsByIds } from '../data/guide-cards/index.js';
import { touchControls } from '../overlays/TouchControls.js';
import { tutorialOverlay } from '../overlays/TutorialOverlay.js';
import { prologueOverlay } from '../overlays/PrologueOverlay.js';

const UI_BASE = 'assets/ui_folder/UI%20banners';

const TITLE_SCREEN_CSS = `
.title-overlay {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 14px;
  background: radial-gradient(circle at center, rgba(15, 23, 42, 0.42), rgba(10, 14, 24, 0.82));
  font-family: monospace;
  text-align: center;
}
.title-card {
  width: min(390px, 92vw);
  background-image: url('${UI_BASE}/Backgrounds/BackgroundTabsMenu.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  padding: 18px 22px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  filter: drop-shadow(0 12px 24px rgba(0, 0, 0, 0.65));
}
.title-ribbon {
  width: 96%;
  padding: 9px 14px 11px;
  background-image: url('${UI_BASE}/TitleContainers/TitleContainerCharacterName.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  color: #ffffff;
  font-size: 16px;
  font-weight: 900;
  letter-spacing: 1.4px;
  text-shadow: 0 2px 0 rgba(15, 23, 42, 0.7);
}
.title-subtitle {
  font-size: 11px;
  font-weight: 700;
  color: #334155;
  margin-bottom: 2px;
}
.title-save-info {
  width: 100%;
  font-size: 10px;
  font-weight: 700;
  color: #1e293b;
  background: rgba(255, 255, 255, 0.68);
  border: 2px solid #2c241d;
  border-radius: 5px;
  padding: 5px 8px;
}
.title-btn-lg {
  width: 100%;
  min-height: 44px;
  padding: 8px 14px 11px;
  border: none;
  background-color: transparent;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  font-family: monospace;
  font-size: 13px;
  font-weight: 900;
  letter-spacing: 0.8px;
  color: #ffffff;
  text-shadow: 0 2px 0 rgba(0, 0, 0, 0.45);
  cursor: pointer;
}
.title-btn-lg.is-green {
  background-image: url('${UI_BASE}/Buttons/LargeButtons/ButtonLargeGreen.png');
}
.title-btn-lg.is-green:active {
  background-image: url('${UI_BASE}/Buttons/LargeButtons/ButtonLargeGreenActive.png');
  transform: translateY(2px);
}
.title-btn-lg.is-blue {
  background-image: url('${UI_BASE}/Buttons/LargeButtons/ButtonLargeBlue.png');
}
.title-btn-lg.is-blue:active {
  background-image: url('${UI_BASE}/Buttons/LargeButtons/ButtonLargeBlueActive.png');
  transform: translateY(2px);
}
.title-btn-row {
  width: 100%;
  display: flex;
  gap: 8px;
}
.title-btn-md {
  flex: 1;
  min-height: 38px;
  padding: 5px 8px 8px;
  border: none;
  background-color: transparent;
  background-image: url('${UI_BASE}/Buttons/MediumButtons/ButtonMediumWhite.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  font-family: monospace;
  font-size: 11px;
  font-weight: 900;
  color: #1f2937;
  cursor: pointer;
}
.title-btn-md:active {
  background-image: url('${UI_BASE}/Buttons/MediumButtons/ButtonMediumWhiteActive.png');
  transform: translateY(2px);
}
`;

export class TitleScene extends Phaser.Scene {
  constructor() {
    super('TitleScene');
    this.overlayEl = null;
    this.confirmNewGame = false;
  }

  create() {
    touchControls.init();
    touchControls.setGameplayHudVisible(false);
    soundManager.setOutdoorAmbience(false);
    soundManager.playBgm();

    // Render live sunlit Campus Quad panning gently behind the Title Screen
    this.buildAnimatedBackdrop();
    this.buildOverlayUi();

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.removeOverlayUi();
    });
  }

  buildAnimatedBackdrop() {
    const map = this.make.tilemap({ key: 'campus_quad' });
    const tilesets = map.tilesets
      .map((ts) => map.addTilesetImage(ts.name, ts.name))
      .filter(Boolean);

    ['ground', 'walls', 'floor_decor', 'furniture'].forEach((name, idx) => {
      if (map.getLayer(name)) {
        map.createLayer(name, tilesets, 0, 0)?.setDepth(idx);
      }
    });

    // Scatter static oak & pine trees from the Quad map for a rich live preview
    const objLayer = map.getObjectLayer('objects');
    if (objLayer) {
      for (const obj of objLayer.objects) {
        if (obj.type !== 'nature') continue;
        const props = {};
        for (const p of obj.properties || []) props[p.name] = p.value;
        const key = props.key === 'hf_oak_rustle' ? 'hf_oak_rustle' : props.key;
        if (!key || !this.textures.exists(key)) continue;
        const ax = props.anchorX ?? 8;
        const ay = props.anchorY ?? 8;
        this.add
          .image(obj.x - ax, obj.y - ay, key, 0)
          .setOrigin(0, 0)
          .setDepth(props.flat ? 4 : 100 + obj.y);
      }
    }

    this.mapWidth = map.widthInPixels;
    this.mapHeight = map.heightInPixels;
    this.cameras.main.setBounds(0, 0, this.mapWidth, this.mapHeight);
    this.cameras.main.centerOn(this.mapWidth / 2, this.mapHeight * 0.56);
    this.cameras.main.fadeIn(260, 20, 24, 36);
  }

  update(time) {
    // Smooth horizontal pan across the sunlit eco-campus backdrop
    const maxOffset = Math.max(20, (this.mapWidth - this.scale.width) / 2);
    const cx = this.mapWidth / 2 + Math.sin(time / 4800) * Math.min(72, maxOffset);
    this.cameras.main.centerOn(cx, this.mapHeight * 0.56);
  }

  buildOverlayUi() {
    this.removeOverlayUi();

    let styleEl = document.getElementById('title-screen-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'title-screen-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = TITLE_SCREEN_CSS;

    const { isNew, data } = saveManager.load();
    this.hasSave = !isNew;
    this.savedData = data;
    this.confirmNewGame = false;

    const mapLabels = {
      dorm_room: 'CADET DORM',
      campus_quad: 'CAMPUS QUAD',
      orientation_hall: 'ACADEMIC HALL 1F',
      academic_2f: 'ACADEMIC HALL 2F',
      academic_3f: 'ACADEMIC HALL 3F',
      cafe_linux_lab: 'CAFE & LINUX LAB',
      south_campus: 'SOUTH PLAZA',
      arcade_merch_wing: 'ARCADE & MERCH WING'
    };
    const locLabel = mapLabels[data.player.currentMap] || 'CADET DORM';
    const sealsCount = data.progress.earnedSeals.length;

    const el = document.createElement('div');
    el.className = 'title-overlay';
    el.innerHTML = `
      <div class="title-card">
        <div class="title-ribbon">CYBER ACADEMY</div>
        <div class="title-subtitle">THE BADGE TRIAL - OFFLINE SECURITY RPG</div>
        ${
          this.hasSave
            ? `<div class="title-save-info">${(data.player.name || 'CADET').toUpperCase()} | ${locLabel} | ${sealsCount} / 6 SEALS</div>
               <button type="button" class="title-btn-lg is-green js-continue">CONTINUE</button>
               <button type="button" class="title-btn-lg is-blue js-new">NEW GAME</button>`
            : `<button type="button" class="title-btn-lg is-green js-new">START TRIAL</button>`
        }
        <div class="title-btn-row">
          <button type="button" class="title-btn-md js-howto">HOW TO PLAY</button>
          <button type="button" class="title-btn-md js-sound"></button>
        </div>
      </div>
    `;
    document.body.appendChild(el);
    this.overlayEl = el;

    const soundBtn = el.querySelector('.js-sound');
    const syncSoundLabel = () => {
      soundBtn.textContent = soundManager.muted ? 'SOUND: OFF' : 'SOUND: ON';
    };
    syncSoundLabel();

    soundBtn.addEventListener('click', () => {
      soundManager.toggleMute();
      syncSoundLabel();
    });

    el.querySelector('.js-howto').addEventListener('click', () => {
      soundManager.playSfx('tap');
      tutorialOverlay.open();
    });

    const continueBtn = el.querySelector('.js-continue');
    if (continueBtn) {
      continueBtn.addEventListener('click', () => {
        soundManager.playSfx('interact');
        this.launchFromSave(this.savedData);
      });
    }

    const newBtn = el.querySelector('.js-new');
    newBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      if (this.hasSave && !this.confirmNewGame) {
        this.confirmNewGame = true;
        newBtn.textContent = 'TAP AGAIN TO OVERWRITE SAVE';
        return;
      }
      const fresh = saveManager.reset();
      this.removeOverlayUi();
      // Launch skippable Pokemon-style Cadet Registration + Childhood-Friend Prologue!
      prologueOverlay.open({
        scene: this,
        onComplete: ({ name, gender, appearance }) => {
          fresh.player.name = name;
          fresh.player.gender = gender;
          fresh.player.appearance = appearance;
          const saved = saveManager.save(fresh);
          this.hydrateRegistry(saved.ok ? saved.data : fresh);
          soundManager.playSfx('door');
          this.scene.start('WorldScene', {
            mapKey: 'dorm_room',
            spawnName: 'player_spawn'
          });
        }
      });
    });
  }

  hydrateRegistry(data) {
    this.registry.set('storyFlags', data.progress.storyFlags);
    this.registry.set('earnedSeals', data.progress.earnedSeals);
    this.registry.set('completedPuzzles', data.progress.completedPuzzles);
    this.registry.set('journalEntries', data.progress.journalEntries);
    this.registry.set('unlockedGuideCards', data.reviewer.unlockedGuideCards);
    this.registry.set('guideCards', getGuideCardsByIds(data.reviewer.unlockedGuideCards));
    this.registry.set('drillBestTimesMs', data.reviewer.drillBestTimesMs);
    this.registry.set('masteryStars', data.reviewer.masteryStars || {});
    this.registry.set('triviaBestScore', data.reviewer.triviaBestScore || 0);
    this.registry.set('triviaBestStreak', data.reviewer.triviaBestStreak || 0);
    this.registry.set('playerName', data.player.name || 'Cadet');
    this.registry.set('playerGender', data.player.gender === 'female' ? 'female' : 'male');
    this.registry.set('playerAppearance', data.player.appearance);
    this.registry.set('savedAt', data.savedAt);
    this.registry.set('saveChecksum', data.checksum);
  }

  launchFromSave(data) {
    this.hydrateRegistry(data);
    this.removeOverlayUi();
    this.scene.start('WorldScene', {
      mapKey: data.player.currentMap,
      savedPosition: {
        x: Math.round(data.player.tileX * 16),
        y: Math.round(data.player.tileY * 16),
        facing: data.player.facing
      }
    });
  }

  removeOverlayUi() {
    if (this.overlayEl) {
      this.overlayEl.remove();
      this.overlayEl = null;
    }
  }
}
