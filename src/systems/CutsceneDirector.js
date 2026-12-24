// Lightweight Pokemon-Style In-World Cutscene Director for Phaser 4
// Supports tile-by-tile actor walking with animations, pixel emote bubbles (!, ?, ..., music),
// smooth camera pans, facing turns, dialogue beats, and world celebration confetti!
import { soundManager } from './SoundManager.js';
import { personalizeDialoguePages } from './PlayerProfile.js';

const DEPTH_Y_BASE = 200;

function dirFromDelta(dx, dy) {
  if (Math.abs(dx) >= Math.abs(dy)) return dx >= 0 ? 'right' : 'left';
  return dy >= 0 ? 'down' : 'up';
}

export class CutsceneDirector {
  constructor(scene) {
    this.scene = scene;
    this.isPlaying = false;
    this.tempObjects = [];
  }

  wait(ms) {
    return new Promise((resolve) => {
      if (!this.scene?.sys?.isActive()) {
        resolve();
        return;
      }
      this.scene.time.delayedCall(ms, resolve);
    });
  }

  playAnim(sprite, animPrefix, mode, dir) {
    const key = `${animPrefix}-${mode}-${dir}`;
    if (sprite && this.scene.anims.exists(key)) {
      sprite.play(key, true);
    }
  }

  face(actor, dir) {
    if (!actor?.sprite) return;
    actor.facing = dir;
    this.playAnim(actor.sprite, actor.animPrefix, 'idle', dir);
  }

  faceToward(actor, tx, ty) {
    if (!actor?.sprite) return;
    const dx = tx - actor.x;
    const dy = ty - actor.y;
    if (Math.hypot(dx, dy) < 1) return;
    this.face(actor, dirFromDelta(dx, dy));
  }

  // Spawn a temporary actor sprite for walking entrances/exits (e.g. Mika/Ren in Ch 2 & Ch 4)
  spawnTempActor({ x, y, spriteKey, facing = 'down' }) {
    const sprite = this.scene.add.sprite(x, y - 8, spriteKey, 42);
    sprite.setDepth(DEPTH_Y_BASE + y + 8);
    this.playAnim(sprite, spriteKey, 'idle', facing);
    this.tempObjects.push(sprite);
    return {
      sprite,
      animPrefix: spriteKey,
      x,
      y,
      yOffset: -8,
      facing,
      isTemp: true
    };
  }

  // Pop a retro pixel emote bubble (!, ?, ..., note) above an actor
  showEmote(actor, symbol = '!', color = '#facc15', durationMs = 680) {
    return new Promise((resolve) => {
      if (!actor?.sprite || !this.scene?.sys?.isActive()) {
        resolve();
        return;
      }
      soundManager.playSfx(symbol === '!' ? 'interact' : 'tap');
      const bx = Math.round(actor.x);
      const by = Math.round(actor.y - 26);

      const bg = this.scene.add.graphics();
      bg.fillStyle(0x060d19, 0.96);
      bg.fillRoundedRect(-8, -8, 16, 15, 4);
      bg.lineStyle(1, 0x38bdf8, 1);
      bg.strokeRoundedRect(-8, -8, 16, 15, 4);
      // Tiny pointer notch at bottom center
      bg.fillStyle(0x38bdf8, 1);
      bg.fillRect(-1, 7, 2, 2);

      const txt = this.scene.add
        .text(0, -1, symbol, {
          fontFamily: "'Silkscreen', 'Pixelify Sans', monospace",
          fontSize: '8px',
          fontStyle: 'bold',
          color
        })
        .setOrigin(0.5);

      const bubble = this.scene.add.container(bx, by, [bg, txt]).setDepth(1950);
      this.tempObjects.push(bubble);

      this.scene.tweens.add({
        targets: bubble,
        y: by - 5,
        duration: 180,
        ease: 'Back.easeOut'
      });

      this.scene.time.delayedCall(durationMs, () => {
        bubble.destroy();
        resolve();
      });
    });
  }

