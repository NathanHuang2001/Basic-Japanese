import React from 'react';
import { useState } from 'react';
import axios from 'axios';
import { Result } from '../types';

function Quiz() {
  const [data, setData] = useState<Result[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const formData = new FormData();
  formData.append('input_char', JSON.stringify(['あ', 'い', 'う', 'え', 'お']));
  formData.append('answer_char', JSON.stringify(['a', 'i', 'e', 'o', 'a']));
  formData.append('script_type', 'hiragana');

  //input_char: ["あ", "い", "う", "え", "お"],
  //answer_char: ["a", "i", "e", "o", "a"],
  //script_type: "hiragana"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
        const response = await axios.post('http://localhost:8000/api/check_romanji/run/', formData);
        setData(response.data);
        console.log(data);
    } catch (err) {
        setError('Error fetching items');
    } finally {
        setLoading(false);
    }
}


  return (
    <div>
        <button onClick={handleSubmit}>
            Submit
        </button>
        {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}

export default Quiz;