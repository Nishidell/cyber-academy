// Lightweight 100% offline Web Audio API SoundManager:
// Generates selectable upbeat campus tracks & chill Lo-Fi BGM + crisp retro SFX + interaction-only haptics
// Zero external MP3 bloat (ideal for 4GB RAM dev and lightweight Android APKs)

const MUTE_STORAGE_KEY = 'cyber_academy_muted_v1';
const TRACK_STORAGE_KEY = 'cyber_academy_bgm_track_v1';
const BGM_PAUSED_KEY = 'cyber_academy_bgm_paused_v1';
const HAPTICS_STORAGE_KEY = 'cyber_academy_haptics_v1';

// MIDI note -> frequency helper
function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// 5 Selectable Offline Campus Radio Tracks (Upbeat Campus Groove is the lively default!)
export const BGM_TRACKS = [
  {
    id: 'upbeat',
    name: 'Campus Groove',
    vibe: 'UPBEAT',
    bpm: '136 BPM',
    desc: 'Bright sunny campus adventure beat (Default)',
    stepMs: 220,
    filterHz: 2700,
    chordWave: 'triangle',
    melodyWave: 'square',
    melodyGain: 0.055,
    hihat: true,
    // Cmaj7 -> G6 -> Am7 -> Fmaj7 (lively upbeat pop-RPG progression)
    chords: [
      [60, 64, 67, 71],
      [62, 67, 71, 74],
      [60, 64, 69, 72],
      [60, 65, 69, 72]
    ],
    bass: [48, 43, 45, 41],
    bassPattern: [1, 0, 1, 0],
    melody: [76, 79, null, 76, 74, 79, null, 74, 72, 76, 79, 81, 79, 76, 74, null]
  },
  {
    id: 'thrill',
    name: 'Cyber Sprint',
    vibe: 'THRILL',
    bpm: '166 BPM',
    desc: 'Energetic synth-arcade mission rush',
    stepMs: 180,
    filterHz: 3500,
    chordWave: 'sawtooth',
    melodyWave: 'square',
    melodyGain: 0.06,
    hihat: true,
    // Energetic hero-mode synthwave (C5 -> G -> Bb -> F / C)
    chords: [
      [60, 64, 67],
      [62, 67, 71],
      [62, 65, 69],
      [60, 64, 67]
    ],
    bass: [48, 43, 45, 43],
    bassPattern: [1, 1, 1, 1],
    melody: [72, 76, 79, 84, 83, 79, 74, 79, 81, 79, 76, 74, 76, 79, 84, null]
  },
  {
    id: 'arcade',
    name: 'Arcade Pulse',
    vibe: 'ARCADE',
    bpm: '150 BPM',
    desc: 'Bouncy retro handheld town jam',
    stepMs: 200,
    filterHz: 3100,
    chordWave: 'triangle',
    melodyWave: 'triangle',
    melodyGain: 0.085,
    hihat: true,
    // Fmaj -> Cmaj -> Gmaj -> Cmaj cheerful retro melody
    chords: [
      [65, 69, 72],
      [64, 67, 72],
      [62, 67, 71],
      [64, 67, 72]
    ],
    bass: [41, 48, 43, 48],
    bassPattern: [1, 0, 1, 1],
    melody: [77, null, 81, 79, 76, null, 79, 76, 74, 76, 79, 83, 84, null, 79, null]
  },
  {
    id: 'lofi_sun',
    name: 'Sunny Lo-Fi',
    vibe: 'LO-FI',
    bpm: '112 BPM',
    desc: 'Warm upbeat study beats with head-nod groove',
    stepMs: 268,
    filterHz: 1850,
    chordWave: 'triangle',
    melodyWave: 'sine',
    melodyGain: 0.075,
    hihat: true,
    // Bright Gmaj9 -> Em9 -> Cmaj9 -> D6
    chords: [
      [59, 62, 66, 69],
      [59, 62, 64, 67],
      [60, 64, 67, 71],
      [62, 66, 69, 71]
    ],
    bass: [43, 40, 48, 50],
    bassPattern: [1, 0, 1, 0],
    melody: [74, null, 78, 79, 76, null, 74, null, 76, 79, 81, null, 78, 74, 71, null]
  },
  {
    id: 'chill',
    name: 'Midnight Study',
    vibe: 'CHILL',
    bpm: '82 BPM',
    desc: 'Calm mellow Lo-Fi for relaxed reading',
    stepMs: 365,
    filterHz: 1250,
    chordWave: 'triangle',
    melodyWave: 'sine',
    melodyGain: 0.07,
    hihat: false,
    chords: [
      [60, 64, 67, 71, 74],
      [57, 60, 64, 67, 71],
      [53, 57, 60, 64, 69],
      [55, 59, 62, 64, 67]
    ],
    bass: [48, 45, 41, 43],
    bassPattern: [1, 0, 0, 0],
    melody: [76, null, 74, 71, 72, null, 69, null, 72, null, 74, 76, 74, null, 71, null]
  }
];