  // Smoothly walk an actor step-by-step along [{ x, y }] waypoints with real walk animations
  walkActor(actor, waypoints, speed = 58) {
    return new Promise((resolve) => {
      if (!actor?.sprite || !waypoints?.length || !this.scene?.sys?.isActive()) {
        resolve();
        return;
      }
      const list = [...waypoints];
      let idx = 0;

      const stepNext = () => {
        if (!this.scene?.sys?.isActive() || idx >= list.length) {
          this.playAnim(actor.sprite, actor.animPrefix, 'idle', actor.facing || 'down');
          resolve();
          return;
        }
        const target = list[idx];
        idx += 1;
        const dx = target.x - actor.x;
        const dy = target.y - actor.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 1.5) {
          stepNext();
          return;
        }

        const dir = dirFromDelta(dx, dy);
        actor.facing = dir;
        this.playAnim(actor.sprite, actor.animPrefix, 'walk', dir);

        const duration = Math.max(80, Math.round((dist / speed) * 1000));
        const proxy = { x: actor.x, y: actor.y };

        this.scene.tweens.add({
          targets: proxy,
          x: target.x,
          y: target.y,
          duration,
          ease: 'Linear',
          onUpdate: () => {
            actor.x = proxy.x;
            actor.y = proxy.y;
            actor.sprite.setPosition(proxy.x, proxy.y + (actor.yOffset ?? -8));
            actor.sprite.setDepth(DEPTH_Y_BASE + proxy.y + 8);
            if (actor.isPlayer && actor.sprite.body) {
              actor.sprite.body.reset(proxy.x, proxy.y);
            }
          },
          onComplete: () => {
            actor.x = target.x;
            actor.y = target.y;
            actor.sprite.setPosition(target.x, target.y + (actor.yOffset ?? -8));
            actor.sprite.setDepth(DEPTH_Y_BASE + target.y + 8);
            if (actor.isPlayer && actor.sprite.body) {
              actor.sprite.body.reset(target.x, target.y);
            }
            stepNext();
          }
        });
      };

      stepNext();
    });
  }

  fadeOutActor(actor, durationMs = 220) {
    return new Promise((resolve) => {
      if (!actor?.sprite || !this.scene?.sys?.isActive()) {
        resolve();
        return;
      }
      this.scene.tweens.add({
        targets: actor.sprite,
        alpha: 0,
        duration: durationMs,
        onComplete: () => {
          actor.sprite.destroy();
          resolve();
        }
      });
    });
  }

  panCamera(x, y, durationMs = 450) {
    return new Promise((resolve) => {
      if (!this.scene?.cameras?.main) {
        resolve();
        return;
      }
      this.scene.cameras.main.stopFollow();
      this.scene.cameras.main.pan(x, y, durationMs, 'Sine.easeInOut');
      this.scene.time.delayedCall(durationMs, resolve);
    });
  }

  returnCamera(durationMs = 380) {
    return new Promise((resolve) => {
      if (!this.scene?.cameras?.main || !this.scene?.player) {
        resolve();
        return;
      }
      this.scene.cameras.main.pan(this.scene.player.x, this.scene.player.y, durationMs, 'Sine.easeInOut');
      this.scene.time.delayedCall(durationMs, () => {
        this.scene.cameras.main.startFollow(this.scene.player, true, 0.15, 0.15);
        resolve();
      });
    });
  }

  say(pages) {
    return new Promise((resolve) => {
      if (!this.scene?.dialogueBox || !this.scene?.sys?.isActive()) {
        resolve();
        return;
      }
      const pName = this.scene.registry.get('playerName') || 'Cadet';
      const pGender = this.scene.registry.get('playerGender') || 'male';
      const personalized = personalizeDialoguePages(pages, pName, pGender);
      this.scene.dialogueBox.open(personalized, () => resolve());
    });
  }

  // Celebratory pixel confetti burst right in the Phaser world!
  spawnWorldConfetti(cx, cy, count = 26) {
    if (!this.scene?.sys?.isActive()) return;
    const colors = [0x38bdf8, 0x4ade80, 0xfacc15, 0xf472b6, 0xa78bfa];
    for (let i = 0; i < count; i += 1) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 18 + Math.random() * 44;
      const col = colors[i % colors.length];
      const dot = this.scene.add.rectangle(cx, cy, 3, 3, col, 1).setDepth(1960);
      this.tempObjects.push(dot);
      this.scene.tweens.add({
        targets: dot,
        x: cx + Math.cos(ang) * dist,
        y: cy + Math.sin(ang) * dist + 10,
        alpha: 0,
        duration: 720 + Math.random() * 280,
        ease: 'Cubic.easeOut',
        onComplete: () => dot.destroy()
      });
    }
  }

  async run(fn) {
    if (this.isPlaying) return;
    this.isPlaying = true;
    try {
      await fn(this);
    } finally {
      this.isPlaying = false;
      for (const obj of this.tempObjects) {
        if (obj && obj.scene) obj.destroy();
      }
      this.tempObjects = [];
    }
  }

  destroy() {
    this.isPlaying = false;
    for (const obj of this.tempObjects) {
      if (obj && obj.scene) obj.destroy();
    }
    this.tempObjects = [];
  }
}
