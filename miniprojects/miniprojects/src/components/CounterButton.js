import React, { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

function CounterButton() {

  const { increment } = useContext(CounterContext);

  return (
    <button onClick={increment}>Increment Counter</button>
  );
}

export default CounterButton;