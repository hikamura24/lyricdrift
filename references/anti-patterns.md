# Anti-Patterns — What Breaks the Floating-Lyric Illusion

Audit every rendered lyric video or prototype against these failure modes before shipping. If any of these show up, fix or delete them.

---

## 1. Dead-Static Holds ("PowerPoint Slide Syndrome")
- **Mistake:** Text slides in, slams to `0 px/s`, sits completely motionless for 1.5 seconds, then slides out.
- **Why it fails:** Immediately reads as a generic slide deck instead of ink floating in live footage.
- **Fix:** Always keep continuous drift (`8–18 px/s`), gentle sinusoidal buoyancy (`±4–9 px`), micro-tilt (`±0.9°`), and `1.00 -> 1.05` scale creep active across the entire hold.

## 2. Broken Conservation of Momentum
- **Mistake:** Line A slides out to the **left**, then Line B slides in from the **left** (or fades in randomly at the top).
- **Why it fails:** Breaks the virtual-camera illusion; feels like unrelated UI notifications colliding.
- **Fix:** Outgoing exit direction dictates incoming entry edge (`exit Left` -> `enter Right`; `exit Up` -> `enter Bottom`), with a `120–220 ms` blurred handoff overlap.

## 3. Uniform Isotropic Blur (or Zero Blur) on Fast Slides
- **Mistake:** Fast whip slides with zero motion blur (stroby, digital, harsh) or uniform circular blur (`filter: blur(12px)`) during a horizontal slide.
- **Why it fails:** Real cameras streak light strictly **along the axis of travel**.
- **Fix:** Use SVG `<feGaussianBlur stdDeviation="blurX blurY">` driven by instantaneous `(|vx|, |vy|)` velocity.

## 4. Subtitle Walls & Karaoke Highlight Bars
- **Mistake:** Cramming 10–14 words onto screen at once, putting text inside dark translucent rounded boxes, or lighting up words one-by-one in neon yellow like a karaoke bar.
- **Why it fails:** Destroys the airy, editorial, Rory Kramer polaroid-ink aesthetic.
- **Fix:** Cap phrases at **1–6 words across 1–3 stacked lines**, float pure white handwritten ink directly over footage with whisper-soft shadow only.

## 5. Clean-Font Sterility
- **Mistake:** Using Inter, Montserrat, Roboto, or Arial Bold for floating lifestyle lyrics.
- **Why it fails:** Feels like a corporate SaaS ad instead of handwritten memories.
- **Fix:** Use expressive handwritten marker / brush-script fonts with mixed-case emphasis, irregular line offsets, and distinct Voice A / Voice B personas for duets.

## 6. No Breath Gaps During Drops
- **Mistake:** Leaving the last chorus lyric hanging endlessly over an 8-second instrumental drop, or inventing filler text (`[Music]`, `♪ ♪ ♪`, artist credit HUDs in corners).
- **Why it fails:** Clutters the drop and dilutes the impact when the vocal hook returns.
- **Fix:** Whip the lyric cleanly off-screen on beat 1 of the drop and leave the frame **100% text-free** until the hook returns.

## 7. Repetitive Single-Direction Conveyor
- **Mistake:** Every single line in a 3-minute song slides right-to-left identically.
- **Why it fails:** Viewer tunes out after 20 seconds.
- **Fix:** Alternate across Horizontal Whips, Vertical Conveyors, Diagonal Whips, Hero Focus Pops, and Vocal-Run Ribbon Marquees tied to musical phrasing.
