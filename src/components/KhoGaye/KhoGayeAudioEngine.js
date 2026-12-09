// Single shared HTMLAudioElement + Web Audio API Analyser for "Kho Gaye"
// Ensures no duplicate audio instances and provides real frequency data for the waveform.

class KhoGayeAudioController {
  constructor() {
    this.audio = null;
    this.ctx = null;
    this.source = null;
    this.analyser = null;
    this.dataArray = null;
  }

  ensureInit() {
    if (this.audio) return this.audio;

    const audio = new Audio('/audio/kho-gaye.mp3');
    audio.preload = 'metadata';
    audio.crossOrigin = 'anonymous';
    this.audio = audio;

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.source = this.ctx.createMediaElementSource(audio);
        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 64;
        this.source.connect(this.analyser);
        this.analyser.connect(this.ctx.destination);
        this.dataArray = new Uint8Array(this.analyser.frequencyBinCount);
      }
    } catch {
      // Fallback gracefully if Web Audio analyser cannot attach
      this.analyser = null;
    }

    return this.audio;
  }

  async play() {
    const audio = this.ensureInit();
    if (this.ctx && this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    return audio.play();
  }

  pause() {
    if (this.audio) {
      this.audio.pause();
    }
  }

  seek(timeSec) {
    const audio = this.ensureInit();
    audio.currentTime = Math.max(0, Math.min(timeSec, audio.duration || timeSec));
  }

  setVolume(vol) {
    const audio = this.ensureInit();
    audio.volume = Math.max(0, Math.min(1, vol));
  }

  getFrequencyData() {
    if (!this.analyser || !this.dataArray) return null;
    this.analyser.getByteFrequencyData(this.dataArray);
    return this.dataArray;
  }
}

export const khoGayeAudio = new KhoGayeAudioController();
