# Typography, Dual-Persona Handwriting & Optical Styling

The visual soul of this style is **handwritten white Sharpie/paint-marker ink floating weightlessly over film footage**. Mechanical sans-serif fonts instantly kill the warmth and intimacy.

---

## 1. Dual-Persona Handwriting System

When a track has two vocalists (or shifts between verse and chorus energy), assign **two distinct handwritten voices** so the viewer *sees* who is singing before even processing the timbre:

### Voice A — Raw Brush Marker (Male / Hook / Chorus Energy)
- **Visual character:** Wide, slightly angular, dry-edge marker/Sharpie, energetic mixed-case (`So BABY Pull ME / CLOSER`, `WE Ain't EvER / Getting OLDER`).
- **Recommended Web/Google Font fallbacks** (when custom scanned handwriting isn't used):
  1. `Permanent Marker` (thick, raw Sharpie energy — great for hooks)
  2. `Rock Salt` (wide, chalky, irregular baseline — closest raw indie marker vibe)
  3. `Reenie Beanie` or `Gloria Hallelujah` (lighter casual marker)
- **Styling cues:**
  - `letter-spacing`: `0.02em` to `0.05em`
  - `line-height`: `1.05` to `1.15` (tight stacked energy)
  - Mixed case with intentional uppercase emphasis on stressed syllables (`of that MATTRESS / that you stole`).

### Voice B — Slender Lyrical Script (Female / Intimate Verse Energy)
- **Visual character:** Taller x-height/ascenders, narrower strokes, flowing lowercase-dominant brush pen (`as the day / I met you`, `and play that / Blink-182 song`).
- **Recommended Web/Google Font fallbacks:**
  1. `Caveat` (weight `500–600`, natural tall handwritten flow)
  2. `Shadows Into Light Two` (slender, clean vertical pen)
  3. `Homemade Apple` or `Nothing You Could Do` (organic cursive warmth)
- **Styling cues:**
  - `letter-spacing`: `0.01em`
  - `line-height`: `1.02` to `1.12`
  - Predominantly lowercase with expressive tall capitals only on proper nouns or emotional lead-ins (`Stay`, `Blink-182`, `Tucson`, `OK`).

### Duet / Call-and-Response Stack
- Stack Voice B lead-in (`no`, `scale: 1.05`, shifted slightly left) directly above Voice A's hook (`WE AIN'T EVER / GETTING OLDER`), or blend Voice B on Line 1–2 (`no / we ain't ever`) with Voice A on Line 3 (`Getting OLDER`).

---

## 2. Anti-Grid Organic Layout Tricks

Standard CSS `text-align: center` looks robotic. Introduce subtle **hand-placed imperfection**:

1. **Asymmetric Line Offsets:** Shift Line 2 by `-4%` to `+6%` horizontally relative to Line 1 (`translateX`) so stacked lines feel written freehand in mid-air.
2. **Word-Level Emphasis Scaling:** Scale stressed words (`CLOSER`, `ROVER`, `OLDER`, `STOP`, `MATTRESS`) by `1.10×–1.24×` and give individual words micro-tilts of `-2.5°` to `+2.5°` and baseline shifts of `-4px` to `+4px`.
3. **3-Tier Pyramid/Cascade Stacking:** For punchy 4–6 word lines, break into 3 short irregular tiers (`That I KNOW` / `you CAN'T` / `AffoRD`) instead of one wide horizontal bar.
4. **Fluid Responsive Sizing:**
   - Hero 1-word pop: `clamp(4.5rem, 12vw, 10rem)`
   - Standard 2-line lyric: `clamp(2.4rem, 6.2vw, 5.4rem)`
   - 3-line stacked lyric: `clamp(2.0rem, 5.0vw, 4.4rem)`

---

## 3. Color, Blend & Legibility Over Bright Footage

- **Ink Color:** `#FFFFFF` or warm chalk `#FAF9F5` at `opacity: 0.92–0.96`.
- **Subtle Atmospheric Separation (NO hard drop shadows!):**
  ```css
  /* Whisper-soft radial lift so white ink stays readable over bright sky/sand
     without ever looking like a cheap black outline or heavy drop shadow */
  text-shadow:
    0 2px 18px rgba(0, 0, 0, 0.28),
    0 0 38px rgba(0, 0, 0, 0.14);
  ```
- **When over dark/night scenes:** Drop shadow opacity down to `0.15` and optionally add a barely perceptible warm ink bloom (`0 0 12px rgba(255, 255, 255, 0.18)`).
- **Never** use `background-color` boxes, frosted glass pills, or dark gradient bars behind lyrics.

---

## 4. SVG Optical Filter Stack (Motion Blur + Analog Ink Boil)

Use a lightweight inline SVG `<defs>` filter per active lyric layer so browsers and headless Chromium renders produce **true directional shutter blur** + optional **subtle hand-drawn ink boil**:

```html
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <!-- Directional Shutter Blur (update stdDeviation="X Y" per frame from velocity) -->
    <filter id="whip-blur-0" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur id="blur-node-0" in="SourceGraphic" stdDeviation="0 0" />
    </filter>

    <!-- Subtle Analog Hand-Drawn Boil (step seed at 4-6 fps for authentic marker texture) -->
    <filter id="ink-boil" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence
        id="boil-noise"
        type="fractalNoise"
        baseFrequency="0.025"
        numOctaves="2"
        seed="1"
        result="noise"
      />
      <feDisplacementMap
        in="SourceGraphic"
        in2="noise"
        scale="2.0"
        xChannelSelector="R"
        yChannelSelector="G"
      />
    </filter>
  </defs>
</svg>
```

> **Performance tip:** Apply `#whip-blur-*` only during active whip transitions (`blurX > 0.3 || blurY > 0.3`), and remove the `filter` attribute (`filter: none`) or keep only lightweight `#ink-boil` during steady holds for buttery 60 fps playback.
