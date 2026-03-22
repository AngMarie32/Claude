import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PhoneScreen } from "./components/PhoneScreen";
import { PhoenixInBed, PhoenixFace } from "./components/Phoenix";
import { VoiceoverText, QuoteCard } from "./components/Voiceover";
import { DayMontage } from "./components/DayMontage";
import { FolderAnimation } from "./components/FolderAnimation";
import { EndCard } from "./components/EndCard";

// FPS = 30, total = 85s = 2550 frames
// Scene plan:
//   Scene 1: Hook – phone POV           frames 0–90    (3s)
//   Scene 2: Bedroom + laptop           frames 90–540  (15s)
//   Scene 3: Voiceover text             frames 90–540  (overlay)
//   Scene 4: Day montage                frames 540–1260 (24s)
//   Scene 5: Phoenix confession cam     frames 1260–1620 (12s)
//   Scene 6: Screen recording folders  frames 1620–1920 (10s)
//   Scene 7: Final monologue            frames 1920–2370 (15s)
//   Scene 8: End card                  frames 2370–2550 (6s)

const BackgroundGrain: React.FC<{ opacity?: number }> = ({ opacity = 0.03 }) => {
  const frame = useCurrentFrame();
  // subtle film grain feel via animated SVG noise seed
  return (
    <svg
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity, pointerEvents: "none" }}
    >
      <filter id={`grain-${frame % 3}`}>
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.65"
          numOctaves="3"
          seed={frame % 60}
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#grain-${frame % 3})`} />
    </svg>
  );
};

// ─── Scene 1: Hook ─────────────────────────────────────────────────────────────
const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bgOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const phoneScale = interpolate(frame, [5, 30], [0.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const textOpacity = interpolate(frame, [fps * 2, fps * 2.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#020508" }}>
      <BackgroundGrain opacity={0.04} />
      {/* Ambient glow from phone */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%,-50%)",
        width: 300,
        height: 400,
        borderRadius: "50%",
        background: "rgba(60,100,200,0.08)",
        filter: "blur(60px)",
        opacity: bgOpacity,
      }} />

      {/* POV label */}
      <div style={{
        position: "absolute",
        top: 28,
        left: 32,
        fontSize: 13,
        color: "rgba(255,255,255,0.35)",
        fontFamily: "monospace",
        letterSpacing: 3,
        textTransform: "uppercase",
      }}>
        POV
      </div>

      {/* Phone centered */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: `translate(-50%, -50%) scale(${phoneScale})`,
      }}>
        <PhoneScreen />
      </div>

      {/* "The 2 AM Email" title */}
      <div style={{
        position: "absolute",
        bottom: 60,
        left: "50%",
        transform: "translateX(-50%)",
        opacity: textOpacity,
        textAlign: "center",
      }}>
        <div style={{
          fontSize: 14,
          color: "rgba(255,255,255,0.35)",
          fontFamily: "monospace",
          letterSpacing: 4,
          marginBottom: 6,
        }}>SCRIPT 1</div>
        <div style={{
          fontSize: 28,
          fontWeight: 700,
          color: "white",
          fontFamily: "'Georgia', serif",
          letterSpacing: 1,
        }}>"The 2 AM Email"</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 2: Bedroom ──────────────────────────────────────────────────────────
const BedroomScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // Laptop opens at frame 60 (2s in)
  const laptopOpen = frame > fps * 2;

  const voiceStart = fps * 2.5;

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(180deg, #030610 0%, #05101F 100%)",
      opacity: fadeIn,
    }}>
      <BackgroundGrain opacity={0.03} />

      {/* Dim room ambient */}
      <div style={{
        position: "absolute",
        top: "20%",
        left: "50%",
        transform: "translateX(-50%)",
        width: 500,
        height: 300,
        borderRadius: "50%",
        background: laptopOpen ? "rgba(40,70,160,0.06)" : "rgba(10,20,60,0.03)",
        filter: "blur(80px)",
        transition: "background 0.5s",
      }} />

      {/* Phoenix in bed illustration */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -42%)",
      }}>
        <PhoenixInBed laptopOpen={laptopOpen} />
      </div>

      {/* Voiceover */}
      <div style={{
        position: "absolute",
        bottom: 60,
        left: "50%",
        transform: "translateX(-50%)",
      }}>
        <VoiceoverText
          lines={[
            "My boss sent this at 2:17 AM.",
            "He doesn't expect a reply.",
            "He just wants me to know...",
            "he's thinking about work at 2:17 AM.",
            "And now I am too.",
          ]}
          startFrame={fps * 2.5 | 0}
          lineDelayFrames={55}
        />
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 4: Day Montage ──────────────────────────────────────────────────────
const MontageScene: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0A0E1A 0%, #0D1520 100%)",
      opacity: fadeIn,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
    }}>
      <BackgroundGrain />

      {/* Section header */}
      <div style={{
        position: "absolute",
        top: 30,
        left: "50%",
        transform: "translateX(-50%)",
        fontSize: 13,
        color: "rgba(255,255,255,0.3)",
        fontFamily: "monospace",
        letterSpacing: 4,
      }}>
        A TYPICAL DAY
      </div>

      <DayMontage />
    </AbsoluteFill>
  );
};

