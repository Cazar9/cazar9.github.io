export type SfxType =
  | "select"
  | "close"
  | "sparkle"
  | "stoke"
  | "unlock"
  | "match"
  | "rattle"
  | "steel"
  | "astral"
  | "parchment"
  | "flip";

/**
 * Zero-dependency Web Audio engine producing a soft crackling campfire,
 * warm D-Dorian pad drone, gentle plucked lute notes, and tactile UI cues.
 */
class CampAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private padOscA: OscillatorNode | null = null;
  private padOscB: OscillatorNode | null = null;
  private padGain: GainNode | null = null;
  private crackleTimer: number | null = null;
  private luteTimer: number | null = null;
  private ambientPlaying = false;
  private noteIndex = 0;

  // Reflective D Dorian pentatonic frequencies (calm Bonfire of Dreams mood)
  private readonly melody = [
    293.66, // D4
    349.23, // F4
    392.0, // G4
    440.0, // A4
    523.25, // C5
    440.0, // A4
    392.0, // G4
    329.63, // E4
    293.66, // D4
    261.63, // C4
    220.0, // A3
    293.66, // D4
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.28;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isAmbienceActive(): boolean {
    return this.ambientPlaying;
  }

  public startAmbience(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.ambientPlaying) return;
    this.ambientPlaying = true;

    // Gentle filtered fire bed (warm brown-ish noise)
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.03 * white) / 1.03;
      lastOut = data[i];
      data[i] *= 2.2;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.value = 280;
    bandpass.Q.value = 0.7;

    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.14;

    noise.connect(bandpass);
    bandpass.connect(noiseGain);
    noiseGain.connect(this.masterGain);
    noise.start();
    this.noiseSource = noise;

    // Subtle warm D-fifth pad drone underneath the lute
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = "lowpass";
    padFilter.frequency.value = 240;

    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.001, ctx.currentTime);
    padGain.gain.linearRampToValueAtTime(0.055, ctx.currentTime + 1.8);

    const oscA = ctx.createOscillator();
    oscA.type = "triangle";
    oscA.frequency.value = 146.83; // D3

    const oscB = ctx.createOscillator();
    oscB.type = "sine";
    oscB.frequency.value = 220.0; // A3

    oscA.connect(padFilter);
    oscB.connect(padFilter);
    padFilter.connect(padGain);
    padGain.connect(this.masterGain);
    oscA.start();
    oscB.start();

    this.padOscA = oscA;
    this.padOscB = oscB;
    this.padGain = padGain;

    // Occasional soft wood crackle pops
    this.crackleTimer = window.setInterval(() => {
      if (!this.ambientPlaying || Math.random() > 0.45) return;
      this.playCracklePop();
    }, 480);

    // Slow plucked lute arpeggio
    this.playLuteNote();
    this.luteTimer = window.setInterval(() => {
      if (!this.ambientPlaying) return;
      this.playLuteNote();
    }, 2400);
  }

  public stopAmbience(): void {
    this.ambientPlaying = false;
    if (this.noiseSource) {
      try {
        this.noiseSource.stop();
      } catch {
        // Ignore if already stopped
      }
      this.noiseSource.disconnect();
      this.noiseSource = null;
    }
    if (this.padOscA) {
      try {
        this.padOscA.stop();
      } catch {
        // Ignore
      }
      this.padOscA.disconnect();
      this.padOscA = null;
    }
    if (this.padOscB) {
      try {
        this.padOscB.stop();
      } catch {
        // Ignore
      }
      this.padOscB.disconnect();
      this.padOscB = null;
    }
    if (this.padGain) {
      this.padGain.disconnect();
      this.padGain = null;
    }
    if (this.crackleTimer !== null) {
      window.clearInterval(this.crackleTimer);
      this.crackleTimer = null;
    }
    if (this.luteTimer !== null) {
      window.clearInterval(this.luteTimer);
      this.luteTimer = null;
    }
  }

  private playCracklePop(): void {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(900 + Math.random() * 1100, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.028);

    gain.gain.setValueAtTime(0.03 + Math.random() * 0.025, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.03);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.035);
  }

  private playLuteNote(): void {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const freq = this.melody[this.noteIndex % this.melody.length];
    this.noteIndex += 1;

    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = "sine";
    harmonic.frequency.setValueAtTime(freq * 2, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(360, now + 2.0);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 2.1);

    osc.connect(filter);
    harmonic.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 2.15);
    harmonic.stop(now + 2.15);
  }

  public playSfx(type: SfxType, muted: boolean): void {
    if (muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const tone = (
      freqStart: number,
      freqEnd: number,
      duration: number,
      volume: number,
      wave: OscillatorType = "triangle",
      delay = 0
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freqStart, now + delay);
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(40, freqEnd),
        now + delay + duration
      );
      gain.gain.setValueAtTime(volume, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + delay + duration);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + delay);
      osc.stop(now + delay + duration + 0.02);
    };

    switch (type) {
      case "select":
        tone(280, 420, 0.12, 0.14, "triangle");
        tone(560, 620, 0.09, 0.07, "sine", 0.03);
        break;
      case "close":
        tone(340, 190, 0.14, 0.12, "triangle");
        break;
      case "sparkle":
        tone(740, 980, 0.18, 0.1, "sine", 0);
        tone(1108, 1320, 0.22, 0.08, "sine", 0.07);
        tone(1480, 1760, 0.28, 0.06, "sine", 0.14);
        break;
      case "stoke":
        tone(140, 290, 0.22, 0.18, "sawtooth");
        tone(260, 520, 0.26, 0.08, "triangle", 0.05);
        break;
      case "unlock":
        tone(330, 330, 0.12, 0.12, "triangle", 0);
        tone(440, 440, 0.14, 0.12, "triangle", 0.1);
        tone(659, 659, 0.28, 0.14, "sine", 0.2);
        break;
      case "match":
        tone(523, 523, 0.12, 0.11, "sine", 0);
        tone(659, 659, 0.2, 0.12, "sine", 0.08);
        break;
      case "rattle":
        tone(120, 90, 0.07, 0.12, "square", 0);
        tone(110, 85, 0.07, 0.1, "square", 0.09);
        break;
      case "steel":
        tone(420, 620, 0.34, 0.07, "sine", 0);
        tone(840, 1280, 0.42, 0.05, "triangle", 0.02);
        tone(210, 140, 0.24, 0.09, "sawtooth", 0);
        break;
      case "astral":
        tone(293.66, 440, 0.46, 0.09, "sine", 0);
        tone(440, 659.25, 0.52, 0.07, "sine", 0.06);
        tone(587.33, 880, 0.58, 0.06, "triangle", 0.12);
        break;
      case "parchment": {
        const bufferLen = Math.floor(ctx.sampleRate * 0.14);
        const buf = ctx.createBuffer(1, bufferLen, ctx.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < bufferLen; i++) {
          ch[i] = (Math.random() * 2 - 1) * (1 - i / bufferLen);
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const hp = ctx.createBiquadFilter();
        hp.type = "bandpass";
        hp.frequency.value = 1800;
        hp.Q.value = 1.2;
        const g = ctx.createGain();
        g.gain.value = 0.09;
        src.connect(hp);
        hp.connect(g);
        g.connect(this.masterGain);
        src.start(now);
        break;
      }
      case "flip":
        tone(460, 620, 0.08, 0.09, "triangle", 0);
        break;
    }
  }
}

export const campAudio = new CampAudioEngine();
