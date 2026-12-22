export interface Items {
  id: number;
  name: string;
  createdAt: string;
}

export interface Result {
  correct_char: number;
  total: number;
  incorrect_list: string[];
}
export type MatchCardState = "idle" | "selected" | "connected" | "correct" | "incorrect";

// Attributes shared by every card in the matching game
export interface MatchCardBase {
  index: number;
  state?: MatchCardState;
  disabled?: boolean;
  onSelect?: (index: number) => void;
}

// Result of the last check for each kana card of the matching game, by card index
export type MatchStatus = Record<number, "correct" | "incorrect">;
