import React from "react";

// Red hanko-style seal with 文字 (moji, "written characters") written vertically, tilted like a stamp
const Seal: React.FC<{ size?: number }> = ({ size = 30 }) => {
  return (
    <span
      aria-hidden="true"
      className="d-inline-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0"
      style={{
        width: size,
        height: size * (4 / 3),
        background: "#c92a2a",
        borderRadius: size * 0.2,
        transform: "rotate(-4deg)",
        boxShadow: "0 2px 6px rgba(201, 42, 42, 0.35)",
        writingMode: "vertical-rl",
        fontSize: size * 0.48,
        lineHeight: 1,
      }}
    >
      文字
    </span>
  );
};

export default Seal;
