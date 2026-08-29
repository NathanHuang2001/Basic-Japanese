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

    return (
    <div>
        <button onClick={handleSubmit}>
            Submit
        </button>
        <Container className="quizCardArea">
            <Row className='my-custom-row g-4' id='QuestionCards'>
                {charList.map((characters, index) => (
                <Col key={characters}>{characters}
                </Col>
              ))}
            </Row>
        </Container>
        {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}

export default Quiz;