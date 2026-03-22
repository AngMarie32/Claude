import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const FileExplorerRow: React.FC<{
  name: string;
  type: "folder" | "file";
  enterFrame: number;
  selected?: boolean;
  closing?: boolean;
  closeFrame?: number;
}> = ({ name, type, enterFrame, selected, closing, closeFrame = 0 }) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [enterFrame, enterFrame + 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const closeOpacity =
    closing && frame > closeFrame
      ? interpolate(frame, [closeFrame, closeFrame + 15], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  return (
    <div
      style={{
        opacity: opacity * closeOpacity,
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 12px",
        borderRadius: 6,
        background: selected ? "rgba(74,127,255,0.3)" : "transparent",
        border: selected ? "1px solid rgba(74,127,255,0.5)" : "1px solid transparent",
        marginBottom: 4,
        cursor: "default",
      }}
    >
      <span style={{ fontSize: 16 }}>{type === "folder" ? "📁" : "📄"}</span>
      <span
        style={{
          fontSize: 14,
          color: selected ? "#7AA3FF" : "rgba(255,255,255,0.8)",
          fontFamily: "monospace",
        }}
      >
        {name}
      </span>
      {selected && (
        <span
          style={{
            marginLeft: "auto",
            fontSize: 11,
            color: "#7AA3FF",
            fontFamily: "monospace",
          }}
        >
          ← selected
        </span>
      )}
    </div>
  );
};

export const FolderAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0-3s): Open "Career Goals" folder
  // Phase 2 (3-5s): Close it
  // Phase 3 (5-7s): Open "Exit_Strategy" folder
  const phase1End = fps * 3;
  const phase2End = fps * 5;
  const phase3Start = fps * 5;

  const windowOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const careerFolderSelected = frame < phase1End;
  const exitFolderSelected = frame > phase3Start;

  // Career folder contents fade out at phase2
  const careerContentsOpacity =
    frame > phase1End
      ? interpolate(frame, [phase1End, phase1End + 20], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  // Exit folder contents fade in at phase3
  const exitContentsOpacity =
    frame > phase3Start
      ? interpolate(frame, [phase3Start, phase3Start + 20], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <div
      style={{
        opacity: windowOpacity,
        width: 520,
        background: "#1A1A2E",
        border: "1px solid rgba(255,255,255,0.15)",
        borderRadius: 10,
        overflow: "hidden",
        boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
        fontFamily: "monospace",
      }}
    >
      {/* Title bar */}
      <div
        style={{
          background: "#252540",
          padding: "8px 14px",
          display: "flex",
          alignItems: "center",
          gap: 8,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            background: "#FF5F57",
          }}
        />
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            background: "#FFBD2E",
          }}
        />
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            background: "#28C840",
          }}
        />
        <span
          style={{
            marginLeft: 8,
            fontSize: 12,
            color: "rgba(255,255,255,0.5)",
          }}
        >
          Documents / Phoenix /
        </span>
      </div>

      {/* File browser */}
      <div style={{ display: "flex", height: 260 }}>
        {/* Sidebar */}
        <div
          style={{
            width: 160,
            background: "#151525",
            padding: 10,
            borderRight: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {["Documents", "Downloads", "Desktop", "Pictures"].map((item, i) => (
            <div
              key={item}
              style={{
                padding: "5px 8px",
                fontSize: 12,
                color: "rgba(255,255,255,0.4)",
                borderRadius: 4,
                marginBottom: 2,
              }}
            >
              {item}
            </div>
          ))}
        </div>

        {/* Main area */}
        <div style={{ flex: 1, padding: 14 }}>
          <FileExplorerRow
            name="Career Goals 2019-2024"
            type="folder"
            enterFrame={10}
            selected={careerFolderSelected}
          />
          <FileExplorerRow
            name="Performance Reviews"
            type="folder"
            enterFrame={20}
          />
          <FileExplorerRow name="Benefits_Summary.pdf" type="file" enterFrame={25} />
          <FileExplorerRow
            name="Exit_Strategy"
            type="folder"
            enterFrame={phase3Start + 5}
            selected={exitFolderSelected}
          />

          {/* Career Goals contents */}
          {careerContentsOpacity > 0 && (
            <div
              style={{
                opacity: careerContentsOpacity,
                marginTop: 8,
                paddingLeft: 20,
                borderLeft: "2px solid rgba(74,127,255,0.3)",
              }}
            >
              {[
                "VP by 35.docx",
                "leadership_track.pdf",
                "dreams_2019.txt",
              ].map((f, i) => (
                <div
                  key={f}
                  style={{
                    fontSize: 12,
                    color: "rgba(255,255,255,0.35)",
                    padding: "3px 8px",
                    fontFamily: "monospace",
                  }}
                >
                  📄 {f}
                </div>
              ))}
            </div>
          )}

          {/* Exit Strategy contents */}
          {exitContentsOpacity > 0 && (
            <div
              style={{
                opacity: exitContentsOpacity,
                marginTop: 8,
                paddingLeft: 20,
                borderLeft: "2px solid rgba(255,100,100,0.4)",
              }}
            >
              {[
                "financial_runway.xlsx",
                "job_boards_bookmarks.txt",
                "resignation_letter_draft.docx",
                "therapy_notes.txt",
              ].map((f, i) => (
                <div
                  key={f}
                  style={{
                    fontSize: 12,
                    color: "rgba(255,180,180,0.7)",
                    padding: "3px 8px",
                    fontFamily: "monospace",
                  }}
                >
                  📄 {f}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
