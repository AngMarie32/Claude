import React from "react";
import { interpolate, useCurrentFrame, spring, useVideoConfig } from "remotion";

export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mainOpacity = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lineScale = interpolate(frame, [10, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const questionOpacity = interpolate(frame, [55, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = Math.sin(frame * 0.08) * 0.03 + 1;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        background: "radial-gradient(ellipse at center, #0D1B2A 0%, #060D14 100%)",
      }}
    >
      {/* Divider line */}
      <div
        style={{
          width: `${lineScale * 200}px`,
          height: 1,
          background:
            "linear-gradient(90deg, transparent, #D4A017, transparent)",
          marginBottom: 8,
        }}
      />

      {/* Main text */}
      <div
        style={{
          opacity: mainOpacity,
          fontSize: 36,
          fontWeight: 700,
          color: "white",
          fontFamily: "'Georgia', serif",
          letterSpacing: 1,
          textAlign: "center",
        }}
      >
        Not advice.
      </div>
      <div
        style={{
          opacity: mainOpacity,
          fontSize: 36,
          fontWeight: 700,
          color: "white",
          fontFamily: "'Georgia', serif",
          letterSpacing: 1,
          textAlign: "center",
        }}
      >
        Just processing.
      </div>

      {/* Divider */}
      <div
        style={{
          width: `${lineScale * 200}px`,
          height: 1,
          background:
            "linear-gradient(90deg, transparent, rgba(212,160,23,0.4), transparent)",
          margin: "8px 0",
        }}
      />

      {/* Sub text */}
      <div
        style={{
          opacity: subOpacity,
          fontSize: 18,
          color: "rgba(255,255,255,0.5)",
          fontFamily: "monospace",
          textAlign: "center",
          letterSpacing: 0.5,
        }}
      >
        #corporatelife #burnout #9to5 #quietquitting
      </div>

      {/* Question */}
      <div
        style={{
          opacity: questionOpacity,
          transform: `scale(${pulse})`,
          marginTop: 20,
          padding: "14px 28px",
          background: "rgba(212,160,23,0.12)",
          border: "1px solid rgba(212,160,23,0.4)",
          borderRadius: 12,
          fontSize: 20,
          color: "#FFD566",
          fontFamily: "'Georgia', serif",
          fontStyle: "italic",
          textAlign: "center",
        }}
      >
        Have you checked your 2 AM emails?
      </div>

      {/* Timer badge */}
      <div
        style={{
          opacity: subOpacity,
          position: "absolute",
          bottom: 30,
          right: 40,
          fontSize: 12,
          color: "rgba(255,255,255,0.25)",
          fontFamily: "monospace",
        }}
      >
        85s / ep.1
      </div>
    </div>
  );
};
