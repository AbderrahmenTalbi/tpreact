import React, { useContext } from "react";
import Component2 from "./Component2";
import ValueContext from "./ValueContext";

function Component1() {
  const value = useContext(ValueContext);

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
      <p>Component 1 received: {value}</p>
      <Component2 />
    </div>
  );
}

export default Component1;
