import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Item } from './types';
import logo from './logo.svg';
import './App.css';

function App() {
  const [items, setItems] = useState<Item[]>([]);
  
  useEffect(() => {
    axios.get('http://localhost:8000/api/items')
      .then(response => {
        setItems(response.data);
      })
      .catch(error => {
        console.error('Error fetching items:', error);
      });
  }, []);

  return (
    <div className="App">
      <h1>Django + React Items</h1>
      <ul>
        {items.map(item => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
