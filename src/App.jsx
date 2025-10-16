import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ConferenceExpensePlanner from "./components/ConferenceExpensePlanner";
import ProductSelection from "./components/ProductSelection";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ConferenceExpensePlanner />} />
        <Route path="/selection" element={<ProductSelection />} />
      </Routes>
    </Router>
  );
};

export default App;
