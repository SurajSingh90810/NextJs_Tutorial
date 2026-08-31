import { cookies } from "next/headers";
import Link from "next/link";

export const metadata={
    title:"Service"
}

export const dynamic="force-static"

const Services =async ({searchParams}) => {
  const search=await searchParams;
  console.log(search)
  console.log("Running service component")
  const myCookies= await cookies()
  console.log(myCookies)
  return (
    <>
      <h1>All Services</h1>

      <p>
        <Link href="/">Home</Link>
      </p>

      <p>
        <Link href="/">App</Link>
      </p>

      <p>
        <Link href="/services/web">Web</Link>
      </p>

      <p>
        <Link href="/">SEO</Link>
      </p>
      
    </>
  );
};

export default Services;
