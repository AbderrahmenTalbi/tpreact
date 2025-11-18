import React, { useState } from "react";
import ThemeContext from "./components/ThemeContext";
import { TextChanger } from "./components/TextChanger";
import { AdvancedCounter } from "./components/AdvancedCounter";
import { CommentWithTime, UserForm } from "./components/exo7";

function App() {
  const [theme, setTheme] = useState("light"); // "light" or "dark"

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const themeStyles = {
    light: {
      backgroundColor: "#f5f5f5",
      color: "#222",
    },
    dark: {
      backgroundColor: "#222",
      color: "#f5f5f5",
    },
  };

  return (
    <ThemeContext.Provider value={theme}>
      <div
        style={{ minHeight: "100vh", padding: "20px", ...themeStyles[theme] }}
      >
        <button
          onClick={toggleTheme}
          style={{ marginBottom: "20px", padding: "10px" }}
        >
          Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>

        <h1>Theme Demo Page</h1>

        <TextChanger />
        <AdvancedCounter />
        <CommentWithTime />
        <UserForm />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
