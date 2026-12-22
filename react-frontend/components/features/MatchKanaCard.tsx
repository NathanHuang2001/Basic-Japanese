import React from "react";
import { MatchCardBase, MatchCardState } from "../../types/types";

const API_BASE = "http://127.0.0.1:8000";

const STATE_CLASS: Record<MatchCardState, string> = {
  idle: "border-secondary",
  selected: "border-primary border-3",
  connected: "border-dark border-2",
  correct: "border-success border-3",
  incorrect: "border-danger border-3",
};

// Left side of the matching game: shows a kana image. The anchor dot on the right edge is where a line starts.
const MatchKanaCard: React.FC<
  MatchCardBase & { character: string; script?: "hiragana" | "katakana"; ref?: React.Ref<HTMLButtonElement> }
> = ({ character, script = "hiragana", index, state = "idle", disabled = false, onSelect, ref }) => {
  return (
    <button
      ref={ref}
      type="button"
      className={`btn bg-white border rounded position-relative p-1 ${STATE_CLASS[state]}`}
      disabled={disabled}
      onClick={() => onSelect?.(index)}
      aria-label={`Kana ${character}`}
      aria-pressed={state === "selected"}
    >
      <img
        src={`${API_BASE}/static/images/${script}/${encodeURIComponent(character)}.png`}
        width="80"
        height="80"
        alt={character}
      />
      <span
        className="position-absolute top-50 end-0 translate-middle-y bg-dark rounded-circle"
        style={{ width: 12, height: 12, marginRight: -6 }}
        aria-hidden="true"
      />
    </button>
  );
};

export default MatchKanaCard;
