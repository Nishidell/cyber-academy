// Runtime Canvas Player Sprite Customizer (zero extra image files, ~4ms in-place GPU refresh!)
// Uses one persistent Phaser CanvasTexture + tex.refresh() so WebGL textures & animations are NEVER destroyed mid-frame
import Phaser from 'phaser';

export const CUSTOM_PLAYER_TEX_KEY = 'player_custom';
export const CUSTOM_PLAYER_ANIM_PREFIX = 'player_custom';

export const STYLE_BASES = [
  { id: 'player', label: 'Alex (Bangs)', texKey: 'player' },
  { id: 'adam', label: 'Kai (Spiky)', texKey: 'npc_adam' },
  { id: 'amelia', label: 'Mika (Long)', texKey: 'npc_amelia' },
  { id: 'bob', label: 'Classic (Neat)', texKey: 'npc_bob' }
];

export const SKIN_OPTIONS = [
  { id: 'default', label: 'Classic', swatch: '#f6ae9f', shades: null },
  { id: 'fair', label: 'Fair', swatch: '#ffe0cc', shades: ['#ffe8d8', '#f7c8b4', '#e0a695'] },
  { id: 'peach', label: 'Peach', swatch: '#ffcbb0', shades: ['#ffcbb0', '#f6ae9f', '#e19b9b'] },
  { id: 'tan', label: 'Tan', swatch: '#d9a07b', shades: ['#e4b08b', '#c98e6b', '#ad7255'] },
  { id: 'caramel', label: 'Caramel', swatch: '#b57856', shades: ['#c48864', '#a86c4c', '#8a5439'] },
  { id: 'deep', label: 'Deep', swatch: '#784936', shades: ['#8c5842', '#704331', '#573123'] }
];

export const HAIR_OPTIONS = [
  { id: 'default', label: 'Classic', swatch: '#957350', shades: null },
  { id: 'jetBlack', label: 'Black', swatch: '#262a38', shades: ['#4c5268', '#33384a', '#262a38', '#1d202c'] },
  { id: 'silverWhite', label: 'Silver', swatch: '#cbd5e1', shades: ['#f1f5f9', '#cbd5e1', '#94a3b8', '#64748b'] },
  { id: 'crimsonRed', label: 'Crimson', swatch: '#dc2626', shades: ['#ef5b5b', '#c93838', '#a3282d', '#7d1e24'] },
  { id: 'goldBlonde', label: 'Blonde', swatch: '#eab308', shades: ['#fde047', '#e5b82e', '#c9971e', '#a37214'] },
  { id: 'oceanTeal', label: 'Teal', swatch: '#14b8a6', shades: ['#38d9c5', '#1fa89a', '#17877d', '#116962'] },
  { id: 'lavender', label: 'Violet', swatch: '#a855f7', shades: ['#d2a6ff', '#a874e8', '#8956c7', '#6c3fa3'] },
  { id: 'auburn', label: 'Auburn', swatch: '#c25927', shades: ['#d97742', '#b55628', '#94411c', '#732f13'] }
];

export const OUTFIT_OPTIONS = [
  { id: 'default', label: 'Classic', swatch: '#a2394b', shades: null },
  { id: 'academyNavy', label: 'Navy', swatch: '#2c436b', shades: ['#4f6d9a', '#2c436b', '#1e3254', '#15233d'] },
  { id: 'skyJacket', label: 'Cyber', swatch: '#0284c7', shades: ['#38bdf8', '#0284c7', '#0369a1', '#075985'] },
  { id: 'emeraldJack', label: 'Emerald', swatch: '#16a34a', shades: ['#4ade80', '#16a34a', '#15803d', '#166534'] },
  { id: 'arcadeOrange', label: 'Arcade', swatch: '#ea580c', shades: ['#fb923c', '#ea580c', '#9a3412', '#7c2d12'] },
  { id: 'labCoat', label: 'Lab Coat', swatch: '#e2e8f0', shades: ['#f8fafc', '#e2e8f0', '#cbd5e1', '#94a3b8'] },
  { id: 'darkPlum', label: 'Plum', swatch: '#9333ea', shades: ['#c084fc', '#9333ea', '#7e22ce', '#6b21a8'] },
  { id: 'charcoalCoat', label: 'Stealth', swatch: '#334155', shades: ['#64748b', '#334155', '#1e293b', '#0f172a'] }
];

