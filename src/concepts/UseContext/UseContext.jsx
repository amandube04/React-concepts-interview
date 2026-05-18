import { useState } from "react";

// TODO 1: create a context with createContext()
//   e.g. const ThemeContext = createContext(null);

function DeeplyNestedChild() {
  // TODO 3: consume the context with useContext(ThemeContext)
  //   and read { theme, toggleTheme } from it — NO prop drilling
  const theme = "light"; // placeholder
  const toggleTheme = () => {}; // placeholder

  return (
    <div
      style={{
        padding: 12,
        background: theme === "dark" ? "#222" : "#eee",
        color: theme === "dark" ? "#fff" : "#000",
      }}
    >
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle theme</button>
    </div>
  );
}

function Middle() {
  // Note: Middle does NOT receive theme as a prop — useContext skips this layer
  return <DeeplyNestedChild />;
}

function UseContext() {
  const [theme, setTheme] = useState("light");
  const toggleTheme = () =>
    setTheme((t) => (t === "light" ? "dark" : "light"));

  // TODO 2: wrap <Middle /> in <ThemeContext.Provider value={{ theme, toggleTheme }}>
  return (
    <div>
      <h2>useContext — Share state without prop drilling</h2>
      <Middle />
    </div>
  );
}

export default UseContext;
