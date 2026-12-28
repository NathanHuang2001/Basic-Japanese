import { Stack } from "react-bootstrap";
import React from "react";

const API_BASE = "http://127.0.0.1:8000";

const QuizCard: React.FC<{
  character: string;
  result: number;
  index: number;
  handleChange: (index: number, e: React.ChangeEvent<HTMLInputElement>) => void;
  inputValues: string[];
  script?: "hiragana" | "katakana";
}> = ({ character, result, index, handleChange, inputValues, script = "hiragana" }) => {
  return (
    <Stack
      style={{ maxWidth: "230px" }}
      className="p-0.5 my-0.5 d-flex flex-column align-items-center border"
    >
      <img
        src={`${API_BASE}/static/images/${script}/${character}.png`}
        width="200"
        height="200"
        alt="Logo"
      />
      {/* Fixed-height slot so the card doesn't grow when the result badge appears */}
      <div className="d-flex align-items-center justify-content-center" style={{ height: "24px" }}>
        {result !== 0 && (
          <span className={result === 1 ? "badge bg-danger" : "badge bg-success"}>
            {result === 1 ? "Incorrect" : "Correct"}
          </span>
        )}
      </div>
      <input
        className="form-control border-dark text-center"
        type="text"
        autoComplete="off"
        key={index}
        value={inputValues[index]}
        onChange={(e) => {
          handleChange(index, e);
        }}
        disabled={result === 2}
      />
    </Stack>
  );
};

export default QuizCard;
