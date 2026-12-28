'use client'

import {useState, useEffect} from 'react';
import {Items, MatchStatus, Result} from '../types/types';
import {Connections} from './matchConnections';
import {Script} from './scripts';
import axios from 'axios';

const EMPTY_LIST: string[] = [];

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
export function useFetchChar(amount: number, script_type: Script) {
    // The script goes with the characters, so the page can keep showing the old ones, with the right images, until the new ones arrive
    const [loaded, setLoaded] = useState<{script: Script, charList: string[]} | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        let ignore = false; // drop the response of an older amount or script if the user changed it meanwhile
        const fetchCharList = async () => {
            setLoading(true);
            try {
                const response = await axios.post('http://localhost:8000/api/romanji/initialize/', {
                    amount,
                    script_type,
                });
                if (!ignore) setLoaded({script: script_type, charList: response.data.char_list});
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
    const charList = loaded?.charList ?? EMPTY_LIST;
    const charScript = loaded?.script ?? script_type;
    return {charList, charScript, loading, error};
}
export function useFetchMatch(amount: number, script_type: Script) {
    const [loaded, setLoaded] = useState<{script: Script, charList: string[], romanjiList: string[]} | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        let ignore = false; // drop the response of an older script if the user switched meanwhile
        const fetchMatch = async () => {
            try {
                const response = await axios.post('http://localhost:8000/api/romanji/initialize/', {
                    amount,
                    script_type,
                    component: 'match',
                });
                if (!ignore) setLoaded({script: script_type, charList: response.data.char_list, romanjiList: response.data.romanji_list});
            } catch (err) {
                if (!ignore) setError('Error fetching characters');
            } finally {
                if (!ignore) setLoading(false);
            }
        };
        fetchMatch();
        return () => {
            ignore = true;
        };
    }, [amount, script_type]);
    const charList = loaded?.charList ?? EMPTY_LIST;
    const romanjiList = loaded?.romanjiList ?? EMPTY_LIST;
    const charScript = loaded?.script ?? script_type;
    return {charList, romanjiList, charScript, loading, error};
}
// Fetch every character of a script for the chart, with the romaji reading of each one in the same order.
// Fetches again when the script changes. The chart is empty until the characters of the requested script
// have arrived, so it never holds the previous script.
export function useFetchChart(script_type: string) {
    const [loaded, setLoaded] = useState<{script: string, chart: string[], romanji: string[]} | null>(null);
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
                if (!ignore) setLoaded({script: script_type, chart: response.data.chart, romanji: response.data.romanji ?? []});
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
    const current = loaded?.script === script_type ? loaded : null;
    const chart = current?.chart ?? [];
    const romanji = current?.romanji ?? [];
    return {chart, romanji, loading, error};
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
export function useFetchRomanjiCheck(inputValues: string[], answerValues: string[], script_type: string = 'hiragana') {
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
                script_type,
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
export function useHandleInputChange(number: number, resetKey?: unknown) {
    const [inputValues, setInputValues] = useState<string[]>(new Array(number).fill(""));
    // New characters, or a new number of them, start with empty answers
    const [seen, setSeen] = useState<{number: number, resetKey: unknown}>({number, resetKey});
    if (seen.number !== number || seen.resetKey !== resetKey) {
        setSeen({number, resetKey});
        setInputValues(new Array(number).fill(""));
    }
    const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const newValues = [...inputValues];
        newValues[index] = e.target.value;
        setInputValues(newValues);
    }
    return {inputValues, handleChange};
}
