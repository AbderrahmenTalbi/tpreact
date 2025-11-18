import React, { useState, useEffect, useId, useContext } from "react";

import ThemeContext from "./ThemeContext";

export function CommentWithTime() {
  const [comment, setComment] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());
  const theme = useContext(ThemeContext);

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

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
      <h3>Leave a Comment</h3>
      <input
        type="text"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Write a comment"
      />
      <p>Comment: {comment}</p>
      <p>Current Time: {currentTime.toLocaleTimeString()}</p>
    </div>
  );
}

export function UserForm() {
  const nameId = useId();
  const emailId = useId();
  const [formData, setFormData] = useState({ name: "", email: "" });
  const theme = useContext(ThemeContext);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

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
      <h3>User Form</h3>
      <div>
        <label htmlFor={nameId}>Name: </label>
        <input
          id={nameId}
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
      </div>
      <div>
        <label htmlFor={emailId}>Email: </label>
        <input
          id={emailId}
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>
      <p>
        Submitted: Name - {formData.name}, Email - {formData.email}
      </p>
    </div>
  );
}
