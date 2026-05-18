# React.memo

## What
HOC that memoizes a component. Skips re-render if props are **shallow equal** to the previous render.

## When to use
- Child component re-renders often with the same props
- Child has heavy render logic
- Parent re-renders frequently for unrelated state

## Gotchas
- Shallow comparison only. New object/array/function props on every render will defeat `memo`.
  - Fix: combine with `useMemo` (for objects/arrays) and `useCallback` (for functions).
- Don't wrap everything — comparison itself has a cost.

## Interview answer
> `React.memo` prevents unnecessary re-renders by comparing props shallowly. It's most useful when the child is pure, expensive, and receives stable props.
