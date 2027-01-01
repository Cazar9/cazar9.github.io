export type CyberSfx =
  | "shard"
  | "scan"
  | "select"
  | "hex"
  | "breach"
  | "terminal"
  | "err"
  | "copy";

/**
 * Zero-dependency Web Audio synth engine creating a moody Night City ambient
 * drone with neon rain hiss plus crisp cyberdeck UI audio cues.
 */
class CyberAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private rainSource: AudioBufferSourceNode | null = null;
  private droneA: OscillatorNode | null = null;
  private droneB: OscillatorNode | null = null;
  private pulseTimer: number | null = null;
  private ambientActive = false;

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
      this.masterGain.gain.value = 0.24;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isAmbienceActive(): boolean {
    return this.ambientActive;
  }

  public startAmbience(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.ambientActive) return;
    this.ambientActive = true;

    // Soft filtered neon rain hiss
    const bufSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const rain = ctx.createBufferSource();
    rain.buffer = buffer;
    rain.loop = true;

    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = "bandpass";
    rainFilter.frequency.value = 1450;
    rainFilter.Q.value = 0.45;

    const rainGain = ctx.createGain();
    rainGain.gain.value = 0.065;

    rain.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(this.masterGain);
    rain.start();
    this.rainSource = rain;

    // Deep detuned Blade Runner / Night City sawtooth pad (low-passed)
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 210;

    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.001, ctx.currentTime);
    padGain.gain.linearRampToValueAtTime(0.11, ctx.currentTime + 1.6);

    const a = ctx.createOscillator();
    a.type = "sawtooth";
    a.frequency.value = 55; // A1

    const b = ctx.createOscillator();
    b.type = "sawtooth";
    b.frequency.value = 55.35; // Slight chorus detune

    a.connect(lp);
    b.connect(lp);
    lp.connect(padGain);
    padGain.connect(this.masterGain);
    a.start();
    b.start();

    this.droneA = a;
    this.droneB = b;

    // Distant synth ping every ~5s
    this.pulseTimer = window.setInterval(() => {
      if (!this.ambientActive || !this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const notes = [220, 261.63, 329.63, 196];
      const f = notes[Math.floor(Math.random() * notes.length)];
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.045, now + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 2.4);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 2.5);
    }, 4800);
  }

  public stopAmbience(): void {
    this.ambientActive = false;
    for (const node of [this.rainSource, this.droneA, this.droneB]) {
      if (!node) continue;
      try {
        node.stop();
      } catch {
        // Ignore
      }
      node.disconnect();
    }
    this.rainSource = null;
    this.droneA = null;
    this.droneB = null;
    if (this.pulseTimer !== null) {
      window.clearInterval(this.pulseTimer);
      this.pulseTimer = null;
    }
  }

  public playSfx(type: CyberSfx, muted: boolean): void {
    if (muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const beep = (
      f1: number,
      f2: number,
      dur: number,
      vol: number,
      wave: OscillatorType = "triangle",
      delay = 0
    ) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(f1, now + delay);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, f2), now + delay + dur);
      g.gain.setValueAtTime(vol, now + delay);
      g.gain.exponentialRampToValueAtTime(0.0008, now + delay + dur);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.02);
    };

    switch (type) {
      case "shard":
        beep(520, 980, 0.09, 0.11, "square", 0);
        beep(880, 1320, 0.12, 0.07, "sine", 0.03);
        break;
      case "scan":
        beep(180, 1240, 0.24, 0.1, "sawtooth", 0);
        beep(640, 960, 0.28, 0.06, "sine", 0.08);
        break;
      case "select":
        beep(680, 820, 0.055, 0.08, "triangle", 0);
        break;
      case "hex":
        beep(920, 1180, 0.06, 0.09, "square", 0);
        break;
      case "breach":
        beep(440, 440, 0.11, 0.12, "square", 0);
        beep(587.33, 587.33, 0.11, 0.12, "square", 0.09);
        beep(880, 1174.66, 0.26, 0.12, "triangle", 0.18);
        break;
      case "terminal":
        beep(320, 620, 0.07, 0.08, "triangle", 0);
        break;
      case "copy":
        beep(740, 1040, 0.07, 0.09, "sine", 0);
        beep(1040, 1380, 0.09, 0.08, "sine", 0.05);
        break;
      case "err":
        beep(190, 120, 0.16, 0.11, "sawtooth", 0);
        break;
    }
  }
}

export const cyberAudio = new CyberAudioEngine();
