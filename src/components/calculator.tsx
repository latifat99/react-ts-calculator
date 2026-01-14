import { useState } from "react";
import { buttons } from "../buttons";
import { calculateValues } from "../calculate";
import "../App.css";

const operators = ["+", "-", "*", "/"];

export default function Calculator() {
  const [display, setDisplay] = useState("");

  const handleClick = (value: string) => {
    if (value === "C") {
      setDisplay("");
      return;
    }

    if (value === "=") {
      try {
        const result = calculateValues(display);
        setDisplay(result.toString());
      } catch {
        setDisplay("Error");
      }
      return;
    }

    const lastChar = display.slice(-1);

    if (operators.includes(value) && operators.includes(lastChar)) return;

    if (value === ".") {
      const parts = display.split(/[+\-*/]/);
      if (parts[parts.length - 1].includes(".")) return;
    }

    setDisplay(display + value);
  };

  return (
    <div className="calculator">
      <input className="display" value={display || "0"} readOnly />

      <div className="buttons">
        {buttons.map((btn) => (
          <button
            key={btn}
            className={btn === "=" ? "equals" : ""}
            onClick={() => handleClick(btn)}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}
