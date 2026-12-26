// Offline Streaming Audio Engine (HTMLAudioElement BGM + WAV Campus SFX + 0ms Web Audio UI blips)
// Keeps RAM footprint minimal on 4GB laptops & Android WebViews while delivering dynamic RPG music

const MUTE_STORAGE_KEY = 'cyber_academy_muted_v1';
const TRACK_STORAGE_KEY = 'cyber_academy_bgm_track_v4';
const BGM_PAUSED_KEY = 'cyber_academy_bgm_paused_v1';
const HAPTICS_STORAGE_KEY = 'cyber_academy_haptics_v1';

// 9 Offline MP3 Tracks for Cyber Academy & the Spotify-Style Campus Radio (Soothing Backyard is the Core Campus Theme!)
export const BGM_TRACKS = [
  {
    id: 'backyard',
    name: 'Soothing Backyard',
    vibe: 'COZY RPG',
    tag: 'CAMPUS THEME',
    desc: 'Peaceful sunlit hometown melody for exploring Cyber Academy',
    url: 'assets/audio/bgm/soothing_backyard.mp3',
    vol: 0.56
  },
  {
    id: 'the_cafe',
    name: 'The Cafe',
    vibe: 'CHILL GROOVE',
    tag: 'LOUNGE FUNK',
    desc: 'Warm Rhodes chords & laid-back campus cafe guitar vibes',
    url: 'assets/audio/bgm/the_cafe.mp3',
    vol: 0.42
  },
  {
    id: 'jazz_lofi',
    name: 'Bus Shelter Jazz',
    vibe: 'JAZZ LO-FI',
    tag: 'PROLOGUE',
    desc: 'Silky twilight jazz piano & soft vinyl chill from opening night',
    url: 'assets/audio/bgm/bus_shelter_jazz.mp3',
    vol: 0.42
  },
  {
    id: 'sprint',
    name: 'Whiteboard Sprint',
    vibe: 'MISSION',
    tag: 'LAB FOCUS',
    desc: 'Snappy cyber-lab groove (auto-plays during Terminals & Trivia)',
    url: 'assets/audio/bgm/whiteboard_sprint.mp3',
    vol: 0.4
  },
  {
    id: 'slow_ride',
    name: 'Slow Ride',
    vibe: 'RETRO GROOVE',
    tag: 'CRUISING',
    desc: 'Bouncy handheld-era electric piano & synth bass stroll',
    url: 'assets/audio/bgm/slow_ride.mp3',
    vol: 0.44
  },
  {
    id: 'panorama',
    name: 'Panorama',
    vibe: 'CITY JAZZ',
    tag: 'FUSION',
    desc: 'Bright slap-bass & Rhodes skyline fusion from the top deck',
    url: 'assets/audio/bgm/panorama.mp3',
    vol: 0.42
  },
  {
    id: 'lets_go',
    name: "Let's Go",
    vibe: 'ADVENTURE',
    tag: 'ROUTE POP',
    desc: 'Cheerful sunny adventure melody for heading to the next seal',
    url: 'assets/audio/bgm/lets_go.mp3',
    vol: 0.42
  },
  {
    id: 'traffic_lights',
    name: 'Traffic Lights',
    vibe: 'ARCADE FUNK',
    tag: 'DOWNTOWN',
    desc: 'Cheeky upbeat downtown puzzle funk with crisp snare snaps',
    url: 'assets/audio/bgm/traffic_lights.mp3',
    vol: 0.42
  },
  {
    id: 'party_tonight',
    name: 'Party Tonight',
    vibe: 'CHIPTUNE',
    tag: 'RETRO CLUB',
    desc: 'High-energy retro arcade disco beat for celebrating a clear',
    url: 'assets/audio/bgm/party_tonight.mp3',
    vol: 0.42
  }
];

const PROLOGUE_JAZZ_URL = 'assets/audio/bgm/bus_shelter_jazz.mp3';
const TASK_MUSIC_URL = 'assets/audio/bgm/whiteboard_sprint.mp3';
const TASK_MUSIC_VOL = 0.4;
const SQL_MUSIC_URL = 'assets/audio/bgm/the_cafe.mp3';
const SQL_MUSIC_VOL = 0.42;

