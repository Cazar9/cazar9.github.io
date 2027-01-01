import type { RadioStationId } from "@/data/portfolio";

export type SfxType =
  | "select"
  | "vcr_insert"
  | "vcr_eject"
  | "radio_click"
  | "neon_buzz"
  | "drawer"
  | "keycard"
  | "rattle"
  | "flip"
  | "match"
  | "vector";

/**
 * Zero-dependency Web Audio 1986 Synthwave Radio & VCR SFX Engine.
 * Stations: Wave 103 (arpeggio), Flash FM (upbeat pulse), Emotion 98.3 (warm pads).
 */
class ViceAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private seqTimer: number | null = null;
  private step = 0;
  private currentStation: RadioStationId = "off";

  private readonly waveNotes = [
    220, 261.63, 329.63, 392.0, 329.63, 261.63, 196.0, 246.94,
    293.66, 392.0, 293.66, 246.94, 174.61, 220, 261.63, 349.23,
  ];
  private readonly flashBass = [
    110, 110, 110, 110, 130.81, 130.81, 146.83, 146.83,
    98.0, 98.0, 98.0, 98.0, 123.47, 123.47, 130.81, 110,
  ];
  private readonly flashLead = [
    440, 0, 523.25, 0, 659.25, 0, 587.33, 523.25,
    392, 0, 493.88, 0, 523.25, 493.88, 440, 0,
  ];
  private readonly emotionChords = [
    [220, 261.63, 329.63, 392.0], // Am7
    [174.61, 220, 261.63, 329.63], // Fmaj7
    [196.0, 246.94, 293.66, 392.0], // G6
    [164.81, 196.0, 246.94, 293.66], // Em7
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
      this.masterGain.gain.value = 0.24;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public getStation(): RadioStationId {
    return this.currentStation;
  }

  public stopRadio(): void {
    this.currentStation = "off";
    if (this.seqTimer !== null) {
      window.clearInterval(this.seqTimer);
      this.seqTimer = null;
    }
  }

  public setStation(station: RadioStationId): void {
    this.stopRadio();
    if (station === "off") return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.currentStation = station;
    this.step = 0;

    if (station === "wave") {
      this.playWaveTick();
      this.seqTimer = window.setInterval(() => this.playWaveTick(), 240);
    } else if (station === "flash") {
      this.playFlashTick();
      this.seqTimer = window.setInterval(() => this.playFlashTick(), 205);
    } else if (station === "emotion") {
      this.playEmotionChord();
      this.seqTimer = window.setInterval(() => this.playEmotionChord(), 2800);
    }
  }

  private playWaveTick(): void {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || this.currentStation !== "wave") return;
    const now = ctx.currentTime;
    const freq = this.waveNotes[this.step % this.waveNotes.length];
    this.step += 1;

    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(freq, now);
    sub.type = "triangle";
    sub.frequency.setValueAtTime(freq * 0.5, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(340, now + 0.22);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.26);

    osc.connect(filter);
    sub.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    sub.start(now);
    osc.stop(now + 0.28);
    sub.stop(now + 0.28);
  }

  private playFlashTick(): void {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || this.currentStation !== "flash") return;
    const now = ctx.currentTime;
    const idx = this.step % this.flashBass.length;
    const bassFreq = this.flashBass[idx];
    const leadFreq = this.flashLead[idx];
    this.step += 1;

    // Punchy octave bass pulse
    const bass = ctx.createOscillator();
    const bassFilter = ctx.createBiquadFilter();
    const bassGain = ctx.createGain();
    bass.type = "sawtooth";
    bass.frequency.setValueAtTime(bassFreq, now);
    bassFilter.type = "lowpass";
    bassFilter.frequency.setValueAtTime(680, now);
    bassFilter.frequency.exponentialRampToValueAtTime(160, now + 0.17);
    bassGain.gain.setValueAtTime(0.12, now);
    bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    bass.connect(bassFilter);
    bassFilter.connect(bassGain);
    bassGain.connect(this.masterGain);
    bass.start(now);
    bass.stop(now + 0.19);

    if (leadFreq > 0) {
      const lead = ctx.createOscillator();
      const leadGain = ctx.createGain();
      lead.type = "triangle";
      lead.frequency.setValueAtTime(leadFreq, now);
      leadGain.gain.setValueAtTime(0.09, now);
      leadGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);
      lead.connect(leadGain);
      leadGain.connect(this.masterGain);
      lead.start(now);
      lead.stop(now + 0.24);
    }
  }

  private playEmotionChord(): void {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || this.currentStation !== "emotion") return;
    const now = ctx.currentTime;
    const chord = this.emotionChords[this.step % this.emotionChords.length];
    this.step += 1;

    chord.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = i === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((i - 1.5) * 4.5, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(920, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.065, now + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 2.65);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now);
      osc.stop(now + 2.75);
    });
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
        tone(420, 620, 0.09, 0.1, "triangle");
        break;
      case "vcr_insert":
        tone(110, 75, 0.14, 0.18, "square", 0);
        tone(190, 320, 0.2, 0.09, "triangle", 0.09);
        tone(440, 660, 0.16, 0.06, "sine", 0.18);
        break;
      case "vcr_eject":
        tone(340, 140, 0.16, 0.12, "triangle", 0);
        tone(95, 65, 0.12, 0.15, "square", 0.12);
        break;
      case "radio_click":
        tone(920, 260, 0.04, 0.12, "square", 0);
        tone(520, 780, 0.08, 0.06, "sine", 0.05);
        break;
      case "neon_buzz":
        tone(120, 120, 0.18, 0.08, "sawtooth", 0);
        tone(640, 880, 0.22, 0.05, "sine", 0.04);
        break;
      case "drawer":
        tone(150, 95, 0.16, 0.12, "triangle", 0);
        break;
      case "keycard":
        tone(660, 880, 0.12, 0.1, "sine", 0);
        tone(990, 1320, 0.18, 0.09, "sine", 0.08);
        break;
      case "rattle":
        tone(120, 85, 0.06, 0.11, "square", 0);
        tone(105, 80, 0.06, 0.09, "square", 0.08);
        break;
      case "flip":
        tone(480, 720, 0.08, 0.08, "triangle", 0);
        break;
      case "match":
        tone(523.25, 523.25, 0.11, 0.1, "sine", 0);
        tone(659.25, 659.25, 0.14, 0.1, "sine", 0.07);
        tone(783.99, 783.99, 0.22, 0.11, "sine", 0.14);
        break;
      case "vector":
        tone(220, 440, 0.28, 0.08, "sine", 0);
        tone(440, 880, 0.32, 0.06, "triangle", 0.06);
        break;
    }
  }
}

export const viceAudio = new ViceAudioEngine();
