// Copyright-free procedural ambient wedding pad + soft harp chimes via Web Audio API

class WeddingAmbientAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.timer = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.step = 0;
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

  playNote(freq, duration = 2.4, gainPeak = 0.075, type = 'sine') {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainPeak, now + 0.14);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  start() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.isPlaying) return;
    this.isPlaying = true;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(this.isMuted ? 0.0001 : 0.75, now + 1.2);

    // Serene D-major / pentatonic romantic chord progression
    const progression = [
      [293.66, 369.99, 440.0, 587.33], // Dmaj
      [246.94, 293.66, 369.99, 440.0], // Bm7
      [196.0, 246.94, 293.66, 369.99], // Gmaj7
      [220.0, 277.18, 329.63, 440.0],  // A
    ];
    const melody = [587.33, 659.25, 739.99, 880.0, 739.99, 659.25, 587.33, 440.0];

    const tick = () => {
      if (!this.isPlaying) return;
      const chord = progression[Math.floor(this.step / 2) % progression.length];
      if (this.step % 2 === 0) {
        chord.forEach((f, idx) => {
          setTimeout(() => this.playNote(f, 3.2, 0.045, 'triangle'), idx * 140);
        });
      }
      const melNote = melody[this.step % melody.length];
      setTimeout(() => this.playNote(melNote, 1.9, 0.04, 'sine'), 350);
      this.step += 1;
    };

    tick();
    this.timer = setInterval(tick, 1900);
  }

  setMuted(muted) {
    this.isMuted = Boolean(muted);
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(this.isMuted ? 0.0001 : 0.75, now + 0.25);
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.3);
    }
  }
}

export const weddingAudio = new WeddingAmbientAudio();
