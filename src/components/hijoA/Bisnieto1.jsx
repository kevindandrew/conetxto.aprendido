import React, { useContext } from "react";
import { UserContext } from "../../context/UserContext";
export default function Bisnieto1() {
  const { userName } = useContext(UserContext);
  return (
    <div>
      <p>el nombre es :{userName}</p>
    </div>
  );
}
