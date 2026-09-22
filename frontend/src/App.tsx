import React from 'react';
import logo from './logo.svg';
import ManyQuiz from './pages/manyQuiz';
import SingleQuiz from './pages/singleQuiz';
import './App';
import axios from 'axios';
import { useFetchItems } from './component/ProjectGetter';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const { items, loading, error } = useFetchItems();


  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>Django + React Item List</h1>
          {loading && <p>Loading...</p>}
          {error && <p>{error}</p>}
          {!loading && !error && (
            <ul>
              {items.map((item) => (
                <li key={item.id}>{item.name}</li>
              ))}
            </ul>
          )}
          <Routes>
            <Route path="/manyQuiz" element={<ManyQuiz />} />
            <Route path="/singleQuiz" element={<SingleQuiz />} />
          </Routes>
        </header>
      </div>
    </Router>
  );
}

export default App;
