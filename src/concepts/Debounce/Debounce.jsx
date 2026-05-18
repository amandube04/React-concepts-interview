import { useEffect, useState } from "react";

function Debounce() {
  const [query, setQuery] = useState("");
  const [debounceQuery, setDebounceQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timmer = setTimeout(() => {
      setDebounceQuery(query);
    }, 500);

    return () => {
      clearTimeout(timmer);
    };
  }, [query]);

  useEffect(() => {
    if (!debounceQuery.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const signal = controller.signal;

    setLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/users?q=${debounceQuery}`, {
      signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed Request");
        res.json();
      })
      .then((data) => {
        setResults(data);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.error(err);
        }
      })
      .finally(() => {
        if (!signal.aborted) setLoading(false);
      });

    return () => {
      controller.abort(); // This is cleanup by React ( React clean up cycle )
    };
  }, [debounceQuery]);

  console.log("Every keystroke gets this result: ", results);

  return (
    <div>
      <h2>Debounce — Search Users</h2>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search users..."
      />
      {loading && <p>Loading...</p>}
      <ul>
        {results.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default Debounce;
