import React, { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

function ChildB() {

  const {count, setCount} = useContext(CounterContext);

  return (
    <div>
      <h3>Child B Counter: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

export default ChildB;