export const ACC_OPTIONS = [
  { id: 'none', label: 'None', color: '#38bdf8' },
  { id: 'glasses', label: 'Glasses', color: '#1e293b' },
  { id: 'visor', label: 'Visor', color: '#38bdf8' },
  { id: 'headphones', label: 'Headphones', color: '#38bdf8' },
  { id: 'cap', label: 'Cap', color: '#2563eb' },
  { id: 'beanie', label: 'Beanie', color: '#14b8a6' },
  { id: 'goggles', label: 'Goggles', color: '#facc15' },
  { id: 'lanyard', label: 'Lanyard', color: '#facc15' }
];

const BASE_PALETTES = {
  adam: {
    texKey: 'npc_adam',
    hair: ['#959d58', '#687253', '#5f694a', '#5d6043'],
    hairMaxY: 21,
    skin: ['#ffcbb0', '#ffb893', '#f6ae9f', '#f69784', '#e19b9b', '#bba386'],
    outfit: ['#9f74a8', '#805e8e'],
    outfitMinY: 22
  },
  amelia: {
    texKey: 'npc_amelia',
    hair: ['#ba8d5e', '#957350', '#8d7051', '#8a6552'],
    hairMaxY: 24,
    skin: ['#bf8b78', '#b57972', '#a77a67'],
    outfit: ['#b95d72', '#a85377'],
    outfitMinY: 23
  },
  bob: {
    texKey: 'npc_bob',
    hair: ['#716b6e', '#5d585f', '#555157', '#555157'],
    hairMaxY: 21,
    skin: ['#ffcbb0', '#f6ae9f', '#e19b9b', '#c9a495', '#b59e95', '#a5948f'],
    outfit: ['#6c6e85', '#565972'],
    outfitMinY: 22
  },
  player: {
    texKey: 'player',
    hair: ['#ba8d5e', '#957350', '#8d7051', '#8a6552'],
    hairMaxY: 22,
    skin: ['#ffcbb0', '#ffb893', '#f6ae9f', '#f69784', '#e19b9b'],
    outfit: ['#ae4a52', '#a2394b', '#6f494d', '#5a444a'],
    outfitMinY: 22
  }
};

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbHex(r, g, b) {
  return (
    '#' +
    r.toString(16).padStart(2, '0') +
    g.toString(16).padStart(2, '0') +
    b.toString(16).padStart(2, '0')
  );
}
function darken(rgb, f = 0.55) {
  return [Math.round(rgb[0] * f), Math.round(rgb[1] * f), Math.round(rgb[2] * f)];
}
function lighten(rgb, a = 50) {
  return [Math.min(255, rgb[0] + a), Math.min(255, rgb[1] + a), Math.min(255, rgb[2] + a)];
}

function getFrameDirection(col, row) {
  if (row === 0) return ['right', 'up', 'left', 'down'][col] || null;
  if (row === 1 || row === 2) {
    if (col < 6) return 'right';
    if (col < 12) return 'up';
    if (col < 18) return 'left';
    return 'down';
  }
  if (row === 5) return col < 6 ? 'right' : col < 12 ? 'left' : null;
  if (row === 6 && col < 12) return 'down';
  return null;
}

function findFrameTopY(data, w, fx, fy) {
  for (let ly = 0; ly < 20; ly += 1) {
    for (let lx = 2; lx < 14; lx += 1) {
      if (data[((fy + ly) * w + (fx + lx)) * 4 + 3] > 128) return ly;
    }
  }
  return -1;
}

