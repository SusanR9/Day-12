import React, { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

function ChildA() {

  const {count} = useContext(CounterContext);

  return (
    <div>
      <h3>Child A Counter: {count}</h3>
    </div>
  );
}

export default ChildA;