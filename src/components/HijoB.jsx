import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { CounterContext } from "../context/CounterContext";
export default function HijoB() {
  const { setUserName, userName } = useContext(UserContext);
  const { counter, setCounter } = useContext(CounterContext);
  return (
    <div className="border border-red-700 p-4  flex flex-col gap-4">
      <h2 className="font-bold">HIJO B</h2>
      <input
        value={userName}
        onChange={(e) => {
          setUserName(e.target.value);
        }}
        type="text"
        className="border border-gray-500"
        placeholder="Juan Perez"
      />
      <button
        onClick={() => {
          setCounter(counter + 1);
        }}
        className="bg-green-700 p-3 text-white"
      >
        adicionar
      </button>
    </div>
  );
}
