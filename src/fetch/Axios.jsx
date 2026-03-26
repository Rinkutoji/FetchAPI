import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function Axios() {
  const [data,setData] = useState([])
    useEffect(()=>{
      const Fetchapi = async ()=>{
        try{
          const res = await axios.get('https://fakestoreapi.com/products')
          setData(res.data);
        }catch(error){
          console.log(error);
        }
      }
      Fetchapi()
    },[]);
  return (
    <div>
      <ul>
        {data.slice(0, 12).map((pro) => (
          <li key={pro.id}>
            <h3>Title {pro.id}: {pro.title}</h3>
          </li>
        ))}
      </ul>
    </div>
  )
}
