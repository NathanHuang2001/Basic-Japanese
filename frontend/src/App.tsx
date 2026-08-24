import React from 'react';
import logo from './logo.svg';
import './App';
import useFetchItems from './component/ProjectGetter';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  const { items, loading, error } = useFetchItems();

  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <img src={logo} className="App-logo" alt="logo" />
          {loading && <p>Loading...</p>}
          {error && <p>{error}</p>}
          {!loading && !error && (
            <ul>
              {items.map((item) => (
                <li key={item.id}>{item.name}</li>
              ))}
            </ul>
          )}
        </header>
      </div>
    </Router>
  );
}

export default App;
