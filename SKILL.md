---
name: lyricdrift
description: >-
  Direct, choreograph, and code cinematic floating-and-sliding handwritten lyric
  videos fusing Rory Kramer's live-footage kinetic typography style (The
  Chainsmokers - Closer ft. Halsey) with motionmaxxing's 12 measured motion
  curves and professional transition grammar. Use when creating lyric videos,
  floating text animations, whip-sliding kinetic typography, mid-glyph mask
  wipes, blur-matched cuts, vocal-run marquees, or beat-synced music video
  captions in HTML/GSAP, Remotion (React), CSS/SVG, or video compositing.
---

# lyricdrift

*by Raze24*

A motion-direction and implementation skill for creating **floating, drifting, whip-sliding handwritten lyric videos** layered directly over live-action or atmospheric footage — combining the raw polaroid-ink charm of *Closer (Lyric Video)* with **measured motion curves and cut craft from `motionmaxxing`**.

The core illusion is **virtual-camera choreography across weightless ink suspended in air**: phrases arrive with real momentum (decelerating on measured curves like `snapSettle`, `softLand`, and `whip`), never freeze on dead frames (buoyant drift + subtle analog ink boil), and hand off through **12 distinct cinema-grade transitions** without ever falling back to generic crossfades or karaoke boxes.

---

## Core Design Principles

1. **Zero Chrome, Pure Ink Over Footage**
   - Float pure off-white/chalk handwritten lettering (`#FFFFFF` to `#FAF9F5`, `0.90–0.96` opacity) directly over footage.
   - Never put lyrics inside pill badges, dark lower-third bars, cards, or thick black outlines. Use only a whisper-soft ambient shadow (`0 2px 20px rgba(0,0,0,0.30)`) over bright sky/sunlight.
2. **No Dead Frames ("Hand-Held Buoyancy")**
   - During every hold beat, text stays alive: linear `cruise` momentum drift (`8–18 px/s`), organic sinusoidal buoyancy (`±4–8 px` X/Y, `±0.9°` tilt), and gentle scale creep (`1.00 -> 1.05`).
3. **Landing Decelerates, Leaving Accelerates (Measured Physics)**
   - Entries land with weight (`snapSettle`, `softLand`, `whip`, `glide`).
   - Exits accelerate into the edge or cut (`accelExit`, `crashOut`, `gentleIn`), ending at peak speed so the next phrase inherits momentum.
4. **Conservation of Momentum (Virtual-Camera Handoff)**
   - Outgoing and incoming lines share one continuous vector (`exit Left -> enter Right`, `exit Up -> enter Bottom`, `exit Top-Left -> enter Bottom-Right`) with `120–220 ms` blurred mid-frame overlap.
5. **Vector-Aligned Shutter Blur + Disciplined Flourishes**
   - Fast slides carry directional SVG blur aligned strictly to `(vx, vy)` (`stdDeviation="blurX blurY"`), snapping to `0 0` on hold.
   - Spend hero flourishes **once per section**: RGB chromatic split on the opening slam (`<= 6 frames`), ONE late-lean `popOver` spring (`1.08` at `t=0.72`) per verse, and clean text-free breath gaps on instrumental drops.
6. **Dual-Persona Handwritten Typography**
   - **Voice A (Bold Marker):** Wide, angular, mixed-case dry Sharpie feel (`WE Ain't EvER / Getting OLDER`).
   - **Voice B (Slender Script):** Taller, flowing, lowercase-dominant brush handwriting (`stay a little longer / while the waves roll in`).
   - **Duet Stack:** Layer Voice B lead-ins (`no`) directly above Voice A chorus hooks.

---

## The 12 Signature Transitions (`Closer` × `motionmaxxing`)

Read [references/motion-grammar.md](./references/motion-grammar.md) for exact equations of all 12 measured curves (`crashIn`, `popOver`, `bounceHard`, `snapSettle`, `softLand`, `whip`, `glide`, `cruise`, `softInOut`, `gentleIn`, `accelExit`, `crashOut`) and per-transition timing specs.

