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
  length: number;
}> = ({ character, result, index, setCurrentIndex, inputValues, length, handleChange }) => {
  return (
    <Stack
              style={{ maxWidth: "230px", maxHeight: "250px" }}
              className="p-0.5 my-0.5 d-flex flex-column align-items-center border"
            >
              <div>
                <Button
                  name="previous"
                  onClick={() => setCurrentIndex(Math.max(0, index - 1))}
                >
                  Previous
                </Button>
                <img
                  src={`${API_BASE}/static/images/hiragana/${character}.png`}
                  width="200"
                  height="200"
                  alt="Logo"
                />
                <Button
                  name="next"
                  onClick={() =>
                    setCurrentIndex(
                      Math.min(length - 1, index + 1),
                    )
                  }
                >
                  Next
                </Button>
              </div>

              {result !== 0 && (
        <span className={result === 1 ? "badge bg-danger" : "badge bg-success"}>
          {result === 1 ? "Incorrect" : "Correct"}
        </span>
      )}
              <input
                className="text-center"
                type="text"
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
