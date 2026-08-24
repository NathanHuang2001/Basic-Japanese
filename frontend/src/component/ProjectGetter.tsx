import {useState, useEffect} from 'react';
import {Items} from '../types';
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