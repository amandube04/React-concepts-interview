import { useState } from "react";

function UseRef() {
  const [text, setText] = useState("");

  // TODO 1 (DOM ref): create a ref with useRef(null), attach it to the <input>,
  //   and focus the input when "Focus Input" is clicked.

  // TODO 2 (mutable value): create a ref to count how many times this component
  //   has rendered WITHOUT triggering a re-render. Update it on every render.

  const handleFocus = () => {
    // TODO: focus the input via the ref
  };

  return (
    <div>
      <h2>useRef — DOM access & mutable value</h2>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
      />
      <button onClick={handleFocus}>Focus Input</button>

      <p>Render count: (TODO — show ref.current here)</p>
    </div>
  );
}

export default UseRef;
