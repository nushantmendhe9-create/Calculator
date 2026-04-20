import { useState } from "react";
import "./App.css";

export default function App() {
  const [display, setDisplay] = useState("0");
  const [prev, setPrev] = useState(null);
  const [op, setOp] = useState(null);
  const [reset, setReset] = useState(false);

  const handleNum = (num) => {
    if (display === "0" || reset) {
      setDisplay(String(num));
      setReset(false);
    } else {
      if (num === "." && display.includes(".")) return;
      setDisplay(display + num);
    }
  };

  const handleOp = (operator) => {
    setPrev(parseFloat(display));
    setOp(operator);
    setReset(true);
  };

  const calculate = () => {
    const current = parseFloat(display);
    if (op === null || prev === null) return;
    let result;
    if (op === "+") result = prev + current;
    else if (op === "-") result = prev - current;
    else if (op === "*") result = prev * current;
    else if (op === "/") result = current !== 0 ? prev / current : "Error";
    setDisplay(String(result));
    setOp(null);
    setPrev(null);
    setReset(true);
  };

  const clear = () => {
    setDisplay("0");
    setPrev(null);
    setOp(null);
    setReset(false);
  };

  return (
    <div className="wrapper">
      <div className="calculator">

        <div className="display">{display}</div>

        <div className="grid">

          {/* Row 1 */}
          <button onClick={clear} className="btn red">AC</button>
          <button onClick={() => setDisplay(display.slice(0, -1) || "0")} className="btn red">⌫</button>
          <button onClick={() => handleNum(".")} className="btn dark">.</button>
          <button onClick={() => handleOp("/")} className="btn orange">/</button>

          {/* Row 2 */}
          <button onClick={() => handleNum("7")} className="btn dark">7</button>
          <button onClick={() => handleNum("8")} className="btn dark">8</button>
          <button onClick={() => handleNum("9")} className="btn dark">9</button>
          <button onClick={() => handleOp("*")} className="btn orange">×</button>

          {/* Row 3 */}
          <button onClick={() => handleNum("4")} className="btn dark">4</button>
          <button onClick={() => handleNum("5")} className="btn dark">5</button>
          <button onClick={() => handleNum("6")} className="btn dark">6</button>
          <button onClick={() => handleOp("-")} className="btn orange">−</button>

          {/* Row 4 */}
          <button onClick={() => handleNum("1")} className="btn dark">1</button>
          <button onClick={() => handleNum("2")} className="btn dark">2</button>
          <button onClick={() => handleNum("3")} className="btn dark">3</button>
          <button onClick={() => handleOp("+")} className="btn orange">+</button>

          {/* Row 5 */}
          <button onClick={() => handleNum("0")} className="btn dark zero">0</button>
          <button onClick={calculate} className="btn green">=</button>

        </div>
      </div>
    </div>
  );
}