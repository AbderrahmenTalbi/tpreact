import React, { useContext } from "react";
import Component4 from "./Component4";
import ValueContext from "./ValueContext";

function Component3() {
  const value = useContext(ValueContext);

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
      <p>Component 3 received: {value}</p>
      <Component4 />
    </div>
  );
}

export default Component3;
