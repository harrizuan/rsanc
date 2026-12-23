/**
 * Every beat on the site is synthesised here: no samples and no audio files,
 * so there is nothing to license. Patterns are two bars of sixteenths,
 * "x" a hit, "o" a softer one. A product points at a beat by its handle.
 */

export type Beat = {
  bpm: number;
  /** 0 is straight, 0.3 is a heavy MPC swing. */
  swing: number;
  kick: string;
  snare: string;
  hat: string;
  /** One MIDI note per sixteenth, 0 for a rest. */
  bass: number[];
  bassStyle: "sub" | "808";
  /** One chord per bar, held as stabs on the steps in `stab`. */
  chords: number[][];
  stab: string;
  keys: "rhodes" | "bell";
};

const bass = (notes: Record<number, number>) => Array.from({ length: 32 }, (_, i) => notes[i] ?? 0);

export const BEATS: Record<string, Beat> = {
  // Head-nod boom bap
  "r-sanc-trucker-cap-ss1-black": {
    bpm: 90,
    swing: 0.24,
    kick: "x......x..x.....x..x...x..x.....",
    snare: "....x.......x..o....x.......x...",
    hat: "x.o.x.o.x.o.x.o.x.o.x.o.x.oox.o.",
    bass: bass({ 0: 33, 7: 33, 10: 36, 14: 31, 16: 29, 19: 29, 23: 31, 26: 32 }),
    bassStyle: "sub",
    chords: [[57, 60, 64, 67], [53, 57, 60, 64]],
    stab: "x.....x.........x.....x...x.....",
    keys: "rhodes",
  },
  // Slow and dusty
  "r-sanc-trucker-cap-ss1-white": {
    bpm: 80,
    swing: 0.3,
    kick: "x.....x...x.....x.......x.x.....",
    snare: "....x.......x.......x.......x..o",
    hat: "x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.",
    bass: bass({ 0: 38, 6: 38, 10: 45, 16: 43, 22: 36, 26: 43, 30: 40 }),
    bassStyle: "sub",
    chords: [[62, 65, 69, 72, 76], [59, 65, 67, 74]],
    stab: "x..x............x..x......x.....",
    keys: "rhodes",
  },
  // Dark half-time trap
  "r-sanc-tshirt-ss1-black": {
    bpm: 140,
    swing: 0,
    kick: "x.....x...x.....x..x......x.....",
    snare: "........x...............x.......",
    hat: "x.x.x.x.x.xxx.x.x.x.x.xxx.x.xxxx",
    bass: bass({ 0: 29, 6: 29, 10: 32, 16: 27, 19: 27, 26: 28 }),
    bassStyle: "808",
    chords: [[65, 68, 72], [63, 68, 71]],
    stab: "x.....x.....x...x.....x.....x...",
    keys: "bell",
  },
  // Up-tempo bounce
  "r-sanc-tshirt-ss1-white": {
    bpm: 102,
    swing: 0.12,
    kick: "x..x..x...x.x...x..x..x...x..x..",
    snare: "....x.......x.......x.......x.xo",
    hat: "xoxxxoxxxoxxxoxxxoxxxoxxxoxxxoxx",
    bass: bass({ 0: 31, 3: 31, 6: 34, 10: 36, 12: 38, 16: 27, 19: 27, 22: 31, 26: 29, 29: 30 }),
    bassStyle: "808",
    chords: [[67, 70, 74], [63, 67, 70, 74]],
    stab: "..x...x...x.......x...x...x..x..",
    keys: "bell",
  },
};

export const TRACK_IDS = Object.keys(BEATS);

const REPEATS = 2;
const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

export function stepTime(beat: Beat, step: number) {
  const sixteenth = 60 / beat.bpm / 4;
  return step * sixteenth + (step % 2 ? beat.swing * sixteenth : 0);
}

export function loopLength(beat: Beat) {
  return (60 / beat.bpm / 4) * 32 * REPEATS;
}

