// Offline-first In-Game Update Checker for Cyber Academy
// Queries public GitHub Releases API quietly when online; fails silently & gracefully when offline.

/* global __APP_VERSION__ */
import { version as PKG_VERSION } from '../../package.json';

export const GITHUB_REPO = 'Nishidell/cyber-academy';
export const RELEASES_API_URL = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;
export const RELEASES_PAGE_URL = `https://github.com/${GITHUB_REPO}/releases`;
export const APP_VERSION = String(
  PKG_VERSION || (typeof __APP_VERSION__ !== 'undefined' && __APP_VERSION__) || '1.0.0'
);

export function parseSemVer(raw) {
  const clean = String(raw || '')
    .trim()
    .replace(/^v/i, '')
    .split('-')[0];
  const parts = clean.split('.').map((n) => Number.parseInt(n, 10));
  return [
    Number.isFinite(parts[0]) ? parts[0] : 0,
    Number.isFinite(parts[1]) ? parts[1] : 0,
    Number.isFinite(parts[2]) ? parts[2] : 0
  ];
}

// Returns > 0 if a > b, < 0 if a < b, 0 if equal
export function compareSemVer(a, b) {
  const pa = parseSemVer(a);
  const pb = parseSemVer(b);
  for (let i = 0; i < 3; i += 1) {
    if (pa[i] !== pb[i]) return pa[i] - pb[i];
  }
  return 0;
}

function trimReleaseNotes(body) {
  const text = String(body || '')
    .replace(/\r\n/g, '\n')
    .trim();
  if (!text) return 'Signed Android update ready to install in-place without wiping your save data!';
  return text.length > 260 ? `${text.slice(0, 257)}...` : text;
}

class UpdateChecker {
  constructor() {
    this.lastResult = null;
    this.pendingPromise = null;
  }

  getCachedResult() {
    return this.lastResult;
  }

  async check({ force = false, timeoutMs = 4500 } = {}) {
    if (!force && this.lastResult) {
      return this.lastResult;
    }
    if (this.pendingPromise) {
      return this.pendingPromise;
    }

    this.pendingPromise = this.performCheck(timeoutMs).finally(() => {
      this.pendingPromise = null;
    });
    return this.pendingPromise;
  }

  async performCheck(timeoutMs) {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      const res = {
        status: 'offline',
        currentVersion: APP_VERSION,
        latestVersion: null,
        tagName: null,
        downloadUrl: null,
        releaseUrl: RELEASES_PAGE_URL,
        notes: '',
        checkedAt: new Date().toISOString()
      };
      this.lastResult = res;
      return res;
    }

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

    try {
      const response = await fetch(RELEASES_API_URL, {
        method: 'GET',
        headers: { Accept: 'application/vnd.github+json' },
        cache: 'no-store',
        signal: controller?.signal
      });

      if (response.status === 404) {
        // Repo has no published GitHub Release yet (normal before first v1.0.0 tag!)
        const res = {
          status: 'no_releases',
          currentVersion: APP_VERSION,
          latestVersion: APP_VERSION,
          tagName: `v${APP_VERSION}`,
          downloadUrl: null,
          releaseUrl: RELEASES_PAGE_URL,
          notes: '',
          checkedAt: new Date().toISOString()
        };
        this.lastResult = res;
        return res;
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const tagName = String(data.tag_name || '').trim();
      const latestVersion = tagName.replace(/^v/i, '') || APP_VERSION;
      const assets = Array.isArray(data.assets) ? data.assets : [];
      const apkAsset = assets.find((a) =>
        String(a?.name || '')
          .toLowerCase()
          .endsWith('.apk')
      );
      const releaseUrl = data.html_url || RELEASES_PAGE_URL;
      const downloadUrl = apkAsset?.browser_download_url || releaseUrl;
      const hasUpdate = compareSemVer(latestVersion, APP_VERSION) > 0;

      const res = {
        status: hasUpdate ? 'update_available' : 'up_to_date',
        currentVersion: APP_VERSION,
        latestVersion,
        tagName: tagName || `v${latestVersion}`,
        apkName: apkAsset?.name || `CyberAcademy-v${latestVersion}.apk`,
        downloadUrl,
        releaseUrl,
        notes: trimReleaseNotes(data.body),
        checkedAt: new Date().toISOString()
      };
      this.lastResult = res;
      return res;
    } catch {
      const res = {
        status: 'offline',
        currentVersion: APP_VERSION,
        latestVersion: null,
        tagName: null,
        downloadUrl: null,
        releaseUrl: RELEASES_PAGE_URL,
        notes: '',
        checkedAt: new Date().toISOString()
      };
      this.lastResult = res;
      return res;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  openDownload(url) {
    const target = url || RELEASES_PAGE_URL;
    try {
      const win = window.open(target, '_blank', 'noopener,noreferrer');
      if (!win) {
        const a = document.createElement('a');
        a.href = target;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        document.body.appendChild(a);
        a.click();
        a.remove();
      }
    } catch {
      window.location.href = target;
    }
  }
}

export const updateChecker = new UpdateChecker();
