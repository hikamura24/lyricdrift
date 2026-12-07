// lyricdrift — Floating Kinetic Lyrics Engine (by Raze24)
// Fuses Rory Kramer's live-footage ink style with motionmaxxing's 12 measured curves.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

// =============================================================================
// motionmaxxing 12 Measured Eases (fitted to 53 professional motion films)
// =============================================================================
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
  const a = Math.pow(t, p);
  const b = Math.pow(1 - t, p);
  return a / (a + b);
};

export const EASE = {
  crashIn: guard(snapOver(2.0, 0.19, 0.218)),
  popOver: guard(spring(2.67, 4.36)),
  bounceHard: guard(spring(1.34, 5.07)),
  snapSettle: guard(snapRamp(0.942, 0.118)),
  softLand: guard(expoOut(3.41)),
  whip: guard(powerOut(2.52)),
  glide: guard(powerOut(1.7)),
  cruise: guard((t) => t),
  softInOut: guard(smoothP(1.42)),
  gentleIn: guard(powerIn(2.07)),
  accelExit: guard(powerIn(2.6)),
  crashOut: guard(powerIn(3.97)),
};

export type LyricDirection =
  | "left"
  | "right"
  | "up"
  | "down"
  | "bottom"
  | "bottom-right"
  | "top-left";

export type LyricMove =
  | "slam"          // T1: Oversized Camera-Drop Slam + RGB Split
  | "slide"         // T2/T3/T5: Horizontal, Diagonal, or Vertical Whip-Slide
  | "marquee"       // T4: Vocal-Run Ribbon Marquee -> Hard Brake
  | "blur-cascade"  // T6: Blur-Focus Word Cascade (4f/word)
  | "clip-wipe-out" // T7a: Mid-Glyph Clip-Edge Erase
  | "clip-wipe-in"  // T7b: Mid-Glyph Clip-Edge Reveal
  | "blur-cut-out"  // T8a: Blur-Matched Depth Cut Exit
  | "blur-cut-in"   // T8b: Blur-Matched Depth Cut Entry
  | "scale-cut"     // T9: One-Frame Scale Edit Cut + Copy Jump
  | "word-fan"      // T10: Word-Fan Stagger + Late popOver
  | "strobe"        // T11: Hard-Cut Tempo Strobe Flip
  | "anchor";       // T12: Cut-Surviving Floating Anchor

export type LyricVoice = "a" | "b" | "duet";

export interface LyricLine {
  text: string;
  offsetX?: number;
  voice?: "a" | "b";
}

export interface ScaleCutBeat {
  at: number;
  scale: number;
  rot: number;
  lines: LyricLine[];
}

export interface StrobeSlot {
  at: number;
  text: string;
  scale: number;
  rot: number;
}

