'use client'

import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./quiz.module.css";
import ManyCard from "@/components/features/ManyCard";
import SingleCard from "@/components/features/SingleCard";
import {
  useFetchChar,
  useFetchRomanjiCheck,
  useHandleInputChange,
} from "@/lib/ProjectGetter";


export default function Quiz() {
  const { charList } = useFetchChar(20, "hiragana");
  const { inputValues, handleChange } = useHandleInputChange(20);
  const { data, handleSubmit } = useFetchRomanjiCheck(
    inputValues,
    charList,
  );
  const result_set: Set<string> = new Set(data?.incorrect_list);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [quizSelect, setQuizSelect] = useState(2);

  return (
    <div>
      <Container className="w-80 d-flex align-items-center justify-content-center flex-column bg-white border border-dark p-4">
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
        {quizSelect === 2 ? (
          <>
            <Row className="card--List justify-content-center g-2">
              {charList.map((characters: string, index: number) => (
                <Col key={characters} xs="auto">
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
        ) : quizSelect === 1 ? (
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
        {/* Fixed-height slot so the Submit button doesn't move when the score appears */}
        <div className="d-flex align-items-center justify-content-center" style={{ height: "2.5rem" }}>
          <span className="badge text-success fs-5">
            {data && `You got ${data.correct_char} out of ${data.total} correct!`}
          </span>
        </div>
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