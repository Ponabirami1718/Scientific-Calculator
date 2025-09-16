import React from "react";

const Display = ({ expression, result }) => {
  return (
    <div className="display">
      <input type="text" value={expression} readOnly />
      <div className="result">{result}</div>
    </div>
  );
};

export default Display;
