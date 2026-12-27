// Harbor Side Retro Camera Viewfinder & 2x2 Polaroid Photo Album Overlay
// Makes Photographer Ren's 4-Landmark Coastal Photo Walk genuinely visual, interactive, and mobile-friendly!
import { HARBOR_SCAVENGER_SPOTS, countHarborStamps } from '../data/chapters/harborSideQuests.js';
import { soundManager } from '../systems/SoundManager.js';

const PHOTO_CSS = `
.hpa-backdrop,
.hpa-backdrop * {
  box-sizing: border-box;
}
.hpa-backdrop {
  position: fixed;
  inset: 0;
  z-index: 135;
  background: rgba(12, 10, 8, 0.84);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 8px 10px;
  font-family: var(--font-pixel);
  color: #3a1e0c;
}
.hpa-backdrop.is-open {
  display: flex;
}
.hpa-shell {
  width: min(640px, 96vw);
  max-height: 94dvh;
  background: #f5e6c8;
  border: 3px solid #6b4423;
  border-radius: 12px;
  box-shadow: 0 18px 42px rgba(2, 6, 23, 0.85);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.hpa-shell.is-camera {
  background: #0f172a;
  border-color: #38bdf8;
  color: #f8fafc;
}
.hpa-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 10px;
  background: #7c4d27;
  color: #fef3c7;
  border-bottom: 2px solid #523217;
  flex-shrink: 0;
}
.hpa-shell.is-camera .hpa-head {
  background: #0b1324;
  color: #f8fafc;
  border-bottom: 2px solid #1e3a5f;
}
.hpa-title {
  font-family: var(--font-pixel-head);
  font-size: 10.5px;
  font-weight: 900;
  letter-spacing: 0.4px;
}
.hpa-head-right {
  display: flex;
  align-items: center;
  gap: 6px;
}
.hpa-pill {
  padding: 3px 7px;
  border-radius: 99px;
  background: #fef3c7;
  color: #78350f;
  font-size: 9px;
  font-weight: 900;
}
.hpa-shell.is-camera .hpa-pill {
  background: #064e3b;
  color: #6ee7b7;
  border: 1px solid #10b981;
}
.hpa-close-btn {
  font-family: var(--font-pixel);
  font-size: 9.5px;
  font-weight: 900;
  color: #fef2f2;
  background: #991b1b;
  border: 1px solid #f87171;
  border-radius: 6px;
  padding: 4px 8px;
  cursor: pointer;
}
.hpa-goal {
  padding: 6px 10px;
  background: #ead4a8;
  border-bottom: 1px solid #c9a870;
  font-size: 9.5px;
  line-height: 1.38;
  color: #451a03;
  flex-shrink: 0;
}
.hpa-body {
  padding: 8px 10px;
  overflow-y: auto;
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.hpa-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.hpa-polaroid {
  background: #ffffff;
  border: 2px solid #a17c4e;
  border-radius: 8px;
  padding: 6px 6px 7px;
  box-shadow: 0 3px 0 rgba(82, 50, 23, 0.28);
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.hpa-polaroid.is-snapped {
  border-color: #15803d;
  cursor: pointer;
}
.hpa-polaroid.is-missing {
  background: #f1e5ce;
  border-style: dashed;
  border-color: #9c7a4c;
}
.hpa-thumb-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 5px;
  overflow: hidden;
  border: 1px solid #64748b;
  background: #0f172a;
}
.hpa-thumb-cv {
  width: 100%;
  height: 100%;
  display: block;
  image-rendering: pixelated;
}
.hpa-badge {
  position: absolute;
  top: 4px;
  right: 4px;
  padding: 2px 5px;
  border-radius: 4px;
  font-size: 8px;
  font-weight: 900;
}
.hpa-badge.is-done {
  background: #166534;
  color: #dcfce7;
  border: 1px solid #4ade80;
}
.hpa-badge.is-todo {
  background: rgba(15, 23, 42, 0.85);
  color: #fde68a;
  border: 1px solid #f59e0b;
}
.hpa-cap-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 5px;
}
.hpa-cap-title {
  font-size: 9.5px;
  font-weight: 900;
  color: #291508;
  line-height: 1.25;
}
.hpa-cap-sub {
  font-size: 8.5px;
  color: #6b4423;
  line-height: 1.25;
}
.hpa-go-btn {
  flex-shrink: 0;
  font-family: var(--font-pixel);
  font-size: 8.5px;
  font-weight: 900;
  color: #ffffff;
  background: #0369a1;
  border: 1px solid #38bdf8;
  border-radius: 5px;
  padding: 4px 7px;
  cursor: pointer;
}
.hpa-cam-stage {
  position: relative;
  width: min(440px, 100%, calc(44dvh * 16 / 9));
  margin: 0 auto;
  aspect-ratio: 16 / 9;
  border-radius: 10px;
  overflow: hidden;
  border: 2px solid #38bdf8;
  background: #082f49;
  flex-shrink: 0;
}
.hpa-cam-cv {
  width: 100%;
  height: 100%;
  display: block;
  image-rendering: pixelated;
}
.hpa-flash {
  position: absolute;
  inset: 0;
  background: #ffffff;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.28s ease-out;
}
.hpa-flash.is-boom {
  opacity: 0.96;
  transition: none;
}
.hpa-cam-info {
  max-width: 460px;
  width: 100%;
  margin: 0 auto;
  background: #17253d;
  border: 1px solid #2b4c7e;
  border-radius: 8px;
  padding: 7px 10px;
  font-size: 9.5px;
  line-height: 1.4;
  color: #e2e8f0;
  text-align: center;
}
.hpa-foot {
  display: flex;
  gap: 8px;
  padding: 7px 10px;
  background: #ead4a8;
  border-top: 2px solid #c9a870;
  flex-shrink: 0;
}
.hpa-shell.is-camera .hpa-foot {
  background: #0b1324;
  border-top: 2px solid #1e3a5f;
}
.hpa-primary-btn {
  flex: 1;
  font-family: var(--font-pixel-head);
  font-size: 10.5px;
  font-weight: 900;
  color: #0f172a;
  background: #facc15;
  border: 2px solid #fef08a;
  border-radius: 8px;
  padding: 9px 12px;
  cursor: pointer;
  touch-action: manipulation;
}
.hpa-secondary-btn {
  font-family: var(--font-pixel);
  font-size: 9.5px;
  font-weight: 900;
  color: #ffffff;
  background: #1e3a5f;
  border: 2px solid #38bdf8;
  border-radius: 8px;
  padding: 9px 12px;
  cursor: pointer;
}
.hpa-postcard-view {
  max-width: 460px;
  width: 100%;
  margin: 0 auto;
  background: #ffffff;
  border: 3px solid #7c4d27;
  border-radius: 10px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  color: #291508;
}
@media (max-height: 460px) {
  .hpa-head { padding: 5px 8px; }
  .hpa-goal { padding: 4px 8px; font-size: 8.5px; }
  .hpa-body { padding: 6px 8px; gap: 6px; }
  .hpa-polaroid { padding: 4px 5px; gap: 3px; }
  .hpa-foot { padding: 5px 8px; }
  .hpa-primary-btn, .hpa-secondary-btn { padding: 7px 10px; font-size: 9.5px; }
}
`;

