"use client";
async function Comments() {
  await new Promise((resolve) => setTimeout(resolve, 6000));
  if (typeof window === undefined) {
    return (
      <div>dfg sd g s dg s dg s gr er gh esr gsd rh sdf h sd f h sd rh</div>
    );
  }
  return <div>500 Interal Server error</div>;
}

export default Comments;
