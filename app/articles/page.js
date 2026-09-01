import Link from "next/link";
import React from "react";

function Articles() {
  return (
    <>
      <Link href="article1">Article1</Link><br />
      <Link href="article2">Article2</Link><br />
      <Link href="article3">Article3</Link>
    </>
  );
}

export default Articles;
