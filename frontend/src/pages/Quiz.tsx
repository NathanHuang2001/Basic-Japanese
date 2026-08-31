import React from 'react';
import { useState } from 'react';
import axios from 'axios';
import { Result } from '../types';
import { Container, Row, Col } from 'react-bootstrap';
import './Quiz';
import { useFetchChar, useFetchRomanjiCheck } from '../component/ProjectGetter';

function Quiz() {
    const {data, setData, loading, error, handleSubmit} = useFetchRomanjiCheck();
    const { charList } = useFetchChar(5, 'hiragana');
    const API_BASE = "http://127.0.0.1:8000";

    return (
    <div>
        <button onClick={handleSubmit}>
            Submit
        </button>
        <Container className="quizCardArea">
            <Row className='my-custom-row g-4' id='QuestionCards'>
                {charList.map((characters, index) => (
                <Col key={characters}>
                <img src={`${API_BASE}/static/images/hiragana/${characters}.png`} style={{flex: 1}} alt="Logo" />
                </Col>
              ))}
            </Row>
        </Container>
        {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}

export default Quiz;