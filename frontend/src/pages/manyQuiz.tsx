import { Container, Row, Col, Form, Stack } from "react-bootstrap";
import "./manyQuiz";
import {
  useFetchChar,
  useFetchRomanjiCheck,
  useHandleInputChange,
} from "../component/ProjectGetter";
import { useState } from "react";

function ManyQuiz() {
  const { charList } = useFetchChar(6, "hiragana");
  const { inputValues, handleChange } = useHandleInputChange(6);
  const { data, setData, loading, error, handleSubmit } = useFetchRomanjiCheck(
    inputValues,
    charList,
  );
  const API_BASE = "http://127.0.0.1:8000";
  const result_set: Set<string> = new Set(data?.incorrect_list);

  return (
    <div>
      <Container className="w-80 d-flex align-items-center justify-content-center flex-column">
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
                    <span className={result_set.has(characters) ? "badge bg-danger" : "badge bg-success"}>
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
          {data && `You got ${data.correct_char} out of ${data.total} correct!`}
        </span>
        <button
          type="button"
          className="btn btn-outline-primary btn-lg"
          onClick={handleSubmit}
        >
          Submit
        </button>
      </Container>
    </div>
  );
}

export default ManyQuiz;
