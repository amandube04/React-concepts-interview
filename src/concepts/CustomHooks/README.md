# Custom Hooks

## What
A **custom hook** is a JavaScript function:
- whose name starts with `use` (e.g. `useFetch`, `useDebounce`, `useLocalStorage`)
- that may call other React hooks (`useState`, `useEffect`, etc.)

That's it. There's no special API — it's just convention + the rules of hooks.

## Why
To **reuse stateful logic** across components without HOCs or render props.

Before custom hooks, sharing logic meant copy-paste, HOCs, or render props. Custom hooks extract the logic into a plain function that any component can call.

## Rules
1. Only call hooks at the top level (no conditionals/loops/nested functions).
2. Only call hooks from React functions or other custom hooks.
3. Name MUST start with `use` — that's how React's linter & rules-of-hooks work.

## Common interview examples
- `useFetch(url)` — abstract `useEffect + fetch + state` ✅ scaffolded in this folder
- `useDebounce(value, delay)` — extract the debounce pattern from your Debounce concept
- `useLocalStorage(key, initial)` — state synced to localStorage
- `useToggle(initial)` — boolean state + toggle fn
- `usePrevious(value)` — previous render's value via `useRef`
- `useOnClickOutside(ref, handler)` — close menus/modals

## In this folder
- `useFetch.js` — TODO scaffold; implement using `useState` + `useEffect`
- `CustomHooks.jsx` — demo component that consumes `useFetch`

## Interview answer
> A custom hook is a function starting with `use` that composes React's built-in hooks to encapsulate reusable stateful logic. It's the modern way to share logic between components — replacing HOCs and render props for most cases.
