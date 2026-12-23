/**
 * The turntable. One deck for the whole site, so a beat keeps playing while
 * you move between pages. Nothing makes a sound until someone presses play,
 * scratches the record or hits a pad.
 *
 * It also moves the page: while a beat plays, elements marked data-beat get
 * a --b value that jumps to 1 on each hit and falls away, and elements marked
 * data-platter turn with the record.
 */
import { useSyncExternalStore } from "react";
import { BEATS, TRACK_IDS, hitTimes, loopLength, master, renderBeat, voices } from "./beats";

/** Degrees per second at 33⅓ rpm. */
export const PLATTER_SPEED = 200;

export type DeckState = { track: string; playing: boolean };

const initial: DeckState = { track: TRACK_IDS[0], playing: false };
let state = initial;
const listeners = new Set<() => void>();

function set(next: Partial<DeckState>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

export function useDeck() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => initial,
  );
}

/* ─── Audio ───────────────────────────────────────────────────── */

type Sides = { forward: AudioBuffer; backward: AudioBuffer };

let ctx: AudioContext | null = null;
let out: AudioNode | null = null;
const rendered = new Map<string, Promise<Sides>>();
let sides: Sides | null = null;
let source: AudioBufferSourceNode | null = null;
let sourceForward = true;

function audio() {
  if (!ctx || !out) {
    ctx = new AudioContext();
    out = master(ctx);
  }
  if (ctx.state !== "running") void ctx.resume();
  return { ctx, out };
}

function press(track: string) {
  let sidesReady = rendered.get(track);
  if (!sidesReady) {
    sidesReady = renderBeat(BEATS[track], audio().ctx.sampleRate).then((forward) => {
      const backward = new AudioBuffer({ length: forward.length, numberOfChannels: 1, sampleRate: forward.sampleRate });
      backward.copyToChannel(forward.getChannelData(0).slice().reverse(), 0);
      return { forward, backward };
    });
    rendered.set(track, sidesReady);
  }
  return sidesReady;
}

/* ─── Record motion: position in seconds, rate 1 is full speed ── */

let position = 0;
let rate = 0;
let scratching = false;
let scratchRate = 0;
let scratchAt = 0;
let last = 0;
let raf = 0;

function stopSource() {
  source?.stop();
  source?.disconnect();
  source = null;
}

function driveSource() {
  if (!ctx || !out || !sides) return;
  if (Math.abs(rate) < 0.01) return stopSource();
  const forward = rate > 0;
  if (!source || forward !== sourceForward) {
    stopSource();
    const buffer = forward ? sides.forward : sides.backward;
    const at = ((position % buffer.duration) + buffer.duration) % buffer.duration;
    source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.connect(out);
    source.start(0, forward ? at : buffer.duration - at);
    sourceForward = forward;
  }
  source.playbackRate.value = Math.min(6, Math.abs(rate));
}

function tick() {
  if (!ctx) return;
  const now = ctx.currentTime;
  const dt = Math.max(0, now - last);
  last = now;
  position += rate * dt;

  if (scratching) {
    // A held record stands still: let the hand speed die when it stops moving.
    if (performance.now() - scratchAt > 45) scratchRate = 0;
    rate = scratchRate;
  } else {
    const target = state.playing && sides ? 1 : 0;
    rate += (target - rate) * Math.min(1, dt * (target ? 14 : 5));
    if (Math.abs(target - rate) < 0.01) rate = target;
  }
  driveSource();
  paint();

  if (rate === 0 && !scratching && !(state.playing && sides)) raf = 0;
  else raf = requestAnimationFrame(tick);
}

function spin() {
  if (raf || !ctx) return;
  last = ctx.currentTime;
  raf = requestAnimationFrame(tick);
}

/* ─── Page motion ─────────────────────────────────────────────── */

let hits: { track: string; kick: number[]; snare: number[]; loop: number } | null = null;

function level(times: number[], at: number, loop: number) {
  let since = loop;
  for (const t of times) since = Math.min(since, (at - t + loop) % loop);
  return Math.exp(-since * 9);
}

