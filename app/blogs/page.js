import { Suspense } from "react";
import Comments from "../../components/Comments";
import Likes from "../../components/Likes";
import Views from "../../components/Views";
import Count from "../../components/Count";

function Blogs() {
  return (
    <div>
      Blogs
      <br />
      <br />
      <Count />
      <Suspense fallback="Loading Views.....">
        <Views />
      </Suspense>
      <br />
      <Suspense fallback="Loading Likes.....">
        <Likes />
      </Suspense>
      <br />
      <Suspense fallback="Loading Comments.....">
        <Comments />
      </Suspense>
    </div>
  );
}

export default Blogs;
