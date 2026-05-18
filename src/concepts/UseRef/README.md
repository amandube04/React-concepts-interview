# useRef

## What
Returns a mutable object `{ current: value }` that **persists across renders** and **does not trigger a re-render** when mutated.

```js
const ref = useRef(initialValue);
ref.current = newValue; // no re-render
```

## Two common use cases

### 1. DOM access
Attach `ref` to a JSX element to get the underlying DOM node.
```jsx
const inputRef = useRef(null);
<input ref={inputRef} />
inputRef.current.focus();
```

### 2. Mutable value across renders
Store something that should persist but shouldn't cause re-renders (timers, previous values, render counters).
```jsx
const renderCount = useRef(0);
renderCount.current += 1;
```

## useRef vs useState
| | useRef | useState |
|---|---|---|
| Triggers re-render | ❌ | ✅ |
| Value persists across renders | ✅ | ✅ |
| Read synchronously after set | ✅ | ❌ (next render) |

## Interview answer
> `useRef` gives you a mutable container that lives across renders without causing re-renders. I use it for DOM references (focus, scroll, measure) or for storing values like timers/previous state that the UI doesn't need to react to.
