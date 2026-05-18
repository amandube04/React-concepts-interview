# useCallback

## What
Caches a **function reference** between renders. Returns the same function as long as deps don't change.

```js
const fn = useCallback(() => doStuff(a), [a]);
```

Equivalent to: `useMemo(() => () => doStuff(a), [a])`

## When to use
- Passing a callback as a prop to a `React.memo`-wrapped child (so the child's memo isn't busted by a new function reference every render)
- Function listed as a dependency of `useEffect` / `useMemo` (to avoid re-running the effect on every render)

## When NOT to use
- Callback isn't passed down or used as a dep — `useCallback` adds overhead with no benefit
- Child isn't memoized — useCallback alone won't prevent re-renders

## useCallback vs useMemo
- `useCallback(fn, deps)` → memoizes the **function itself**
- `useMemo(() => value, deps)` → memoizes the **value the function returns**

## Interview answer
> `useCallback` returns a memoized function reference. I use it when a function is passed to a memoized child or used in a hook's dependency array, to keep references stable across renders.
