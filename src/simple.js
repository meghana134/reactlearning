import { useState, useMemo } from "react";
import "./styles.css";

export default function App() {
  const [number, setNumber] = useState(2);
  const [count, setCount] = useState(0);

  const square = useMemo(() => {
    console.log("square calculating");
    return number * number;
  }, [number]);
  return (
    <div className="App">
      <h2>square: {square}</h2>

      <button onClick={() => setCount(count + 1)}>click{count}</button>
    </div>
  );
}
