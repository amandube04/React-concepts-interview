import { useFetch } from "./useFetch";

function CustomHooks() {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  return (
    <div>
      <h2>Custom Hooks — useFetch demo</h2>
      <p>
        A custom hook is just a JS function whose name starts with{" "}
        <code>use</code> and which calls other hooks. It lets you reuse stateful
        logic across components.
      </p>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      <ul>
        {data?.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default CustomHooks;
