import React from 'react'

export const metadata={
  title:{
    template:"%s | Technical Agency",
    default:"Technical Agency"
  },
  description:"Hello World"
}

export default function RootLayout({children}) {
  return (
    <html>
    <body>
    <header style={{background:"blue"}}>Marketing HEADER</header>
    <h1>Market Layout</h1>
    <div>{children}</div>
    <footer style={{background:"red"}}>Marketing Footer</footer>
    </body>
    </html>
  )
}
