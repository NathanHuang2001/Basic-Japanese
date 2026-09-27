import { Container, Row, Col, Form, Stack, Button } from "react-bootstrap";
import "./Quiz";
import ManyCard from "../component/ManyCard";
import SingleCard from "../component/SingleCard";
import {
  useFetchChar,
  useFetchRomanjiCheck,
  useHandleInputChange,
} from "../rest-api/ProjectGetter";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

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
            <input
              type="radio"
              className="btn-check"
              onClick={() => setQuizSelect(1)}
              checked
            />{" "}
            Single
          </label>
          <label className="btn btn-secondary">
            <input
              type="radio"
              className="btn-check"
              onClick={() => setQuizSelect(2)}
            />{" "}
            Many
          </label>
        </div>
        {quizSelect === 1 ? (
          <>
            <Row className="card--List">
              {charList.map((characters: string, index: number) => (
                <Col key={characters}>
                  <ManyCard
                    character={characters}
                    result={
                      result_set.has(characters)
                        ? 1
                        : data?.correct_char
                          ? 2
                          : 0
                    }
                    index={index}
                    handleChange={handleChange}
                    inputValues={inputValues}
                  />
                </Col>
              ))}
            </Row>
          </>
        ) : quizSelect === 2 ? (
          <>
            <SingleCard
              character={charList[currentIndex]}
              result={
                result_set.has(charList[currentIndex])
                  ? 1
                  : data?.correct_char
                    ? 2
                    : 0
              }
              index={currentIndex}
              setCurrentIndex={setCurrentIndex}
              inputValues={inputValues}
              length={charList.length}
              handleChange={handleChange}
            />
          </>
        ) : null}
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
