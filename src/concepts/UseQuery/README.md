# useQuery (TanStack Query)

## Install
```bash
pnpm add @tanstack/react-query
# or
npm i @tanstack/react-query
```

## Setup (in `main.jsx`)
```jsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

<QueryClientProvider client={queryClient}>
  <App />
</QueryClientProvider>
```

## What
A hook that handles **server state** — fetching, caching, deduplication, background refetching, stale-while-revalidate, retries, etc. You stop writing `useEffect + fetch + useState + loading + error` by hand.

```jsx
const { data, isLoading, isError, error, refetch } = useQuery({
  queryKey: ["users"],
  queryFn: fetchUsers,
});
```

## Key concepts
- **queryKey**: unique cache key. Changing it triggers a new fetch.
- **queryFn**: returns a Promise that resolves to the data.
- **staleTime**: how long data is "fresh" before being eligible for refetch.
- **cacheTime / gcTime**: how long unused data stays in memory.
- **Automatic refetch**: on window focus, network reconnect, mount.

## useEffect+fetch vs useQuery
| | Manual | useQuery |
|---|---|---|
| Caching | DIY | ✅ |
| Dedup parallel calls | ❌ | ✅ |
| Background refetch | DIY | ✅ |
| Retry on failure | DIY | ✅ |
| Stale-while-revalidate | DIY | ✅ |

## Interview answer
> `useQuery` from TanStack Query manages server state declaratively — you describe what data you need and a key for it, and the library handles caching, refetching, deduplication, retries, and stale data. It replaces the manual `useEffect + useState + loading/error` boilerplate.
