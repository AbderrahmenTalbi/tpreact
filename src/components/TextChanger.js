import React, { useState, useContext } from "react";
import ThemeContext from "./ThemeContext";

export function TextChanger() {
  const [text, setText] = useState("Hello World!");
  const theme = useContext(ThemeContext);

  const handleChangeText = () => {
    setText("Text has been changed!");
  };

  const styles = {
    light: {
      backgroundColor: "#fff",
      color: "#222",
      padding: "10px",
      border: "1px solid #ccc",
      marginBottom: "10px",
    },
    dark: {
      backgroundColor: "#333",
      color: "#f5f5f5",
      padding: "10px",
      border: "1px solid #555",
      marginBottom: "10px",
    },
  };

  return (
    <div style={theme === "light" ? styles.light : styles.dark}>
      <p>{text}</p>
      <button onClick={handleChangeText}>Change Text</button>
    </div>
  );
}
