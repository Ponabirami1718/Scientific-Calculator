import React from "react";
import Button from "./Button";

const ButtonPanel = ({ onClick, onClear, onDelete, onCalculate }) => {
  const buttons = [
    "7", "8", "9", "/", "sin",
    "4", "5", "6", "*", "cos",
    "1", "2", "3", "-", "tan",
    "0", ".", "+", "^", "log",
    "(", ")", "sqrt", "ln", "pi",
    "e"
  ];

  return (
    <div className="buttons">
      {buttons.map((btn, i) => (
        <Button key={i} label={btn} onClick={onClick} />
      ))}
      <button className="clear" onClick={onClear}>C</button>
      <button className="delete" onClick={onDelete}>⌫</button>
      <button className="equals" onClick={onCalculate}>=</button>
    </div>
  );
};

export default ButtonPanel;
