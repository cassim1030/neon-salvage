// NEON SALVAGE — procedural sound. No audio files: every effect is a
// short WebAudio oscillator blip, so the game is silent on disk and still
// sounds alive in the browser. Created lazily on first user gesture,
// because browsers block audio until the player interacts.
export class SoundBank {
  constructor() {
    this.context = null;
    this.muted = false;
  }

  unlock() {
    if (!this.context) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) this.context = new AudioContext();
    }
    if (this.context && this.context.state === 'suspended') {
      this.context.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  blip(freqStart, freqEnd, durationMs, type, volume) {
    if (this.muted || !this.context) return;
    const now = this.context.currentTime;
    const osc = this.context.createOscillator();
    const gain = this.context.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(freqEnd, 1), now + durationMs / 1000);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationMs / 1000);
    osc.connect(gain);
    gain.connect(this.context.destination);
    osc.start(now);
    osc.stop(now + durationMs / 1000 + 0.02);
  }

  shoot() { this.blip(720, 240, 70, 'square', 0.05); }
  pickup(combo) { this.blip(520 + combo * 90, 1040 + combo * 90, 110, 'sine', 0.12); }
  daring() { this.blip(880, 1760, 140, 'triangle', 0.12); }
  hit() { this.blip(220, 40, 320, 'sawtooth', 0.16); }
  shatter() { this.blip(300, 60, 180, 'square', 0.1); }
  shield() { this.blip(440, 880, 200, 'sine', 0.12); }
  waveClear() {
    this.blip(523, 523, 90, 'triangle', 0.1);
    setTimeout(() => this.blip(659, 659, 90, 'triangle', 0.1), 90);
    setTimeout(() => this.blip(784, 784, 160, 'triangle', 0.1), 180);
  }
  gameOver() {
    this.blip(392, 392, 160, 'sawtooth', 0.12);
    setTimeout(() => this.blip(311, 311, 160, 'sawtooth', 0.12), 160);
    setTimeout(() => this.blip(233, 110, 420, 'sawtooth', 0.12), 320);
  }
}
