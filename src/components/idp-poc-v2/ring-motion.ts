// Ring values from the Figma motion export of rings 2:1125 (get_motion_context,
// 2026-10-28). Blur and glow are SVG filter standard deviations (Figma radius / 2):
// at the peak, the foreground blur grows 1.12× and the glow radius 1.3×.
const rings = [
  { base: 0.4, peak: 1, blur: 0.35, glow: 6, glowAlpha: 0.4 },
  { base: 0.3, peak: 0.85, blur: 1.4, glow: 9, glowAlpha: 0.333333 },
  { base: 0.23, peak: 0.68, blur: 3, glow: 12, glowAlpha: 0.266667 },
  { base: 0.17, peak: 0.53, blur: 5, glow: 15, glowAlpha: 0.2 },
  { base: 0.12, peak: 0.39, blur: 8, glow: 18, glowAlpha: 0.133333 },
  { base: 0.08, peak: 0.28, blur: 11.5, glow: 21, glowAlpha: 0.0666667 },
] as const;

// Figma's 6.396 s loop retimed to the beat grid: two pulses per 16 beats, peaks on
// beats 2 and 10, each ring half a beat behind the one inside it. A pulse rises
// over 0.72 s (1.8 beats) and falls over 1.6 s (4 beats), then holds at base.
const PULSE_BEATS = 8;
const PEAK_BEAT = 2;
const RIPPLE_BEATS = 0.5;
const RISE_BEATS = 1.8;
const FALL_BEATS = 4;

// CSS/Figma "ease-in-out": cubic-bezier(0.42, 0, 0.58, 1).
function easeInOut(progress: number) {
  const curve = (t: number, p1: number, p2: number) =>
    3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3;
  let low = 0;
  let high = 1;
  for (let i = 0; i < 40; i++) {
    const mid = (low + high) / 2;
    if (curve(mid, 0.42, 0.58) < progress) low = mid;
    else high = mid;
  }
  return curve((low + high) / 2, 0, 1);
}

function pulseAt(index: number, beats: number) {
  const sincePeak = ((beats - index * RIPPLE_BEATS - PEAK_BEAT) % PULSE_BEATS + PULSE_BEATS) % PULSE_BEATS;
  // The loop starts from rest: the outer rings' fall would otherwise carry a
  // pulse from before beat 0 into the first frame (and the static still).
  if (sincePeak < FALL_BEATS) return beats < sincePeak ? 0 : 1 - easeInOut(sincePeak / FALL_BEATS);
  const untilPeak = PULSE_BEATS - sincePeak;
  return untilPeak < RISE_BEATS ? easeInOut(1 - untilPeak / RISE_BEATS) : 0;
}

export function sampleRing(index: number, beats: number, reducedMotion = false) {
  const ring = rings[index]!;
  const pulse = reducedMotion ? 0 : pulseAt(index, beats);
  return {
    opacity: ring.base + (ring.peak - ring.base) * pulse,
    scale: 0.975 + 0.06 * pulse,
    blur: ring.blur * (1 + 0.12 * pulse),
    glow: ring.glow * (1 + 0.3 * pulse),
    glowAlpha: ring.glowAlpha,
  };
}
