/**
 * Background music.
 *
 * - If a file URL is supplied (and exists) it is played on loop.
 * - Otherwise a soft ambient sound is generated live with the Web Audio API,
 *   so the invitation needs no audio files to work:
 *     "soft"   – airy bell notes over a warm pad (major pentatonic)
 *     "maqam"  – plucked notes over a drone in Maqam Hijaz, for a gentle
 *                Islamic / Middle-Eastern feel
 */

export type Mood = "soft" | "maqam";

export interface MusicController {
  play(): void;
  pause(): void;
  dispose(): void;
}

const MASTER_LEVEL = 0.5;

const midiToHz = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

const MOODS: Record<
  Mood,
  { root: number; scale: number[]; pad: number[]; gap: [number, number]; delay: number }
> = {
  soft: {
    root: 62, // D4
    scale: [0, 2, 4, 7, 9, 12, 14, 16, 19],
    pad: [50, 57, 64, 66], // D3 A3 E4 F#4
    gap: [1.7, 3.6],
    delay: 0.62,
  },
  maqam: {
    root: 62, // D4, Hijaz: D Eb F# G A Bb C
    scale: [0, 1, 4, 5, 7, 8, 10, 12, 13, 16, 17],
    pad: [38, 45, 50], // D2 A2 D3 drone
    gap: [0.9, 2.6],
    delay: 0.46,
  },
};

type AudioCtor = typeof AudioContext;

function makeImpulse(ctx: AudioContext, seconds: number, decay: number): AudioBuffer {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const buffer = ctx.createBuffer(2, length, rate);
  for (let c = 0; c < 2; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
    }
  }
  return buffer;
}

class SynthPlayer implements MusicController {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private input: GainNode | null = null;
  private timer: number | undefined;
  private suspendTimer: number | undefined;
  private playing = false;
  private step = 3;
  private sources: AudioScheduledSourceNode[] = [];

  constructor(private mood: Mood) {}

  private build(): void {
    const w = window as unknown as { webkitAudioContext?: AudioCtor };
    const Ctor: AudioCtor | undefined = window.AudioContext ?? w.webkitAudioContext;
    if (!Ctor) return;
    const ctx = new Ctor();
    const cfg = MOODS[this.mood];

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const input = ctx.createGain();
    input.connect(master);

    // Reverb
    const reverb = ctx.createConvolver();
    reverb.buffer = makeImpulse(ctx, 3.8, 2.4);
    const reverbWet = ctx.createGain();
    reverbWet.gain.value = 0.6;
    input.connect(reverb);
    reverb.connect(reverbWet);
    reverbWet.connect(master);

    // Soft echo
    const delay = ctx.createDelay(1.5);
    delay.delayTime.value = cfg.delay;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.34;
    const echoTone = ctx.createBiquadFilter();
    echoTone.type = "lowpass";
    echoTone.frequency.value = 2200;
    const echoWet = ctx.createGain();
    echoWet.gain.value = 0.32;
    input.connect(delay);
    delay.connect(echoTone);
    echoTone.connect(feedback);
    feedback.connect(delay);
    echoTone.connect(echoWet);
    echoWet.connect(master);
    echoWet.connect(reverb);

    // Pad / drone
    const padTone = ctx.createBiquadFilter();
    padTone.type = "lowpass";
    padTone.frequency.value = this.mood === "maqam" ? 520 : 900;
    const padGain = ctx.createGain();
    padGain.gain.value = this.mood === "maqam" ? 0.05 : 0.04;
    padTone.connect(padGain);
    padGain.connect(input);

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoDepth = ctx.createGain();
    lfoDepth.gain.value = 0.016;
    lfo.connect(lfoDepth);
    lfoDepth.connect(padGain.gain);
    lfo.start();
    this.sources.push(lfo);

    cfg.pad.forEach((note, i) => {
      for (const [type, detune] of [
        ["sine", 0],
        ["triangle", i % 2 ? 7 : -7],
      ] as const) {
        const osc = ctx.createOscillator();
        osc.type = type;
        osc.frequency.value = midiToHz(note);
        osc.detune.value = detune;
        osc.connect(padTone);
        osc.start();
        this.sources.push(osc);
      }
    });

    this.ctx = ctx;
    this.master = master;
    this.input = input;
  }

  private pluck(freq: number, when: number, velocity: number): void {
    const ctx = this.ctx;
    const input = this.input;
    if (!ctx || !input) return;
    const dur = this.mood === "maqam" ? 2.6 : 3.4;

    const body = ctx.createOscillator();
    body.type = "triangle";
    body.frequency.value = freq;
    const partial = ctx.createOscillator();
    partial.type = "sine";
    partial.frequency.value = freq * 2.003;
    const partialGain = ctx.createGain();
    partialGain.gain.value = this.mood === "maqam" ? 0.15 : 0.3;

    const tone = ctx.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.setValueAtTime(this.mood === "maqam" ? 3200 : 5200, when);
    tone.frequency.exponentialRampToValueAtTime(700, when + 0.6);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, when);
    env.gain.exponentialRampToValueAtTime(velocity, when + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, when + dur);

