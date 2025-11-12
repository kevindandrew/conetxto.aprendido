import React, { useState } from "react";
import HijoA from "./components/HijoA";
import HijoB from "./components/HijoB";
import { UserContext } from "./context/UserContext";
import { CounterContext } from "./context/CounterContext";
export default function App() {
  const [userName, setUserName] = useState("Kevin");
  const [counter, setCounter] = useState(0);
  return (
    <>
      {/* PROVEER Contexto */}
      <UserContext.Provider value={{ userName, setUserName }}>
        <CounterContext.Provider value={{ counter, setCounter }}>
          <div className="h-screen flex items-center justify-center gap-16">
            <HijoA />
            <HijoB />
          </div>
        </CounterContext.Provider>
      </UserContext.Provider>
    </>
  );
}
