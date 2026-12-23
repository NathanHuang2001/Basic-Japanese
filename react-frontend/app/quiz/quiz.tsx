'use client'

import { useState } from "react";
import { Row, Col } from "react-bootstrap";
import AmountStepper from "@/components/ui/AmountStepper";
import PageContainer from "@/components/ui/PageContainer";
import "./quiz.module.css";
import ManyCard from "@/components/features/ManyCard";
import SingleCard from "@/components/features/SingleCard";
import {
  useFetchChar,
  useFetchRomanjiCheck,
  useHandleInputChange,
} from "@/lib/ProjectGetter";


export default function Quiz() {
  const [amount, setAmount] = useState(10);
  const { charList } = useFetchChar(amount, "hiragana");
  const { inputValues, handleChange } = useHandleInputChange(charList.length);
  const { data, setData, handleSubmit } = useFetchRomanjiCheck(
    inputValues,
    charList,
  );
  const result_set: Set<string> = new Set(data?.incorrect_list);
  const [currentIndex, setCurrentIndex] = useState(0);
  // A new set of characters starts without a result and on the first card
  const [shownList, setShownList] = useState(charList);
  if (shownList !== charList) {
    setShownList(charList);
    setData(null);
    setCurrentIndex(0);
  }
  const [quizSelect, setQuizSelect] = useState(2);

  return (
    <div>
      <PageContainer>
        <div className="d-flex align-items-center justify-content-center flex-wrap gap-3">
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
          <div className="d-flex align-items-center gap-2">
            <span className="text-muted">Characters</span>
            <AmountStepper value={amount} onChange={setAmount} min={1} max={104} label="Number of characters" />
          </div>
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
      </PageContainer>
    </div>
  );
}