/** When each drum lands inside the loop, used to move the page in time. */
export function hitTimes(beat: Beat, part: "kick" | "snare") {
  const out: number[] = [];
  for (let r = 0; r < REPEATS; r++)
    for (let i = 0; i < 32; i++) if (beat[part][i] === "x") out.push(stepTime(beat, r * 32 + i));
  return out;
}

/* ─── Voices. Shared by the loops and the live drum pads. ─────── */

type Ctx = BaseAudioContext;

const noiseCache = new WeakMap<Ctx, AudioBuffer>();
function noise(ctx: Ctx) {
  let buffer = noiseCache.get(ctx);
  if (!buffer) {
    buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    noiseCache.set(ctx, buffer);
  }
  return buffer;
}

function envelope(ctx: Ctx, out: AudioNode, t: number, peak: number, decay: number) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + 0.003);
  g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
  g.connect(out);
  return g;
}

function tone(ctx: Ctx, out: AudioNode, t: number, type: OscillatorType, from: number, to: number, slide: number, peak: number, decay: number) {
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(from, t);
  if (to !== from) o.frequency.exponentialRampToValueAtTime(to, t + slide);
  o.connect(envelope(ctx, out, t, peak, decay));
  o.start(t);
  o.stop(t + decay + 0.02);
}

function hiss(ctx: Ctx, out: AudioNode, t: number, type: BiquadFilterType, freq: number, q: number, peak: number, decay: number) {
  const s = ctx.createBufferSource();
  s.buffer = noise(ctx);
  s.loop = true;
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  s.connect(f).connect(envelope(ctx, out, t, peak, decay));
  s.start(t, (t * 7.3) % 0.9);
  s.stop(t + decay + 0.02);
}

export const voices = {
  kick(ctx: Ctx, out: AudioNode, t: number, v = 1) {
    tone(ctx, out, t, "sine", 165, 46, 0.09, 0.95 * v, 0.34);
    hiss(ctx, out, t, "lowpass", 1800, 0.7, 0.25 * v, 0.02);
  },
  snare(ctx: Ctx, out: AudioNode, t: number, v = 1) {
    tone(ctx, out, t, "triangle", 230, 150, 0.05, 0.5 * v, 0.13);
    hiss(ctx, out, t, "bandpass", 2100, 0.6, 0.75 * v, 0.19);
    hiss(ctx, out, t, "highpass", 5200, 0.7, 0.22 * v, 0.12);
  },
  clap(ctx: Ctx, out: AudioNode, t: number, v = 1) {
    for (const d of [0, 0.012, 0.024]) hiss(ctx, out, t + d, "bandpass", 1400, 1.1, 0.6 * v, d ? 0.16 : 0.03);
  },
  rim(ctx: Ctx, out: AudioNode, t: number, v = 1) {
    tone(ctx, out, t, "square", 1650, 900, 0.01, 0.22 * v, 0.035);
  },
  hat(ctx: Ctx, out: AudioNode, t: number, v = 1) {
    hiss(ctx, out, t, "highpass", 8200, 0.8, 0.2 * v, 0.045);
  },
  open(ctx: Ctx, out: AudioNode, t: number, v = 1) {
    hiss(ctx, out, t, "highpass", 7200, 0.8, 0.22 * v, 0.34);
  },
  sub(ctx: Ctx, out: AudioNode, t: number, note: number, v = 1) {
    tone(ctx, out, t, "sine", hz(note), hz(note), 0, 0.5 * v, 0.42);
    tone(ctx, out, t, "triangle", hz(note + 12), hz(note + 12), 0, 0.13 * v, 0.26);
  },
  "808"(ctx: Ctx, out: AudioNode, t: number, note: number, v = 1) {
    tone(ctx, out, t, "sine", hz(note) * 1.9, hz(note), 0.05, 0.6 * v, 0.85);
    // A touch of upper harmonic so it still reads on phone speakers.
    tone(ctx, out, t, "triangle", hz(note + 12), hz(note + 12), 0, 0.17 * v, 0.5);
  },
  rhodes(ctx: Ctx, out: AudioNode, t: number, notes: number[], v = 1) {
    for (const n of notes) {
      tone(ctx, out, t, "sine", hz(n), hz(n), 0, 0.1 * v, 0.85);
      tone(ctx, out, t, "sine", hz(n) * 2.003, hz(n) * 2.003, 0, 0.026 * v, 0.4);
    }
  },
  bell(ctx: Ctx, out: AudioNode, t: number, notes: number[], v = 1) {
    notes.forEach((n, i) => {
      tone(ctx, out, t + i * 0.012, "triangle", hz(n), hz(n), 0, 0.08 * v, 0.6);
      tone(ctx, out, t + i * 0.012, "sine", hz(n) * 3.01, hz(n) * 3.01, 0, 0.018 * v, 0.24);
    });
  },
  /** A quick wicky-wicky from a filtered noise sweep. */
  scratch(ctx: Ctx, out: AudioNode, t: number, v = 1) {
    for (const [d, from, to] of [[0, 500, 2600], [0.09, 2400, 420], [0.17, 600, 3000]]) {
      const s = ctx.createBufferSource();
      s.buffer = noise(ctx);
      const f = ctx.createBiquadFilter();
      f.type = "bandpass";
      f.Q.value = 5;
      f.frequency.setValueAtTime(from, t + d);
      f.frequency.exponentialRampToValueAtTime(to, t + d + 0.07);
      s.connect(f).connect(envelope(ctx, out, t + d, 1.1 * v, 0.085));
      s.start(t + d, 0.2);
      s.stop(t + d + 0.1);
    }
  },
};