function drawAccessory(data, w, h, fx, fy, dir, topY, acc, accColorHex) {
  if (!acc || acc === 'none' || !dir || topY < 0) return;
  const baseC = hexToRgb(accColorHex || '#38bdf8');
  const darkC = darken(baseC, 0.55);
  const lightC = lighten(baseC, 50);
  const outline = [42, 44, 64];
  const lensTint = [186, 230, 253];
  const dy = topY - 10;

  const p = (lx, ly, c) => {
    const px = fx + lx;
    const py = fy + ly + dy;
    if (px < 0 || px >= w || py < 0 || py >= h) return;
    const i = (py * w + px) * 4;
    data[i] = c[0];
    data[i + 1] = c[1];
    data[i + 2] = c[2];
    data[i + 3] = 255;
  };

  if (acc === 'glasses') {
    if (dir === 'down') {
      for (const bx of [4, 9]) {
        p(bx, 19, baseC); p(bx + 1, 19, lightC); p(bx + 2, 19, baseC);
        p(bx, 20, baseC); p(bx + 2, 20, baseC);
        p(bx, 21, baseC); p(bx + 1, 21, baseC); p(bx + 2, 21, baseC);
      }
      p(7, 20, baseC); p(8, 20, baseC);
    } else if (dir === 'right') {
      p(10, 19, baseC); p(11, 19, lightC); p(12, 19, baseC);
      p(10, 20, baseC); p(12, 20, baseC);
      p(10, 21, baseC); p(11, 21, baseC); p(12, 21, baseC);
      p(8, 20, baseC); p(9, 20, baseC);
    } else if (dir === 'left') {
      p(3, 19, baseC); p(4, 19, lightC); p(5, 19, baseC);
      p(3, 20, baseC); p(5, 20, baseC);
      p(3, 21, baseC); p(4, 21, baseC); p(5, 21, baseC);
      p(6, 20, baseC); p(7, 20, baseC);
    }
    return;
  }

  if (acc === 'visor') {
    if (dir === 'down') {
      for (let lx = 3; lx <= 12; lx += 1) {
        p(lx, 19, outline); p(lx, 20, lx === 5 || lx === 10 ? lightC : baseC); p(lx, 21, darkC);
      }
    } else if (dir === 'right') {
      for (let lx = 8; lx <= 12; lx += 1) {
        p(lx, 19, outline); p(lx, 20, lx >= 10 ? lightC : baseC); p(lx, 21, darkC);
      }
    } else if (dir === 'left') {
      for (let lx = 3; lx <= 7; lx += 1) {
        p(lx, 19, outline); p(lx, 20, lx <= 5 ? lightC : baseC); p(lx, 21, darkC);
      }
    }
    return;
  }

  if (acc === 'goggles') {
    if (dir === 'down') {
      for (let lx = 2; lx <= 13; lx += 1) p(lx, 15, outline);
      for (const bx of [4, 9]) {
        p(bx, 14, outline); p(bx + 1, 14, outline); p(bx + 2, 14, outline);
        p(bx, 15, outline); p(bx + 1, 15, lensTint); p(bx + 2, 15, outline);
        p(bx, 16, baseC); p(bx + 1, 16, baseC); p(bx + 2, 16, baseC);
      }
      p(7, 15, baseC); p(8, 15, baseC);
    } else if (dir === 'up') {
      for (let lx = 2; lx <= 13; lx += 1) { p(lx, 15, outline); p(lx, 16, darkC); }
    } else if (dir === 'right') {
      for (let lx = 2; lx <= 11; lx += 1) p(lx, 15, outline);
      p(10, 14, outline); p(11, 14, outline); p(12, 14, outline);
      p(10, 15, baseC); p(11, 15, lensTint); p(12, 15, outline);
      p(10, 16, baseC); p(11, 16, baseC); p(12, 16, outline);
    } else if (dir === 'left') {
      for (let lx = 4; lx <= 13; lx += 1) p(lx, 15, outline);
      p(3, 14, outline); p(4, 14, outline); p(5, 14, outline);
      p(3, 15, outline); p(4, 15, lensTint); p(5, 15, baseC);
      p(3, 16, outline); p(4, 16, baseC); p(5, 16, baseC);
    }
    return;
  }

  if (acc === 'headphones') {
    if (dir === 'down' || dir === 'up') {
      for (let lx = 4; lx <= 11; lx += 1) p(lx, 9, outline);
      for (let lx = 5; lx <= 10; lx += 1) p(lx, 10, baseC);
      p(3, 10, outline); p(12, 10, outline); p(2, 11, outline); p(13, 11, outline);
      for (let ly = 12; ly <= 17; ly += 1) { p(1, ly, outline); p(14, ly, outline); }
      for (let ly = 18; ly <= 21; ly += 1) {
        p(0, ly, outline); p(1, ly, ly === 19 ? lightC : baseC); p(2, ly, darkC);
        p(13, ly, darkC); p(14, ly, ly === 19 ? lightC : baseC); p(15, ly, outline);
      }
    } else {
      const cx = dir === 'right' ? 6 : 8;
      p(cx, 9, outline); p(cx + 1, 9, outline);
      for (let ly = 10; ly <= 16; ly += 1) { p(cx, ly, outline); p(cx + 1, ly, baseC); }
      for (let ly = 17; ly <= 20; ly += 1) {
        p(cx - 1, ly, outline); p(cx, ly, ly === 18 ? lightC : baseC);
        p(cx + 1, ly, darkC); p(cx + 2, ly, outline);
      }
    }
    return;
  }

  if (acc === 'cap') {
    for (let lx = 4; lx <= 11; lx += 1) p(lx, 9, outline);
    for (let lx = 3; lx <= 12; lx += 1) p(lx, 10, lx >= 5 && lx <= 10 ? lightC : baseC);
    for (let lx = 2; lx <= 13; lx += 1) { p(lx, 11, baseC); p(lx, 12, baseC); p(lx, 13, darkC); }
    p(2, 10, outline); p(13, 10, outline); p(1, 11, outline); p(14, 11, outline);
    p(1, 12, outline); p(14, 12, outline);
    if (dir === 'down') {
      for (let lx = 3; lx <= 12; lx += 1) p(lx, 14, darkC);
      for (let lx = 4; lx <= 11; lx += 1) p(lx, 15, outline);
      p(7, 11, lightC); p(8, 11, lightC);
    } else if (dir === 'right') {
      for (let lx = 10; lx <= 15; lx += 1) p(lx, 13, darkC);
      for (let lx = 11; lx <= 15; lx += 1) p(lx, 14, outline);
    } else if (dir === 'left') {
      for (let lx = 0; lx <= 5; lx += 1) p(lx, 13, darkC);
      for (let lx = 0; lx <= 4; lx += 1) p(lx, 14, outline);
    } else if (dir === 'up') {
      for (let lx = 6; lx <= 9; lx += 1) p(lx, 13, lightC);
    }
    return;
  }

  if (acc === 'beanie') {
    p(7, 7, outline); p(8, 7, outline);
    p(6, 8, outline); p(7, 8, lightC); p(8, 8, lightC); p(9, 8, outline);
    for (let lx = 4; lx <= 11; lx += 1) p(lx, 9, outline);
    for (let lx = 3; lx <= 12; lx += 1) p(lx, 10, lx % 2 === 0 ? lightC : baseC);
    for (let lx = 2; lx <= 13; lx += 1) {
      p(lx, 11, lx % 2 === 0 ? baseC : darkC);
      p(lx, 12, baseC); p(lx, 13, darkC); p(lx, 14, outline);
    }
    p(1, 11, outline); p(14, 11, outline); p(1, 12, outline); p(14, 12, outline);
    p(1, 13, outline); p(14, 13, outline);
    return;
  }

  if (acc === 'lanyard') {
    if (dir === 'down') {
      p(5, 23, darkC); p(6, 23, baseC); p(9, 23, baseC); p(10, 23, darkC);
      p(7, 24, baseC); p(8, 24, baseC); p(7, 25, lightC); p(8, 25, lightC);
      p(7, 26, outline); p(8, 26, outline);
    } else if (dir === 'up') {
      for (let lx = 5; lx <= 10; lx += 1) p(lx, 23, baseC);
    } else if (dir === 'right') {
      p(8, 23, baseC); p(9, 23, baseC); p(9, 24, lightC); p(9, 25, outline);
    } else if (dir === 'left') {
      p(6, 23, baseC); p(7, 23, baseC); p(6, 24, lightC); p(6, 25, outline);
    }
  }
}

