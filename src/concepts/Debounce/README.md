# Debounce

## Problem
Search input fires an API call on every keystroke. Add debounce so the API is only called after the user stops typing for N ms.

## Hints
- `setTimeout` inside `useEffect`
- Return a cleanup function that calls `clearTimeout`
- Or extract into a custom `useDebounce(value, delay)` hook
