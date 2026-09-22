import React from "react";
import ReactDOM from "react-dom/client";
import "./index";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ManyQuiz from "./pages/manyQuiz";
import SingleQuiz from "./pages/singleQuiz";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement,
);
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Routes>
        <Route path="/manyQuiz" element={<ManyQuiz />} />
        <Route path="/singleQuiz" element={<SingleQuiz />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
