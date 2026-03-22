import React from "react";

// SVG illustration of Phoenix - middle-aged blonde woman
export const PhoenixFace: React.FC<{
  expression?: "neutral" | "tired" | "whisper" | "dead-eyes";
  size?: number;
}> = ({ expression = "neutral", size = 120 }) => {
  const eyeStyle =
    expression === "dead-eyes"
      ? { rx: 8, ry: 3 }
      : expression === "tired"
      ? { rx: 8, ry: 5 }
      : { rx: 8, ry: 7 };

  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 120 156" fill="none">
      {/* Hair - blonde, shoulder length with slight waves */}
      <ellipse cx="60" cy="45" rx="45" ry="48" fill="#D4A017" />
      <path d="M15 55 Q10 100 20 130 Q30 115 25 90 Z" fill="#C4920D" />
      <path d="M105 55 Q110 100 100 130 Q90 115 95 90 Z" fill="#C4920D" />
      <path d="M20 80 Q15 110 22 135 Q30 120 28 95 Z" fill="#D4A017" />
      <path d="M100 80 Q105 110 98 135 Q90 120 92 95 Z" fill="#D4A017" />
      {/* Neck */}
      <rect x="50" y="108" width="20" height="25" rx="5" fill="#FDDCB5" />
      {/* Face */}
      <ellipse cx="60" cy="72" rx="36" ry="40" fill="#FDDCB5" />
      {/* Subtle age lines */}
      <path d="M35 65 Q38 63 41 65" stroke="#E8C4A0" strokeWidth="0.8" fill="none" />
      <path d="M79 65 Q82 63 85 65" stroke="#E8C4A0" strokeWidth="0.8" fill="none" />
      {/* Eyes */}
      <ellipse cx="44" cy="72" rx={eyeStyle.rx} ry={eyeStyle.ry} fill="white" />
      <ellipse cx="76" cy="72" rx={eyeStyle.rx} ry={eyeStyle.ry} fill="white" />
      <circle cx="44" cy="72" r="5" fill="#6B5B3E" />
      <circle cx="76" cy="72" r="5" fill="#6B5B3E" />
      <circle cx="46" cy="70" r="1.5" fill="black" />
      <circle cx="78" cy="70" r="1.5" fill="black" />
      {/* Glint */}
      <circle cx="47" cy="69" r="1" fill="white" />
      <circle cx="79" cy="69" r="1" fill="white" />
      {/* Eyebrows */}
      <path d="M36 63 Q44 60 52 63" stroke="#8B6914" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M68 63 Q76 60 84 63" stroke="#8B6914" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Nose */}
      <path d="M57 78 Q60 88 63 78" stroke="#D4A574" strokeWidth="1.2" fill="none" />
      <ellipse cx="56" cy="84" rx="3" ry="2" fill="#D4A574" opacity="0.5" />
      <ellipse cx="64" cy="84" rx="3" ry="2" fill="#D4A574" opacity="0.5" />
      {/* Mouth */}
      {expression === "whisper" ? (
        <ellipse cx="60" cy="95" rx="8" ry="4" fill="#C98080" />
      ) : (
        <path
          d="M50 95 Q60 100 70 95"
          stroke="#C98080"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      )}
      {/* Subtle cheek flush */}
      <ellipse cx="36" cy="82" rx="8" ry="5" fill="#F4A0A0" opacity="0.2" />
      <ellipse cx="84" cy="82" rx="8" ry="5" fill="#F4A0A0" opacity="0.2" />
    </svg>
  );
};

