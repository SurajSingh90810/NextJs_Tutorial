import Link from "next/link";
import React from "react";
import Comments from "../../components/Comments";
import Header from "../../components/Header";

export const metadata = {
  title: "About",
};

export default function About() {
  return (
    <>
      <Header />
      <div>Welcome to About page</div>
      <Link href="/">Home Page</Link>
      {/* <Comments /> */}
    </>
  );
}
