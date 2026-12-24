import Phaser from 'phaser';
import { saveManager } from '../systems/SaveManager.js';
import { soundManager } from '../systems/SoundManager.js';
import { getGuideCardsByIds } from '../data/guide-cards/index.js';
import { touchControls } from '../overlays/TouchControls.js';
import { tutorialOverlay } from '../overlays/TutorialOverlay.js';
import { prologueOverlay } from '../overlays/PrologueOverlay.js';

const TITLE_SCREEN_CSS = `
.title-overlay,
.title-overlay * {
  box-sizing: border-box;
}
.title-overlay {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 12px;
  background: radial-gradient(circle at center, rgba(6, 13, 25, 0.34), rgba(6, 13, 25, 0.72));
  font-family: monospace;
  text-align: center;
}
.title-overlay::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(
    to bottom,
    rgba(6, 13, 25, 0) 0px,
    rgba(6, 13, 25, 0) 2px,
    rgba(6, 13, 25, 0.12) 3px,
    rgba(6, 13, 25, 0.12) 4px
  );
}
.title-card {
  position: relative;
  z-index: 1;
  width: min(460px, 92vw);
  background: rgba(15, 23, 42, 0.95);
  border: 2px solid #2b4c7e;
  border-radius: 12px;
  padding: 18px 22px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 11px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 18px 42px rgba(2, 6, 23, 0.85);
}
.title-rivet {
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 2px;
  background: #2b4c7e;
}
.title-rivet.tl { top: 8px; left: 8px; }
.title-rivet.tr { top: 8px; right: 8px; }
.title-rivet.bl { bottom: 8px; left: 8px; }
.title-rivet.br { bottom: 8px; right: 8px; }
.title-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}
.title-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 6px;
  background: #13223b;
  border: 1px solid #2b4c7e;
  color: #38bdf8;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1px;
}
.title-main {
  margin: 0;
  color: #f8fafc;
  font-size: 22px;
  font-weight: 900;
  letter-spacing: 2.2px;
  line-height: 1.1;
}
.title-save-info {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 10.5px;
  font-weight: 800;
  color: #cbd5e1;
  background: #13223b;
  border: 1px solid #2b4c7e;
  border-radius: 8px;
  padding: 7px 10px;
  letter-spacing: 0.4px;
}
.title-save-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: #4ade80;
  box-shadow: 0 0 6px rgba(74, 222, 128, 0.7);
  flex-shrink: 0;
}
.title-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 9px;
}
.title-grid.is-single {
  grid-template-columns: 1fr;
}
.title-btn {
  width: 100%;
  min-height: 42px;
  padding: 8px 12px;
  border-radius: 8px;
  font-family: monospace;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  cursor: pointer;
  box-shadow: 0 3px 0 0 #060d19;
  transition: transform 80ms ease, box-shadow 80ms ease, border-color 120ms ease;
}
.title-btn:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 0 #060d19;
}
.title-btn.is-primary {
  background: #4ade80;
  border: 2px solid #060d19;
  color: #060d19;
}
.title-btn.is-primary:hover {
  filter: brightness(1.06);
}
.title-btn.is-secondary {
  background: #13223b;
  border: 2px solid #2b4c7e;
  color: #f8fafc;
}
.title-btn.is-secondary:hover {
  border-color: #38bdf8;
}
.title-btn.is-gold {
  min-height: 38px;
  font-size: 11px;
  background: #0f172a;
  border: 1px solid #facc15;
  color: #facc15;
}
.title-btn.is-gold:hover {
  background: #13223b;
}
.title-btn.is-util {
  min-height: 38px;
  font-size: 11px;
  background: #0f172a;
  border: 1px solid #2b4c7e;
  color: #cbd5e1;
}
.title-btn.is-util:hover {
  border-color: #38bdf8;
  color: #f8fafc;
}
.title-btn svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}
@media (max-height: 420px) {
  .title-card {
    padding: 13px 16px;
    gap: 8px;
  }
  .title-main { font-size: 19px; }
  .title-save-info { padding: 5px 8px; font-size: 10px; }
  .title-btn { min-height: 36px; font-size: 11px; padding: 6px 10px; }
  .title-btn.is-gold,
  .title-btn.is-util { min-height: 33px; font-size: 10.5px; }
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
      cafe_2f: 'CAFE & LAB 2F',
      south_campus: 'SOUTH PLAZA',
      arcade_merch_wing: 'ARCADE & MERCH WING',
      ai_robotics_studio: 'AI & ROBOTICS STUDIO 1F',
      ai_studio_2f: 'AI & ROBOTICS STUDIO 2F',
      forensics_tower: 'FORENSICS & SIGNALS TOWER 1F',
      forensics_2f: 'FORENSICS & SIGNALS TOWER 2F'
    };
    const locLabel = mapLabels[data.player.currentMap] || 'CADET DORM';
    const sealsCount = data.progress.earnedSeals.length;

    const el = document.createElement('div');
    el.className = 'title-overlay';
    el.innerHTML = `
      <section class="title-card" aria-label="Cyber Academy Start Menu">
        <span class="title-rivet tl" aria-hidden="true"></span>
        <span class="title-rivet tr" aria-hidden="true"></span>
        <span class="title-rivet bl" aria-hidden="true"></span>
        <span class="title-rivet br" aria-hidden="true"></span>

        <header class="title-head">
          <div class="title-badge">
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 1L2 3.5V7.5C2 11.2 4.5 14.3 8 15C11.5 14.3 14 11.2 14 7.5V3.5L8 1ZM7 10.5L4.5 8L5.6 6.9L7 8.3L10.4 4.9L11.5 6L7 10.5Z"/>
            </svg>
            <span>THE BADGE TRIAL</span>
          </div>
          <h1 class="title-main">CYBER ACADEMY</h1>
        </header>

        ${
          this.hasSave
            ? `<div class="title-save-info">
                 <span class="title-save-dot" aria-hidden="true"></span>
                 <span>CADET ${(data.player.name || 'CADET').toUpperCase()} | ${sealsCount}/6 SEALS | ${locLabel}</span>
               </div>
               <div class="title-grid">
                 <button type="button" class="title-btn is-primary js-continue">
                   <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.5V13.5L13 8L4 2.5Z"/></svg>
                   <span>CONTINUE</span>
                 </button>
                 <button type="button" class="title-btn is-secondary js-new">
                   <svg viewBox="0 0 16 16" fill="#38bdf8" aria-hidden="true"><path d="M7 2H9V7H14V9H9V14H7V9H2V7H7V2Z"/></svg>
                   <span class="js-new-lbl">NEW GAME</span>
                 </button>
               </div>`
            : `<div class="title-grid is-single">
                 <button type="button" class="title-btn is-primary js-new">
                   <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.5V13.5L13 8L4 2.5Z"/></svg>
                   <span class="js-new-lbl">START TRIAL</span>
                 </button>
               </div>`
        }

        <div class="title-grid">
          <button type="button" class="title-btn is-gold js-howto">
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 1.5A6.5 6.5 0 1 0 14.5 8A6.5 6.5 0 0 0 8 1.5ZM8.7 12H7.3V10.6H8.7V12ZM9.8 7.5L9.1 8.2C8.6 8.7 8.5 9 8.5 9.8H7.3V9.4C7.3 8.6 7.5 8.1 8 7.6L8.8 6.8C9 6.6 9.1 6.3 9.1 6C9.1 5.4 8.6 4.9 8 4.9C7.4 4.9 6.9 5.4 6.9 6H5.7C5.7 4.7 6.7 3.7 8 3.7C9.3 3.7 10.3 4.7 10.3 6C10.3 6.6 10.1 7.1 9.8 7.5Z"/>
            </svg>
            <span>HOW TO PLAY</span>
          </button>
          <button type="button" class="title-btn is-util js-sound">
            <svg class="js-snd-on" viewBox="0 0 16 16" fill="#38bdf8" aria-hidden="true">
              <path d="M2 6H5L9 2.5V13.5L5 10H2V6ZM11.5 5.2L12.5 4.2C13.6 5.2 14.2 6.5 14.2 8C14.2 9.5 13.6 10.8 12.5 11.8L11.5 10.8C12.3 10.1 12.8 9.1 12.8 8C12.8 6.9 12.3 5.9 11.5 5.2Z"/>
            </svg>
            <svg class="js-snd-off" viewBox="0 0 16 16" fill="#94a3b8" style="display:none;" aria-hidden="true">
              <path d="M2 6H5L9 2.5V13.5L5 10H2V6ZM11.2 6.2L12.2 5.2L13.5 6.5L14.8 5.2L15.8 6.2L14.5 7.5L15.8 8.8L14.8 9.8L13.5 8.5L12.2 9.8L11.2 8.8L12.5 7.5L11.2 6.2Z"/>
            </svg>
            <span class="js-snd-lbl">SOUND: ON</span>
          </button>
        </div>
      </section>
    `;
    document.body.appendChild(el);
    this.overlayEl = el;

    const soundBtn = el.querySelector('.js-sound');
    const sndLbl = el.querySelector('.js-snd-lbl');
    const sndOnIcon = el.querySelector('.js-snd-on');
    const sndOffIcon = el.querySelector('.js-snd-off');
    const syncSoundLabel = () => {
      const muted = soundManager.muted;
      sndLbl.textContent = muted ? 'SOUND: OFF' : 'SOUND: ON';
      sndOnIcon.style.display = muted ? 'none' : 'block';
      sndOffIcon.style.display = muted ? 'block' : 'none';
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
    const newLbl = el.querySelector('.js-new-lbl');
    newBtn.addEventListener('click', () => {
      soundManager.playSfx('tap');
      if (this.hasSave && !this.confirmNewGame) {
        this.confirmNewGame = true;
        newLbl.textContent = 'TAP TO OVERWRITE';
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
    this.registry.set('arcadeScores', {
      flappy: data.reviewer.arcadeScores?.flappy || 0,
      cipherle: data.reviewer.arcadeScores?.cipherle || 0,
      entropy: data.reviewer.arcadeScores?.entropy || 0,
      sweeper: data.reviewer.arcadeScores?.sweeper || 0,
      invaders: data.reviewer.arcadeScores?.invaders || 0,
      chaser: data.reviewer.arcadeScores?.chaser || 0
    });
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
