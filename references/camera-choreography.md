# Virtual-Camera Choreography & Beat Sync

What separates cinematic floating-and-sliding lyrics from cheap slide-deck animations is **directional continuity** and **musical breathing room**.

---

## 1. The Rule of Conservation of Momentum

Imagine all lyric phrases arranged across a vast invisible 2D canvas floating in front of the footage. A single virtual camera pans, tilts, and whips from one phrase to the next:

| Outgoing Phrase Exit | Incoming Phrase Entry | Perceived Camera Move |
| :--- | :--- | :--- |
| Exits **Left** (`-100vw`) | Enters from **Right** (`+100vw`) | Camera whips **Right** |
| Exits **Right** (`+100vw`) | Enters from **Left** (`-100vw`) | Camera whips **Left** |
| Exits **Up** (`-80vh`) | Enters from **Bottom** (`+80vh`) | Camera tilts **Down** |
| Exits **Down** (`+80vh`) | Enters from **Top** (`-80vh`) | Camera tilts **Up** |
| Exits **Top-Left** | Enters from **Bottom-Right** | Diagonal whip **Down-Right** |

**Never break momentum mid-phrase-chain:** If Line A exits left while Line B enters from the *left* too, the two lines visually collide head-on and destroy the floating-world illusion.

**When CAN you reset direction?**
- After an **instrumental breath gap** (`>= 1.0 s` of clean footage).
- Right on a **major section cut** (Verse -> Chorus, Drop -> Verse 2).
- After a **Hero Focus Pop** (`HEY`, `Stay`, `OK`) which acts as a neutral pivot.

---

## 2. Direction-Alternation Pattern (Preventing Monotony)

Avoid repeating the exact same vector more than **2 times** consecutively during verses. A proven 8-bar verse rhythm looks like:

1. **Bar 1 (Hook word):** `Hero Focus Pop` center (`HEY`) -> whip left
2. **Bar 2:** `Horizontal Whip-Slide` (Right -> Left) (`I WAS DOING JUST FINE`)
3. **Bar 3:** `Horizontal Whip-Slide` (Right -> Left) (`Before I met you`)
4. **Bar 4:** `Diagonal Whip Handoff` (Bottom-Right -> Top-Left) (`I DRINK too much / AND that's AN ISSUE`)
5. **Bar 5:** `Diagonal Whip Handoff` settle -> exit Top-Left (`But i'm ok`)
6. **Bar 6 (Breath):** **CLEAN SCREEN** (0 text — footage breathes for `1.2–2.0 s`)
7. **Bar 7–8 (Chorus build):** Switch axis to **Vertical Conveyor Push** (Bottom -> Up) for rhythmic momentum!

---

## 3. Song-Section Choreography Map

| Song Section | Dominant Moves | Pacing & Density | Typography Voice |
| :--- | :--- | :--- | :--- |
| **Intro (0:00–0:10)** | Clean footage / diegetic title (e.g., handwritten polaroid) | Minimal | Real-world / Title |
| **Verse 1** | Hero Pop -> Horizontal Whip -> Diagonal Whip -> Breath | Conversational, 3–5 words/cue | Voice A (Bold Marker) |
| **Pre-Chorus** | Vertical Conveyor -> **Vocal-Run Ribbon Marquee** (`I-I-I-I`) -> Center Brake (`CAN'T STOP`) | Accelerating tension | Voice A |
| **Chorus** | Tilted/Canted Horizontal & Vertical Conveyor pushes over wide drone/motion shots | Bold, steady 1–2 bar beats | Voice A (larger scale, subtle `-4°` to `-6°` cant) |
| **Drop / Instrumental** | **Clean Screen** alternating with **Cut-Surviving Floating Anchor** hook | Sparse — let footage & beat lead | Voice A hook |
| **Verse 2 (Second Vocalist)** | Fresh **Persona Switch** (Voice B slender script) + Vertical & Horizontal Whip | Intimate, fluid | Voice B (Slender Script) |
| **Final Climax / Duet** | Rapid alternating Voice A + Voice B, stacked call-and-response (`no` / `we ain't ever getting older`) | High-energy cut-surviving hooks | Duet Mixed Stack |
| **Outro** | Final anchored hook -> clean cut to black / ambient footage | Quiet release | Mixed or Voice B |

---

## 4. Beat Anticipation & Reading Time Math

- **Anticipation Lead (`60–100 ms`):** Trigger the whip entry `2–3 frames` (at 30 fps) *before* the vocal syllable hits, so the phrase crosses the deceleration knee and becomes legible **on the exact vocal onset**.
- **Minimum Legible Hold:** At least `550 ms` for 1–2 words, `900 ms` for 3–5 words, `1300 ms` for 6 words. If vocals run faster than `550 ms` per phrase, merge into a **Vocal-Run Ribbon Marquee** or split cleanly across two stacked lines that arrive together.
- **Line Chunking Rule:** Split phrases on natural breath/musical beats, **never** mid-idiom:
  - Good: `SO BABY PULL ME` / `CLOSER`
  - Good: `IN THE BACK SEAT` / `OF YOUR ROVER`
  - Bad: `SO BABY PULL ME CLOSER IN THE` / `BACK SEAT OF YOUR ROVER`

---

## 5. Footage-Aware Placement & Cant

- **Match background diagonals:** If a drone shot shows a coastal highway or mountain ridge sloping down-right at `-5°`, tilt the floating lyric `-4°` to `-6°` to echo the geometry.
- **Keep faces breathing when possible, embrace overlap when cinematic:** In *Closer*, lyrics frequently float right across shoulders, skies, horizons, and silhouettes without shrinking into tiny bottom subtitles. Place text in the **middle 60% optical sweet spot** (slightly above or below eyes on extreme close-ups, dead-center on wide shots and aerials).
