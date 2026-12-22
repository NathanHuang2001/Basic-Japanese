'use client'

import {useState, useEffect} from 'react';
import {Items, MatchStatus, Result} from '../types/types';
import {Connections} from './matchConnections';
import axios from 'axios';

// Test here, use for fetching Item model from django
export function useFetchItems() {
  const [items, setItems] = useState<Items[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const response = await axios.get<Items[]>('http://localhost:8000/api/items/');
                setItems(response.data);
            } catch (err) {
                setError('Error fetching items');
            } finally {
                setLoading(false);
            }
        };

        fetchItems();
    }, []);

    return { items, loading, error };
}

// Fetch initial japanese character list
export function useFetchChar(amount: Number, script_type: string) {
    const [charList, setCharList] = useState([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    
    const formData = new FormData();
    formData.append('amount', JSON.stringify(amount));
    formData.append('script_type', script_type);
    
    useEffect(() => {
        const fetchCharList = async () => {
            try {
                const response = await axios.post('http://localhost:8000/api/romanji/initialize/', formData);
                setCharList(response.data.char_list);
            } catch (err) {
                setError('Error fetching items');
            } finally {
                setLoading(false);
            }
        };
        fetchCharList();
    }, []);
    return {charList, loading, error};
}

// Fetch the characters and the shuffled romaji readings for the matching game
export function useFetchMatch(amount: number, script_type: string) {
    const [charList, setCharList] = useState<string[]>([]);
    const [romanjiList, setRomanjiList] = useState<string[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        const fetchMatch = async () => {
            try {
                const response = await axios.post('http://localhost:8000/api/romanji/initialize/', {
                    amount,
                    script_type,
                    component: 'match',
                });
                setCharList(response.data.char_list);
                setRomanjiList(response.data.romanji_list);
            } catch (err) {
                setError('Error fetching characters');
            } finally {
                setLoading(false);
            }
        };
        fetchMatch();
    }, [amount, script_type]);
    return {charList, romanjiList, loading, error};
}
// Submit the connected pairs of the matching game and keep the result of each kana card.
// An unconnected kana is sent as an empty string, which counts as wrong.
export function useFetchMatchCheck(charList: string[], romanjiList: string[], connections: Connections, script_type: string) {
    const [status, setStatus] = useState<MatchStatus>({});
    const [score, setScore] = useState<Result | null>(null);
    const [submitting, setSubmitting] = useState<boolean>(false);
    const handleSubmit = async () => {
        setSubmitting(true);
        try {
            const answers = charList.map((_, i) =>
                connections[i] !== undefined ? romanjiList[connections[i]] : "",
            );
            const response = await axios.post<Result>('http://localhost:8000/api/romanji/check/', {
                input_char: answers,
                answer_char: charList,
                script_type,
            });
            const wrong = new Set(response.data.incorrect_list);
            const next: MatchStatus = {};
            charList.forEach((character, i) => {
                next[i] = wrong.has(character) ? "incorrect" : "correct";
            });
            setStatus(next);
            setScore(response.data);
        } catch (err) {
            setScore(null);
        } finally {
            setSubmitting(false);
        }
    };
    return {status, setStatus, score, setScore, submitting, handleSubmit};
}
// Fetch romaji check to verify japanese characters
export function useFetchRomanjiCheck(inputValues: string[], answerValues: string[]) {
    const [data, setData] = useState<Result | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await axios.post('http://localhost:8000/api/romanji/check/',{
                input_char: inputValues,
                answer_char: answerValues,
                script_type: 'hiragana',
            });
            setData(response.data);
        } catch (err) {
            setError('Error fetching items');
        } finally {
            setLoading(false);
        }
    }
    return {data, setData, loading, error, handleSubmit}
}

// Check onChange for character input and update the formData accordingly
export function useHandleInputChange(number: number) {
    const [inputValues, setInputValues] = useState<string[]>(new Array(number).fill(""));

    const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const newValues = [...inputValues];
        newValues[index] = e.target.value;
        setInputValues(newValues);
    }

    return {inputValues, handleChange};
}