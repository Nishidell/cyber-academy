// Lightweight 100% offline Web Audio API SoundManager:
// Generates warm chill campus Lo-Fi background music and crisp retro interaction SFX
// Zero external MP3 bloat (ideal for 4GB RAM dev and lightweight Android APKs)

const MUTE_STORAGE_KEY = 'cyber_academy_muted_v1';

// MIDI note -> frequency helper
function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Chill Lo-Fi chord progressions (MIDI note arrays)
const TRACKS = {
  // Bright sunlit eco-campus Lo-Fi (Cmaj9 -> Am9 -> Fmaj7 -> G6)
  campus: {
    stepMs: 420,
    chords: [
      [60, 64, 67, 71, 74],
      [57, 60, 64, 67, 71],
      [53, 57, 60, 64, 69],
      [55, 59, 62, 64, 67]
    ],
    bass: [48, 45, 41, 43],
    melody: [76, null, 74, 71, 72, null, 69, null, 72, null, 74, 76, 74, null, 71, null]
  },
  // Cozy warm Dorm & Interior study Lo-Fi (Dm9 -> G13 -> Cmaj9 -> A7sus4)
  indoor: {
    stepMs: 470,
    chords: [
      [62, 65, 69, 72, 76],
      [55, 59, 62, 65, 69],
      [60, 64, 67, 71, 74],
      [57, 62, 64, 67, 71]
    ],
    bass: [50, 43, 48, 45],
    melody: [72, null, 69, null, 71, 74, null, 72, 76, null, 74, 71, 69, null, 67, null]
  }
};

class SoundManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.bgmGain = null;
    this.sfxGain = null;
    this.muted = false;
    this.currentTrack = null;
    this.stepIndex = 0;
    this.bgmTimer = null;
    this.lastBlipAt = 0;
    this.listeners = new Set();

    try {
      this.muted = window.localStorage.getItem(MUTE_STORAGE_KEY) === '1';
    } catch {
      this.muted = false;
    }

    // Unlock audio context smoothly on first user gesture (required on Chrome & Android WebView)
    const unlock = () => {
      this.ensureContext();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      if (this.currentTrack && !this.bgmTimer && !this.muted) {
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

    // Warm low-pass filter on the Lo-Fi BGM bus for cozy study ambiance
    this.bgmFilter = this.ctx.createBiquadFilter();
    this.bgmFilter.type = 'lowpass';
    this.bgmFilter.frequency.value = 1150;
    this.bgmFilter.Q.value = 0.7;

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
      if (this.currentTrack && !this.bgmTimer) this.startLoop();
      this.playSfx('tap');
    } else {
      this.stopLoopOnly();
    }

    for (const fn of this.listeners) fn(this.muted);
    return this.muted;
  }

  playBgm(trackName = 'campus') {
    const resolved = TRACKS[trackName] ? trackName : 'campus';
    if (this.currentTrack === resolved && this.bgmTimer) return;

    this.currentTrack = resolved;
    this.stepIndex = 0;
    this.stopLoopOnly();

    if (this.muted) return;
    if (!this.ensureContext()) return;
    if (this.ctx.state === 'running') {
      this.startLoop();
    }
  }

  stopBgm() {
    this.currentTrack = null;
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
    const track = TRACKS[this.currentTrack];
    if (!track || this.muted || !this.ctx) return;

    this.playBgmStep();
    this.bgmTimer = window.setInterval(() => this.playBgmStep(), track.stepMs);
  }

  playBgmStep() {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const track = TRACKS[this.currentTrack];
    if (!track) return;

    const now = this.ctx.currentTime;
    const step = this.stepIndex % 16;
    const bar = Math.floor(step / 4);
    const beatInBar = step % 4;
    const durSec = (track.stepMs / 1000) * 3.7;

    // Play warm Rhodes electric-piano chord on beat 0 of every bar
    if (beatInBar === 0) {
      const chord = track.chords[bar];
      chord.forEach((midi, idx) => {
        this.playSoftNote(midiToFreq(midi), now + idx * 0.022, durSec, 0.085, 'triangle');
      });
      // Soft bass root
      this.playSoftNote(midiToFreq(track.bass[bar]), now, durSec * 0.9, 0.16, 'sine');
    }

    // Gentle off-beat lo-fi pulse kick/hat feel
    if (beatInBar === 0 || beatInBar === 2) {
      this.playLoFiPulse(now, beatInBar === 0 ? 110 : 165, 0.07);
    }

    // Delicate Rhodes melody bell notes
    const melMidi = track.melody[step];
    if (melMidi) {
      this.playSoftNote(midiToFreq(melMidi), now, 0.45, 0.075, 'sine');
    }

    this.stepIndex = (this.stepIndex + 1) % 16;
  }

  playSoftNote(freq, startTime, duration, peakGain, waveType) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = waveType;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.bgmFilter);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.04);
  }

  playLoFiPulse(startTime, startFreq, peakGain) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, startTime);
    osc.frequency.exponentialRampToValueAtTime(42, startTime + 0.08);

    gain.gain.setValueAtTime(peakGain, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.09);

    osc.connect(gain);
    gain.connect(this.bgmFilter);
    osc.start(startTime);
    osc.stop(startTime + 0.1);
  }

  playSfx(name) {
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