const WAV_SFX_URLS = {
  page: { url: 'assets/audio/sfx/page_turn.wav', vol: 0.55 },
  knock: { url: 'assets/audio/sfx/door_knock.wav', vol: 0.6 },
  coffee: { url: 'assets/audio/sfx/coffee_pour.wav', vol: 0.5 },
  chime: { url: 'assets/audio/sfx/clock_chime.wav', vol: 0.45 }
};

const BIRDSONG_URL = 'assets/audio/sfx/birdsong.wav';
// City street ambience loop for University West Street (streams on demand when entering west_street)
const CITY_AMBIENCE_URL = 'assets/audio/bgm/36734__moxobna__citystreet3.mp3';
const HAS_CITY_AMBIENCE_FILE = true;
const TRACK_MAP = Object.fromEntries(BGM_TRACKS.map((t) => [t.id, t]));

class SoundManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.sfxGain = null;

    this.bgmAudio = null;
    this.loadedBgmUrl = null;
    this.ambienceAudio = null;
    this.cityAudio = null;
    this.citySynthNodes = null;
    this.ambienceMode = 'none'; // 'none' | 'campus' | 'city'
    this.isOutdoor = false;

    this.muted = false;
    this.bgmPaused = false;
    this.appBackgrounded = false;
    this.hapticsEnabled = true;
    this.selectedTrackId = 'backyard';
    this.bgmActive = false;
    this.prologueJazzActive = false;
    this.taskMusicActive = false;
    this.taskMusicCategory = 'cyber'; // 'cyber' | 'sql'
    this.mapBgmOverrideUrl = null;
    this.mapBgmOverrideVol = 0.42;
    this.savedOverworldUrl = null;
    this.savedOverworldTime = 0;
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
      if (this.appBackgrounded && typeof document !== 'undefined' && !document.hidden) {
        this.appBackgrounded = false;
      }
      if (this.appBackgrounded) return;
      this.ensureContext();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this.syncBgmPlayback();
      this.syncAmbiencePlayback();
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });

    // Auto-pause all game music & ambience when app is minimized/backgrounded (Android Home, Recents, Lock Screen, or browser tab switch)
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        this.setAppBackgrounded(Boolean(document.hidden));
      });
      document.addEventListener('pause', () => this.setAppBackgrounded(true));
      document.addEventListener('resume', () => this.setAppBackgrounded(false));
    }
    window.addEventListener('pagehide', () => this.setAppBackgrounded(true));
    window.addEventListener('pageshow', () => {
      this.setAppBackgrounded(typeof document !== 'undefined' ? Boolean(document.hidden) : false);
    });
    window.addEventListener('cyberAppPause', () => this.setAppBackgrounded(true));
    window.addEventListener('cyberAppResume', () => this.setAppBackgrounded(false));
  }

  setAppBackgrounded(isBackgrounded) {
    const next = Boolean(isBackgrounded);
    if (next) {
      this.appBackgrounded = true;
      if (this.bgmAudio && !this.bgmAudio.paused) this.bgmAudio.pause();
      if (this.ambienceAudio && !this.ambienceAudio.paused) this.ambienceAudio.pause();
      if (this.cityAudio && !this.cityAudio.paused) this.cityAudio.pause();
      this.stopCitySynth();
      if (this.ctx && this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
      return;
    }

    if (!this.appBackgrounded) return;
    this.appBackgrounded = false;
    if (!this.muted && this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.syncBgmPlayback();
    this.syncAmbiencePlayback();
    // Retry once after Android WebView finishes waking its media pipeline
    setTimeout(() => {
      if (this.appBackgrounded) return;
      if (!this.muted && this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this.syncBgmPlayback();
      this.syncAmbiencePlayback();
    }, 180);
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

  ensureCityAudio() {
    if (!HAS_CITY_AMBIENCE_FILE || typeof Audio === 'undefined') return null;
    if (!this.cityAudio) {
      this.cityAudio = new Audio(CITY_AMBIENCE_URL);
      this.cityAudio.loop = true;
      this.cityAudio.preload = 'none';
      this.cityAudio.volume = 0.26;
    }
    return this.cityAudio;
  }

  startCitySynth() {
    if (this.citySynthNodes) return;
    if (!this.ensureContext() || !this.ctx || !this.masterGain) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    const sr = this.ctx.sampleRate;
    const len = sr * 3;
    const buf = this.ctx.createBuffer(1, len, sr);
    const ch = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.03 * white) / 1.03;
      ch[i] = Math.max(-1, Math.min(1, last * 2.8));
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    // Warm low-passed distant traffic rumble + gentle passing-vehicle swell
    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 240;
    lowpass.Q.value = 0.8;

    const lfo = this.ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.16;
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 85;
    lfo.connect(lfoGain);
    lfoGain.connect(lowpass.frequency);

    // Subtle mid-band distant pedestrian/street air murmur
    const midBand = this.ctx.createBiquadFilter();
    midBand.type = 'bandpass';
    midBand.frequency.value = 680;
    midBand.Q.value = 1.6;
    const midGain = this.ctx.createGain();
    midGain.gain.value = 0.16;

    const outGain = this.ctx.createGain();
    const now = this.ctx.currentTime;
    outGain.gain.setValueAtTime(0.0001, now);
    outGain.gain.linearRampToValueAtTime(0.085, now + 0.45);

    src.connect(lowpass);
    lowpass.connect(outGain);
    src.connect(midBand);
    midBand.connect(midGain);
    midGain.connect(outGain);
    outGain.connect(this.masterGain);

    src.start(now);
    lfo.start(now);

    this.citySynthNodes = { src, lfo, outGain };
  }

  stopCitySynth() {
    if (!this.citySynthNodes) return;
    const { src, lfo, outGain } = this.citySynthNodes;
    this.citySynthNodes = null;
    try {
      const now = this.ctx?.currentTime || 0;
      outGain.gain.cancelScheduledValues(now);
      outGain.gain.setTargetAtTime(0.0001, now, 0.08);
      setTimeout(() => {
        try {
          src.stop();
          lfo.stop();
          src.disconnect();
          lfo.disconnect();
          outGain.disconnect();
        } catch {
          // Ignore already stopped Web Audio nodes
        }
      }, 260);
    } catch {
      // Ignore cleanup failures
    }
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
    if (this.taskMusicActive) {
      return this.taskMusicCategory === 'sql' ? SQL_MUSIC_URL : TASK_MUSIC_URL;
    }
    if (this.mapBgmOverrideUrl) return this.mapBgmOverrideUrl;
    return this.getSelectedTrack().url;
  }

  getDesiredBgmVolume() {
    if (this.prologueJazzActive) return 0.42;
    if (this.taskMusicActive) {
      return this.taskMusicCategory === 'sql' ? SQL_MUSIC_VOL : TASK_MUSIC_VOL;
    }
    if (this.mapBgmOverrideUrl) return this.mapBgmOverrideVol;
    return this.getSelectedTrack().vol ?? 0.44;
  }

  setMapBgmOverride(url = null, vol = 0.42) {
    const nextUrl = url || null;
    if (this.mapBgmOverrideUrl === nextUrl && this.mapBgmOverrideVol === vol) return;
    this.mapBgmOverrideUrl = nextUrl;
    this.mapBgmOverrideVol = vol;
    this.syncBgmPlayback();
  }

  syncBgmPlayback(forceRestart = false) {
    const el = this.ensureBgmAudio();
    if (!el) return;

    const shouldPlay =
      !this.appBackgrounded &&
      (this.prologueJazzActive
        ? !this.muted
        : this.bgmActive && !this.muted && !this.bgmPaused);

    if (!shouldPlay) {
      if (!el.paused) el.pause();
      return;
    }

    const desiredUrl = this.getDesiredBgmUrl();
    if (this.loadedBgmUrl !== desiredUrl || forceRestart) {
      const resumeAt =
        !forceRestart &&
        !this.taskMusicActive &&
        !this.prologueJazzActive &&
        desiredUrl === this.savedOverworldUrl &&
        this.savedOverworldTime > 0
          ? this.savedOverworldTime
          : 0;
      if (resumeAt > 0) {
        this.savedOverworldTime = 0;
      }

      el.pause();
      this.loadedBgmUrl = desiredUrl;
      el.src = desiredUrl;
      el.currentTime = 0;
      el.load();

      if (resumeAt > 0) {
        el.addEventListener(
          'loadedmetadata',
          () => {
            if (
              this.loadedBgmUrl === desiredUrl &&
              Number.isFinite(el.duration) &&
              resumeAt < el.duration - 1
            ) {
              try {
                el.currentTime = resumeAt;
              } catch {
                // Ignore seek error before playback ready
              }
            }
          },
          { once: true }
        );
      }
    }

    el.volume = this.getDesiredBgmVolume();
    if (el.paused) {
      const p = el.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
  }

  setZoneAmbience(mode = 'none') {
    const valid = mode === 'campus' || mode === 'city' ? mode : 'none';
    this.ambienceMode = valid;
    this.isOutdoor = valid !== 'none';
    this.syncAmbiencePlayback();
  }

  setOutdoorAmbience(isOutdoor) {
    this.setZoneAmbience(isOutdoor ? 'campus' : 'none');
  }

  syncAmbiencePlayback() {
    const canPlay =
      !this.appBackgrounded && !this.prologueJazzActive && !this.taskMusicActive && !this.muted;
    const wantCampus = canPlay && this.ambienceMode === 'campus';
    const wantCity = canPlay && this.ambienceMode === 'city';

    if (!wantCampus && this.ambienceAudio && !this.ambienceAudio.paused) {
      this.ambienceAudio.pause();
    }
    if (wantCampus) {
      const el = this.ensureAmbienceAudio();
      if (el && el.paused) {
        const p = el.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    }

    if (!wantCity) {
      if (this.cityAudio && !this.cityAudio.paused) {
        this.cityAudio.pause();
      }
      this.stopCitySynth();
      return;
    }

    const cityEl = this.ensureCityAudio();
    if (cityEl) {
      if (cityEl.paused) {
        const p = cityEl.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    } else {
      this.startCitySynth();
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
    this.mapBgmOverrideUrl = null;
    this.savedOverworldTime = 0;
    this.savedOverworldUrl = null;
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
      if (typeof window !== 'undefined' && window.CyberHaptics) {
        if (Array.isArray(pattern)) {
          window.CyberHaptics.vibratePattern(pattern.join(','));
        } else {
          window.CyberHaptics.vibrate(Math.max(8, Number(pattern) || 16));
        }
        return;
      }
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
    this.taskMusicActive = false;
    this.prologueJazzActive = true;
    this.syncAmbiencePlayback();
    this.syncBgmPlayback(true);
  }

  stopPrologueJazz() {
    this.prologueJazzActive = false;
    this.syncBgmPlayback(true);
    this.syncAmbiencePlayback();
  }

  // Contextual task music: auto-plays Whiteboard Sprint during Cyber Terminals & Trivia,
  // plays cozy Rhodes groove (The Cafe) during SQL minigames, and resumes Overworld BGM cleanly!
  setTaskMusicActive(active, category = 'cyber') {
    const next = Boolean(active);
    const nextCategory = category === 'sql' ? 'sql' : 'cyber';
    if (this.taskMusicActive === next && (!next || this.taskMusicCategory === nextCategory)) {
      return;
    }

    if (
      next &&
      !this.taskMusicActive &&
      this.bgmAudio &&
      this.loadedBgmUrl &&
      !this.prologueJazzActive
    ) {
      this.savedOverworldUrl = this.loadedBgmUrl;
      this.savedOverworldTime = Number.isFinite(this.bgmAudio.currentTime)
        ? this.bgmAudio.currentTime
        : 0;
    }

    this.taskMusicActive = next;
    this.taskMusicCategory = next ? nextCategory : 'cyber';
    this.syncBgmPlayback();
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

    if (this.muted || this.appBackgrounded) return;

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
