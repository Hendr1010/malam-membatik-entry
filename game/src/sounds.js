// sounds.js — all sound is synthesized with WebAudio: pentatonic plucks, a dip splash,
// a cat's purr-meow and a low gong for the sale. No audio files, no network.
const SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]; // C major pentatonic-ish

export class Sounds {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.radioTimer = null;
  }

  ensure() {
    if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { /* no audio */ } }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.ctx) this.ctx.suspend();
    if (!this.muted && this.ctx) this.ctx.resume();
    return this.muted;
  }

  pluck(freq, when, dur, vol) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime + (when || 0);
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol || 0.12, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t + (dur || 0.9));
    o.connect(g).connect(this.ctx.destination);
    o.start(t); o.stop(t + (dur || 0.9) + 0.05);
  }

  step() { this.pluck(SCALE[Math.floor(Math.random() * 3)], 0, 0.5, 0.08); }
  pickUp() { this.pluck(SCALE[2], 0, 0.5, 0.12); this.pluck(SCALE[4], 0.08, 0.6, 0.12); }
  wax() { this.pluck(SCALE[1], 0, 0.4, 0.1); this.pluck(SCALE[2], 0.1, 0.4, 0.1); this.pluck(SCALE[3], 0.2, 0.7, 0.1); }
  dip() {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const buf = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.5, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) * 0.25;
    const src = this.ctx.createBufferSource(); src.buffer = buf;
    const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
    src.connect(f).connect(this.ctx.destination); src.start(t);
    this.pluck(SCALE[0], 0.3, 1.0, 0.1);
  }
  meow() {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator(); const g = this.ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(620, t);
    o.frequency.linearRampToValueAtTime(880, t + 0.15);
    o.frequency.linearRampToValueAtTime(520, t + 0.45);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.1, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
    o.connect(g).connect(this.ctx.destination);
    o.start(t); o.stop(t + 0.55);
  }
  gong() {
    if (!this.ctx || this.muted) return;
    this.pluck(196, 0, 2.2, 0.16); this.pluck(294, 0.05, 2.0, 0.1); this.pluck(392, 0.12, 1.6, 0.08);
  }

  startRadio() {
    if (this.radioTimer) return;
    let i = 0;
    const tune = [0, 2, 4, 3, 2, 0, 1, 2];
    this.radioTimer = setInterval(() => {
      if (this.muted) return;
      this.pluck(SCALE[tune[i % tune.length]], 0, 1.1, 0.06);
      i++;
    }, 620);
  }

  stopRadio() {
    if (this.radioTimer) { clearInterval(this.radioTimer); this.radioTimer = null; }
  }
}