export interface LyricCue {
  id: string;
  voice: LyricVoice;
  hero?: boolean;
  move: LyricMove;
  enterDir?: LyricDirection;
  exitDir?: LyricDirection;
  startSec: number;
  endSec: number;
  cantDeg?: number;
  lines?: LyricLine[];
  marqueePrefix?: string[];
  punchline?: string;
  beats?: ScaleCutBeat[];
  slots?: StrobeSlot[];
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const dirVector = (dir: LyricDirection | undefined, w: number, h: number) => {
  switch (dir) {
    case "right": return { x: w * 0.9, y: 0 };
    case "left": return { x: -w * 0.9, y: 0 };
    case "bottom":
    case "down": return { x: 0, y: h * 0.7 };
    case "up": return { x: 0, y: -h * 0.7 };
    case "bottom-right": return { x: w * 0.72, y: h * 0.38 };
    case "top-left": return { x: -w * 0.72, y: -h * 0.38 };
    default: return { x: 0, y: 0 };
  }
};

const BASE_SHADOW = "0 2px 22px rgba(0,0,0,0.32), 0 0 42px rgba(0,0,0,0.16)";

function evalCue(cue: LyricCue, t: number, w: number, h: number, phase: number) {
  const dur = Math.max(0.01, cue.endSec - cue.startSec);
  const local = t - cue.startSec;
  const holdP = clamp01(local / dur);

  // Always-on buoyant float layer
  const floatX = Math.sin(t * 1.15 + phase) * 6;
  const floatY = Math.cos(t * 0.9 + phase) * 7.5;
  const floatRot = Math.sin(t * 0.75 + phase) * 0.85;

  let x = 0;
  let y = 0;
  let scale = 1.0 + holdP * 0.048;
  let rot = (cue.cantDeg ?? 0) + floatRot;
  let opacity = 0.95;
  let isoBlur = 0;
  let clipPath = "none";
  let textShadow = BASE_SHADOW;

  if (cue.move === "slam") {
    const entryDur = 0.36;
    const exitDur = 0.22;
    const exitStart = dur - exitDur;
    if (local < entryDur) {
      const p = clamp01(local / entryDur);
      const e = EASE.snapSettle(p);
      scale = 2.65 - e * 1.65;
      opacity = clamp01(p / 0.22) * 0.96;
      isoBlur = (1 - e) * 14;
      const rgb = Math.max(0, 1 - local / 0.2);
      if (rgb > 0.02) {
        const dx = (rgb * 12).toFixed(1);
        const dy = (rgb * 4).toFixed(1);
        textShadow = `${-dx}px 0 rgba(70,235,255,${(rgb * 0.75).toFixed(2)}), ${dx}px ${-dy}px rgba(255,175,70,${(rgb * 0.75).toFixed(2)}), ${BASE_SHADOW}`;
      }
    } else if (local < exitStart) {
      scale = 1.0 + ((local - entryDur) / Math.max(0.01, exitStart - entryDur)) * 0.06;
    } else {
      const ep = clamp01((local - exitStart) / exitDur);
      const v = dirVector(cue.exitDir ?? "left", w, h);
      x = v.x * EASE.accelExit(ep);
      y = v.y * EASE.accelExit(ep);
      opacity = interpolate(ep, [0.55, 1], [0.96, 0], { extrapolateLeft: "clamp" });
    }
  } else if (cue.move === "marquee") {
    const brakeTime = dur * 0.62;
    const exitDur = 0.22;
    const exitStart = dur - exitDur;
    if (local < brakeTime) {
      const p = clamp01(local / brakeTime);
      x = (1 - (0.82 * p + 0.18 * EASE.glide(p))) * (w * 0.92) - w * 0.2;
      opacity = clamp01(local / 0.14) * 0.95;
    } else if (local < exitStart) {
      const sp = clamp01((local - brakeTime) / 0.24);
      x = -w * 0.2 - EASE.snapSettle(sp) * (w * 0.08) - (local - brakeTime) * 10;
      scale = 1.02 + sp * 0.06;
    } else {
      const ep = clamp01((local - exitStart) / exitDur);
      x = -w * 0.28 - EASE.crashOut(ep) * (w * 0.98);
      opacity = interpolate(ep, [0.55, 1], [0.95, 0], { extrapolateLeft: "clamp" });
    }
  } else if (cue.move === "clip-wipe-out") {
    const wipeDur = 0.34;
    const wipeStart = dur - wipeDur;
    x = -local * 14;
    if (local >= wipeStart) {
      const wp = clamp01((local - wipeStart) / wipeDur);
      clipPath = `inset(0 0 0 ${(EASE.accelExit(wp) * 102).toFixed(1)}%)`;
      x -= EASE.accelExit(wp) * 65;
    }
  } else if (cue.move === "clip-wipe-in") {
    const revDur = 0.36;
    const exitDur = 0.22;
    const exitStart = dur - exitDur;
    x = -local * 10;
    if (local < revDur) {
      clipPath = `inset(0 ${((1 - EASE.softLand(clamp01(local / revDur))) * 102).toFixed(1)}% 0 0)`;
    } else if (local >= exitStart) {
      const ep = clamp01((local - exitStart) / exitDur);
      clipPath = `inset(0 0 0 ${(EASE.accelExit(ep) * 102).toFixed(1)}%)`;
      x -= EASE.accelExit(ep) * 55;
    }
  } else if (cue.move === "blur-cut-out") {
    const rampDur = 0.32;
    const rampStart = dur - rampDur;
    if (local < 0.22) {
      x = (1 - EASE.whip(clamp01(local / 0.22))) * (w * 0.55);
    } else if (local >= rampStart) {
      const rp = clamp01((local - rampStart) / rampDur);
      scale = 1.0 - EASE.crashOut(rp) * 0.42;
      isoBlur = EASE.gentleIn(rp) * 20;
      opacity = 0.95 - rp * 0.35;
    }
  } else if (cue.move === "blur-cut-in") {
    const resDur = 0.34;
    const exitDur = 0.22;
    const exitStart = dur - exitDur;
    if (local < resDur) {
      const e = EASE.glide(clamp01(local / resDur));
      scale = 1.52 - e * 0.52;
      isoBlur = (1 - e) * 30;
      opacity = 0.72 + e * 0.24;
    } else if (local >= exitStart) {
      const ep = clamp01((local - exitStart) / exitDur);
      const v = dirVector(cue.exitDir ?? "left", w, h);
      x = v.x * EASE.accelExit(ep);
      opacity = interpolate(ep, [0.55, 1], [0.95, 0], { extrapolateLeft: "clamp" });
    }
  } else if (cue.move === "scale-cut" && cue.beats?.length) {
    let active = cue.beats[0];
    for (const b of cue.beats) {
      if (local >= b.at) active = b;
    }
    const bl = local - active.at;
    scale = active.scale + bl * 0.04;
    rot = active.rot + floatRot * 0.5;
    x = -bl * 14;
  } else if (cue.move === "strobe" && cue.slots?.length) {
    let idx = 0;
    for (let i = 0; i < cue.slots.length; i++) {
      if (local >= cue.slots[i].at) idx = i;
    }
    const slot = cue.slots[idx];
    const sl = local - slot.at;
    scale = slot.scale + sl * 0.08;
    rot = slot.rot;
    x = (idx % 2 === 0 ? -1 : 1) * sl * 18;
    opacity = 0.97;
  } else if (cue.move === "blur-cascade" || cue.move === "word-fan") {
    const exitDur = 0.22;
    const exitStart = dur - exitDur;
    if (local >= exitStart) {
      const ep = clamp01((local - exitStart) / exitDur);
      const v = dirVector(cue.exitDir ?? "up", w, h);
      x = v.x * EASE.accelExit(ep);
      y = v.y * EASE.accelExit(ep);
      opacity = interpolate(ep, [0.55, 1], [0.95, 0], { extrapolateLeft: "clamp" });
    }
  } else {
    // slide (T2, T3, T5) & anchor (T12)
    const entryDur = cue.move === "anchor" ? 0.3 : 0.25;
    const exitDur = 0.22;
    const exitStart = dur - exitDur;
    const inVec = dirVector(cue.enterDir ?? "right", w, h);
    const outVec = dirVector(cue.exitDir ?? "left", w, h);
    const driftX = (outVec.x !== 0 ? Math.sign(outVec.x) : -Math.sign(inVec.x)) * local * 12;
    const driftY = (outVec.y !== 0 ? Math.sign(outVec.y) : -Math.sign(inVec.y)) * local * 9;
    const entryEase = cue.enterDir === "bottom" ? EASE.softLand : EASE.whip;
    const exitEase = cue.move === "anchor" ? EASE.crashOut : EASE.accelExit;

    if (local < entryDur) {
      const e = entryEase(clamp01(local / entryDur));
      x = inVec.x * (1 - e) + driftX;
      y = inVec.y * (1 - e) + driftY;
      opacity = clamp01(local / (entryDur * 0.35)) * 0.95;
    } else if (local < exitStart) {
      x = driftX;
      y = driftY;
      if (cue.move === "anchor") {
        scale += Math.pow(Math.max(0, 1 - ((local % 0.6) / 0.22)), 2) * 0.035;
      }
    } else {
      const ep = clamp01((local - exitStart) / exitDur);
      const e = exitEase(ep);
      x = driftX + outVec.x * e;
      y = driftY + outVec.y * e;
      opacity = interpolate(ep, [0.55, 1], [0.95, 0], { extrapolateLeft: "clamp" });
    }
  }

  return {
    x: x + (cue.move === "strobe" ? 0 : floatX),
    y: y + (cue.move === "strobe" ? 0 : floatY),
    rot,
    scale,
    opacity,
    isoBlur,
    clipPath,
    textShadow,
    local,
  };
}

export interface FloatingLyricStageProps {
  cues: LyricCue[];
  voiceAFont?: string;
  voiceBFont?: string;
  enableInkBoil?: boolean;
}

export const FloatingLyricStage: React.FC<FloatingLyricStageProps> = ({
  cues,
  voiceAFont = '"Rock Salt", "Permanent Marker", cursive',
  voiceBFont = '"Caveat", cursive',
  enableInkBoil = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  const prevT = Math.max(0, (frame - 1) / fps);
  const boilSeed = (Math.floor(t * 5) % 12) + 1;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }} aria-hidden>
        <defs>
          {cues.map((cue, idx) => {
            if (t < cue.startSec || t > cue.endSec) return null;
            const cur = evalCue(cue, t, width, height, idx * 1.7);
            const prev = evalCue(cue, prevT, width, height, idx * 1.7);
            const norm = fps / 30;
            const blurX = Math.min(32, Math.abs((cur.x - prev.x) * norm) * 0.38) + cur.isoBlur;
            const blurY = Math.min(32, Math.abs((cur.y - prev.y) * norm) * 0.38) + cur.isoBlur;

            return (
              <filter key={cue.id} id={`fkl-blur-${cue.id}`} x="-50%" y="-50%" width="200%" height="200%">
                <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves={2} seed={boilSeed} result="noise" />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale={enableInkBoil && cue.move !== "strobe" ? 1.7 : 0}
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result="boiled"
                />
                <feGaussianBlur
                  in="boiled"
                  stdDeviation={`${blurX < 0.7 ? 0 : blurX.toFixed(1)} ${blurY < 0.7 ? 0 : blurY.toFixed(1)}`}
                />
              </filter>
            );
          })}
        </defs>
      </svg>

