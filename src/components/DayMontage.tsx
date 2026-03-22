import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { PhoenixAtDesk } from "./Phoenix";

type MomentProps = {
  time: string;
  label: string;
  detail: string;
  color: string;
  strikethrough?: boolean;
};

const Moment: React.FC<MomentProps & { enterFrame: number }> = ({
  time,
  label,
  detail,
  color,
  strikethrough,
  enterFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [enterFrame, enterFrame + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const x = interpolate(frame, [enterFrame, enterFrame + 25], [-40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const strikeProgress = strikethrough
    ? interpolate(frame, [enterFrame + 30, enterFrame + 55], [0, 100], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${x}px)`,
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "12px 20px",
        background: "rgba(0,0,0,0.4)",
        borderRadius: 12,
        borderLeft: `4px solid ${color}`,
        marginBottom: 12,
        backdropFilter: "blur(6px)",
      }}
    >
      <div
        style={{
          fontSize: 20,
          fontWeight: 700,
          color,
          fontFamily: "monospace",
          minWidth: 90,
        }}
      >
        {time}
      </div>
      <div style={{ position: "relative" }}>
        <div
          style={{
            fontSize: 19,
            color: "white",
            fontFamily: "'Georgia', serif",
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontSize: 13,
            color: "rgba(255,255,255,0.5)",
            fontFamily: "monospace",
          }}
        >
          {detail}
        </div>
        {/* Strikethrough animation */}
        {strikethrough && (
          <div
            style={{
              position: "absolute",
              top: "40%",
              left: 0,
              height: 2,
              width: `${strikeProgress}%`,
              background: "#FF4444",
              transition: "none",
            }}
          />
        )}
      </div>
    </div>
  );
};

export const DayMontage: React.FC = () => {
  const frame = useCurrentFrame();

  const moments: (MomentProps & { enterFrame: number })[] = [
    {
      time: "7:30 AM",
      label: "Already at desk",
      detail: "Before the coffee. Before the sun.",
      color: "#FFD700",
      enterFrame: 0,
    },
    {
      time: "12:00 PM",
      label: "Lunch at desk",
      detail: "Sad salad. Three unread Slack pings.",
      color: "#FF8C00",
      enterFrame: 45,
    },
    {
      time: "6:00 PM",
      label: '"Heading out!"',
      detail: "(sits back down)",
      color: "#4ADE80",
      strikethrough: true,
      enterFrame: 90,
    },
    {
      time: "9:00 PM",
      label: "Parking garage",
      detail: "Last one again.",
      color: "#888",
      enterFrame: 135,
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        maxWidth: 620,
      }}
    >
      {moments.map((m) => (
        <Moment key={m.time} {...m} />
      ))}
    </div>
  );
};
