import React, { Suspense } from "react";
import PostSus from "../../components/PostSus";
import SlowSus from "../../components/SlowSus";

async function PostServer() {
  return (
    <div>
      <Suspense fallback="Loading Post.......">
        <PostSus />
      </Suspense>
<br />
      <Suspense fallback="Loading SlowSus.......">
        <SlowSus />
      </Suspense>
    </div>
  );
}

export default PostServer;
