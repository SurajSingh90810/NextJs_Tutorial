import React from 'react'

export const metadata={
    title:"Service Agency"
}

function ServiceLayout({children}) {
  return (
    <div>
    <div>{children}</div>
    <h2>ServiceLayout</h2>

    </div>
  )
}

export default ServiceLayout