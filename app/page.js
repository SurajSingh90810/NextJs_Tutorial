import Link from "next/link";

export const metadata = {
  title: "Home",
};

const Home = () => {
  return (
    <>
      <h1>Welcome to Home</h1>
      <p>
        {" "}
        <Link href="/about">About</Link>
      </p>
      <p>
        {" "}
        <Link href="/services">Service</Link>
      </p>
    </>
  );
};

export default Home;