function paint() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const angle = `${(position * PLATTER_SPEED) % 360}deg`;
  document.querySelectorAll<HTMLElement>("[data-platter]").forEach((el) => {
    if (el.dataset.platter === "any" || el.dataset.platter === state.track) el.style.rotate = angle;
  });

  if (hits?.track !== state.track) {
    const beat = BEATS[state.track];
    hits = { track: state.track, kick: hitTimes(beat, "kick"), snare: hitTimes(beat, "snare"), loop: loopLength(beat) };
  }
  const at = ((position % hits.loop) + hits.loop) % hits.loop;
  const live = Math.min(1, Math.abs(rate));
  const kick = (level(hits.kick, at, hits.loop) * live).toFixed(3);
  const snare = (level(hits.snare, at, hits.loop) * live).toFixed(3);
  document.querySelectorAll<HTMLElement>("[data-beat]").forEach((el) => {
    el.style.setProperty("--b", el.dataset.beat === "snare" ? snare : kick);
  });
}

/* ─── Controls ────────────────────────────────────────────────── */

async function load(track: string) {
  audio();
  if (track !== state.track || !sides) {
    stopSource();
    sides = null;
    position = 0;
    rate = 0;
    set({ track });
    const ready = await press(track);
    if (state.track !== track) return;
    sides = ready;
  }
  spin();
}

export function play(track = state.track) {
  set({ playing: true });
  void load(track);
}

export function pause() {
  set({ playing: false });
}

export function toggle(track = state.track) {
  if (state.playing && state.track === track) pause();
  else play(track);
}

export function skip(by: 1 | -1) {
  const i = TRACK_IDS.indexOf(state.track);
  play(TRACK_IDS[(i + by + TRACK_IDS.length) % TRACK_IDS.length]);
}

export function grab() {
  scratching = true;
  scratchRate = 0;
  void load(state.track);
}

/** Hand speed on the record, in degrees per second. */
export function drag(degreesPerSecond: number) {
  scratchRate = degreesPerSecond / PLATTER_SPEED;
  scratchAt = performance.now();
}

export function release() {
  scratching = false;
}

/* ─── Drum pads ───────────────────────────────────────────────── */

export const PADS = [
  { name: "Kick", key: "1" }, { name: "Snare", key: "2" }, { name: "Clap", key: "3" }, { name: "Scratch", key: "4" },
  { name: "Hat", key: "q" }, { name: "Open hat", key: "w" }, { name: "Rim", key: "e" }, { name: "Ghost", key: "r" },
  { name: "808 F", key: "a" }, { name: "808 A♭", key: "s" }, { name: "808 B♭", key: "d" }, { name: "808 C", key: "f" },
  { name: "Keys 1", key: "z" }, { name: "Keys 2", key: "x" }, { name: "Keys 3", key: "c" }, { name: "Keys 4", key: "v" },
] as const;

export function hitPad(index: number) {
  const a = audio();
  const t = a.ctx.currentTime + 0.001;
  const run: (() => void)[] = [
    () => voices.kick(a.ctx, a.out, t),
    () => voices.snare(a.ctx, a.out, t),
    () => voices.clap(a.ctx, a.out, t),
    () => voices.scratch(a.ctx, a.out, t),
    () => voices.hat(a.ctx, a.out, t, 1.4),
    () => voices.open(a.ctx, a.out, t, 1.2),
    () => voices.rim(a.ctx, a.out, t, 1.3),
    () => voices.snare(a.ctx, a.out, t, 0.35),
    ...[29, 32, 34, 36].map((n) => () => voices["808"](a.ctx, a.out, t, n)),
    ...[[65, 68, 72, 75], [61, 65, 68, 72], [63, 67, 70, 73], [60, 63, 67, 70]].map(
      (chord) => () => voices.rhodes(a.ctx, a.out, t, chord, 1.3),
    ),
  ];
  run[index]?.();
}
