// Cheesy game-show audio synthesized live with the Web Audio API.
// No audio files, no external services.

const ROOTS = [48, 53, 55, 53]; // C3 F3 G3 F3 - one chord per bar
const LEAD_PATTERN = [0, 4, 7, 12, 7, 4, 7, 4]; // per 8th note, relative to root + 12
const TEMPO = 150; // BPM
const STEP_DUR = 60 / TEMPO / 4; // 16th note seconds
const STEPS_PER_BAR = 16;
const LOOP_STEPS = 64;

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private musicTimer: number | null = null;
  private nextStepTime = 0;
  private step = 0;
  private lastBlip = 0;
  private muted = false;

  // Must be called from a user gesture (click) to satisfy autoplay policies.
  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return;
    }
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 1;
    this.master.connect(this.ctx.destination);
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.1;
    this.musicGain.connect(this.master);
    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.45;
    this.sfxGain.connect(this.master);
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 1, this.ctx.currentTime, 0.02);
    }
  }

  private tone(
    freq: number,
    time: number,
    dur: number,
    type: OscillatorType,
    gain: number,
    dest: AudioNode,
    glideTo?: number,
  ) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(1, freq), time);
    if (glideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(1, glideTo), time + dur);
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(gain, time + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    osc.connect(g);
    g.connect(dest);
    osc.start(time);
    osc.stop(time + dur + 0.05);
  }

  private sfxTime(): number {
    if (!this.ctx) return 0;
    return this.ctx.currentTime + 0.01;
  }

  private ready(): boolean {
    return this.ctx !== null && !this.muted;
  }

  // --- Background music: bouncy 4-bar game-show boogie ---

  startMusic() {
    this.init();
    if (!this.ctx || this.musicTimer !== null) return;
    this.nextStepTime = this.ctx.currentTime + 0.05;
    this.step = 0;
    this.musicTimer = window.setInterval(() => {
      if (!this.ctx) return;
      while (this.nextStepTime < this.ctx.currentTime + 0.3) {
        this.scheduleStep(this.step, this.nextStepTime);
        this.nextStepTime += STEP_DUR;
        this.step = (this.step + 1) % LOOP_STEPS;
      }
    }, 100);
  }

  stopMusic() {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  private scheduleStep(step: number, time: number) {
    if (!this.musicGain) return;
    const bar = Math.floor(step / STEPS_PER_BAR) % ROOTS.length;
    const stepInBar = step % STEPS_PER_BAR;
    const root = ROOTS[bar];

    // Walking bass on every 8th note
    if (stepInBar % 2 === 0) {
      const bassNote = stepInBar === 6 ? root + 7 : root;
      this.tone(midiToFreq(bassNote - 12), time, STEP_DUR * 1.8, 'triangle', 0.9, this.musicGain);
    }
    // Cheesy arpeggio lead
    if (stepInBar % 2 === 0) {
      const lead = LEAD_PATTERN[(stepInBar / 2) % LEAD_PATTERN.length];
      this.tone(midiToFreq(root + 12 + lead), time, STEP_DUR * 1.4, 'square', 0.35, this.musicGain);
    }
    // Off-beat "cha-cha" blip for that tacky lounge feel
    if (stepInBar % 4 === 2) {
      this.tone(2400, time, 0.03, 'square', 0.08, this.musicGain);
    }
  }

  // --- Sound effects ---

  playBoing() {
    if (!this.ready()) return;
    const t = this.sfxTime();
    this.tone(420, t, 0.28, 'triangle', 0.8, this.sfxGain!, 110);
  }

  playCorrect() {
    if (!this.ready()) return;
    const t = this.sfxTime();
    [523, 659, 784, 1047].forEach((f, i) => {
      this.tone(f, t + i * 0.09, 0.22, 'square', 0.7, this.sfxGain!);
    });
  }

  playWrong() {
    if (!this.ready()) return;
    const t = this.sfxTime();
    this.tone(300, t, 0.3, 'sawtooth', 0.6, this.sfxGain!, 150);
    this.tone(200, t + 0.28, 0.45, 'sawtooth', 0.6, this.sfxGain!, 90);
  }

  playBeep(freq = 660, dur = 0.12) {
    if (!this.ready()) return;
    this.tone(freq, this.sfxTime(), dur, 'square', 0.6, this.sfxGain!);
  }

  playBlip() {
    if (!this.ready()) return;
    const now = performance.now();
    if (now - this.lastBlip < 90) return;
    this.lastBlip = now;
    this.tone(1250, this.sfxTime(), 0.06, 'triangle', 0.4, this.sfxGain!);
  }

  playFanfare() {
    if (!this.ready()) return;
    const t = this.sfxTime();
    [523, 659, 784, 1047, 1319].forEach((f, i) => {
      this.tone(f, t + i * 0.13, i === 4 ? 0.7 : 0.25, 'square', 0.7, this.sfxGain!);
    });
    // Sparkle chord under the last note
    [1047, 1319, 1568].forEach((f) => {
      this.tone(f, t + 0.55, 0.6, 'triangle', 0.35, this.sfxGain!);
    });
  }
}

export const sound = new SoundEngine();
