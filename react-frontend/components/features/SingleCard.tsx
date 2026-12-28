import { Button, Stack } from "react-bootstrap";
import React from "react";
const API_BASE = "http://127.0.0.1:8000";
const QuizCard: React.FC<{
  character: string;
  result: number;
  index: number;
  setCurrentIndex: React.Dispatch<React.SetStateAction<number>>;
  handleChange: (index: number, e: React.ChangeEvent<HTMLInputElement>) => void;
  inputValues: string[];
  script?: "hiragana" | "katakana";
  length: number;
}> = ({ character, result, index, setCurrentIndex, inputValues, length, handleChange, script = "hiragana" }) => {
  return (
    <div className="w-100 d-flex align-items-center justify-content-center gap-3 my-2">
      <Button
        name="previous"
        aria-label="Previous"
        variant="outline-secondary"
        className="fw-bold"
        onClick={() => setCurrentIndex(Math.max(0, index - 1))}
      >
        {"<<<"}
      </Button>
      <Stack
        style={{ width: "230px" }}
        className="p-2 d-flex flex-column align-items-center border flex-grow-0"
        gap={1}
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
          className="form-control border-dark text-center w-100"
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
      <Button
        name="next"
        aria-label="Next"
        variant="outline-secondary"
        className="fw-bold"
        onClick={() => setCurrentIndex(Math.min(length - 1, index + 1))}
      >
        {">>>"}
      </Button>
    </div>
  );
};
export default QuizCard;
