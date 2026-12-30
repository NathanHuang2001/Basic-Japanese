import React from "react";
import { API_BASE } from "@/lib/api";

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
    // The image is laid over the box with position:absolute, so the box's height comes only from its aspect ratio.
    // With an in-flow image (height: 100%) Safari takes the image's own 400px height instead.
    <div
      style={{
        position: "relative",
        width: size,
        height: fixed ? size : undefined,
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
        style={{ position: "absolute", inset: 0, display: "block", width: "100%", height: "100%" }}
      />
    </div>
  );
};

export default CharacterImage;
