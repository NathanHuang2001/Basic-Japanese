'use client'

import {useState, useEffect} from 'react';
import {Items, Result} from '../types/types';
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

// Fetch romaji check to verify japanese characters
export function useFetchRomanjiCheck(inputValues: string[], answerValues: string[]) {
    const [data, setData] = useState<Result | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const formData = new FormData();

    formData.append('input_char', JSON.stringify(inputValues));
    formData.append('answer_char', JSON.stringify(answerValues));
    formData.append('script_type', 'hiragana');
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await axios.post('http://localhost:8000/api/romanji/check/', formData);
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