/** Glue: soft limiting so stacked hits never clip. */
export function master(ctx: Ctx) {
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.ratio.value = 5;
  comp.attack.value = 0.004;
  comp.release.value = 0.14;
  const gain = ctx.createGain();
  gain.gain.value = 0.72;
  comp.connect(gain).connect(ctx.destination);
  return comp;
}

/** Longest tail that rings past the end of a loop, in seconds. */
const TAIL = 1;

/** Renders one seamless loop: whatever rings past the end is folded onto the start. */
export async function renderBeat(beat: Beat, sampleRate: number): Promise<AudioBuffer> {
  const frames = Math.round(loopLength(beat) * sampleRate);
  const ctx = new OfflineAudioContext(1, frames + TAIL * sampleRate, sampleRate);
  const out = master(ctx);
  const level = (c: string) => (c === "x" ? 1 : c === "o" ? 0.45 : 0);

  for (let r = 0; r < REPEATS; r++) {
    for (let i = 0; i < 32; i++) {
      const t = stepTime(beat, r * 32 + i) + 0.001;
      const k = level(beat.kick[i]), s = level(beat.snare[i]), h = level(beat.hat[i]), c = level(beat.stab[i]);
      if (k) voices.kick(ctx, out, t, k);
      if (s) voices.snare(ctx, out, t, s);
      if (h) voices.hat(ctx, out, t, h);
      if (beat.bass[i]) voices[beat.bassStyle](ctx, out, t, beat.bass[i]);
      if (c) voices[beat.keys](ctx, out, t, beat.chords[i < 16 ? 0 : 1], c);
    }
  }

  const full = (await ctx.startRendering()).getChannelData(0);
  const loop = full.slice(0, frames);
  for (let i = frames; i < full.length; i++) loop[i - frames] += full[i];

  // Same loudness for every beat, then record crackle on top.
  let peak = 0;
  for (const v of loop) peak = Math.max(peak, Math.abs(v));
  const gain = 0.85 / (peak || 1);
  for (let i = 0; i < frames; i++) loop[i] *= gain;
  for (let at = 0; at < frames - 60; at += Math.floor((0.05 + Math.random() * 0.16) * sampleRate)) {
    const pop = 0.02 + Math.random() * 0.05;
    for (let i = 0; i < 40; i++) loop[at + i] += (Math.random() * 2 - 1) * pop * (1 - i / 40);
  }

  const buffer = new AudioBuffer({ length: frames, numberOfChannels: 1, sampleRate });
  buffer.copyToChannel(loop, 0);
  return buffer;
}
