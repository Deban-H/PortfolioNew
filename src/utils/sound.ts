// Gentle Web Audio API sound effects for interactive map exploration and mini-games.

class SoundEngine {
  private ctx: AudioContext | null = null;
  public muted = false;

  private ensureContext(): AudioContext | null {
    if (this.muted) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainLevel = 0.04,
    slideTo?: number
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Ignore audio failures when browser autoplay blocks context
    }
  }

  playStep() {
    this.playTone(320, 0.05, 'triangle', 0.018, 260);
  }

  playSelect() {
    this.playTone(520, 0.08, 'sine', 0.03, 660);
  }

  playCollectSeal() {
    this.playTone(523.25, 0.12, 'triangle', 0.045);
    setTimeout(() => this.playTone(659.25, 0.14, 'triangle', 0.045), 75);
    setTimeout(() => this.playTone(783.99, 0.22, 'sine', 0.05), 150);
  }

  playLaser() {
    this.playTone(680, 0.09, 'sawtooth', 0.025, 220);
  }

  playHit() {
    this.playTone(170, 0.14, 'square', 0.035, 75);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 0.18, 'triangle', 0.05), idx * 90);
    });
  }
}

export const soundEngine = new SoundEngine();
