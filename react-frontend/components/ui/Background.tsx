'use client'
import { useFetchChar } from "../../lib/ProjectGetter";
import { useMemo } from "react";

const API_BASE = "http://127.0.0.1:8000";

const Background: React.FC = () => {
  const { charList } = useFetchChar(20, "hiragana");

  const positions = useMemo(() => {
    const list = charList ?? [];
    const cols = 8;
    const itemsPerRow = cols / 2; // 4 per row, skip one
    const rows = Math.ceil(list.length / itemsPerRow);

    return list.map((_, i) => {
      const row = Math.floor(i / itemsPerRow);
      const idxInRow = i % itemsPerRow;
      const offset = row % 2; // alternate: 0 or 1
      const col = idxInRow * 2 + offset;
      return {
        top: ((row + 0.5) / rows) * 90 + 5,
        left: (col / (cols - 1)) * 100,
        size: 200,
      };
    });
  }, [charList]);

  return (
    <div
      className="Web-Background"
      style={{
        background: "linear-gradient(135deg, #ffd1dc 0%, #ffb7c5 45%, #ffcba4 100%)",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100vh",
        zIndex: -1,
        overflow: "hidden",
      }}
    >
      {(charList ?? []).map((char, i) => {
        const pos = positions[i];
        return (
          <img
            key={char}
            src={`${API_BASE}/static/images/hiragana/${char}.png`}
            alt={char}
            style={{
              position: "absolute",
              top: `${pos.top}%`,
              left: `${pos.left}%`,
              width: pos.size,
              height: "auto",
              transform: "rotate(-30deg)",
              mixBlendMode: "multiply",
              opacity: 0.35,
              pointerEvents: "none",
            }}
          />
        );
      })}
    </div>
  );
};

export default Background;
