/**
 * Rewrites the timing in src/components/reference/signature-artwork.json.
 *
 * The pen follows one continuous speed curve through every stroke, so it never
 * stops dead or jumps in speed: it eases in, slows a little through tight curves
 * and pen lifts, and eases out along the underline. Shapes are not changed.
 *
 *   node scripts/retime-signature.mjs
 */
import { readFile, writeFile } from "node:fs/promises";

const FILE = new URL("../src/components/reference/signature-artwork.json", import.meta.url);

/** ms before the pen moves, so the first strokes miss the busiest part of page load. */
const START = 450;
const WORD_SPEED = 0.8; // artwork units per ms
const LINE_SPEED = 1.05;
const TAGLINE_X = 545; // where the tagline starts, see HeroSignature.tsx
const STEP = 0.5; // artwork units between samples

const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const round = (value, places) => Number(value.toFixed(places));
const smoothstep = (value) => { const t = clamp(value, 0, 1); return t * t * (3 - 2 * t); };

/** Evenly spaced points along a pen path made of one move and cubic curves. */
function samplePen(d) {
  const n = d.match(/-?\d+(?:\.\d+)?/g).map(Number);
  if (!/^M[^MC]+(C[^MC]+)+$/.test(d) || (n.length - 2) % 6) throw new Error(`Unexpected pen path: ${d}`);
  const raw = [[n[0], n[1]]];
  for (let i = 2; i < n.length; i += 6) {
    const [x0, y0] = raw.at(-1);
    for (let k = 1; k <= 2000; k++) {
      const t = k / 2000, u = 1 - t;
      const mix = (a, b, c, e) => u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * e;
      raw.push([mix(x0, n[i], n[i + 2], n[i + 4]), mix(y0, n[i + 1], n[i + 3], n[i + 5])]);
    }
  }
  const along = [0];
  for (let i = 1; i < raw.length; i++) along.push(along[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
  const length = along.at(-1), count = Math.max(4, Math.round(length / STEP)), points = [];
  for (let k = 0, i = 0; k <= count; k++) {
    const target = (length * k) / count;
    while (i < along.length - 1 && along[i] < target) i++;
    points.push(raw[i]);
  }
  return { length, points };
}

const artwork = JSON.parse(await readFile(FILE, "utf8"));

for (const design of artwork.variants) {
  const pens = design.strokes.map((stroke) => samplePen(stroke.pen));
  const total = pens.reduce((sum, pen) => sum + pen.length, 0);
  const lineLength = pens[design.tailStroke].length, lineStart = total - lineLength;

  // One list of samples for the whole signature, in drawing order.
  const samples = [];
  let before = 0;
  pens.forEach((pen, stroke) => {
    pen.points.forEach((point, k) => {
      if (k === 0 && stroke > 0) return;
      const near = 8, a = pen.points[Math.max(0, k - near)], b = pen.points[Math.min(pen.points.length - 1, k + near)];
      const cross = (point[0] - a[0]) * (b[1] - point[1]) - (point[1] - a[1]) * (b[0] - point[0]);
      const sides = Math.hypot(point[0] - a[0], point[1] - a[1]) * Math.hypot(b[0] - point[0], b[1] - point[1]) * Math.hypot(b[0] - a[0], b[1] - a[1]);
      const curvature = sides ? (2 * Math.abs(cross)) / sides : 0;
      samples.push({ s: before + (pen.length * k) / (pen.points.length - 1), stroke, point,
        speed: stroke === design.tailStroke ? LINE_SPEED : WORD_SPEED * clamp((0.03 / Math.max(curvature, 1e-6)) ** (1 / 3), 0.72, 1.12) });
    });
    before += pen.length;
  });

  // A pen lift is a jump between strokes: slow into it, without stopping.
  samples.forEach((sample, i) => {
    const next = samples[i + 1];
    if (next && next.stroke !== sample.stroke && Math.hypot(next.point[0] - sample.point[0], next.point[1] - sample.point[1]) > 8) {
      for (const other of samples) {
        const distance = Math.abs(other.s - sample.s);
        if (distance < 22) other.speed = Math.min(other.speed, WORD_SPEED * (0.6 + 0.4 * smoothstep(distance / 22)));
      }
    }
  });

  // Blend neighbouring speeds so there are no steps, then ease in and out.
  const reach = Math.round(48 / STEP), weights = Array.from({ length: 2 * reach + 1 }, (_, k) => Math.exp(-(((k - reach) / (reach / 2.5)) ** 2) / 2));
  const speeds = samples.map((sample, i) => {
    let sum = 0, weight = 0;
    weights.forEach((w, k) => { const other = samples[i + k - reach]; if (other) { sum += other.speed * w; weight += w; } });
    const easeIn = 0.3 + 0.7 * smoothstep(sample.s / 90);
    const easeOut = clamp(Math.sqrt((total - sample.s) / (lineLength * 0.62)), 0.09, 1);
    return (sum / weight) * easeIn * easeOut;
  });

  const times = [START];
  for (let i = 1; i < samples.length; i++) times.push(times[i - 1] + ((samples[i].s - samples[i - 1].s) * 2) / (speeds[i] + speeds[i - 1]));
  const timeAt = (s) => {
    let i = samples.findIndex((sample) => sample.s >= s - 1e-9);
    if (i <= 0) return i < 0 ? times.at(-1) : times[0];
    const share = (s - samples[i - 1].s) / (samples[i].s - samples[i - 1].s);
    return times[i - 1] + (times[i] - times[i - 1]) * share;
  };

  let from = 0;
  design.strokes.forEach((stroke, index) => {
    const { length } = pens[index], start = timeAt(from), end = timeAt(from + length), steps = index === design.tailStroke ? 40 : 10;
    stroke.delay = round(start, 3);
    stroke.duration = round(end - start, 3);
    stroke.frames = Array.from({ length: steps + 1 }, (_, k) => ({
      at: k === steps ? 100 : round(((timeAt(from + (length * k) / steps) - start) / (end - start)) * 100, 4),
      offset: round(100 - (100 * k) / steps, 4),
    }));
    from += length;
  });

  // The tagline follows the pen along the underline.
  design.taglineDelay = Math.round(timeAt(lineStart + (TAGLINE_X - samples.find((sample) => sample.stroke === design.tailStroke).point[0])));
  design.complete = Math.round(times.at(-1));
  console.log(design.id, { word: Math.round(timeAt(lineStart)), tagline: design.taglineDelay, complete: design.complete });
}

await writeFile(FILE, `${JSON.stringify(artwork)}\n`);