const TRACK_MAP = Object.fromEntries(BGM_TRACKS.map((t) => [t.id, t]));

// Exclusive Warm Romantic Jazz loop played ONLY during the Opening Prologue
// Classic Fmaj9 -> Em7 -> Dm9 -> G13 -> Cmaj9 -> A7 -> Dm9 -> G13 turnaround with swung walking bass
const PROLOGUE_JAZZ = {
  filterHz: 1550,
  chords: [
    [53, 57, 60, 64, 67], // Fmaj9
    [52, 55, 59, 62, 67], // Em7
    [50, 53, 57, 60, 64], // Dm9
    [55, 59, 62, 65, 69], // G13
    [48, 52, 55, 59, 62], // Cmaj9
    [57, 61, 64, 67, 71], // A7(9)
    [50, 53, 57, 60, 64], // Dm9
    [55, 59, 62, 65, 69]  // G13
  ],
  // 2 walking bass notes per bar (beats 0 & 2)
  walkingBass: [
    [41, 45], // F -> A
    [40, 43], // E -> G
    [38, 41], // D -> F
    [43, 47], // G -> B
    [48, 43], // C -> G
    [45, 49], // A -> C#
    [38, 45], // D -> A
    [43, 41]  // G -> F (smooth turnaround back to Fmaj9!)
  ],
  // 32-step tender lyrical jazz melody (4 steps per bar x 8 bars)
  melody: [
    72, null, 76, 74,
    71, null, 74, null,
    69, null, 72, 74,
    76, null, 74, 71,
    72, null, 76, 79,
    76, null, 73, null,
    74, null, 72, 69,
    71, null, 74, null
  ]
};

class SoundManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.bgmGain = null;
    this.sfxGain = null;
    this.muted = false;
    this.bgmPaused = false;
    this.hapticsEnabled = true;
    this.selectedTrackId = 'upbeat';
    this.bgmActive = false;
    this.prologueJazzActive = false;
    this.jazzStepIndex = 0;
    this.jazzTimer = null;
    this.stepIndex = 0;
    this.bgmTimer = null;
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

    // Unlock audio context smoothly on first user gesture (required on Chrome & Android WebView)
    const unlock = () => {
      this.ensureContext();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      if (this.prologueJazzActive) {
        if (!this.jazzTimer && !this.muted) this.startJazzLoop();
      } else if (this.bgmActive && !this.bgmTimer && !this.muted && !this.bgmPaused) {
        this.startLoop();
      }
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

    // Dynamic low-pass filter adjusted per selected radio track
    this.bgmFilter = this.ctx.createBiquadFilter();
    this.bgmFilter.type = 'lowpass';
    this.bgmFilter.frequency.value = TRACK_MAP[this.selectedTrackId]?.filterHz || 2700;
    this.bgmFilter.Q.value = 0.65;

    this.bgmGain = this.ctx.createGain();
    this.bgmGain.gain.value = 0.24;
    this.bgmFilter.connect(this.bgmGain);
    this.bgmGain.connect(this.masterGain);

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.34;
    this.sfxGain.connect(this.masterGain);

    return true;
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

  setBgmPaused(paused) {
    this.bgmPaused = Boolean(paused);
    try {
      window.localStorage.setItem(BGM_PAUSED_KEY, this.bgmPaused ? '1' : '0');
    } catch {
      // Ignore storage errors
    }

    if (this.bgmPaused) {
      this.stopLoopOnly();
    } else {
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
      this.ensureContext();
      if (this.ctx?.state === 'suspended') this.ctx.resume().catch(() => {});
      this.startLoop();
    }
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

    if (this.bgmFilter && this.ctx) {
      this.bgmFilter.frequency.setTargetAtTime(
        TRACK_MAP[trackId].filterHz,
        this.ctx.currentTime,
        0.04
      );
    }

    this.stepIndex = 0;
    if (autoPlay) {
      this.setBgmPaused(false);
    } else if (!this.muted && !this.bgmPaused && this.bgmActive) {
      this.ensureContext();
      if (this.ctx?.state === 'suspended') this.ctx.resume().catch(() => {});
      this.startLoop();
    }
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
      if (this.prologueJazzActive && !this.jazzTimer) this.startJazzLoop();
      else if (this.bgmActive && !this.bgmPaused && !this.bgmTimer) this.startLoop();
      this.playSfx('tap');
    } else {
      this.stopLoopOnly();
      this.stopJazzOnly();
    }

    for (const fn of this.listeners) fn(this.muted);
    return this.muted;
  }

  // Exclusive romantic swing jazz BGM for the Opening Prologue cutscene
  playPrologueJazz() {
    this.prologueJazzActive = true;
    this.jazzStepIndex = 0;
    this.stopLoopOnly();
    this.stopJazzOnly();
    if (this.muted) return;
    if (!this.ensureContext()) return;
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    this.startJazzLoop();
  }

  stopPrologueJazz() {
    this.prologueJazzActive = false;
    this.stopJazzOnly();
    // Smoothly return to the user's normal Campus Radio BGM
    if (this.bgmActive && !this.muted && !this.bgmPaused) {
      this.startLoop();
    }
  }

  stopJazzOnly() {
    if (this.jazzTimer) {
      window.clearTimeout(this.jazzTimer);
      this.jazzTimer = null;
    }
  }

  startJazzLoop() {
    this.stopJazzOnly();
    if (!this.prologueJazzActive || this.muted || !this.ctx) return;
    if (this.bgmFilter) {
      this.bgmFilter.frequency.setTargetAtTime(PROLOGUE_JAZZ.filterHz, this.ctx.currentTime, 0.06);
    }
    const tick = () => {
      if (!this.prologueJazzActive || this.muted) return;
      const isSwungOffbeat = this.jazzStepIndex % 2 === 1;
      this.playJazzStep();
      // Authentic gentle jazz swing timing: long downbeat (315ms), nimble swung offbeat (225ms)
      const nextDelay = isSwungOffbeat ? 225 : 315;
      this.jazzTimer = window.setTimeout(tick, nextDelay);
    };
    tick();
  }

  playJazzStep() {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const step = this.jazzStepIndex % 32;
    const bar = Math.floor(step / 4);
    const beatInBar = step % 4;
    const now = this.ctx.currentTime;

    // Lush rolled Rhodes jazz chord on beat 0 + delicate syncopated comp stab on swung beat 3
    if (beatInBar === 0) {
      const chord = PROLOGUE_JAZZ.chords[bar];
      chord.forEach((midi, i) => {
        this.playSoftNote(midiToFreq(midi), now + i * 0.028, 1.05, 0.068, 'triangle');
      });
    } else if (beatInBar === 3 && bar % 2 === 0) {
      const chord = PROLOGUE_JAZZ.chords[bar].slice(1, 4);
      chord.forEach((midi, i) => {
        this.playSoftNote(midiToFreq(midi), now + i * 0.015, 0.28, 0.04, 'triangle');
      });
    }

    // Warm walking upright jazz bass on beats 0 & 2
    if (beatInBar === 0 || beatInBar === 2) {
      const bassNote = PROLOGUE_JAZZ.walkingBass[bar][beatInBar === 0 ? 0 : 1];
      this.playSoftNote(midiToFreq(bassNote), now, 0.56, 0.165, 'sine');
    }

    // Soft brushed jazz ride-cymbal shimmer (classic "spang-a-lang" jazz feel)
    if (beatInBar === 0 || beatInBar === 2) {
      this.playHatTick(now, 0.02);
    } else if (beatInBar === 3) {
      this.playHatTick(now, 0.015);
    }

    // Tender romantic Rhodes/flute lead melody
    const melMidi = PROLOGUE_JAZZ.melody[step];
    if (melMidi) {
      this.playSoftNote(midiToFreq(melMidi), now, 0.52, 0.072, 'sine');
    }

    this.jazzStepIndex = (this.jazzStepIndex + 1) % 32;
  }

  // Starts the user's chosen Cyber Phone Radio track cleanly across scenes
  playBgm() {
    this.bgmActive = true;
    if (this.prologueJazzActive) return;
    if (this.muted || this.bgmPaused) return;
    if (!this.ensureContext()) return;
    if (this.bgmTimer) return;
    if (this.ctx.state === 'running') {
      this.startLoop();
    }
  }

  stopBgm() {
    this.bgmActive = false;
    this.stopLoopOnly();
  }

  stopLoopOnly() {
    if (this.bgmTimer) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  startLoop() {
    this.stopLoopOnly();
    const track = this.getSelectedTrack();
    if (!track || this.prologueJazzActive || this.muted || this.bgmPaused || !this.ctx) return;

    if (this.bgmFilter) {
      this.bgmFilter.frequency.setValueAtTime(track.filterHz, this.ctx.currentTime);
    }

    this.playBgmStep();
    this.bgmTimer = window.setInterval(() => this.playBgmStep(), track.stepMs);
  }

  playBgmStep() {
    if (this.muted || this.bgmPaused || !this.ctx || this.ctx.state !== 'running') return;
    const track = this.getSelectedTrack();
    if (!track) return;

    const now = this.ctx.currentTime;
    const step = this.stepIndex % 16;
    const bar = Math.floor(step / 4);
    const beatInBar = step % 4;
    const stepSec = track.stepMs / 1000;
    const chordDur = stepSec * 3.5;

    // Warm chord stab on beat 0 of every bar (plus upbeat bounce stab on beat 2 for upbeat/arcade!)
    if (beatInBar === 0 || ((track.id === 'upbeat' || track.id === 'arcade') && beatInBar === 2)) {
      const chord = track.chords[bar];
      const dur = beatInBar === 0 ? chordDur : stepSec * 1.4;
      const gainVal = track.chordWave === 'sawtooth' ? 0.036 : 0.068;
      chord.forEach((midi, idx) => {
        this.playSoftNote(midiToFreq(midi), now + idx * 0.012, dur, gainVal, track.chordWave);
      });
    }

    // Punchy rhythmic bassline
    if (track.bassPattern[beatInBar]) {
      const octaveBoost = beatInBar === 2 && track.id !== 'chill' ? 12 : 0;
      this.playSoftNote(
        midiToFreq(track.bass[bar] + octaveBoost),
        now,
        stepSec * 1.65,
        0.145,
        'sine'
      );
    }

    // Crisp kick on beat 0 & snare/clap pulse on beat 2
    if (beatInBar === 0) {
      this.playLoFiPulse(now, 130, 0.095);
    } else if (beatInBar === 2) {
      this.playLoFiPulse(now, 220, 0.068);
      if (track.hihat) this.playHatTick(now, 0.036);
    } else if (track.hihat) {
      this.playHatTick(now, 0.022);
    }

    // Lead melody line
    const melMidi = track.melody[step];
    if (melMidi) {
      this.playSoftNote(
        midiToFreq(melMidi),
        now,
        Math.min(0.36, stepSec * 1.45),
        track.melodyGain,
        track.melodyWave
      );
    }

    this.stepIndex = (this.stepIndex + 1) % 16;
  }

  playSoftNote(freq, startTime, duration, peakGain, waveType) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = waveType;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.022);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.bgmFilter);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.03);
  }

  playLoFiPulse(startTime, startFreq, peakGain) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, startTime);
    osc.frequency.exponentialRampToValueAtTime(44, startTime + 0.075);

    gain.gain.setValueAtTime(peakGain, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.085);

    osc.connect(gain);
    gain.connect(this.bgmFilter);
    osc.start(startTime);
    osc.stop(startTime + 0.095);
  }

  playHatTick(startTime, peakGain) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(4200, startTime);
    osc.frequency.exponentialRampToValueAtTime(1800, startTime + 0.028);

    gain.gain.setValueAtTime(peakGain, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.03);

    osc.connect(gain);
    gain.connect(this.bgmFilter);
    osc.start(startTime);
    osc.stop(startTime + 0.035);
  }

  playSfx(name) {
    // Crisp interaction-only vibration (NEVER on walk/D-pad, obeys Settings toggle!)
    if (name === 'interact') this.vibrate(16);
    else if (name === 'door') this.vibrate(14);
    else if (name === 'seal') this.vibrate([22, 40, 30]);
    else if (name === 'error') this.vibrate([20, 30, 20]);

    if (this.muted) return;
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
      // Rate-limit typewriter blips so dialogue sounds soft and crisp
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
