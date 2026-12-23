// Offline Streaming Audio Engine (HTMLAudioElement MP3 BGM + WAV Campus SFX + 0ms Web Audio UI blips)
// Keeps RAM footprint minimal on 4GB laptops & Android WebViews while delivering full studio music

const MUTE_STORAGE_KEY = 'cyber_academy_muted_v1';
const TRACK_STORAGE_KEY = 'cyber_academy_bgm_track_v3';
const BGM_PAUSED_KEY = 'cyber_academy_bgm_paused_v1';
const HAPTICS_STORAGE_KEY = 'cyber_academy_haptics_v1';

// 4 Real Studio Offline MP3 Tracks for the Spotify-Style Campus Radio (Cozy Quiet Momentum is the default!)
export const BGM_TRACKS = [
  {
    id: 'momentum',
    name: 'Quiet Momentum',
    vibe: 'CHILL',
    tag: 'COZY PIANO',
    desc: 'Warm cozy piano & strings for relaxed campus study',
    url: 'assets/audio/bgm/quiet_momentum.mp3'
  },
  {
    id: 'jazz_lofi',
    name: 'Bus Shelter Jazz',
    vibe: 'JAZZ LO-FI',
    tag: 'WARM JAZZ',
    desc: 'Silky jazz piano & soft vinyl chill beats',
    url: 'assets/audio/bgm/bus_shelter_jazz.mp3'
  },
  {
    id: 'morning_walk',
    name: 'Morning Campus Walk',
    vibe: 'SUNNY',
    tag: 'ACOUSTIC POP',
    desc: 'Bright summer ukulele stroll across the quad',
    url: 'assets/audio/bgm/morning_campus_walk.mp3'
  },
  {
    id: 'sprint',
    name: 'Whiteboard Sprint',
    vibe: 'TECH',
    tag: 'ELECTRO POP',
    desc: 'Snappy modern tech groove for coding & labs',
    url: 'assets/audio/bgm/whiteboard_sprint.mp3'
  }
];

const PROLOGUE_JAZZ_URL = 'assets/audio/bgm/bus_shelter_jazz.mp3';

const WAV_SFX_URLS = {
  page: { url: 'assets/audio/sfx/page_turn.wav', vol: 0.55 },
  knock: { url: 'assets/audio/sfx/door_knock.wav', vol: 0.6 },
  coffee: { url: 'assets/audio/sfx/coffee_pour.wav', vol: 0.5 },
  chime: { url: 'assets/audio/sfx/clock_chime.wav', vol: 0.45 },
  step: { url: 'assets/audio/sfx/footstep_wood.wav', vol: 0.25 }
};

const BIRDSONG_URL = 'assets/audio/sfx/birdsong.wav';
const TRACK_MAP = Object.fromEntries(BGM_TRACKS.map((t) => [t.id, t]));

class SoundManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.sfxGain = null;

    this.bgmAudio = null;
    this.loadedBgmUrl = null;
    this.ambienceAudio = null;
    this.isOutdoor = false;

    this.muted = false;
    this.bgmPaused = false;
    this.hapticsEnabled = true;
    this.selectedTrackId = 'momentum';
    this.bgmActive = false;
    this.prologueJazzActive = false;
    this.lastBlipAt = 0;
    this.listeners = new Set();

    try {
      this.muted = window.localStorage.getItem(MUTE_STORAGE_KEY) === '1';
      this.bgmPaused = window.localStorage.getItem(BGM_PAUSED_KEY) === '1';
      const savedTrack = window.localStorage.getItem(TRACK_STORAGE_KEY);
      if (savedTrack && TRACK_MAP[savedTrack]) {
        this.selectedTrackId = savedTrack;
      }
      const savedHap = window.localStorage.getItem(HAPTICS_STORAGE_KEY);
      if (savedHap === '0') this.hapticsEnabled = false;
    } catch {
      this.muted = false;
    }

    // Unlock audio cleanly on first user gesture (required on Chrome & Android WebView)
    const unlock = () => {
      this.ensureContext();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this.syncBgmPlayback();
      this.syncAmbiencePlayback();
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
  }

  ensureContext() {
    if (this.ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0 : 0.85;
    this.masterGain.connect(this.ctx.destination);

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.34;
    this.sfxGain.connect(this.masterGain);
    return true;
  }

  ensureBgmAudio() {
    if (!this.bgmAudio && typeof Audio !== 'undefined') {
      this.bgmAudio = new Audio();
      this.bgmAudio.loop = true;
      this.bgmAudio.preload = 'auto';
      this.bgmAudio.volume = 0.44;
    }
    return this.bgmAudio;
  }

  ensureAmbienceAudio() {
    if (!this.ambienceAudio && typeof Audio !== 'undefined') {
      this.ambienceAudio = new Audio(BIRDSONG_URL);
      this.ambienceAudio.loop = true;
      this.ambienceAudio.preload = 'none';
      this.ambienceAudio.volume = 0.13;
    }
    return this.ambienceAudio;
  }

  onMuteChange(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  getTracks() {
    return BGM_TRACKS;
  }

  getSelectedTrack() {
    return TRACK_MAP[this.selectedTrackId] || BGM_TRACKS[0];
  }

  getTrackIndex() {
    const idx = BGM_TRACKS.findIndex((t) => t.id === this.selectedTrackId);
    return idx >= 0 ? idx : 0;
  }

  isBgmPlaying() {
    return !this.muted && !this.bgmPaused;
  }

  getPlaybackProgress() {
    const el = this.bgmAudio;
    if (!el || !Number.isFinite(el.duration) || el.duration <= 0) {
      return { currentTime: 0, duration: 0, pct: 0 };
    }
    const pct = Math.max(0, Math.min(100, (el.currentTime / el.duration) * 100));
    return { currentTime: el.currentTime, duration: el.duration, pct };
  }

  seekToRatio(ratio) {
    const el = this.bgmAudio;
    if (!el || !Number.isFinite(el.duration) || el.duration <= 0) return;
    const clamped = Math.max(0, Math.min(0.99, Number(ratio) || 0));
    el.currentTime = el.duration * clamped;
  }

  getDesiredBgmUrl() {
    if (this.prologueJazzActive) return PROLOGUE_JAZZ_URL;
    return this.getSelectedTrack().url;
  }

  syncBgmPlayback(forceRestart = false) {
    const el = this.ensureBgmAudio();
    if (!el) return;

    const shouldPlay = this.prologueJazzActive
      ? !this.muted
      : this.bgmActive && !this.muted && !this.bgmPaused;

    if (!shouldPlay) {
      if (!el.paused) el.pause();
      return;
    }

    const desiredUrl = this.getDesiredBgmUrl();
    if (this.loadedBgmUrl !== desiredUrl || forceRestart) {
      el.pause();
      this.loadedBgmUrl = desiredUrl;
      el.src = desiredUrl;
      el.currentTime = 0;
      el.load();
    }

    el.volume = this.prologueJazzActive ? 0.42 : 0.44;
    if (el.paused) {
      const p = el.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
  }

  setOutdoorAmbience(isOutdoor) {
    this.isOutdoor = Boolean(isOutdoor);
    this.syncAmbiencePlayback();
  }

  syncAmbiencePlayback() {
    const shouldPlay = this.isOutdoor && !this.prologueJazzActive && !this.muted;
    if (!shouldPlay) {
      if (this.ambienceAudio && !this.ambienceAudio.paused) {
        this.ambienceAudio.pause();
      }
      return;
    }
    const el = this.ensureAmbienceAudio();
    if (el && el.paused) {
      const p = el.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
  }

  setBgmPaused(paused) {
    this.bgmPaused = Boolean(paused);
    try {
      window.localStorage.setItem(BGM_PAUSED_KEY, this.bgmPaused ? '1' : '0');
    } catch {
      // Ignore storage errors
    }

    if (!this.bgmPaused) {
      if (this.muted) {
        this.muted = false;
        try {
          window.localStorage.setItem(MUTE_STORAGE_KEY, '0');
        } catch {
          // Ignore
        }
        if (this.masterGain && this.ctx) {
          this.masterGain.gain.setTargetAtTime(0.85, this.ctx.currentTime, 0.03);
        }
        for (const fn of this.listeners) fn(this.muted);
      }
      this.bgmActive = true;
    }

    this.syncBgmPlayback();
    this.syncAmbiencePlayback();
    return this.isBgmPlaying();
  }

  toggleBgmPaused() {
    return this.setBgmPaused(this.isBgmPlaying());
  }

  stepTrack(delta) {
    const nextIdx = (this.getTrackIndex() + delta + BGM_TRACKS.length) % BGM_TRACKS.length;
    const next = BGM_TRACKS[nextIdx];
    this.selectTrack(next.id, true);
    return next;
  }

  selectTrack(trackId, autoPlay = false) {
    if (!TRACK_MAP[trackId]) return;
    this.selectedTrackId = trackId;
    try {
      window.localStorage.setItem(TRACK_STORAGE_KEY, trackId);
    } catch {
      // Ignore storage errors
    }

    if (autoPlay) {
      this.bgmPaused = false;
      try {
        window.localStorage.setItem(BGM_PAUSED_KEY, '0');
      } catch {
        // Ignore
      }
      if (this.muted) {
        this.muted = false;
        try {
          window.localStorage.setItem(MUTE_STORAGE_KEY, '0');
        } catch {
          // Ignore
        }
        if (this.masterGain && this.ctx) {
          this.masterGain.gain.setTargetAtTime(0.85, this.ctx.currentTime, 0.03);
        }
        for (const fn of this.listeners) fn(this.muted);
      }
      this.bgmActive = true;
    }

    this.syncBgmPlayback(true);
  }

  toggleHaptics() {
    this.hapticsEnabled = !this.hapticsEnabled;
    try {
      window.localStorage.setItem(HAPTICS_STORAGE_KEY, this.hapticsEnabled ? '1' : '0');
    } catch {
      // Ignore storage errors
    }
    if (this.hapticsEnabled) {
      this.vibrate(18);
    }
    return this.hapticsEnabled;
  }

  vibrate(pattern = 16) {
    if (!this.hapticsEnabled) return;
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern);
      }
    } catch {
      // Ignore unsupported devices
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    try {
      window.localStorage.setItem(MUTE_STORAGE_KEY, this.muted ? '1' : '0');
    } catch {
      // Ignore storage failures
    }

    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.85, this.ctx.currentTime, 0.03);
    }

    if (!this.muted) {
      this.ensureContext();
      if (this.ctx?.state === 'suspended') this.ctx.resume().catch(() => {});
      this.playSfx('tap');
    }

    this.syncBgmPlayback();
    this.syncAmbiencePlayback();
    for (const fn of this.listeners) fn(this.muted);
    return this.muted;
  }

  // Exclusive romantic jazz track played ONLY during the Opening Prologue
  playPrologueJazz() {
    this.prologueJazzActive = true;
    this.syncAmbiencePlayback();
    this.syncBgmPlayback(true);
  }

  stopPrologueJazz() {
    this.prologueJazzActive = false;
    this.syncBgmPlayback(true);
    this.syncAmbiencePlayback();
  }

  playBgm() {
    this.bgmActive = true;
    this.syncBgmPlayback();
  }

  stopBgm() {
    this.bgmActive = false;
    this.syncBgmPlayback();
  }

  playSfx(name) {
    // Crisp interaction-only vibration (NEVER on walk/D-pad, obeys Settings toggle!)
    if (name === 'interact') this.vibrate(16);
    else if (name === 'door' || name === 'knock') this.vibrate(14);
    else if (name === 'seal') this.vibrate([22, 40, 30]);
    else if (name === 'error') this.vibrate([20, 30, 20]);

    if (this.muted) return;

    // Real recorded Campus WAV SFX
    const wavSpec = WAV_SFX_URLS[name];
    if (wavSpec && typeof Audio !== 'undefined') {
      const sfx = new Audio(wavSpec.url);
      sfx.volume = wavSpec.vol;
      const p = sfx.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
      return;
    }

    if (!this.ensureContext()) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    const now = this.ctx.currentTime;

    if (name === 'tap') {
      this.tone(660, 880, 0.045, 'square', 0.16, now);
      return;
    }

    if (name === 'blip') {
      if (now - this.lastBlipAt < 0.055) return;
      this.lastBlipAt = now;
      const pitch = 500 + Math.random() * 90;
      this.tone(pitch, pitch * 1.04, 0.028, 'triangle', 0.14, now);
      return;
    }

    if (name === 'interact') {
      this.tone(523.25, 659.25, 0.06, 'square', 0.16, now);
      this.tone(659.25, 783.99, 0.07, 'square', 0.14, now + 0.055);
      return;
    }

    if (name === 'door') {
      this.tone(330, 440, 0.08, 'triangle', 0.2, now);
      this.tone(440, 587.33, 0.11, 'triangle', 0.18, now + 0.07);
      return;
    }

    if (name === 'save') {
      this.tone(523.25, 523.25, 0.07, 'triangle', 0.2, now);
      this.tone(659.25, 659.25, 0.07, 'triangle', 0.2, now + 0.075);
      this.tone(783.99, 1046.5, 0.16, 'triangle', 0.22, now + 0.15);
      return;
    }

    if (name === 'error') {
      this.tone(240, 175, 0.14, 'sawtooth', 0.14, now);
      return;
    }

    if (name === 'seal') {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((f, idx) => {
        this.tone(f, f, idx === 4 ? 0.32 : 0.09, 'square', 0.18, now + idx * 0.085);
      });
    }
  }

  tone(freqStart, freqEnd, duration, waveType, peakGain, startTime) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = waveType;
    osc.frequency.setValueAtTime(freqStart, startTime);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), startTime + duration);
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }
}

export const soundManager = new SoundManager();
