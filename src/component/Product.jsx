import React from 'react'
import Card from './Card'
import ram from '../assets/image.png'
import {useNavigate} from"react-router-dom"


export default function Products() {
   const nav=useNavigate();
 const shashank={
    display:"flex",
    gap:"10px",
}
  return (
    <>
    <div style={shashank}>
      
        <Card image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlPAW3CuStuERS7f89zeWwEl1-sHS28-0y6e_wdEWnDQ&s=10" name={"b1"} price={92000} />
        <Card image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu3NVx-3RfncMkgJbH-ZwQDb9huwA86BBPJ2MSKjzB2Q&s=10" name={"b2"} price={9000} />
        <Card image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAGVScq37C-PG3Q8yPYKuC4Cqk42kXg5GIvQDbaMqJyA&s=10" name={"b3"} price={89000} />
        <Card image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSK9m1MHL6VXTWMG7UrcOcjRipI5Y-xXeWgbWrVynZsdg&s=10" name={"b4"} price={9900} />
     </div>
     <button onClick={()=>nav("/")}>Home</button>
      <button onClick={()=>nav("/product")}>Product</button>
   
    </>
  )
}
