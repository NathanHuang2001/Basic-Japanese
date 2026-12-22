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

// Right side of the matching game: shows a romaji image. The anchor dot on the left edge is where a line ends.
const MatchRomanjiCard: React.FC<MatchCardBase & { reading: string; ref?: React.Ref<HTMLButtonElement> }> = ({
  reading,
  index,
  state = "idle",
  disabled = false,
  onSelect,
  ref,
}) => {
  return (
    <button
      ref={ref}
      type="button"
      className={`btn bg-white border rounded position-relative p-1 ${STATE_CLASS[state]}`}
      disabled={disabled}
      onClick={() => onSelect?.(index)}
      aria-label={`Romaji ${reading}`}
      aria-pressed={state === "selected"}
    >
      <img
        src={`${API_BASE}/static/images/romanji/${reading}.png`}
        width="80"
        height="80"
        alt={reading}
      />
      <span
        className="position-absolute top-50 start-0 translate-middle-y bg-dark rounded-circle"
        style={{ width: 12, height: 12, marginLeft: -6 }}
        aria-hidden="true"
      />
    </button>
  );
};

export default MatchRomanjiCard;
