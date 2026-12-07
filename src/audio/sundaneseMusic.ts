// Procedural Sundanese Pelog Degung (Kacapi-Suling & Goong) Web Audio Synthesizer
// Zero external MP3 dependencies — 100% deterministic browser synthesis.

// Pelog Degung scale frequencies in Hz (Da - Mi - Na - Ti - La: D, Eb, G, A, Bb)
const KACAPI_SCALE = [
  146.83, // D3 (Da)
  155.56, // Eb3 (Mi)
  196.0,  // G3 (Na)
  220.0,  // A3 (Ti)
  233.08, // Bb3 (La)
  293.66, // D4 (Da)
  311.13, // Eb4 (Mi)
  392.0,  // G4 (Na)
  440.0,  // A4 (Ti)
  466.16, // Bb4 (La)
  587.33, // D5 (Da)
];

const SULING_PHRASES: number[][] = [
  [587.33, 466.16, 440.0, 392.0, 311.13, 293.66],
  [392.0, 440.0, 466.16, 587.33, 622.25, 587.33],
  [466.16, 440.0, 392.0, 440.0, 311.13, 293.66],
];

const KACAPI_PATTERN = [5, 7, 8, 5, 9, 7, 6, 5, 4, 5, 7, 8, 9, 8, 7, 5];

export class SundaneseDegungEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private feedbackGain: GainNode | null = null;
  private timerId: number | null = null;
  private stepIndex = 0;
  private phraseIndex = 0;
  private isPlaying = false;
  private volume = 0.42;

  public get playing(): boolean {
    return this.isPlaying;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      // Subtle warm hall delay for palace Pendopo acoustics
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.34;
      this.feedbackGain = this.ctx.createGain();
      this.feedbackGain.gain.value = 0.28;

      const wetFilter = this.ctx.createBiquadFilter();
      wetFilter.type = 'lowpass';
      wetFilter.frequency.value = 1800;

      this.delayNode.connect(wetFilter);
      wetFilter.connect(this.feedbackGain);
      this.feedbackGain.connect(this.delayNode);
      wetFilter.connect(this.masterGain);

      this.masterGain.connect(this.ctx.destination);
    }

    return this.ctx;
  }

  public async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    if (this.isPlaying) return true;
    this.isPlaying = true;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(this.volume, now + 1.4);

    // Play an immediate gentle welcoming Kacapi arpeggio & Goong
    this.playGoong(now, 73.42);
    this.scheduleNextTick();
    return true;
  }

  public pause(): void {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    }
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    return this.start();
  }

  public dispose(): void {
    this.pause();
    if (this.ctx) {
      void this.ctx.close().catch(() => undefined);
      this.ctx = null;
    }
  }

  private scheduleNextTick(): void {
    if (!this.isPlaying || !this.ctx) return;

    const now = this.ctx.currentTime;
    const scaleIdx = KACAPI_PATTERN[this.stepIndex % KACAPI_PATTERN.length];
    const freq = KACAPI_SCALE[scaleIdx] ?? 293.66;

    // Gentle Kacapi pluck
    this.playKacapi(now, freq, this.stepIndex % 2 === 0 ? 0.2 : 0.14);

    // Every 4th beat, add low Kacapi indung bass note
    if (this.stepIndex % 4 === 0) {
      const bassIdx = (scaleIdx - 5 + KACAPI_SCALE.length) % 5;
      this.playKacapi(now + 0.03, KACAPI_SCALE[bassIdx], 0.24);
    }

    // Every 16th beat, strike warm bronze Goong
    if (this.stepIndex % 16 === 0) {
      this.playGoong(now, 73.42);
    }

    // Suling Sunda bamboo flute lyrical ornament every 3 steps
    if (this.stepIndex % 3 === 1) {
      const phrase = SULING_PHRASES[this.phraseIndex % SULING_PHRASES.length];
      const noteIdx = Math.floor(this.stepIndex / 3) % phrase.length;
      const sulingFreq = phrase[noteIdx];
      this.playSuling(now + 0.05, sulingFreq, 1.15);
      if (noteIdx === phrase.length - 1) {
        this.phraseIndex += 1;
      }
    }

    this.stepIndex += 1;
    const stepDurationMs = 520;
    this.timerId = window.setTimeout(() => this.scheduleNextTick(), stepDurationMs);
  }

  private playKacapi(time: number, freq: number, gainLevel: number): void {
    if (!this.ctx || !this.masterGain || !this.delayNode) return;

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);
    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, time);
    filter.frequency.exponentialRampToValueAtTime(520, time + 1.6);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.28, time);
    harmonicGain.gain.exponentialRampToValueAtTime(0.01, time + 0.6);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(gainLevel, time + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 2.2);

    osc.connect(filter);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    env.connect(this.delayNode);

    osc.start(time);
    harmonic.start(time);
    osc.stop(time + 2.3);
    harmonic.stop(time + 2.3);
  }

  private playSuling(time: number, freq: number, duration: number): void {
    if (!this.ctx || !this.masterGain || !this.delayNode) return;

    const osc = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    // Subtle Sundanese grace slide into pitch
    osc.frequency.setValueAtTime(freq * 0.965, time);
    osc.frequency.exponentialRampToValueAtTime(freq, time + 0.14);

    // Gentle bamboo vibrato
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(4.8, time);
    lfoGain.gain.setValueAtTime(3.2, time);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(freq * 1.4, time);
    filter.Q.setValueAtTime(1.5, time);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.085, time + 0.25);
    env.gain.setValueAtTime(0.085, time + duration * 0.65);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    env.connect(this.delayNode);

    osc.start(time);
    lfo.start(time);
    osc.stop(time + duration + 0.05);
    lfo.stop(time + duration + 0.05);
  }

  private playGoong(time: number, freq: number): void {
    if (!this.ctx || !this.masterGain) return;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, time);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 1.5, time);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.25, time);
    subGain.gain.exponentialRampToValueAtTime(0.001, time + 1.4);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.22, time + 0.06);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 4.0);

    osc1.connect(env);
    osc2.connect(subGain);
    subGain.connect(env);
    env.connect(this.masterGain);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + 4.1);
    osc2.stop(time + 4.1);
  }
}
