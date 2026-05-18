import { memo, useState, useCallback } from "react";

const Button = memo(function Button({ onClick, children }) {
  console.log("Button render:", children);
  return <button onClick={onClick}>{children}</button>;
});

function UseCallback() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);

  // TODO: wrap handleIncrement in useCallback so the memoized Button doesn't re-render
  //       when `other` state changes
  const handleIncrement = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  return (
    <div>
      <h2>useCallback — Stable function reference</h2>
      <p>count: {count}</p>
      <p>other: {other}</p>

      <Button onClick={handleIncrement}>Increment count</Button>
      <button onClick={() => setOther((o) => o + 1)}>Change other state</button>
    </div>
  );
}

export default UseCallback;
