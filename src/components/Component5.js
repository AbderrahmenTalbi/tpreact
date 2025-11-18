import React, { useContext } from "react";
import ValueContext from "./ValueContext";

function Component5() {
  const value = useContext(ValueContext);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        marginBottom: "10px",
      }}
    >
      <p>Component 5 received: {value}</p>
    </div>
  );
}

export default Component5;
