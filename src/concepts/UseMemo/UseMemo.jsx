import { useState, useMemo } from "react";

function slowSquare(n) {
  console.log("Running expensive computation for:", n);
  let result = 0;
  for (let i = 0; i < 100_000_000; i++) result += 1;
  return n * n;
}

function UseMemo() {
  const [num, setNum] = useState(5);
  const [toggle, setToggle] = useState(false);

  // TODO: memoize slowSquare(num) with useMemo so toggling doesn't recompute it
  const squared = useMemo(() => slowSquare(num), [slowSquare]);

  return (
    <div>
      <h2>useMemo — Cache expensive value</h2>
      <p>
        num: {num} → squared: {squared}
      </p>
      <button onClick={() => setNum((n) => n + 1)}>Increment num</button>
      <button onClick={() => setToggle((t) => !t)}>
        Toggle ({String(toggle)})
      </button>
    </div>
  );
}

export default UseMemo;
