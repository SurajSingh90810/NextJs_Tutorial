"use client";

import { useState } from "react";

function Count() {
  const [viewCount, setViewCount] = useState(0);
  return (
    <div>
      {viewCount} Count <br />
      <button
        onClick={() => {
          setViewCount((prev) => prev + 1);
        }}
      >
        Count ++
      </button>
    </div>
  );
}

export default Count;
