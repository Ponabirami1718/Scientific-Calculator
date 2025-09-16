import React, { useState } from "react";
import Display from "./components/Display";
import ButtonPanel from "./components/ButtonPanel";
import "./App.css";

const App = () => {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    setExpression(expression + value);
  };

  const handleClear = () => {
    setExpression("");
    setResult("");
  };

  const handleDelete = () => {
    setExpression(expression.slice(0, -1));
  };

  const handleCalculate = () => {
    try {
      let exp = expression
        .replace(/sin/gi, "Math.sin")
        .replace(/cos/gi, "Math.cos")
        .replace(/tan/gi, "Math.tan")
        .replace(/log/gi, "Math.log10")
        .replace(/ln/gi, "Math.log")
        .replace(/sqrt/gi, "Math.sqrt")
        .replace(/pi/gi, "Math.PI")
        .replace(/e/gi, "Math.E")
        .replace(/\^/g, "**");

      let evalResult = eval(exp); // ⚠️ for demo only
      setResult(evalResult);
    } catch (err) {
      setResult("Error");
    }
  };

  return (
    <div className="calculator">
      <Display expression={expression} result={result} />
      <ButtonPanel
        onClick={handleClick}
        onClear={handleClear}
        onDelete={handleDelete}
        onCalculate={handleCalculate}
      />
    </div>
  );
};

export default App;
