import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const PhoneScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phone lights up after 0.5s
  const screenOpacity = interpolate(frame, [fps * 0.5, fps * 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Notification slide down
  const notifY = interpolate(frame, [fps * 1, fps * 1.8], [-60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: 240,
        height: 480,
        background: "#0A0A0A",
        borderRadius: 32,
        border: "6px solid #2A2A2A",
        overflow: "hidden",
        position: "relative",
        boxShadow: `0 0 ${40 * screenOpacity}px rgba(100, 150, 255, 0.3)`,
      }}
    >
      {/* Lock screen */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `rgba(15,25,50,${screenOpacity})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Status bar */}
        <div
          style={{
            width: "100%",
            padding: "12px 16px 6px",
            display: "flex",
            justifyContent: "space-between",
            fontSize: 11,
            color: "rgba(255,255,255,0.8)",
            fontFamily: "monospace",
          }}
        >
          <span>AT&T</span>
          <span style={{ fontWeight: 700, color: "#FF4444" }}>2:17 AM</span>
          <span>🔋</span>
        </div>

        {/* Big clock */}
        <div
          style={{
            marginTop: 60,
            fontSize: 56,
            fontWeight: 200,
            color: "white",
            fontFamily: "monospace",
            letterSpacing: -2,
          }}
        >
          2:17
        </div>
        <div
          style={{
            fontSize: 13,
            color: "rgba(255,255,255,0.6)",
            fontFamily: "monospace",
          }}
        >
          Sunday, March 22
        </div>

        {/* Email notification */}
        <div
          style={{
            position: "absolute",
            top: 50,
            left: 12,
            right: 12,
            background: "rgba(40,40,50,0.95)",
            borderRadius: 16,
            padding: "10px 14px",
            transform: `translateY(${notifY}px)`,
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 4,
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                background: "#1D6AE5",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
              }}
            >
              ✉️
            </div>
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.9)",
                  fontFamily: "monospace",
                }}
              >
                Mail
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: "rgba(255,255,255,0.4)",
                  fontFamily: "monospace",
                }}
              >
                now
              </div>
            </div>
          </div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "white",
              fontFamily: "monospace",
              marginBottom: 2,
            }}
          >
            From: D. Harmon (Boss)
          </div>
          <div
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,0.7)",
              fontFamily: "monospace",
              lineHeight: 1.4,
            }}
          >
            "Quick thought on tomorrow's deck..."
          </div>
        </div>
      </div>
    </div>
  );
};
