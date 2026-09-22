import { Container, Row, Col, Form, Stack, Button } from "react-bootstrap";
import "./manyQuiz";
import {
  useFetchChar,
  useFetchRomanjiCheck,
  useHandleInputChange,
} from "../component/ProjectGetter";
import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';   

function ManyQuiz() {
  const { charList } = useFetchChar(6, "hiragana");
  const { inputValues, handleChange } = useHandleInputChange(6);
  const { data, setData, loading, error, handleSubmit } = useFetchRomanjiCheck(
    inputValues,
    charList,
  );
  const API_BASE = "http://127.0.0.1:8000";
  const result_set: Set<string> = new Set(data?.incorrect_list);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [quizSelect, setQuizSelect] = useState(1);

  return (
    <div>
      <Container className="w-80 d-flex align-items-center justify-content-center flex-column">
        <div className="btn-group btn-group-toggle" data-toggle="buttons">
          <label className="btn btn-secondary">
            <input type="radio" className="btn-check" onClick={() => setQuizSelect(1)} checked /> Single
          </label>
          <label className="btn btn-secondary">
            <input type="radio" className="btn-check" onClick={() => setQuizSelect(2)} /> Many
          </label>
        </div>
        {quizSelect === 1 ? (
          <>
            <Row className="card--List">
              {charList.map((characters: string, index: number) => (
                <Col key={characters}>
                  <Stack
                    style={{ maxWidth: "230px", maxHeight: "250px" }}
                    className="p-0.5 my-0.5 d-flex flex-column align-items-center border"
                  >
                    <img
                      src={`${API_BASE}/static/images/hiragana/${characters}.png`}
                      width="200"
                      height="200"
                      alt="Logo"
                    />
                    {data && (
                      <span
                        className={
                          result_set.has(characters)
                            ? "badge bg-danger"
                            : "badge bg-success"
                        }
                      >
                        {result_set.has(characters) ? "Incorrect" : "Correct"}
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
                      disabled={!result_set.has(characters) && data !== null}
                    />
                  </Stack>
                </Col>
              ))}
            </Row>
            <span className="badge text-success fs-5">
              {data &&
                `You got ${data.correct_char} out of ${data.total} correct!`}
            </span>
            <button
              type="button"
              className="btn btn-outline-primary btn-lg"
              onClick={handleSubmit}
            >
              Submit
            </button>
          </>
        ) : quizSelect === 2 ?(
          <>
            <Stack
              style={{ maxWidth: "230px", maxHeight: "250px" }}
              className="p-0.5 my-0.5 d-flex flex-column align-items-center border"
            >
              <div>
                <Button
                  name="previous"
                  onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
                >
                  Previous
                </Button>
                <img
                  src={`${API_BASE}/static/images/hiragana/${charList[currentIndex]}.png`}
                  width="200"
                  height="200"
                  alt="Logo"
                />
                <Button
                  name="next"
                  onClick={() =>
                    setCurrentIndex(
                      Math.min(charList.length - 1, currentIndex + 1),
                    )
                  }
                >
                  Next
                </Button>
              </div>

              {data && (
                <span
                  className={
                    result_set.has(charList[currentIndex])
                      ? "badge bg-danger"
                      : "badge bg-success"
                  }
                >
                  {result_set.has(charList[currentIndex])
                    ? "Incorrect"
                    : "Correct"}
                </span>
              )}
              <input
                className="text-center"
                type="text"
                key={currentIndex}
                value={inputValues[currentIndex]}
                onChange={(e) => {
                  handleChange(currentIndex, e);
                }}
                disabled={
                  !result_set.has(charList[currentIndex]) && data !== null
                }
              />
            </Stack>
            <span className="badge text-success fs-5">
              {data &&
                `You got ${data.correct_char} out of ${data.total} correct!`}
            </span>
            <button
              type="button"
              className="btn btn-outline-primary btn-lg"
              onClick={handleSubmit}
            >
              Submit
            </button>
          </>
        ): null}
      </Container>
    </div>
  );
}

export default ManyQuiz;
