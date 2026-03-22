import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const VoiceoverText: React.FC<{
  lines: string[];
  startFrame?: number;
  lineDelayFrames?: number;
  style?: React.CSSProperties;
}> = ({ lines, startFrame = 0, lineDelayFrames = 40, style }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        maxWidth: 700,
        textAlign: "center",
        ...style,
      }}
    >
      {lines.map((line, i) => {
        const lineStart = startFrame + i * lineDelayFrames;
        const opacity = interpolate(frame, [lineStart, lineStart + 20], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const y = interpolate(frame, [lineStart, lineStart + 20], [10, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={i}
            style={{
              opacity,
              transform: `translateY(${y}px)`,
              fontSize: 22,
              color: "rgba(255,255,255,0.92)",
              fontFamily: "'Georgia', serif",
              lineHeight: 1.6,
              textShadow: "0 2px 12px rgba(0,0,0,0.8)",
              fontStyle: "italic",
            }}
          >
            {line}
          </div>
        );
      })}
    </div>
  );
};

export const QuoteCard: React.FC<{
  text: string;
  speaker?: string;
  enterFrame?: number;
  whisper?: boolean;
}> = ({ text, speaker, enterFrame = 0, whisper = false }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [enterFrame, enterFrame + 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(frame, [enterFrame, enterFrame + 25], [0.95, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale})`,
        background: "rgba(0,0,0,0.55)",
        border: "1px solid rgba(255,200,100,0.25)",
        borderLeft: "4px solid #D4A017",
        borderRadius: "0 12px 12px 0",
        padding: "18px 24px",
        maxWidth: 680,
        backdropFilter: "blur(4px)",
      }}
    >
      <div
        style={{
          fontSize: whisper ? 20 : 23,
          color: "rgba(255,255,255,0.9)",
          fontFamily: "'Georgia', serif",
          lineHeight: 1.65,
          fontStyle: "italic",
        }}
      >
        {whisper && (
          <span style={{ color: "#D4A017", fontSize: 14, display: "block", marginBottom: 4 }}>
            [whispered]
          </span>
        )}
        "{text}"
      </div>
      {speaker && (
        <div
          style={{
            marginTop: 10,
            fontSize: 13,
            color: "#D4A017",
            fontFamily: "monospace",
            textAlign: "right",
          }}
        >
          — {speaker}
        </div>
      )}
    </div>
  );
};
