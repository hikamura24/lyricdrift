<div align="center">

<a href="https://hikamura24.github.io/lyricdrift/">
  <img src="assets/hero-banner.svg" alt="lyricdrift — Floating, Drifting & Whip-Sliding Handwritten Kinetic Lyrics by Raze24" width="100%" />
</a>

<br />

# lyricdrift

**Floating, drifting, and whip-sliding handwritten kinetic lyrics for AI coding agents.**

*Created by **Raze24** ([@hikamura24](https://github.com/hikamura24)) · Built with **Remotion**, **`motionmaxxing`**, and **Google Antigravity**.*

<br />

[![Live Demo](https://img.shields.io/badge/▶_Live_Demo-Launch_12_Transitions-FF6A3D?style=for-the-badge)](https://hikamura24.github.io/lyricdrift/)
[![Agent Skill](https://img.shields.io/badge/Agent_Skill-SKILL.md-111111?style=for-the-badge)](SKILL.md)

[![Antigravity](https://img.shields.io/badge/Powered_by-Antigravity-4285F4?style=flat-square)](https://antigravity.google)
[![Remotion](https://img.shields.io/badge/Engine-Remotion_(React)-0B84F3?style=flat-square)](#tools--ecosystem)
[![motionmaxxing](https://img.shields.io/badge/Curves-motionmaxxing_(12_Eases)-ff7a45?style=flat-square)](#measured-motion-physics)
[![Transitions](https://img.shields.io/badge/Transitions-12_Signature_Moves-2ea44f?style=flat-square)](#the-12-signature-transitions)
[![Author](https://img.shields.io/badge/Author-Raze24-8b5cf6?style=flat-square)](https://github.com/hikamura24)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

[▶ Live Demo](https://hikamura24.github.io/lyricdrift/) &nbsp;·&nbsp; [What It Does](#what-this-skill-does) &nbsp;·&nbsp; [Tools & Stack](#tools--ecosystem) &nbsp;·&nbsp; [12 Transitions](#the-12-signature-transitions) &nbsp;·&nbsp; [Physics](#measured-motion-physics) &nbsp;·&nbsp; [Install](#installation)

</div>

---

## What This Skill Does

Give your AI agent **your own video footage + song lyrics** (`.mp4`/`.mov` + text, `.lrc`, or `.srt`), and **`lyricdrift`** turns it into a cinema-grade floating handwritten lyric video — without static PowerPoint slides, dark subtitle bars, or robotic karaoke pills.

### End-to-End Workflow
1. **Input Your Footage & Lyrics** — Drop any live-action clip, travel reel, or music video along with the lyrics (or let your multimodal agent listen and timestamp each line).
2. **Automatic Choreography** — The agent breaks lines into rhythmic 1–6 word chunks, assigns **Voice A** (bold marker) / **Voice B** (slender script) for duets, enforces **Conservation of Momentum** across consecutive slides, and leaves instrumental drops clean.
3. **Preview or Export MP4**:
   - **Instant Browser Preview (HTML + `<video>` Sync):** Overlay `lyricdrift` directly over your video synchronized to `video.currentTime` with zero build step.
   - **Programmatic HD/4K MP4 Render (Remotion + FFmpeg):** Drop the generated cue sheet into [`FloatingLyricStage.tsx`](./examples/remotion/FloatingLyricStage.tsx) and render a crisp final `.mp4` ready for YouTube, Reels, or TikTok.

---

## Tools & Ecosystem

**`lyricdrift`** is designed to work seamlessly with modern AI creative & programmatic video tools:

| Tool / Skill | Role in the `lyricdrift` Pipeline |
| :--- | :--- |
| **Google Antigravity** | Agent runtime, multimodal video/audio analysis, and automatic global/workspace `SKILL.md` discovery |
| **Remotion (React)** | Programmatic frame-accurate MP4 video rendering via [`examples/remotion/FloatingLyricStage.tsx`](./examples/remotion/FloatingLyricStage.tsx) |
| **`motionmaxxing`** | Source of the 12 mathematically fitted easing curves (`snapSettle`, `softLand`, `whip`, `popOver`, `accelExit`, `crashOut`, etc.) and professional cut grammar |
| **HTML5 / CSS / Inline SVG** | Zero-dependency live browser preview with velocity-coupled directional `<feGaussianBlur>` and `5 fps` analog ink boil (`<feTurbulence>`) |
| **FFmpeg** | Optional media trimming, audio/video muxing, and final delivery encoding |

---

## Why `lyricdrift` Exists

Most AI-generated lyric videos look like generic templates: frozen text inside dark boxes with slow crossfades. **`lyricdrift`** encodes the real motion-design craft inspired by Rory Kramer's live-footage ink style (*The Chainsmokers — Closer ft. Halsey*) fused with `motionmaxxing`:

- **Zero Chrome, Pure White Ink** — Handwritten marker & brush-script typography floating directly over live footage without boxes or neon bars.
- **No Dead Frames ("Hand-Held Buoyancy")** — Continuous slow drift, sinusoidal sway, subtle scale creep, and optional `5 fps` analog ink boil on every hold.
- **Conservation of Momentum** — Outgoing and incoming phrases share one virtual-camera vector (`exit Left -> enter Right`, `exit Up -> enter Bottom`) with blurred mid-frame handoffs.
- **Velocity-Coupled Directional Blur** — Real vector-aligned SVG `<feGaussianBlur stdDeviation="blurX blurY">` computed from instantaneous screen speed.
- **Dual-Persona Handwriting** — Distinct marker vs. slender script voices for duets and stacked call-and-response hooks.

---

## Measured Motion Physics

Every move runs on **12 mathematically fitted eases** from `motionmaxxing`'s frame-by-frame analysis of 53 professional motion films (`snapSettle`, `softLand`, `whip`, `glide`, `cruise`, `popOver`, `crashIn`, `accelExit`, `crashOut`, etc.):

<div align="center">
  <img src="assets/curves.svg" alt="lyricdrift Three-Phase Momentum Envelope and Measured Curves" width="100%" />
</div>

> Full curve equations and velocity-coupled blur formulas live in [references/motion-grammar.md](./references/motion-grammar.md).

---

## The 12 Signature Transitions

| # | Transition | Primary Curves | Core Mechanics |
| :-: | :--- | :--- | :--- |
| **T1** | **Oversized Camera-Drop Slam + RGB Split** | `snapSettle` / `crashIn` | Arrives from `2.65x -> 1.0x` with 5-frame cyan/amber chromatic split |
| **T2** | **Horizontal Whip-Slide Push** | `whip` -> `cruise` -> `accelExit` | Right-to-left whip with horizontal shutter blur & momentum handoff |
| **T3** | **Diagonal Whip Handoff** | `whip` -> `cruise` -> `accelExit` | `18°–32°` diagonal vector with `-5.5°` editorial cant & mid-frame overlap |
| **T4** | **Vocal-Run Ribbon Marquee -> Brake** | `cruise` -> `snapSettle` | Continuous right-to-left ribbon (`AND I-I-I-I`) braking hard on punchline (`CAN'T STOP`) |
| **T5** | **Vertical Conveyor Push** | `softLand` -> `cruise` -> `accelExit` | Bottom-to-top vertical smear push with clean Voice A -> Voice B switch |
| **T6** | **Blur-Focus Word Cascade** | `glide` (`4f`/word) | Words resolve in place back-to-back (`14px -> 0` blur) for intimate verses |
| **T7** | **Mid-Glyph Clip-Edge Mask Wipe** | `accelExit` + `softLand` | Erase clip-path slices mid-glyph `100 ms` ahead of reveal mask — zero crossfade |
| **T8** | **Blur-Matched Depth Cut** | `gentleIn` + `crashOut` -> `glide` | Exit ramps to `20px` blur -> hard cut into incoming `1.52x` @ `30px` blur resolving sharp |
| **T9** | **One-Frame Scale Edit Cut + Copy Jump** | 1-frame hard cut | Editorial scale jumps synced with phrase swaps (no zoom tween) |
| **T10** | **Word-Fan Stagger + Late `popOver` + Ghost** | `softLand` + `popOver` (`1.08`) | Uneven `2–4f` word stagger, one tactile late lean, plus `2f` carry-over ghost |
| **T11** | **Hard-Cut Tempo Strobe Flip** | 1-frame beat grid | Rapid 1-word hits (`DON'T / LET / GO / NOW`) with hard 1-frame visibility switches |
| **T12** | **Feathered Wash + Cut-Surviving Anchor** | `softInOut` + `cruise` + `crashOut` | Warm feathered act wash + Duet Stack floating smoothly across 4 footage jump cuts |

👉 **[Open the Interactive Live Demo](https://hikamura24.github.io/lyricdrift/)** *(click `T1`–`T12` to jump to any transition, toggle **Ink Boil**, or click **Hide UI** for clean screen recording)*

---

## Installation

### Antigravity (Global)
```bash
git clone https://github.com/hikamura24/lyricdrift.git ~/.gemini/config/skills/lyricdrift
```

### Antigravity (Workspace / Project-Specific)
```bash
git clone https://github.com/hikamura24/lyricdrift.git .agents/skills/lyricdrift
```

### Claude Code / Cursor / Codex
```bash
# Claude Code
git clone https://github.com/hikamura24/lyricdrift.git ~/.claude/skills/lyricdrift

# Cursor
git clone https://github.com/hikamura24/lyricdrift.git ~/.cursor/skills/lyricdrift

# Codex CLI
git clone https://github.com/hikamura24/lyricdrift.git ~/.codex/skills/lyricdrift
```

---

## Usage Examples

Once installed, prompt your AI agent naturally:

- *"Use `lyricdrift` with my `beach-trip.mp4` and these lyrics to build a Remotion lyric video (Voice A on chorus, Voice B on verse 2)."*
- *"Create an HTML floating handwritten lyric sequence using `lyricdrift` transitions (whip-slides, clip-edge wipes, and a vocal-run marquee)."*
- *"Turn my `.srt` / `.lrc` lyrics into a choreographed `lyricdrift` cue sheet obeying conservation of momentum and clean drop gaps."*

---

## Repository Structure

```text
lyricdrift/
├── SKILL.md                               # Main Agent Skill instructions & 12-transition index
├── README.md                              # Visual documentation, workflow & tools stack
├── index.html                             # GitHub Pages entry redirecting to the live demo
├── LICENSE                                # MIT License (Raze24)
├── .gitignore                             # Clean git ignores
├── assets/
│   ├── hero-banner.svg                    # Custom dusk coastal ink hero banner
│   └── curves.svg                         # 3-phase momentum envelope & measured curves visual
├── references/
│   ├── motion-grammar.md                  # 12 motionmaxxing measured eases + T1–T12 specs
│   ├── camera-choreography.md             # Virtual-camera momentum rules, beat sync & breath gaps
│   ├── typography-and-style.md            # Dual-persona handwriting, organic offsets & SVG filters
│   └── anti-patterns.md                   # Failure modes to eliminate before shipping
└── examples/
    ├── html-gsap-demo/
    │   └── index.html                     # Live interactive browser showcase (all 12 transitions)
    └── remotion/
        └── FloatingLyricStage.tsx         # Reusable Remotion (React) engine (all 12 transitions)
```

---

## Author & License

Created by **Raze24** ([@hikamura24](https://github.com/hikamura24)).  
Licensed under the **MIT License** — see [LICENSE](./LICENSE).
