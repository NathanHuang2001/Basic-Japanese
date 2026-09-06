import { Container, Row, Col, Form } from "react-bootstrap";
import "./Quiz";
import {
  useFetchChar,
  useFetchRomanjiCheck,
  useHandleInputChange,
} from "../component/ProjectGetter";
import { useState } from "react";

function Quiz() {
  const { charList } = useFetchChar(6, "hiragana");
  const { inputValues, handleChange } = useHandleInputChange(6);
  const { data, setData, loading, error, handleSubmit } = useFetchRomanjiCheck(
    inputValues,
    charList,
  );
  const API_BASE = "http://127.0.0.1:8000";

  return (
    <div>
      <Container className="w-80 d-flex align-items-center justify-content-center flex-column">
        <Row className="card--List">
          {charList.map((characters: string, index: number) => (
            <Col key={characters}>
              <Container
                style={{ maxWidth: "250px", maxHeight: "250px" }}
                className="p-0.5 my-0.5 d-flex flex-column align-items-center border"
              >
                <img
                  src={`${API_BASE}/static/images/hiragana/${characters}.png`}
                  width="200"
                  height="200"
                  alt="Logo"
                />
                <input
                  className="text-center"
                  type="text"
                  key={index}
                  value={inputValues[index]}
                  onChange={(e) => handleChange(index, e)}
                />
              </Container>
            </Col>
          ))}
        </Row>
        {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
        <button onClick={handleSubmit}>Submit</button>
      </Container>
    </div>
  );
}

export default Quiz;
