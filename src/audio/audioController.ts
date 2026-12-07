import { SundaneseDegungEngine } from './sundaneseMusic';
import { WEDDING_CONFIG } from '../config/weddingConfig';

export interface AudioStatusSnapshot {
  playing: boolean;
  muted: boolean;
  mode: 'mp3' | 'degung' | 'idle';
  errorMessage: string | null;
}

/**
 * Unified HTML5 <audio> controller targeting assets/audio/backsound.mp3
 * with graceful fallback to procedural Sundanese Degung audio if no MP3 file
 * has been placed at public/assets/audio/backsound.mp3 yet.
 */
export class WeddingAudioController {
  private audioEl: HTMLAudioElement | null = null;
  private degungFallback: SundaneseDegungEngine | null = null;
  private mode: 'mp3' | 'degung' | 'idle' = 'idle';
  private playing = false;
  private muted = false;
  private errorMessage: string | null = null;
  private customSrc: string = WEDDING_CONFIG.audio.src;

  public setCustomAudioSrc(src?: string): void {
    const trimmed = src?.trim();
    this.customSrc = trimmed && trimmed.length > 0 ? trimmed : WEDDING_CONFIG.audio.src;
  }

  public getSnapshot(): AudioStatusSnapshot {
    return {
      playing: this.playing,
      muted: this.muted,
      mode: this.mode,
      errorMessage: this.errorMessage,
    };
  }

  public attachElement(el: HTMLAudioElement | null): void {
    this.audioEl = el;
    if (el) {
      el.loop = true;
      el.preload = 'none';
      el.volume = 0.55;
      el.muted = this.muted;
    }
  }

  public async startAfterInteraction(): Promise<AudioStatusSnapshot> {
    this.errorMessage = null;

    // 1. Try user-supplied HTML5 audio element first (public/assets/audio/backsound.mp3 or Firestore URL)
    if (this.audioEl) {
      try {
        if (!this.audioEl.src.endsWith(this.customSrc) && this.audioEl.src !== this.customSrc) {
          this.audioEl.src = this.customSrc;
        }
        await this.audioEl.play();
        this.mode = 'mp3';
        this.playing = true;
        return this.getSnapshot();
      } catch {
        // Fallback smoothly if MP3 is missing or unsupported
      }
    }

    // 2. Fallback to procedural Sundanese Kacapi-Suling Degung synthesizer
    if (!this.degungFallback) {
      this.degungFallback = new SundaneseDegungEngine();
    }
    const ok = await this.degungFallback.start();
    if (ok) {
      this.mode = 'degung';
      this.playing = true;
      this.muted = false;
      this.errorMessage = null;
    } else {
      this.playing = false;
      this.errorMessage = 'Audio belum dapat diputar otomatis di peramban ini.';
    }
    return this.getSnapshot();
  }

  public async toggleMuteOrPlay(): Promise<AudioStatusSnapshot> {
    if (this.mode === 'idle') {
      return this.startAfterInteraction();
    }

    if (this.mode === 'mp3' && this.audioEl) {
      if (this.playing && !this.muted) {
        this.audioEl.muted = true;
        this.muted = true;
      } else {
        this.audioEl.muted = false;
        this.muted = false;
        if (this.audioEl.paused) {
          await this.audioEl.play().catch(() => undefined);
        }
        this.playing = !this.audioEl.paused;
      }
      return this.getSnapshot();
    }

    if (this.mode === 'degung' && this.degungFallback) {
      if (this.playing && !this.muted) {
        this.degungFallback.pause();
        this.muted = true;
        this.playing = false;
      } else {
        const started = await this.degungFallback.start();
        this.muted = !started;
        this.playing = started;
      }
      return this.getSnapshot();
    }

    return this.getSnapshot();
  }

  public dispose(): void {
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.src = '';
      this.audioEl = null;
    }
    if (this.degungFallback) {
      this.degungFallback.dispose();
      this.degungFallback = null;
    }
    this.mode = 'idle';
    this.playing = false;
  }
}
