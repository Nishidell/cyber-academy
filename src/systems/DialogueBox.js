import { SPEAKER_COLORS } from '../data/dialogues/prologue.js';
import { soundManager } from './SoundManager.js';

const CHAR_DELAY_MS = 24;

export class DialogueBox {
  constructor(scene, baseDepth = 2010) {
    this.scene = scene;
    this.isOpen = false;
    this.isTyping = false;
    this.pages = [];
    this.pageIndex = 0;
    this.fullText = '';
    this.visibleChars = 0;
    this.typeTimer = null;
    this.onComplete = null;

    this.outerFrame = scene.add
      .rectangle(0, 0, 310, 48, 0x1e293b, 0.96)
      .setStrokeStyle(1, 0x2b4c7e)
      .setScrollFactor(0)
      .setDepth(baseDepth - 1)
      .setVisible(false);

    this.panel = scene.add
      .rectangle(0, 0, 304, 42, 0x060d19, 0.98)
      .setStrokeStyle(2, 0x38bdf8)
      .setScrollFactor(0)
      .setDepth(baseDepth)
      .setInteractive({ useHandCursor: true })
      .setVisible(false);

    // Let mobile players tap directly on the dialogue panel to advance text
    this.panel.on('pointerdown', () => {
      if (this.isOpen) this.advance();
    });

    this.speakerBg = scene.add
      .rectangle(0, 0, 76, 13, 0x0f172a, 1)
      .setOrigin(0, 0.5)
      .setStrokeStyle(1, 0x38bdf8)
      .setScrollFactor(0)
      .setDepth(baseDepth + 1)
      .setVisible(false);

    this.speakerDot = scene.add
      .rectangle(0, 0, 3, 3, 0x38bdf8, 1)
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(baseDepth + 2)
      .setVisible(false);

    this.speakerText = scene.add
      .text(0, 0, '', {
        fontFamily: "'Silkscreen', 'Pixelify Sans', monospace",
        fontSize: '7px',
        fontStyle: 'bold',
        color: '#38bdf8'
      })
      .setOrigin(0, 0.5)
      .setScrollFactor(0)
      .setDepth(baseDepth + 2)
      .setVisible(false);

    this.bodyText = scene.add
      .text(0, 0, '', {
        fontFamily: "'Pixelify Sans', monospace",
        fontSize: '8.5px',
        color: '#ffffff',
        lineSpacing: 2.5,
        wordWrap: { width: 280 }
      })
      .setScrollFactor(0)
      .setDepth(baseDepth + 2)
      .setVisible(false);

    this.pageText = scene.add
      .text(0, 0, '', {
        fontFamily: "'Silkscreen', 'Pixelify Sans', monospace",
        fontSize: '6px',
        color: '#f1f5f9'
      })
      .setOrigin(1, 0.5)
      .setScrollFactor(0)
      .setDepth(baseDepth + 2)
      .setVisible(false);

    this.nextIndicator = scene.add
      .text(0, 0, 'v', {
        fontFamily: "'Silkscreen', 'Pixelify Sans', monospace",
        fontSize: '7px',
        fontStyle: 'bold',
        color: '#facc15'
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(baseDepth + 2)
      .setVisible(false);

    this.blinkTween = scene.tweens.add({
      targets: this.nextIndicator,
      alpha: { from: 1, to: 0.2 },
      duration: 420,
      yoyo: true,
      repeat: -1,
      paused: true
    });

    this.layout();
  }

  // Dynamically centers the dialogue box for any responsive Phaser.Scale.EXPAND viewport width
  layout() {
    const vw = this.scene.scale.width;
    const vh = this.scene.scale.height;
    const boxW = Math.min(308, vw - 16);
    const boxH = 42;
    const cx = Math.round(vw / 2);
    const cy = Math.round(vh - 26);
    const left = Math.round(cx - boxW / 2);

    this.outerFrame.setPosition(cx, cy).setSize(boxW + 6, boxH + 6);
    this.panel.setPosition(cx, cy).setSize(boxW, boxH);
    this.speakerBg.setPosition(left + 8, cy - boxH / 2 - 2);
    this.speakerDot.setPosition(left + 13, cy - boxH / 2 - 2);
    this.speakerText.setPosition(left + 18, cy - boxH / 2 - 2);
    this.bodyText.setPosition(left + 8, cy - boxH / 2 + 7);
    this.bodyText.setWordWrapWidth(boxW - 26);
    this.pageText.setPosition(left + boxW - 20, cy + boxH / 2 - 7);
    this.nextIndicator.setPosition(left + boxW - 10, cy + boxH / 2 - 7);
  }

  open(pages, onComplete = null) {
    if (!Array.isArray(pages) || pages.length === 0) return;

    this.layout();
    this.pages = pages;
    this.pageIndex = 0;
    this.onComplete = onComplete;
    this.isOpen = true;

    this.outerFrame.setVisible(true);
    this.panel.setVisible(true);
    this.speakerBg.setVisible(true);
    this.speakerDot.setVisible(true);
    this.speakerText.setVisible(true);
    this.bodyText.setVisible(true);
    this.pageText.setVisible(pages.length > 1);

    this.showPage(0);
  }

  showPage(index) {
    const page = this.pages[index];
    const speaker = (page.speaker || 'SYSTEM').toUpperCase();
    const accentHex = SPEAKER_COLORS[speaker] || '#38bdf8';
    const accentNum = Number.parseInt(accentHex.replace('#', ''), 16);

    this.speakerText.setText(speaker).setColor(accentHex);
    this.speakerDot.setFillStyle(accentNum, 1);
    const pillWidth = Math.max(48, this.speakerText.width + 16);
    this.speakerBg.setSize(pillWidth, 13).setStrokeStyle(1, accentNum);
    this.panel.setStrokeStyle(2, accentNum);
    this.pageText.setText(`${index + 1}/${this.pages.length}`);

    this.fullText = page.text || '';
    this.visibleChars = 0;
    this.isTyping = true;
    this.bodyText.setText('');
    this.nextIndicator.setVisible(false);
    this.blinkTween.pause();

    if (this.typeTimer) {
      this.typeTimer.remove(false);
    }

    this.typeTimer = this.scene.time.addEvent({
      delay: CHAR_DELAY_MS,
      repeat: Math.max(0, this.fullText.length - 1),
      callback: () => {
        this.visibleChars += 1;
        this.bodyText.setText(this.fullText.slice(0, this.visibleChars));
        const ch = this.fullText[this.visibleChars - 1];
        if (ch && ch !== ' ') soundManager.playSfx('blip');
        if (this.visibleChars >= this.fullText.length) {
          this.finishTyping();
        }
      }
    });
  }

  finishTyping() {
    if (this.typeTimer) {
      this.typeTimer.remove(false);
      this.typeTimer = null;
    }
    this.isTyping = false;
    this.visibleChars = this.fullText.length;
    this.bodyText.setText(this.fullText);

    const isLast = this.pageIndex >= this.pages.length - 1;
    this.nextIndicator.setText(isLast ? 'OK' : 'v').setVisible(true);
    this.blinkTween.resume();
  }

  advance() {
    if (!this.isOpen) return;
    soundManager.playSfx('tap');

    if (this.isTyping) {
      this.finishTyping();
      return;
    }

    if (this.pageIndex < this.pages.length - 1) {
      this.pageIndex += 1;
      this.showPage(this.pageIndex);
      return;
    }

    this.close();
  }

  close() {
    if (this.typeTimer) {
      this.typeTimer.remove(false);
      this.typeTimer = null;
    }
    this.blinkTween.pause();
    this.isOpen = false;
    this.isTyping = false;

    this.outerFrame.setVisible(false);
    this.panel.setVisible(false);
    this.speakerBg.setVisible(false);
    this.speakerDot.setVisible(false);
    this.speakerText.setVisible(false);
    this.bodyText.setVisible(false);
    this.pageText.setVisible(false);
    this.nextIndicator.setVisible(false);

    const cb = this.onComplete;
    this.onComplete = null;
    if (typeof cb === 'function') cb();
  }

  destroy() {
    if (this.typeTimer) {
      this.typeTimer.remove(false);
      this.typeTimer = null;
    }
    this.blinkTween?.stop();
  }
}
