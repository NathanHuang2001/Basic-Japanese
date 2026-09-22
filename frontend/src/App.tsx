import React from "react";
import logo from "./logo.svg";
import "./App";
import axios from "axios";
import { useFetchItems } from "./component/ProjectGetter";

function App() {
  const { items, loading, error } = useFetchItems();

  return (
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
      </header>
    </div>
  );
}

export default App;
