import React, { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

function NestedChild() {

  const {count} = useContext(CounterContext);

  return (
    <div>
      <h4>Nested Child Counter: {count}</h4>
    </div>
  );
}

export default NestedChild;