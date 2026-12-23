'use client'
import { Dispatch, SetStateAction, useCallback, useEffect, useLayoutEffect, useState } from "react";
import { connect, disconnect, ownerOf, Connections } from "@/lib/matchConnections";
import { MatchCardState, MatchStatus, Result } from "@/types/types";

type Line = { left: number; x1: number; y1: number; x2: number; y2: number };

const LINE_COLOR: Record<MatchCardState, string> = {
  idle: "#212529",
  selected: "#0d6efd",
  connected: "#212529",
  correct: "#198754",
  incorrect: "#dc3545",
};

// Removes the given keys from the status of the checked cards
function clearStatus(status: MatchStatus, lefts: (number | undefined)[]): MatchStatus {
  const next = { ...status };
  lefts.forEach((left) => {
    if (left !== undefined) delete next[left];
  });
  return next;
}

// Click handling and card states for the matching game: click a kana, then click its romaji to connect them.
// Any change to a connection clears the check result of the cards it touches.
export function useMatchSelection({
  connections,
  setConnections,
  selected,
  setSelected,
  status,
  setStatus,
  setScore,
}: {
  connections: Connections;
  setConnections: Dispatch<SetStateAction<Connections>>;
  selected: number | null;
  setSelected: Dispatch<SetStateAction<number | null>>;
  status: MatchStatus;
  setStatus: Dispatch<SetStateAction<MatchStatus>>;
  setScore: Dispatch<SetStateAction<Result | null>>;
}) {
  // Cards whose answer was correct are locked so only the mistakes can be corrected
  const isLeftLocked = (left: number) => status[left] === "correct";
  const isRightLocked = (right: number) => {
    const owner = ownerOf(connections, right);
    return owner !== undefined && isLeftLocked(owner);
  };

  const handleSelectLeft = (left: number) => {
    if (isLeftLocked(left)) return;
    if (selected === left) {
      setSelected(null);
      return;
    }
    if (connections[left] !== undefined) {
      // Clicking a connected card removes its line and picks it up again
      setConnections((c) => disconnect(c, left));
      setStatus((s) => clearStatus(s, [left]));
      setScore(null);
    }
    setSelected(left);
  };

  const handleSelectRight = (right: number) => {
    if (isRightLocked(right)) return;
    const owner = ownerOf(connections, right);
    if (selected !== null) {
      setConnections((c) => connect(c, selected, right));
      setStatus((s) => clearStatus(s, [selected, owner]));
      setSelected(null);
      setScore(null);
    } else if (owner !== undefined) {
      setConnections((c) => disconnect(c, owner));
      setStatus((s) => clearStatus(s, [owner]));
      setScore(null);
    }
  };

  const leftState = (left: number): MatchCardState => {
    if (selected === left) return "selected";
    if (status[left]) return status[left];
    return connections[left] !== undefined ? "connected" : "idle";
  };

  const rightState = (right: number): MatchCardState => {
    const owner = ownerOf(connections, right);
    if (owner === undefined) return "idle";
    return status[owner] ?? "connected";
  };

  return { isLeftLocked, isRightLocked, handleSelectLeft, handleSelectRight, leftState, rightState };
}

// Draws one line per connection, from the right edge of a kana card to the left edge of its romaji card.
// Coordinates are measured against the board, so this must be rendered inside it, after both columns.
const MatchLines: React.FC<{
  boardRef: React.RefObject<HTMLElement | null>;
  leftRefs: React.RefObject<(HTMLElement | null)[]>;
  rightRefs: React.RefObject<(HTMLElement | null)[]>;
  connections: Connections;
  getState: (left: number) => MatchCardState;
  // Remeasure when the cards change
  charList: string[];
  romanjiList: string[];
}> = ({ boardRef, leftRefs, rightRefs, connections, getState, charList, romanjiList }) => {
  const [lines, setLines] = useState<Line[]>([]);

  const measure = useCallback(() => {
    const board = boardRef.current;
    if (!board) return;
    const boardBox = board.getBoundingClientRect();
    const next: Line[] = [];
    Object.entries(connections).forEach(([left, right]) => {
      const leftEl = leftRefs.current[Number(left)];
      const rightEl = rightRefs.current[right];
      if (!leftEl || !rightEl) return;
      const a = leftEl.getBoundingClientRect();
      const b = rightEl.getBoundingClientRect();
      next.push({
        left: Number(left),
        x1: a.right - boardBox.left,
        y1: a.top + a.height / 2 - boardBox.top,
        x2: b.left - boardBox.left,
        y2: b.top + b.height / 2 - boardBox.top,
      });
    });
    setLines(next);
  }, [boardRef, leftRefs, rightRefs, connections]);

  useLayoutEffect(measure, [measure, charList, romanjiList]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  return (
    <svg className="position-absolute top-0 start-0 w-100 h-100 pe-none overflow-visible" aria-hidden="true">
      {lines.map((line) => (
        <line
          key={line.left}
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
          stroke={LINE_COLOR[getState(line.left)]}
          strokeWidth={3}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
};

export default MatchLines;
