import { Container, Row, Col, Form } from 'react-bootstrap';
import './Quiz';
import { useFetchChar, useFetchRomanjiCheck, useHandleInputChange } from '../component/ProjectGetter';
import { useState } from 'react';

function Quiz() {
    const { charList } = useFetchChar(5, 'hiragana');
    const { inputValues, handleChange } = useHandleInputChange(5);
    const {data, setData, loading, error, handleSubmit} = useFetchRomanjiCheck(inputValues, charList);
    const API_BASE = "http://127.0.0.1:8000";

    return (
    <div>
        <button onClick={handleSubmit}>
            Submit
        </button>
        <Container className="quizCardArea">
            <Row className='card--List'>
                {charList.map((characters: string, index: number) => (
                    <Col key={characters}>
                        <img src={`${API_BASE}/static/images/hiragana/${characters}.png`} className="img-fluid" alt="Logo" />
                        <input className='text-center' type='text'
                        key={index}
                        value={inputValues[index]}
                        onChange={(e) => handleChange(index, e)}/>
                    </Col>
                ))}
            </Row>
        </Container>
        {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}

export default Quiz;