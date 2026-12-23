import React from "react";

const API_BASE = "http://127.0.0.1:8000";

// Shows the image the backend serves for a kana character, e.g. "あ" -> static/images/hiragana/あ.png.
// It is printed in front of public/grid-background.png, a square with a dotted horizontal and vertical guide
// like the practice squares in a school writing book.
const CharacterImage: React.FC<{
  character: string;
  script?: "hiragana" | "katakana";
  // Pixels, or a CSS length such as "100%" to fill the parent and stay square
  size?: number | string;
  // Use another image instead of the backend's, for text that has no backend image such as kanji
  src?: string;
}> = ({ character, script = "hiragana", size = 200, src }) => {
  const fixed = typeof size === "number";
  return (
    <div
      style={{
        width: size,
        aspectRatio: "1 / 1",
        backgroundImage: "url(/grid-background.png)",
        backgroundSize: "100% 100%",
      }}
    >
      <img
        src={src ?? `${API_BASE}/static/images/${script}/${encodeURIComponent(character)}.png`}
        width={fixed ? size : undefined}
        height={fixed ? size : undefined}
        alt={character}
        style={{ display: "block", width: "100%", height: "100%" }}
      />
    </div>
  );
};

export default CharacterImage;
