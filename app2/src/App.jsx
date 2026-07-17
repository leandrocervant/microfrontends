import { useState } from "react";
import { useSharedCounter } from "shared-context";

import styles from "./App.module.css";

function App() {
  const [count, setCount] = useState(0);
  const { count: sharedCount, increment: incrementShared } = useSharedCounter();

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div className={styles.container}>
      <h1>Rick and Morty</h1>
      <p>Count: {count}</p>
      <button onClick={handleClick}>Increment</button>
      <p>Contador compartilhado: {sharedCount}</p>
      <button onClick={incrementShared}>Incrementar compartilhado</button>
    </div>
  );
}

export default App;
