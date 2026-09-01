async function SlowSus() {
  await setTimeout((resolve) => resolve, 2000);

  const res = await fetch(
    "https://jsonplaceholder.typicode.com/todos?_limit=50",
  );
  const data1 = await res.json();
  return (
    <div>
      <div>{JSON.stringify(data1)}</div>
    </div>
  );
}

export default SlowSus;
