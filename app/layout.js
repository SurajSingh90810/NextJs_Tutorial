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
    <h1>Root Layout</h1>
    <div>{children}</div>
    </body>
    </html>
  )
}
