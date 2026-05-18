# useContext

## What
Reads a value from a React **Context** without prop drilling. Three pieces:

1. **Create** context — `const ThemeContext = createContext(defaultValue)`
2. **Provide** value — wrap subtree in `<ThemeContext.Provider value={...}>`
3. **Consume** value — call `useContext(ThemeContext)` in any descendant

```jsx
const ThemeContext = createContext(null);

// Provider
<ThemeContext.Provider value={{ theme, toggleTheme }}>
  <App />
</ThemeContext.Provider>

// Consumer (any depth below)
const { theme, toggleTheme } = useContext(ThemeContext);
```

## When to use
- Truly global-ish data: theme, current user, locale, feature flags
- Avoiding prop drilling through many intermediate layers

## When NOT to use
- For **all** shared state — context re-renders ALL consumers when the value changes. Splitting into multiple contexts (state vs dispatcher) helps.
- As a Redux replacement for large/frequently-changing state — use Redux/Zustand/Jotai instead.

## Gotchas
- Every consumer re-renders when `value` changes — pass a memoized object (`useMemo`) if value is constructed inline.
- `createContext(null)` then forgetting the Provider → consumer reads `null`. Guard with a wrapper hook that throws.

## Interview answer
> `useContext` lets a component read a value from the nearest matching Provider above it, skipping intermediate props. It's great for cross-cutting concerns like theme or auth, but it re-renders every consumer on value change, so it's not a general state-management solution.
