"use client";

import { useEffect, useState } from "react";

function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchPosts() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=50",
      );
      const data = await response.json();
      setPosts(data);
      console.log(data);
    }
    fetchPosts();
  }, []);

  return (
    <>
      <h1>POSTS</h1>
      <div>
        {posts.map(({ id, title, body }) => (
          <div key={id}>
            <h2>{title}</h2>
            <p>{body}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Posts;
