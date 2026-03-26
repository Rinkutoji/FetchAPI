import React, { useEffect, useState } from 'react'

export default function Fetch() {
  const [data, setData] = useState([])  // ✅ Fix 3: initialize as empty array

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')  // ✅ Fix 2: fetch list endpoint
      .then(response => response.json())
      .then(products => setData(products))       // ✅ Fix 1: store data in state
      .catch((error) => console.error("Error", error))
  }, [])

  return (
    <div>
      <ul>
        {data.slice(0, 6).map((pro) => (
          <li key={pro.id}>
            <h3>Title {pro.id}: {pro.title}</h3>
          </li>
        ))}
      </ul>
    </div>
  )
}