export class HarborPhotoAlbumOverlay {
  constructor() {
    this.initialized = false;
    this.isOpen = false;
    this.mode = 'album'; // 'album' | 'camera' | 'zoom'
    this.spriteCache = new Map();
    this.rafId = null;
    this.activeSpotId = null;
    this.snappedInCamera = false;
    this.keyHandler = null;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;

    let styleEl = document.getElementById('harbor-photo-album-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'harbor-photo-album-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = PHOTO_CSS;

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'hpa-backdrop';
    document.body.appendChild(this.backdrop);

    this.keyHandler = (e) => {
      if (!this.isOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        soundManager.playSfx('tap');
        this.close();
      } else if (this.mode === 'camera' && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        if (!this.snappedInCamera) {
          this.triggerShutter();
        } else {
          this.close(true);
        }
      }
    };
    window.addEventListener('keydown', this.keyHandler);
  }

  loadSprite(url, onReady) {
    if (!url) return null;
    const cached = this.spriteCache.get(url);
    if (cached) {
      if (cached.complete && cached.naturalWidth > 0) return cached;
      if (onReady) cached.addEventListener('load', onReady, { once: true });
      return null;
    }
    const img = new Image();
    img.src = url;
    this.spriteCache.set(url, img);
    if (onReady) img.addEventListener('load', onReady, { once: true });
    return null;
  }

  stopAnim() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  openAlbum({ getFlags, onNavigate, onClose } = {}) {
    this.init();
    this.stopAnim();
    this.getFlags = getFlags || (() => ({}));
    this.onNavigate = onNavigate || null;
    this.onClose = onClose || null;
    this.onCapture = null;
    this.onContinueAfterSnap = null;
    this.mode = 'album';
    this.activeSpotId = null;
    this.isOpen = true;
    this.backdrop.classList.add('is-open');
    this.render();
  }

  openCamera({ spotId, getFlags, onCapture, onNavigate, onContinueAfterSnap, onClose } = {}) {
    this.init();
    this.stopAnim();
    this.getFlags = getFlags || (() => ({}));
    this.onCapture = onCapture || null;
    this.onNavigate = onNavigate || null;
    this.onContinueAfterSnap = onContinueAfterSnap || null;
    this.onClose = onClose || null;
    this.activeSpotId = spotId;
    this.snappedInCamera = false;
    this.mode = 'camera';
    this.isOpen = true;
    this.backdrop.classList.add('is-open');
    this.render();
  }

  close(runContinue = false) {
    if (!this.isOpen) return;
    this.stopAnim();
    this.isOpen = false;
    this.backdrop.classList.remove('is-open');
    const nextCb = runContinue ? this.onContinueAfterSnap : null;
    this.onContinueAfterSnap = null;
    if (typeof this.onClose === 'function') this.onClose();
    if (typeof nextCb === 'function') nextCb();
  }

  isSpotCaptured(spot, flags) {
    const st = countHarborStamps(flags);
    return Boolean(st[spot.id]);
  }

  drawPhotoCanvas(cv, spot, { captured = true, viewfinder = false, now = 0 } = {}) {
    const ctx = cv.getContext('2d');
    const W = cv.width;
    const H = cv.height;
    ctx.imageSmoothingEnabled = false;

    // 1. Golden-hour coastal backdrop matched to each Harbor landmark
    const skyH = Math.floor(H * 0.56);
    const sky = ctx.createLinearGradient(0, 0, 0, skyH);
    if (spot.theme === 'headland') {
      sky.addColorStop(0, '#1d4ed8');
      sky.addColorStop(0.55, '#fb923c');
      sky.addColorStop(1, '#fde047');
    } else if (spot.theme === 'pier') {
      sky.addColorStop(0, '#0284c7');
      sky.addColorStop(1, '#bae6fd');
    } else if (spot.theme === 'beach') {
      sky.addColorStop(0, '#0ea5e9');
      sky.addColorStop(1, '#fef08a');
    } else {
      sky.addColorStop(0, '#38bdf8');
      sky.addColorStop(1, '#e0f2fe');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, skyH);

    // Sun + soft drifting clouds
    const drift = Math.floor((now / 180) % W);
    ctx.fillStyle = spot.theme === 'headland' ? '#fef08a' : '#fffbeb';
    ctx.beginPath();
    ctx.arc(W - 28, 22, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    const cx1 = (24 + Math.floor(drift * 0.35)) % (W + 40) - 20;
    const cx2 = (W - 95 + Math.floor(drift * 0.22)) % (W + 40) - 20;
    ctx.fillRect(cx1, 16, 30, 7);
    ctx.fillRect(cx1 + 7, 12, 16, 5);
    ctx.fillRect(cx2, 26, 26, 6);

    // Ocean band & terrain foreground
    if (spot.theme === 'pier') {
      ctx.fillStyle = '#0891b2';
      ctx.fillRect(0, skyH, W, H - skyH);
      ctx.fillStyle = '#67e8f9';
      const wOff = Math.floor(now / 320) % 2;
      for (let x = 8; x < W; x += 26) ctx.fillRect(x + wOff * 4, skyH + 10, 12, 2);
      // Timber pier planks on right
      ctx.fillStyle = '#b47846';
      ctx.fillRect(Math.floor(W * 0.56), skyH - 4, Math.ceil(W * 0.44), H - skyH + 4);
      ctx.fillStyle = '#7c4d27';
      for (let py = skyH; py < H; py += 9) ctx.fillRect(Math.floor(W * 0.56), py, Math.ceil(W * 0.44), 2);
    } else if (spot.theme === 'beach') {
      ctx.fillStyle = '#06b6d4';
      ctx.fillRect(0, skyH, W, 16);
      ctx.fillStyle = '#ecfeff';
      ctx.fillRect(0, skyH + 14, W, 3);
      ctx.fillStyle = '#f5c76b';
      ctx.fillRect(0, skyH + 17, W, H - skyH - 17);
    } else if (spot.theme === 'headland') {
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(0, skyH, W, H - skyH);
      ctx.fillStyle = '#8b5a3c';
      ctx.fillRect(Math.floor(W * 0.22), skyH + 12, Math.floor(W * 0.78), H - skyH);
      ctx.fillStyle = '#4d9a54';
      ctx.fillRect(Math.floor(W * 0.22), skyH + 2, Math.floor(W * 0.78), 16);
      // Tiny white cliff fence pickets
      ctx.fillStyle = '#f8fafc';
      for (let fx = Math.floor(W * 0.26); fx < W - 12; fx += 12) {
        ctx.fillRect(fx, skyH - 2, 3, 9);
      }
      ctx.fillRect(Math.floor(W * 0.26), skyH + 1, W - Math.floor(W * 0.26) - 10, 2);
    } else {
      // Central Plaza cobble promenade + hedge strip
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(0, skyH - 4, W, 14);
      ctx.fillStyle = '#e7dcc5';
      ctx.fillRect(0, skyH + 10, W, H - skyH - 10);
      ctx.fillStyle = '#cbbca0';
      for (let gx = 0; gx < W; gx += 18) ctx.fillRect(gx, skyH + 10, 1, H - skyH);
    }

    // 2. Real LimeZu Landmark Sprite centered cleanly in the shot!
    const img = this.loadSprite(spot.spriteUrl, () => {
      if (this.isOpen) this.drawPhotoCanvas(cv, spot, { captured, viewfinder, now });
    });
    if (img) {
      const maxW = W * 0.56;
      const maxH = H * 0.74;
      const scale = Math.max(1, Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight));
      const dw = Math.round(img.naturalWidth * scale);
      const dh = Math.round(img.naturalHeight * scale);
      const dx = Math.round((W - dw) / 2);
      const dy = Math.round(H - dh - 8);
      // Soft grounded shadow
      ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
      ctx.beginPath();
      ctx.ellipse(W / 2, dy + dh - 2, Math.max(14, dw * 0.36), 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.drawImage(img, dx, dy, dw, dh);
    }

    // 3. Dimmed monochrome overlay for uncaptured album slots (shows clear visual silhouette of what to find!)
    if (!captured && !viewfinder) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.66)';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.75)';
      ctx.lineWidth = 2;
      const m = 12;
      const c = 10;
      ctx.beginPath();
      ctx.moveTo(m, m + c); ctx.lineTo(m, m); ctx.lineTo(m + c, m);
      ctx.moveTo(W - m - c, m); ctx.lineTo(W - m, m); ctx.lineTo(W - m, m + c);
      ctx.moveTo(m, H - m - c); ctx.lineTo(m, H - m); ctx.lineTo(m + c, H - m);
      ctx.moveTo(W - m - c, H - m); ctx.lineTo(W - m, H - m); ctx.lineTo(W - m, H - m - c);
      ctx.stroke();
    }

    // 4. Live Retro Camera Viewfinder HUD brackets & focus crosshair!
    if (viewfinder && !this.snappedInCamera) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.lineWidth = 2;
      const m = 10;
      const c = 14;
      ctx.beginPath();
      ctx.moveTo(m, m + c); ctx.lineTo(m, m); ctx.lineTo(m + c, m);
      ctx.moveTo(W - m - c, m); ctx.lineTo(W - m, m); ctx.lineTo(W - m, m + c);
      ctx.moveTo(m, H - m - c); ctx.lineTo(m, H - m); ctx.lineTo(m + c, H - m);
      ctx.moveTo(W - m - c, H - m); ctx.lineTo(W - m, H - m); ctx.lineTo(W - m, H - m - c);
      ctx.stroke();

      // Center focus reticle
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(W / 2 - 14, H / 2 - 10, 28, 20);
      ctx.fillStyle = '#ef4444';
      if (Math.floor(now / 450) % 2 === 0) {
        ctx.beginPath();
        ctx.arc(20, 18, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'left';
      ctx.fillText('HARBOR CAM', 28, 21);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#6ee7b7';
      ctx.fillText('EXIF GPS: OFF', W - 16, 21);
    }
  }

  triggerShutter() {
    if (this.snappedInCamera) return;
    this.snappedInCamera = true;
    soundManager.playSfx('seal');
    soundManager.vibrate(24);
    if (typeof this.onCapture === 'function') {
      this.onCapture(this.activeSpotId);
    }
    const flash = this.backdrop.querySelector('.js-hpa-flash');
    if (flash) {
      flash.classList.add('is-boom');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          flash.classList.remove('is-boom');
        });
      });
    }
    setTimeout(() => {
      if (this.isOpen && this.mode === 'camera') {
        this.render();
      }
    }, 260);
  }

  render() {
    this.stopAnim();
    const flags = this.getFlags ? this.getFlags() : {};
    const st = countHarborStamps(flags);

    if (this.mode === 'camera') {
      const spot = HARBOR_SCAVENGER_SPOTS.find((s) => s.id === this.activeSpotId) || HARBOR_SCAVENGER_SPOTS[0];
      this.backdrop.innerHTML = `
        <div class="hpa-shell is-camera" role="dialog" aria-modal="true" aria-label="Harbor Retro Camera">
          <div class="hpa-head">
            <div class="hpa-title">RETRO HARBOR CAMERA // ${spot.shortLabel.toUpperCase()}</div>
            <div class="hpa-head-right">
              <span class="hpa-pill">PHOTOS: ${st.count} / 4</span>
              <button type="button" class="hpa-close-btn js-hpa-close">CLOSE [X]</button>
            </div>
          </div>
          <div class="hpa-body">
            <div class="hpa-cam-stage">
              <canvas class="hpa-cam-cv js-hpa-cam-cv" width="256" height="144"></canvas>
              <div class="hpa-flash js-hpa-flash"></div>
            </div>
            <div class="hpa-cam-info">
              ${
                this.snappedInCamera
                  ? `<strong style="color:#4ade80;">PHOTO SAVED TO REN'S ALBUM (${st.count} / 4)!</strong><br/>"${spot.caption}"<br/><span style="color:#93c5fd;font-size:8.5px;">${spot.exifTip}</span>`
                  : `<strong style="color:#fde047;">${spot.label}</strong> (${spot.hint})<br/>Frame the coastal landmark and tap <strong>SNAP PHOTO</strong>! GPS EXIF tags are scrubbed automatically.`
              }
            </div>
          </div>
          <div class="hpa-foot">
            ${
              this.snappedInCamera
                ? `
                  <button type="button" class="hpa-secondary-btn js-hpa-open-album">VIEW ALBUM (${st.count}/4)</button>
                  <button type="button" class="hpa-primary-btn js-hpa-continue">CONTINUE -></button>
                `
                : `<button type="button" class="hpa-primary-btn js-hpa-snap">[O] SNAP PHOTO!</button>`
            }
          </div>
        </div>
      `;

      const cv = this.backdrop.querySelector('.js-hpa-cam-cv');
      const animateCam = (now) => {
        if (!this.isOpen || this.mode !== 'camera') return;
        this.drawPhotoCanvas(cv, spot, { captured: true, viewfinder: true, now });
        this.rafId = requestAnimationFrame(animateCam);
      };
      this.rafId = requestAnimationFrame(animateCam);

      this.backdrop.querySelector('.js-hpa-close').addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.close(this.snappedInCamera);
      });

      const snapBtn = this.backdrop.querySelector('.js-hpa-snap');
      if (snapBtn) {
        snapBtn.addEventListener('click', () => this.triggerShutter());
        cv.addEventListener('click', () => this.triggerShutter());
      }
      const contBtn = this.backdrop.querySelector('.js-hpa-continue');
      if (contBtn) {
        contBtn.addEventListener('click', () => {
          soundManager.playSfx('tap');
          this.close(true);
        });
      }
      const albBtn = this.backdrop.querySelector('.js-hpa-open-album');
      if (albBtn) {
        albBtn.addEventListener('click', () => {
          soundManager.playSfx('page');
          this.mode = 'album';
          this.render();
        });
      }
      return;
    }

    if (this.mode === 'zoom') {
      const spot = HARBOR_SCAVENGER_SPOTS.find((s) => s.id === this.activeSpotId) || HARBOR_SCAVENGER_SPOTS[0];
      this.backdrop.innerHTML = `
        <div class="hpa-shell" role="dialog" aria-modal="true" aria-label="Harbor Postcard View">
          <div class="hpa-head">
            <div class="hpa-title">HARBOR POSTCARD // ${spot.shortLabel.toUpperCase()}</div>
            <div class="hpa-head-right">
              <span class="hpa-pill">EXIF SCRUBBED</span>
              <button type="button" class="hpa-close-btn js-hpa-back">BACK</button>
            </div>
          </div>
          <div class="hpa-body">
            <div class="hpa-postcard-view">
              <div class="hpa-thumb-wrap">
                <canvas class="hpa-thumb-cv js-hpa-zoom-cv" width="256" height="144"></canvas>
              </div>
              <div style="font-size:10.5px;font-weight:900;">${spot.label}</div>
              <div style="font-size:9.5px;color:#523217;">"${spot.caption}"</div>
              <div style="font-size:8.5px;color:#0369a1;background:#e0f2fe;border:1px solid #7dd3fc;border-radius:6px;padding:5px 7px;">
                ${spot.exifTip}
              </div>
            </div>
          </div>
        </div>
      `;
      const zcv = this.backdrop.querySelector('.js-hpa-zoom-cv');
      this.drawPhotoCanvas(zcv, spot, { captured: true, viewfinder: false, now: 1200 });
      this.backdrop.querySelector('.js-hpa-back').addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.mode = 'album';
        this.render();
      });
      return;
    }

    // Default: Ren's 2x2 Visual Polaroid Photo Album!
    const cardsHtml = HARBOR_SCAVENGER_SPOTS.map((spot) => {
      const snapped = this.isSpotCaptured(spot, flags);
      return `
        <div class="hpa-polaroid ${snapped ? 'is-snapped js-hpa-zoom' : 'is-missing'}" data-spot="${spot.id}">
          <div class="hpa-thumb-wrap">
            <canvas class="hpa-thumb-cv js-hpa-thumb" data-spot="${spot.id}" width="160" height="90"></canvas>
            <span class="hpa-badge ${snapped ? 'is-done' : 'is-todo'}">${snapped ? 'SNAPPED' : 'FIND SPOT'}</span>
          </div>
          <div class="hpa-cap-row">
            <div>
              <div class="hpa-cap-title">${spot.shortLabel}</div>
              <div class="hpa-cap-sub">${snapped ? 'Tap to view postcard' : spot.hint}</div>
            </div>
            ${
              !snapped
                ? `<button type="button" class="hpa-go-btn js-hpa-go" data-spot="${spot.id}">GO -></button>`
                : ''
            }
          </div>
        </div>
      `;
    }).join('');

    this.backdrop.innerHTML = `
      <div class="hpa-shell" role="dialog" aria-modal="true" aria-label="Photographer Ren's Harbor Photo Album">
        <div class="hpa-head">
          <div class="hpa-title">REN'S HARBOR PHOTO ALBUM</div>
          <div class="hpa-head-right">
            <span class="hpa-pill">${st.count} / 4 SNAPPED</span>
            <button type="button" class="hpa-close-btn js-hpa-close">EXIT [X]</button>
          </div>
        </div>
        <div class="hpa-goal">
          ${
            st.count >= 4
              ? '<strong>ALBUM COMPLETE!</strong> All 4 Harbor Side Sunset Postcards are developed (GPS EXIF scrubbed)! Tap any Polaroid to inspect it full-size.'
              : '<strong>GOAL:</strong> Snap all 4 coastal landmarks around Harbor Side for Ren\'s Sunset Postcard Magazine! Tap <strong>GO -></strong> on any missing photo to guide your arrow right to it.'
          }
        </div>
        <div class="hpa-body">
          <div class="hpa-grid">${cardsHtml}</div>
        </div>
      </div>
    `;

    this.backdrop.querySelectorAll('.js-hpa-thumb').forEach((cv) => {
      const spot = HARBOR_SCAVENGER_SPOTS.find((s) => s.id === cv.dataset.spot);
      if (spot) {
        this.drawPhotoCanvas(cv, spot, {
          captured: this.isSpotCaptured(spot, flags),
          viewfinder: false,
          now: 600
        });
      }
    });

    this.backdrop.querySelector('.js-hpa-close').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.close(Boolean(this.onContinueAfterSnap));
    });

    this.backdrop.querySelectorAll('.js-hpa-zoom').forEach((card) => {
      card.addEventListener('click', () => {
        soundManager.playSfx('page');
        this.activeSpotId = card.dataset.spot;
        this.mode = 'zoom';
        this.render();
      });
    });

    this.backdrop.querySelectorAll('.js-hpa-go').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const spot = HARBOR_SCAVENGER_SPOTS.find((s) => s.id === btn.dataset.spot);
        soundManager.playSfx('interact');
        this.close(false);
        if (spot && typeof this.onNavigate === 'function') {
          this.onNavigate({
            kind: 'side',
            id: `side_harbor_photo_${spot.id}`,
            title: `Photo Spot: ${spot.shortLabel}`,
            desc: `Snap a photo at ${spot.label} (${spot.hint}) for Ren's Album!`,
            destMap: 'harbor_side',
            destTarget: spot.navTarget
          });
        }
      });
    });
  }
}

export const harborPhotoAlbumOverlay = new HarborPhotoAlbumOverlay();
