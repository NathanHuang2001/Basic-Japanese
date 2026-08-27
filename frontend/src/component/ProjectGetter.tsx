import {useState, useEffect} from 'react';
import {Items, Result} from '../types';
import axios from 'axios';

export default function useFetchItems() {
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

export function useFetchRomanjiCheck() {
    const [data, setData] = useState<Result[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const response = await axios.post<Result[]>('http://localhost:8000/api/check_romanji/', {
                input_char: ["あ", "い", "う", "え", "お"],
                answer_char: ["a", "i", "e", "o", "a"],
                script_type: "hiragana"
            });
                setData(response.data);
            } catch (err) {
                setError('Error fetching items');
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, []);

    return { data, loading, error };
    /*
    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8000/api/check_romanji/', {
                input_char: ["あ", "い", "う", "え", "お"],
                answer_char: ["a", "i", "e", "o", "a"],
                script_type: "hiragana"
            });
        } catch (error) {
            console.error(error);
        }
    };
    */
}