"use client";
import Link from "next/link";
import { useState } from "react";

export default function About() {
  const [fruits, setFruits] = useState(["Mango", "Apple"]);
  return (
    <>
      <div>Welcome to About page</div>
      <button
        onClick={() => {
          setFruits(null);
        }}
      >
        Click Me
      </button>

      {fruits.map((fruit) => (
        <p key={fruit}>{fruit}</p>
      ))}
      <Link href="/">Home Page</Link>
    </>
  );
}