| # | Transition | Primary Curves | When to Use |
| :-: | :--- | :--- | :--- |
| **T1** | **Oversized Camera-Drop Slam + RGB Split** | `snapSettle` / `crashIn` | Opening hero word arriving *from the camera* (`2.6x -> 1.0x`) with 5-frame cyan/amber fringe |
| **T2** | **Horizontal Whip-Slide Push** | `whip` -> `cruise` -> `accelExit` | Conversational verse flow; right-to-left whip with horizontal shutter blur & momentum handoff |
| **T3** | **Diagonal Whip Handoff** | `whip` -> `cruise` -> `accelExit` | Pre-chorus energy shifts (`18°–32°` vector + `-5°` editorial cant + mid-frame overlap) |
| **T4** | **Vocal-Run Ribbon Marquee -> Brake** | `cruise` -> `snapSettle` | Stretched/stuttered syllables (`AND I-I-I-I`) streaming horizontally then braking hard on punchline (`CAN'T STOP`) |
| **T5** | **Vertical Conveyor Push** | `softLand` -> `cruise` -> `accelExit` | Chorus build-ups, stacked rhyming bars, and smooth Voice A -> Voice B switches |
| **T6** | **Blur-Focus Word Cascade** | `glide` (blur `14 -> 0`, `4f`/word) | Intimate whispered/emotional lines resolving word-by-word in place from optical defocus |
| **T7** | **Mid-Glyph Clip-Edge Mask Wipe** | `accelExit` erase + `softLand` reveal | In-place line replacement; erase mask slices mid-glyph `100 ms` ahead of reveal mask (no crossfade) |
| **T8** | **Blur-Matched Depth Cut** | `gentleIn` + `crashOut` -> `glide` | Seamless inertia cut between zoom levels: exit ramps to `18 px` blur, incoming starts at `30 px` & snaps sharp |
| **T9** | **One-Frame Scale Edit Cut + Copy Jump** | Hard 1-frame step + `cruise` drift | Editorial rhythm punch: instant `1.0x -> 1.48x -> 0.88x` scale cut synchronized with phrase swap |
| **T10** | **Word-Fan Stagger + Late `popOver` + Ghost** | `softLand` + `popOver` (`1.08` @ `t=0.72`) | Playful rhythmic phrase with uneven `2–4f` word stagger, one late lean on key word, and `2f` carry-over ghost |
| **T11** | **Hard-Cut Tempo Strobe Flip** | 1-frame hard cuts on beat grid | Pre-drop hype countdown (`DON'T` / `LET` / `GO` / `NOW`) at `0.30–0.36 s` per hit with zero fades |
| **T12** | **Feathered Wash + Cut-Surviving Floating Anchor** | `softInOut` wash + `cruise` anchor + `crashOut` | Climax drop hook (`no / WE AIN'T EVER GETTING OLDER`) floating smoothly over 3–4 rapid footage cuts underneath |

---

## Step-by-Step Workflow

### Step 1: Parse Lyrics, Vocals & Beat Map
1. Split lyrics into **1–6 word rhythmic chunks** across **1–3 stacked lines**.
2. Tag each cue with `startSec`, `endSec` (anticipate downbeats by `60–100 ms`), `voice` (`"a"` | `"b"` | `"duet"`), `transition` (`T1`–`T12`), `enterDir`/`exitDir`, `cantDeg`, and `breathAfter`.

### Step 2: Plan the Transition Handoff Table
Read [references/camera-choreography.md](./references/camera-choreography.md):
- Never repeat the same slide vector more than **twice** consecutively in verses.
- Match A's exit vector/blur to B's entry vector/blur (Conservation of Momentum).
- Leave instrumental drops **100% text-free** (clean breath gaps).

### Step 3: Style Handwriting & Optical Filter Stack
Read [references/typography-and-style.md](./references/typography-and-style.md):
- Pair Voice A (bold dry marker) + Voice B (slender lyrical script).
- Apply organic line offsets, word-level emphasis scale (`1.18×`), and micro-tilts (`±2°`).
- Wire dynamic SVG directional blur (`stdDeviation="blurX blurY"`), optional `5 fps` analog ink boil (`feTurbulence` + `feDisplacementMap`), and a single-use RGB chromatic split for `T1`.

### Step 4: Implement in Target Engine
- **HTML / CSS / JS (browser preview or headless render):** Follow [examples/html-gsap-demo/index.html](./examples/html-gsap-demo/index.html).
- **Remotion (React MP4 rendering):** Follow [examples/remotion/FloatingLyricStage.tsx](./examples/remotion/FloatingLyricStage.tsx).

### Step 5: Audit Against Anti-Patterns
Check every cue against [references/anti-patterns.md](./references/anti-patterns.md):
- [ ] Zero static holds (live drift + buoyancy active on every frame).
- [ ] Zero scene-to-scene or line-to-line generic crossfades.
- [ ] Directional blur aligns with velocity and cleanly returns to `0 0` on settle.
- [ ] Flourishes (RGB split, `popOver` spring, strobe) spent sparingly where music peaks.

---

## Reference Index

- [references/motion-grammar.md](./references/motion-grammar.md) — Exact equations for all 12 `motionmaxxing` measured curves + detailed mechanics for Transitions T1–T12.
- [references/camera-choreography.md](./references/camera-choreography.md) — Virtual-camera momentum rules, song-section mapping, and beat anticipation.
- [references/typography-and-style.md](./references/typography-and-style.md) — Dual-persona font pairings, irregular baselines, SVG directional blur, ink boil, and legibility over bright footage.
- [references/anti-patterns.md](./references/anti-patterns.md) — Mistakes that break the floating-ink cinema illusion.
- [examples/html-gsap-demo/index.html](./examples/html-gsap-demo/index.html) — Live interactive browser showcase of all 12 transitions.
- [examples/remotion/FloatingLyricStage.tsx](./examples/remotion/FloatingLyricStage.tsx) — Reusable Remotion (React) engine implementing all 12 transitions + measured curves.
