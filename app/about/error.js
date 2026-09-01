"use client";

function Error() {
  return (
    <>
      <p>Something Went Wring!</p>
      <button
        onClick={() => {
          reset();
        }}
      >
        Try Again
      </button>
    </>
  );
}

export default Error;