export const PhoenixInBed: React.FC<{ laptopOpen?: boolean }> = ({
  laptopOpen = false,
}) => (
  <svg width="320" height="220" viewBox="0 0 320 220" fill="none">
    {/* Bed/pillow */}
    <rect x="20" y="120" width="280" height="80" rx="8" fill="#4A6FA5" opacity="0.7" />
    <ellipse cx="160" cy="130" rx="100" ry="25" fill="#E8E8E8" />
    {/* Blanket */}
    <path d="M20 145 Q160 135 300 145 L300 200 Q160 195 20 200 Z" fill="#2C3E6B" />
    {/* Body under blanket */}
    <ellipse cx="160" cy="165" rx="80" ry="30" fill="#3A5490" opacity="0.6" />
    {/* Head positioned on pillow */}
    <g transform="translate(120, 75)">
      <PhoenixFace expression="dead-eyes" size={80} />
    </g>
    {/* Laptop if open */}
    {laptopOpen && (
      <g transform="translate(170, 130)">
        <rect x="0" y="-20" width="100" height="65" rx="4" fill="#2A2A2A" />
        <rect x="3" y="-17" width="94" height="55" rx="2" fill="#1A2A4A" />
        {/* Screen glow */}
        <rect x="3" y="-17" width="94" height="55" rx="2" fill="#4A7FFF" opacity="0.15" />
        {/* Tiny email lines */}
        <rect x="10" y="-10" width="60" height="3" rx="1" fill="#7AA3FF" opacity="0.8" />
        <rect x="10" y="-5" width="50" height="2" rx="1" fill="#7AA3FF" opacity="0.5" />
        <rect x="10" y="0" width="70" height="2" rx="1" fill="#7AA3FF" opacity="0.5" />
        <rect x="10" y="5" width="45" height="2" rx="1" fill="#7AA3FF" opacity="0.3" />
        {/* Laptop base */}
        <rect x="-5" y="45" width="110" height="8" rx="2" fill="#1A1A1A" />
      </g>
    )}
  </svg>
);

export const PhoenixAtDesk: React.FC<{ time: string; activity?: string }> = ({
  time,
  activity,
}) => (
  <div style={{ position: "relative", display: "inline-block" }}>
    <svg width="260" height="200" viewBox="0 0 260 200" fill="none">
      {/* Desk */}
      <rect x="10" y="145" width="240" height="12" rx="3" fill="#8B6914" />
      <rect x="20" y="157" width="8" height="40" fill="#6B4F10" />
      <rect x="232" y="157" width="8" height="40" fill="#6B4F10" />
      {/* Monitor */}
      <rect x="80" y="70" width="120" height="78" rx="4" fill="#1A1A1A" />
      <rect x="83" y="73" width="114" height="68" rx="2" fill="#0D1B2A" />
      {/* Screen content - work emails */}
      <rect x="88" y="78" width="70" height="3" rx="1" fill="#4A7FFF" opacity="0.8" />
      <rect x="88" y="84" width="90" height="2" rx="1" fill="#4A7FFF" opacity="0.4" />
      <rect x="88" y="89" width="60" height="2" rx="1" fill="#4A7FFF" opacity="0.4" />
      <rect x="88" y="100" width="50" height="3" rx="1" fill="#FF4A4A" opacity="0.6" />
      <rect x="88" y="106" width="80" height="2" rx="1" fill="#4A7FFF" opacity="0.3" />
      {/* Monitor stand */}
      <rect x="133" y="148" width="14" height="8" rx="1" fill="#333" />
      <rect x="120" y="153" width="40" height="4" rx="2" fill="#333" />
      {/* Chair back */}
      <rect x="95" y="90" width="18" height="55" rx="4" fill="#4A4A4A" opacity="0.3" />
      {/* Phoenix sitting */}
      <g transform="translate(100, 60)">
        <PhoenixFace expression="tired" size={55} />
      </g>
      {/* Body/shoulders */}
      <rect x="112" y="130" width="36" height="20" rx="4" fill="#2C5282" />
    </svg>
    <div
      style={{
        position: "absolute",
        top: 4,
        left: 8,
        fontSize: 13,
        fontWeight: 700,
        color: "#FFD700",
        fontFamily: "monospace",
        background: "rgba(0,0,0,0.6)",
        padding: "2px 6px",
        borderRadius: 4,
      }}
    >
      {time}
    </div>
    {activity && (
      <div
        style={{
          position: "absolute",
          bottom: 4,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 11,
          color: "#aaa",
          fontFamily: "monospace",
          whiteSpace: "nowrap",
        }}
      >
        {activity}
      </div>
    )}
  </div>
);