export function buildCustomizedCanvas(scene, appearance = {}) {
  const baseId = BASE_PALETTES[appearance.base] ? appearance.base : 'player';
  const spec = BASE_PALETTES[baseId];
  const srcImg = scene.textures.get(spec.texKey)?.getSourceImage();
  if (!srcImg) return null;

  const w = srcImg.width;
  const h = srcImg.height;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(srcImg, 0, 0);

  const imgData = ctx.getImageData(0, 0, w, h);
  const srcCopy = new Uint8ClampedArray(imgData.data);
  const data = imgData.data;

  const skinOpt = SKIN_OPTIONS.find((o) => o.id === appearance.skin);
  const hairOpt = HAIR_OPTIONS.find((o) => o.id === appearance.hair);
  const outfitOpt = OUTFIT_OPTIONS.find((o) => o.id === appearance.outfit);
  const accOpt = ACC_OPTIONS.find((o) => o.id === appearance.acc);

  const skinMap = new Map();
  if (skinOpt?.shades) {
    spec.skin.forEach((srcHex, i) => {
      const idx = i === 0 ? 0 : i <= 2 ? 1 : 2;
      skinMap.set(srcHex, hexToRgb(skinOpt.shades[Math.min(idx, skinOpt.shades.length - 1)]));
    });
  }
  const hairMap = new Map();
  if (hairOpt?.shades) {
    spec.hair.forEach((srcHex, i) => {
      hairMap.set(srcHex, hexToRgb(hairOpt.shades[Math.min(i, hairOpt.shades.length - 1)]));
    });
  }
  const outfitMap = new Map();
  if (outfitOpt?.shades) {
    spec.outfit.forEach((srcHex, i) => {
      outfitMap.set(srcHex, hexToRgb(outfitOpt.shades[Math.min(i, outfitOpt.shades.length - 1)]));
    });
  }

  if (skinMap.size || hairMap.size || outfitMap.size) {
    for (let y = 0; y < h; y += 1) {
      const localY = y % 32;
      for (let x = 0; x < w; x += 1) {
        const i = (y * w + x) * 4;
        if (data[i + 3] < 128) continue;
        const hex = rgbHex(data[i], data[i + 1], data[i + 2]);
        if (skinMap.has(hex) && localY >= 15 && localY <= 27) {
          const rep = skinMap.get(hex);
          data[i] = rep[0]; data[i + 1] = rep[1]; data[i + 2] = rep[2];
        } else if (localY <= spec.hairMaxY && hairMap.has(hex)) {
          const rep = hairMap.get(hex);
          data[i] = rep[0]; data[i + 1] = rep[1]; data[i + 2] = rep[2];
        } else if (localY >= spec.outfitMinY && outfitMap.has(hex)) {
          const rep = outfitMap.get(hex);
          data[i] = rep[0]; data[i + 1] = rep[1]; data[i + 2] = rep[2];
        }
      }
    }
  }

  if (accOpt && accOpt.id !== 'none') {
    const cols = w / 16;
    const rows = h / 32;
    const colorHex = appearance.accColor || accOpt.color;
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const dir = getFrameDirection(c, r);
        if (!dir) continue;
        const fx = c * 16;
        const fy = r * 32;
        const topY = findFrameTopY(srcCopy, w, fx, fy);
        if (topY < 0) continue;
        drawAccessory(data, w, h, fx, fy, dir, topY, accOpt.id, colorHex);
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return canvas;
}

const PLAYER_ANIM_SPECS = [
  { suffix: 'idle-right', start: 24, end: 29, frameRate: 6 },
  { suffix: 'idle-up', start: 30, end: 35, frameRate: 6 },
  { suffix: 'idle-left', start: 36, end: 41, frameRate: 6 },
  { suffix: 'idle-down', start: 42, end: 47, frameRate: 6 },
  { suffix: 'walk-right', start: 48, end: 53, frameRate: 10 },
  { suffix: 'walk-up', start: 54, end: 59, frameRate: 10 },
  { suffix: 'walk-left', start: 60, end: 65, frameRate: 10 },
  { suffix: 'walk-down', start: 66, end: 71, frameRate: 10 }
];

// Applies customized spritesheet live using ONE persistent CanvasTexture + tex.refresh().
// Never deletes WebGL textures or active animations mid-frame (prevents Phaser 4 glTextureUnits corruption!)
// and uses dedicated "player_custom-*" anims so NPC Ren ("player") stays unaffected.
export function applyPlayerAppearance(scene, appearance = {}, playerSprite = null, facing = 'down') {
  const rendered = buildCustomizedCanvas(scene, appearance);
  let texKey = 'player';
  let animPrefix = 'player';

  if (rendered) {
    let tex = null;
    if (!scene.textures.exists(CUSTOM_PLAYER_TEX_KEY)) {
      const persistent = document.createElement('canvas');
      persistent.width = rendered.width;
      persistent.height = rendered.height;
      const pCtx = persistent.getContext('2d', { willReadFrequently: true });
      pCtx.imageSmoothingEnabled = false;
      pCtx.drawImage(rendered, 0, 0);

      tex = scene.textures.addCanvas(CUSTOM_PLAYER_TEX_KEY, persistent);
      if (tex) {
        Phaser.Textures.Parsers.SpriteSheet(
          tex,
          0,
          0,
          0,
          persistent.width,
          persistent.height,
          { frameWidth: 16, frameHeight: 32 }
        );
      }
    } else {
      tex = scene.textures.get(CUSTOM_PLAYER_TEX_KEY);
      if (tex && typeof tex.getContext === 'function') {
        const dstCtx = tex.getContext();
        dstCtx.imageSmoothingEnabled = false;
        dstCtx.clearRect(0, 0, tex.width, tex.height);
        dstCtx.drawImage(rendered, 0, 0);
        tex.refresh();
      }
    }

    if (tex) {
      texKey = CUSTOM_PLAYER_TEX_KEY;
      animPrefix = CUSTOM_PLAYER_ANIM_PREFIX;

      for (const spec of PLAYER_ANIM_SPECS) {
        const animKey = `${animPrefix}-${spec.suffix}`;
        if (!scene.anims.exists(animKey)) {
          scene.anims.create({
            key: animKey,
            frames: scene.anims.generateFrameNumbers(texKey, {
              start: spec.start,
              end: spec.end
            }),
            frameRate: spec.frameRate,
            repeat: -1
          });
        }
      }
    }
  }

  if (playerSprite) {
    if (playerSprite.texture?.key !== texKey) {
      playerSprite.setTexture(texKey, 42);
    }
    const targetAnim = `${animPrefix}-idle-${facing}`;
    if (scene.anims.exists(targetAnim) && playerSprite.anims?.currentAnim?.key !== targetAnim) {
      playerSprite.play(targetAnim, true);
    }
  }
  return texKey;
}
