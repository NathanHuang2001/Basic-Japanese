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
export function useFetchChar(amount: number, script_type: string) {
    const [charList, setCharList] = useState<string[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        let ignore = false; // drop the response of an older amount if the user changed it meanwhile
        const fetchCharList = async () => {
            setLoading(true);
            try {
                const response = await axios.post('http://localhost:8000/api/romanji/initialize/', {
                    amount,
                    script_type,
                });
                if (!ignore) setCharList(response.data.char_list);
            } catch (err) {
                if (!ignore) setError('Error fetching items');
            } finally {
                if (!ignore) setLoading(false);
            }
        };
        fetchCharList();
        return () => {
            ignore = true;
        };
    }, [amount, script_type]);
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
// Fetch every character of a script for the chart. Fetches again when the script changes.
// The chart is empty until the characters of the requested script have arrived, so it never holds the previous script.
export function useFetchChart(script_type: string) {
    const [loaded, setLoaded] = useState<{script: string, chart: string[]} | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        let ignore = false; // drop the response of an older script if the user switched meanwhile
        const fetchChart = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await axios.get('http://localhost:8000/api/romanji/chart/', {
                    params: { script_type },
                });
                if (!ignore) setLoaded({script: script_type, chart: response.data.chart});
            } catch (err) {
                if (!ignore) setError('Error fetching chart');
            } finally {
                if (!ignore) setLoading(false);
            }
        };
        fetchChart();
        return () => {
            ignore = true;
        };
    }, [script_type]);
    const chart = loaded?.script === script_type ? loaded.chart : [];
    return {chart, loading, error};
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
    // A new number of characters means a new set of characters, so start with empty answers
    const [count, setCount] = useState<number>(number);
    if (count !== number) {
        setCount(number);
        setInputValues(new Array(number).fill(""));
    }
    const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const newValues = [...inputValues];
        newValues[index] = e.target.value;
        setInputValues(newValues);
    }
    return {inputValues, handleChange};
}