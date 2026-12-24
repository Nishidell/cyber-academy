import Phaser from 'phaser';
import './style.css';
import { BootScene } from './scenes/BootScene.js';
import { TitleScene } from './scenes/TitleScene.js';
import { WorldScene } from './scenes/WorldScene.js';

const config = {
  type: Phaser.AUTO,
  parent: 'app',
  width: 320,
  height: 192,
  backgroundColor: '#141824',
  pixelArt: true,
  roundPixels: true,
  scale: {
    mode: Phaser.Scale.EXPAND,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false
    }
  },
  scene: [BootScene, TitleScene, WorldScene]
};

async function preloadPixelFonts() {
  if (typeof document === 'undefined' || !document.fonts?.load) return;
  const loadAll = Promise.all([
    document.fonts.load('400 14px "Pixelify Sans"'),
    document.fonts.load('700 14px "Pixelify Sans"'),
    document.fonts.load('400 12px "Silkscreen"'),
    document.fonts.load('700 12px "Silkscreen"')
  ]).catch(() => {});
  const timeout = new Promise((resolve) => setTimeout(resolve, 450));
  await Promise.race([loadAll, timeout]);
}

preloadPixelFonts().finally(() => {
  new Phaser.Game(config);
});
