// Gentle Web Audio API Winter Music-Box & Felt Piano Synthesizer
// Starts ONLY after explicit user interaction. Zero external audio assets needed.

class WinterAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.timer = null;
    this.step = 0;

    // Gentle, dreamy winter waltz progression (Fmaj7 -> Dm9 -> Bbmaj7 -> C6)
    this.chords = [
      [174.61, 220.0, 261.63, 329.63, 440.0], // Fmaj7
      [146.83, 220.0, 261.63, 329.63, 392.0], // Dm9
      [116.54, 174.61, 220.0, 293.66, 349.23], // Bbmaj7
      [130.81, 196.0, 220.0, 261.63, 329.63], // C6
    ];
    this.melody = [
      523.25, 659.25, 587.33, 440.0,
      523.25, 440.0, 392.0, 349.23,
      440.0, 523.25, 587.33, 659.25,
      523.25, 440.0, 392.0, 440.0,
    ];
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;
    this.masterGain.connect(this.ctx.destination);
  }

  playNote(freq, duration = 2.4, volume = 0.055, type = 'sine') {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  tick() {
    if (!this.isPlaying) return;
    const chordIndex = Math.floor(this.step / 4) % this.chords.length;
    const noteInChord = this.step % 4;
    const chord = this.chords[chordIndex];

    // Soft bass + arpeggiated felt-piano chord
    if (noteInChord === 0) {
      this.playNote(chord[0], 3.4, 0.045, 'triangle');
      this.playNote(chord[1], 3.0, 0.032, 'sine');
    }
    this.playNote(chord[1 + (noteInChord % (chord.length - 1))], 2.4, 0.028, 'sine');

    // Delicate music-box melody note
    const melFreq = this.melody[this.step % this.melody.length];
    if (this.step % 2 === 0) {
      this.playNote(melFreq, 2.2, 0.035, 'sine');
    }

    this.step += 1;
  }

  start() {
    this.init();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    if (this.isPlaying) return true;
    this.isPlaying = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.85, now + 1.4);

    this.tick();
    this.timer = window.setInterval(() => this.tick(), 820);
    return true;
  }

  stop() {
    if (!this.isPlaying || !this.ctx) return;
    this.isPlaying = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }
}

export const winterAudio = new WinterAudioEngine();
