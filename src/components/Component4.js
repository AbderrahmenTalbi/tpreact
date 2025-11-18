import React from "react";
import Component5 from "./Component5";
import ValueContext from "./ValueContext";

function Component4() {
  return (
    <ValueContext.Consumer>
      {(value) => (
        <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
          <p>Component 4 received: {value}</p>
          <Component5 />
        </div>
      )}
    </ValueContext.Consumer>
  );
}

export default Component4;
