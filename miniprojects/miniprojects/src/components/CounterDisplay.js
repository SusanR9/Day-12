import React, { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

function CounterDisplay() {

  const { count } = useContext(CounterContext);

  return (
    <div>
      <h3>Counter Value: {count}</h3>
    </div>
  );
}

export default CounterDisplay;