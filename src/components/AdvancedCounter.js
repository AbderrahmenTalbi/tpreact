import React, { useState, useContext } from "react";
import ThemeContext from "./ThemeContext";

export function AdvancedCounter() {
  const [counter, setCounter] = useState(0);
  const [customValue, setCustomValue] = useState("");
  const theme = useContext(ThemeContext);

  const handleCustomChange = (e) => setCustomValue(e.target.value);

  const setCustomCounter = () => {
    const number = parseInt(customValue);
    if (!isNaN(number)) setCounter(number);
  };

  const styles = {
    light: {
      backgroundColor: "#fff",
      color: "#222",
      padding: "20px",
      border: "1px solid #ccc",
      marginBottom: "20px",
    },
    dark: {
      backgroundColor: "#333",
      color: "#f5f5f5",
      padding: "20px",
      border: "1px solid #555",
      marginBottom: "20px",
    },
  };

  return (
    <div style={theme === "light" ? styles.light : styles.dark}>
      <h3>Counter: {counter}</h3>
      <button onClick={() => setCounter(counter + 1)}>+1</button>
      <button onClick={() => setCounter(counter - 1)}>-1</button>
      <button onClick={() => setCounter(0)}>Reset</button>
      <div style={{ marginTop: "10px" }}>
        <input
          type="number"
          value={customValue}
          onChange={handleCustomChange}
          placeholder="Set custom value"
        />
        <button onClick={setCustomCounter}>Set</button>
      </div>
    </div>
  );
}
