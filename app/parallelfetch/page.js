async function fetchData(url) {
  const response = await fetch(url);
  return await response.json();
}

async function ParallelFetch() {
  //   const response = await fetch(
  //     "https://jsonplaceholder.typicode.com/todos?_limit=5",
  //   );
  //   const data = await response.json();

  //   const res = await fetch(
  //     "https://jsonplaceholder.typicode.com/todos?_limit=50",
  //   );
  //   const data1 = await res.json();

  const [todos, data1] = await Promise.all([
    fetchData("https://jsonplaceholder.typicode.com/todos?_limit=5"),
    fetchData("https://jsonplaceholder.typicode.com/todos?_limit=50"),
  ]);

  //   const [todos, data1] = await Promise.all([
  //     todoResponse.json(),
  //     slowResponse.json(),
  //   ]);

  return (
    <div>
      {todos.map(({ id, title, completed }) => (
        <div key={id}>
          <h2>{title}</h2>
          <input type="checkbox" checked={completed} readOnly />
          <p>{completed}</p>
        </div>
      ))}
      <div>{JSON.stringify(data1)}</div>
    </div>
  );
}

export default ParallelFetch;
