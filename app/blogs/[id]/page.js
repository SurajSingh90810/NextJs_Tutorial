import { notFound } from "next/navigation";

export const dynamicParams = false;
export const revalidate = 5;

export async function generateMetadata({ params }) {
  const { id } = await params;

  return {
    title: `Blogs ${id}`,
  };
}

// export async function generateStaticParams() {
//   const res = await fetch(
//     "https://jsonplaceholder.typicode.com/todos"
//   );
//   const data = await res.json();
//   return data.map((todo) => ({
//     id: todo.id.toString(),
//   }));
// }

export default async function Blogs1({ params }) {
  const { id } = await params;

  // Optional: Custom 404 for id 20
  if (id === "20") {
    notFound();
  }

  return (
    <div>
      <h1>Blogs1new {id}</h1>

      <h2>
        {new Date().toLocaleDateString()}
      </h2>
    </div>
  );
}