    body.connect(tone);
    partial.connect(partialGain);
    partialGain.connect(tone);
    tone.connect(env);
    env.connect(input);

    body.start(when);
    partial.start(when);
    body.stop(when + dur + 0.1);
    partial.stop(when + dur + 0.1);
  }

  private tick = (): void => {
    if (!this.playing || !this.ctx) return;
    const cfg = MOODS[this.mood];
    const last = cfg.scale.length - 1;

    // A gentle random walk along the scale, drifting back toward the root.
    const move = [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)];
    const pull = this.step > last * 0.6 ? -1 : 0;
    this.step = Math.max(0, Math.min(last, this.step + move + pull));

    const freq = midiToHz(cfg.root + cfg.scale[this.step]);
    const velocity = 0.07 + Math.random() * 0.06;
    const now = this.ctx.currentTime + 0.05;
    this.pluck(freq, now, velocity);
    if (Math.random() < 0.18) this.pluck(freq * 2, now + 0.16, velocity * 0.5);

    const [lo, hi] = cfg.gap;
    this.timer = window.setTimeout(this.tick, (lo + Math.random() * (hi - lo)) * 1000);
  };

  play(): void {
    if (this.playing) {
      // Already going — but a repeat call from a fresh gesture can still unlock a
      // context the browser kept suspended (iOS / some Android WebViews).
      if (this.ctx && this.ctx.state === "suspended") void this.ctx.resume();
      return;
    }
    if (!this.ctx) this.build();
    const ctx = this.ctx;
    const master = this.master;
    if (!ctx || !master) return;
    this.playing = true;
    window.clearTimeout(this.suspendTimer);
    void ctx.resume();
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(MASTER_LEVEL, t + 3);
    window.clearTimeout(this.timer);
    this.timer = window.setTimeout(this.tick, 700);
  }

  pause(): void {
    if (!this.playing) return;
    this.playing = false;
    window.clearTimeout(this.timer);
    const ctx = this.ctx;
    const master = this.master;
    if (!ctx || !master) return;
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(0, t + 1.2);
    this.suspendTimer = window.setTimeout(() => {
      if (!this.playing) void ctx.suspend();
    }, 1400);
  }

  dispose(): void {
    this.playing = false;
    window.clearTimeout(this.timer);
    window.clearTimeout(this.suspendTimer);
    for (const s of this.sources) {
      try {
        s.stop();
      } catch {
        /* already stopped */
      }
    }
    this.sources = [];
    void this.ctx?.close();
    this.ctx = null;
    this.master = null;
    this.input = null;
  }
}

class FilePlayer implements MusicController {
  private audio: HTMLAudioElement;
  private fade: number | undefined;

  constructor(src: string) {
    this.audio = new Audio(src);
    this.audio.loop = true;
    this.audio.volume = 0;
  }

  private fadeTo(target: number, ms: number, done?: () => void): void {
    window.clearInterval(this.fade);
    const from = this.audio.volume;
    const start = performance.now();
    this.fade = window.setInterval(() => {
      const k = Math.min(1, (performance.now() - start) / ms);
      this.audio.volume = from + (target - from) * k;
      if (k >= 1) {
        window.clearInterval(this.fade);
        done?.();
      }
    }, 50);
  }

  play(): void {
    void this.audio.play().catch(() => {});
    this.fadeTo(0.5, 2500);
  }

  pause(): void {
    this.fadeTo(0, 900, () => this.audio.pause());
  }

  dispose(): void {
    window.clearInterval(this.fade);
    this.audio.pause();
    this.audio.src = "";
  }
}

/**
 * Creates a controller. When `src` is set, we check (before the first tap, so
 * playback can start inside the user's gesture) whether the file exists and
 * fall back to the generated sound if it doesn't.
 */
export function createMusic(opts: { src?: string; mood: Mood }): MusicController {
  const synth = new SynthPlayer(opts.mood);
  let file: FilePlayer | null = null;
  let active: MusicController = synth;
  let disposed = false;

  if (opts.src) {
    const src = opts.src;
    fetch(src, { method: "HEAD" })
      .then((res) => {
        if (disposed || !res.ok) return;
        const type = res.headers.get("content-type") ?? "";
        if (type.startsWith("audio") || type.includes("octet-stream") || type.includes("mpeg")) {
          file = new FilePlayer(src);
          active = file;
        }
      })
      .catch(() => {});
  }

  // Audio is decoration. Phone browsers and in-app web views differ a lot in what
  // they support, so a failure here must never get in the way of the invitation.
  const safe = (fn: () => void) => () => {
    try {
      fn();
    } catch (err) {
      console.warn("Background music unavailable:", err);
    }
  };

  return {
    play: safe(() => active.play()),
    pause: safe(() => active.pause()),
    dispose: safe(() => {
      disposed = true;
      synth.dispose();
      file?.dispose();
    }),
  };
}
