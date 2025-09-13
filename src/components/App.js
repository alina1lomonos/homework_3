import React from "react";
import Rating from "./Rating";
import List from "./List";
//import styles from "./styles/App.css";

function App() {
  return (
    <div className="App">
      <h1 style={{ textAlign: "center" }}>Оцените продукт</h1>
      <Rating />
      <List />
    </div>
  );
}

export default App;
