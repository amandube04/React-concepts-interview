# useMemo

## What
Caches a **computed value** between renders. Recomputes only when dependencies change.

```js
const value = useMemo(() => expensiveCompute(a, b), [a, b]);
```

## When to use
- Expensive synchronous computation (sorting, filtering, deriving from large data)
- Stabilizing an object/array reference so `React.memo` / `useEffect` deps don't break

## When NOT to use
- Cheap computations (the memo overhead > the work itself)
- Side effects — those belong in `useEffect`

## useMemo vs React.memo
- `useMemo` → memoizes a **value** inside a component
- `React.memo` → memoizes a **component** (skips re-render)

## Interview answer
> `useMemo` caches the result of a computation across renders. I reach for it when (a) the computation is genuinely expensive, or (b) I need a stable reference for a value passed as a prop or dep.
