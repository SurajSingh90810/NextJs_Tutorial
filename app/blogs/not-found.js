"use client"

import { usePathname } from "next/navigation"

 function NOTFOUND() {

  const path= usePathname()
  return (
    <div>
      <h1>Blog {path} PAge NOT FOUND</h1>
      <p>These page is not exist</p>
    </div>
  )
}

export default NOTFOUND