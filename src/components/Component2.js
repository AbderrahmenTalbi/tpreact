import React from "react";
import Component3 from "./Component3";
import ValueContext from "./ValueContext";

function Component2() {
  return (
    <ValueContext.Consumer>
      {(value) => (
        <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
          <p>Component 2 received: {value}</p>
          <Component3 />
        </div>
      )}
    </ValueContext.Consumer>
  );
}

export default Component2;
