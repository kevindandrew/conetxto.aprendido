import React, { useContext } from "react";
import Bisnieto1 from "./Bisnieto1";
import { CounterContext } from "../../context/CounterContext";
export default function Nieto1() {
  const { counter } = useContext(CounterContext);
  return (
    <div>
      <p>el contador es : {counter}</p>
      <Bisnieto1 />
    </div>
  );
}
