import { useState, memo } from "react";

const Child = memo(function child({ label }) {
  console.log("Child render:", label);
  return <p>Child label: {label}</p>;
});

function Memo() {
  const [count, setCount] = useState(0);
  const [label] = useState("static label");

  return (
    <div>
      <h2>React.memo — Skip re-render if props unchanged</h2>
      <p>Parent count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
      <Child label={label} />
    </div>
  );
}

export default Memo;