// ─── Scene 5: Phoenix to Camera ────────────────────────────────────────────────
const ConfessionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const faceScale = spring({ frame, fps, config: { damping: 200, stiffness: 120 } });

  return (
    <AbsoluteFill style={{
      background: "#050A10",
      opacity: fadeIn,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 50,
    }}>
      <BackgroundGrain opacity={0.04} />

      {/* Subtle vignette */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)",
        pointerEvents: "none",
      }} />

      {/* Phoenix face - larger, to camera */}
      <div style={{
        transform: `scale(${0.9 + faceScale * 0.1})`,
        filter: "drop-shadow(0 0 30px rgba(212,160,23,0.15))",
      }}>
        <PhoenixFace expression="whisper" size={180} />
      </div>

      {/* Quote */}
      <div style={{ maxWidth: 500 }}>
        <QuoteCard
          text="Four years ago, I got 'Exceeds Expectations.' I framed it. Now I realize... that was the peak. A 2.3% raise and more work. That's the reward for being good at this."
          speaker="Phoenix"
          whisper
          enterFrame={20}
        />
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 6: Screen Recording ─────────────────────────────────────────────────
const ScreenRecordScene: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{
      background: "#030810",
      opacity: fadeIn,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      gap: 24,
    }}>
      <BackgroundGrain />

      <div style={{
        fontSize: 13,
        color: "rgba(255,255,255,0.3)",
        fontFamily: "monospace",
        letterSpacing: 4,
        marginBottom: 4,
      }}>
        SCREEN RECORDING
      </div>

      <FolderAnimation />

      <div style={{
        opacity: interpolate(frame, [120, 150], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        fontSize: 16,
        color: "rgba(255,180,180,0.6)",
        fontFamily: "'Georgia', serif",
        fontStyle: "italic",
        marginTop: 8,
      }}>
        Some files tell a story no performance review ever could.
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 7: Final Monologue ──────────────────────────────────────────────────
const FinalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(180deg, #04080F 0%, #07111E 100%)",
      opacity: fadeIn,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      gap: 30,
      padding: "0 80px",
    }}>
      <BackgroundGrain opacity={0.03} />

      {/* Glow behind face */}
      <div style={{
        position: "absolute",
        top: "30%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: 300,
        height: 300,
        borderRadius: "50%",
        background: "rgba(212,160,23,0.04)",
        filter: "blur(80px)",
      }} />

      <PhoenixFace expression="tired" size={110} />

      <VoiceoverText
        lines={[
          "I don't know when I lost the spark.",
          "But I know exactly when I realized it was gone.",
          "",
          "And I'm documenting what comes next.",
          "Because I can't do another year of this.",
        ]}
        startFrame={20}
        lineDelayFrames={65}
        style={{ textAlign: "center" }}
      />
    </AbsoluteFill>
  );
};

// ─── Root Composition ──────────────────────────────────────────────────────────
export const PhoenixVideo: React.FC = () => {
  const FPS = 30;

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {/* Scene 1: Hook (0–90) */}
      <Sequence from={0} durationInFrames={90}>
        <HookScene />
      </Sequence>

      {/* Scene 2: Bedroom + voiceover (90–540) */}
      <Sequence from={90} durationInFrames={450}>
        <BedroomScene />
      </Sequence>

      {/* Scene 4: Day Montage (540–1260) */}
      <Sequence from={540} durationInFrames={720}>
        <MontageScene />
      </Sequence>

      {/* Scene 5: Confession (1260–1620) */}
      <Sequence from={1260} durationInFrames={360}>
        <ConfessionScene />
      </Sequence>

      {/* Scene 6: Screen recording (1620–1920) */}
      <Sequence from={1620} durationInFrames={300}>
        <ScreenRecordScene />
      </Sequence>

      {/* Scene 7: Final monologue (1920–2370) */}
      <Sequence from={1920} durationInFrames={450}>
        <FinalScene />
      </Sequence>

      {/* Scene 8: End card (2370–2550) */}
      <Sequence from={2370} durationInFrames={180}>
        <AbsoluteFill>
          <EndCard />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