      {cues.map((cue, idx) => {
        if (t < cue.startSec || t > cue.endSec) return null;
        const st = evalCue(cue, t, width, height, idx * 1.7);
        const isB = cue.voice === "b";

        // Active lines for scale-cut / strobe
        let activeLines = cue.lines ?? [];
        if (cue.move === "scale-cut" && cue.beats?.length) {
          let active = cue.beats[0];
          for (const b of cue.beats) if (st.local >= b.at) active = b;
          activeLines = active.lines;
        }
        let activeStrobeText = "";
        if (cue.move === "strobe" && cue.slots?.length) {
          let active = cue.slots[0];
          for (const s of cue.slots) if (st.local >= s.at) active = s;
          activeStrobeText = active.text;
        }

        let wordCounter = 0;

        return (
          <div
            key={cue.id}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              color: "#FAF9F5",
              textAlign: "center",
              whiteSpace: "nowrap",
              fontFamily: isB ? voiceBFont : voiceAFont,
              fontSize: cue.hero ? (isB ? width * 0.095 : width * 0.082) : isB ? width * 0.062 : width * 0.044,
              lineHeight: isB ? 1.04 : 1.26,
              textShadow: st.textShadow,
              opacity: st.opacity,
              clipPath: st.clipPath,
              filter: `url(#fkl-blur-${cue.id})`,
              transform: `translate(-50%, -50%) translate3d(${st.x}px, ${st.y}px, 0) rotate(${st.rot}deg) scale(${st.scale})`,
            }}
          >
            {cue.move === "strobe" ? (
              activeStrobeText
            ) : cue.move === "marquee" ? (
              <div style={{ display: "inline-flex", gap: "0.65em", alignItems: "baseline" }}>
                {(cue.marqueePrefix ?? []).map((tok, i) => <span key={i}>{tok}</span>)}
                <span style={{ fontSize: "1.18em", marginLeft: "0.4em" }}>{cue.punchline}</span>
              </div>
            ) : (
              activeLines.map((line, li) => (
                <div
                  key={li}
                  style={{
                    fontFamily: line.voice === "b" ? voiceBFont : line.voice === "a" ? voiceAFont : undefined,
                    fontSize: line.voice === "b" ? "1.35em" : undefined,
                    transform: `translateX(${line.offsetX ?? 0}px)`,
                  }}
                >
                  {line.text.split(" ").map((raw, wi) => {
                    const isEm = raw.startsWith("*") && raw.endsWith("*");
                    const word = isEm ? raw.slice(1, -1) : raw;
                    const gIdx = wordCounter++;
                    let wStyle: React.CSSProperties = {
                      display: "inline-block",
                      margin: "0 0.14em",
                      fontSize: isEm ? "1.18em" : undefined,
                    };

                    if (cue.move === "blur-cascade") {
                      const wp = clamp01((st.local - gIdx * 0.14) / 0.28);
                      const e = EASE.glide(wp);
                      const b = (1 - e) * 14;
                      wStyle = {
                        ...wStyle,
                        opacity: clamp01(wp / 0.65),
                        filter: b > 0.4 ? `blur(${b.toFixed(1)}px)` : undefined,
                        transform: `translateY(${(1 - e) * 18}px)`,
                      };
                    } else if (cue.move === "word-fan") {
                      const delays = [0, 0.08, 0.14, 0.22, 0.29, 0.36];
                      const d = delays[gIdx] ?? gIdx * 0.07;
                      const wp = clamp01((st.local - d) / (isEm ? 0.48 : 0.34));
                      const e = isEm ? EASE.popOver(wp) : EASE.softLand(wp);
                      const fanOff = Math.max(18, 48 - gIdx * 6);
                      const ws = isEm ? 0.82 + e * 0.18 : 1;
                      wStyle = {
                        ...wStyle,
                        opacity: clamp01(wp / 0.35),
                        transform: `translateY(${(1 - e) * fanOff}px) scale(${ws})`,
                      };
                    }

                    return (
                      <span key={wi} style={wStyle}>
                        {word}
                      </span>
                    );
                  })}
                </div>
              ))
            )}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
