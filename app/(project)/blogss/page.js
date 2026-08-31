import Link from "next/link"

function Blogs() {
  return (
    <div>
        <h1>Welocme to our Blogs</h1>
        <Link href="blog1"><h1>BLOG 1</h1></Link>
        <Link href="blog2"><h1>BLOG 2</h1></Link>
        <Link href="blog3"><h1>BLOG 3</h1></Link>

    </div>
  )
}

export default Blogs