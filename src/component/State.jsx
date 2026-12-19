import React, { useEffect } from 'react'
import { useState } from 'react'

export default function State() {
//const[state,setState]=useState(IntialValue)
const [text,setText]=useState("MERN")
const [num,setNum]=useState(0)
const[ color,colorText]=useState(false)
//ternary operator
// condiction ? true block: false block
//useEffect(function,[dependency array])
useEffect(()=>{
console.log(" hi this is u")
},[num,])
const addNum=()=>{
    setNum(num+1)
}
const subNum=()=>{
    setNum(num-1)
}
  return (

    <div style={{backgroundColor:color?"black":"white"}}>
   <p>{text}</p>
   <button onClick={()=>setText("mongodb express react nodjs")}>changeText</button>
  <br />
   <button onClick={addNum}>+</button>
   <p>{num}</p>
   <button onClick={subNum}>-</button>
   <button onClick={()=>colorText(!color)}>toggle</button>
    </div>
  )
}
