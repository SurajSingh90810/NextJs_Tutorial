import Link from "next/link";
import React from "react";
import Comments from "../../components/Comments";

export const metadata = {
  title: "About",
};

export default function About() {
  return (
    <>
      <div>Welcome to About page</div>
      <Link href="/">Home Page</Link>
      <Comments />
    </>
  );
}
