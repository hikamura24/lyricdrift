# Motion Grammar — Measured Curves & 12 Signature Transitions

Every lyric cue follows a **three-phase momentum envelope** driven by **12 mathematically fitted eases** (from `motionmaxxing`'s frame-by-frame analysis of 53 professional motion films):

```text
[ Phase 1: Decelerating Arrival ] ---> [ Phase 2: Buoyant Live Drift ] ---> [ Phase 3: Accelerating Exit ]
  6–14 frames @30 (0.20–0.46 s)         Continuous drift + float + boil      6–15 frames @30 (0.20–0.50 s)
  snapSettle / softLand / whip          cruise + sinusoidal sway             accelExit / crashOut / gentleIn
```

---

## Part A: The 12 Measured Eases (`motionmaxxing` Standard)

Use these exact pure `t -> [0..1]` functions in HTML/JS, GSAP, or Remotion so movement feels authored rather than generic `ease-in-out`:

```ts
const guard = (f: (t: number) => number) => (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : f(t));
const powerOut = (p: number) => (t: number) => 1 - Math.pow(1 - t, p);
const powerIn = (p: number) => (t: number) => Math.pow(t, p);
const expoOut = (k: number) => {
  const d = 1 - Math.exp(-k);
  return (t: number) => (1 - Math.exp(-k * t)) / d;
};
const snapRamp = (w: number, tau: number) => {
  const n = w * (1 - Math.exp(-1 / tau)) + (1 - w);
  return (t: number) => (w * (1 - Math.exp(-t / tau)) + (1 - w) * t) / n;
};
const snapOver = (A: number, ta: number, td: number) => {
  const f = (t: number) => (1 + A * Math.exp(-t / td)) * (1 - Math.exp(-t / ta));
  const n = f(1);
  return (t: number) => f(t) / n;
};
const spring = (c: number, om: number) => {
  const f = (t: number) => 1 - Math.exp(-c * t) * (Math.cos(om * t) + (c / om) * Math.sin(om * t));
  const n = f(1);
  return (t: number) => f(t) / n;
};
const smoothP = (p: number) => (t: number) => {
  const a = Math.pow(t, p), b = Math.pow(1 - t, p);
  return a / (a + b);
};

export const EASE = {
  crashIn:    guard(snapOver(2.0, 0.19, 0.218)), // Peak 1.18 at t=0.27 — slam past mark & settle
  popOver:    guard(spring(2.67, 4.36)),         // Late lean 1.08 at t=0.72 — spend once per verse
  bounceHard: guard(spring(1.34, 5.07)),         // Big spring 1.48 — rare playful payoff only
  snapSettle: guard(snapRamp(0.942, 0.118)),     // 54% in first 10% + soft tail — hero arrivals & marquee brake
  softLand:   guard(expoOut(3.41)),              // Firm workhorse deceleration — vertical pushes & word rises
  whip:       guard(powerOut(2.52)),             // Fast whip deceleration — horizontal & diagonal slides
  glide:      guard(powerOut(1.7)),              // Medium calm land — blur-focus reveals & smooth reframes
  cruise:     guard(t => t),                     // Pure linear — continuous drift, marquee ribbon, scale creep
  softInOut:  guard(smoothP(1.42)),              // Symmetric S-curve — feathered washes & gentle opacity helpers
  gentleIn:   guard(powerIn(2.07)),              // Mild acceleration — blur-outs & start of depth cuts
  accelExit:  guard(powerIn(2.6)),               // Standard exit throw — exits off-frame at peak velocity
  crashOut:   guard(powerIn(3.97)),              // Hard acceleration into a cut — drop exits & punch cuts
};
```

---

## Part B: Always-On Buoyant Float Layer

Applied continuously during every hold beat so no frame is ever dead-static:
- **Linear `cruise` momentum drift:** `8–18 px/s` continuing along the travel axis.
- **Sinusoidal buoyancy:**
  - `floatX(t) = sin(t * 1.15 + phase) * 5` (px)
  - `floatY(t) = cos(t * 0.90 + phase) * 7` (px)
  - `floatRot(t) = sin(t * 0.75 + phase) * 0.9` (deg)
- **Z-Depth Scale Creep:** `1.00 -> 1.048` linearly across the hold.
- **Analog Ink Boil (Optional):** `feTurbulence` seed stepped at `5 fps`, `feDisplacementMap scale="1.6–2.0"`.

---

## Part C: The 12 Signature Transitions (T1–T12)

### T1. Oversized Camera-Drop Slam + RGB Chromatic Split
- **Origin:** `motionmaxxing` R3.6 (arrive from camera, never grow from zero) + R4.3 (spend RGB split once on opener).
- **Mechanics:** Starts at `scale: 2.65`, `opacity: 0.25 -> 0.95` (`0.12 s`), lands at `1.0` over `0.36 s` (`11 f`) on `EASE.snapSettle` (or `crashIn` for slight punch). For the first `0.18 s` (`5–6 f`), project cyan (`-10px, 0`) and warm amber (`+10px, -4px`) `text-shadow` split decaying smoothly to `0`.
- **Exit:** Accelerate off-frame (`accelExit`, `0.22 s`) along the next phrase's incoming vector.

### T2. Horizontal Whip-Slide Push
- **Origin:** *Closer* verse backbone + `motionmaxxing` `whip` / `accelExit`.
- **Mechanics:** Enters from `+90% W` over `0.26 s` (`whip`), drifts linearly (`-14 px/s` on `cruise`), exits to `-95% W` over `0.22 s` (`accelExit`). Directional SVG blur `stdDeviation="blurX 0"` peaks during first 3 frames and last 3 frames. Overlap exit/entry by `140–180 ms`.

### T3. Diagonal Whip Handoff
- **Origin:** *Closer* pre-chorus turns + `motionmaxxing` diagonal travel smear.
- **Mechanics:** Travel vector `(+72% W, +38% H)` -> center drift -> `(-72% W, -38% H)` with editorial cant `-5.5°`. Both X and Y blur channels fire proportionally (`stdDeviation="blurX blurY"`).

### T4. Vocal-Run Ribbon Marquee -> Hard Brake
- **Origin:** *Closer* (`AND I-I-I-I CAN'T STOP`) + `motionmaxxing` `cruise` -> `snapSettle`.
- **Mechanics:** Repeated vocal syllables scroll right-to-left on `cruise` (`64%` of cue duration) with subtle light horizontal smear, then brake rapidly on `snapSettle` (`0.22 s`) so the resolving punchline locks dead-center, punches `scale: 1.02 -> 1.09`, and whips out on `crashOut`.

### T5. Vertical Conveyor Push (Voice Switch)
- **Origin:** *Closer* chorus & Verse 2 Halsey switch + `motionmaxxing` `softLand`.
- **Mechanics:** Enters from `+70% H` (`softLand`, `0.28 s`), drifts upward `-12 px/s`, exits to `-75% H` (`accelExit`, `0.22 s`) with pure vertical shutter blur `stdDeviation="0 blurY"`.

### T6. Blur-Focus Word Cascade
- **Origin:** `motionmaxxing` R4.4 (blur-focus reveal — nothing types, words resolve into focus).
- **Mechanics:** Words resolve back-to-back with `0.13 s` (`4 f`) stagger: each word animates `blur: 14px -> 0px`, `translateY: +16px -> 0px`, `opacity: 0.08 -> 0.95` over `0.24 s` on `EASE.glide`. Ideal for quiet, intimate bridges or whispered lines.

### T7. Mid-Glyph Clip-Edge Mask Wipe
- **Origin:** `motionmaxxing` T8 / R8.1 (replace a line without crossfading).
- **Mechanics:** Old phrase slides gently left while `clip-path: inset(0 0 0 P%)` accelerates from `0% -> 100%` over `0.22 s` (`accelExit`), physically slicing mid-glyph. `90–110 ms` behind the erase front, the replacement phrase reveals via `clip-path: inset(0 R% 0 0)` from `100% -> 0%` on `softLand` — creating a crisp physical wipe breath with zero muddy crossfade!

### T8. Blur-Matched Depth Cut
- **Origin:** `motionmaxxing` T6 / R6.1 (cut disappears into defocus inertia).
- **Mechanics:** Outgoing phrase shrinks `1.0 -> 0.62` while ramping blur `0 -> 18 px` over `0.24 s` (`gentleIn` / `crashOut`). On the exact cut frame, the incoming phrase appears at `scale: 1.48` and **greater blur** (`28 px`), then resolves crisply down to `scale: 1.0`, `blur: 0` over `0.28 s` on `EASE.glide`.

### T9. One-Frame Scale Edit Cut + Copy Jump
- **Origin:** `motionmaxxing` T14 / R14.1 (cut = edit, tween = camera).
- **Mechanics:** Phrase plays across 2–3 rhythmic sub-beats (`0.45–0.65 s` each). On each beat, scale jumps in **1 single frame** (`0.88x` -> `1.34x` -> `1.02x`) simultaneously with new words appearing/swapping, while background footage keeps its own smooth drift. Zero zoom interpolation!

### T10. Word-Fan Stagger + Late `popOver` + 2-Frame Ghost
- **Origin:** `motionmaxxing` R1.8 (uneven 1–3f gaps), R1.10 (`popOver` 1.08 at `t=0.72`), T18 (carry-over ghost).
- **Mechanics:** Each word in the phrase starts on uneven offsets (`0s, 0.09s, 0.16s, 0.25s`) with decreasing entry offsets (`42px, 32px, 24px, 18px` — a closing fan). The emphasized word uses `EASE.popOver` for one tactile late lean (`1.08` at `t=0.72`). During exit, a faint `0.22` opacity ghost trails `2 frames` behind for analog film persistence.

### T11. Hard-Cut Tempo Strobe Flip
- **Origin:** `motionmaxxing` T20 (montage rhythm flip — zero fades).
- **Mechanics:** Rapid 1-word hits (`DON'T` / `LET` / `GO` / `NOW`) hard-cut every `0.30–0.36 s` (`9–11 f`) on the beat grid with 1-frame visibility switches, subtle scale alternation (`1.0`, `1.12`, `0.96`, `1.22`), alternating cants (`-4°`, `+3°`, `-2°`, `0°`), and tiny live drift inside each slot.

### T12. Feathered Ground Wash + Cut-Surviving Floating Anchor
- **Origin:** *Closer* drop hook (`WE AIN'T EVER GETTING OLDER`) + `motionmaxxing` T3/T7 (feathered scene wash).
- **Mechanics:** A soft feathered warm atmospheric gradient sweeps upward over `0.42 s` (`softInOut`) to shift the scene mood, while the Duet Stack rises on `softLand` and floats continuously across **3–4 rapid footage jump cuts** underneath, pulsing gently on beat hits (`+2.5%` scale breath) with `5 fps` analog ink boil, before accelerating off the bottom edge on `crashOut` (`0.22 s`) into a clean text-free outro.

---

## Velocity-Coupled Directional Blur Formula

Compute SVG `feGaussianBlur` directly from instantaneous screen velocity `(vx, vy)` normalized to `30 fps`:

```ts
const SHUTTER_FACTOR = 0.38; // 180°–220° shutter feel
const MAX_BLUR = 32;
const blurX = Math.min(MAX_BLUR, Math.abs(vx) * SHUTTER_FACTOR);
const blurY = Math.min(MAX_BLUR, Math.abs(vy) * SHUTTER_FACTOR);
// Suppress sub-pixel blur during gentle buoyant holds so ink stays razor-sharp:
const sx = blurX < 0.75 ? 0 : blurX;
const sy = blurY < 0.75 ? 0 : blurY;
```
