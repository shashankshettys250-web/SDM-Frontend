import React, { Component } from "react";
import Card from "./component/Card";
import{BrowserRouter,Routes,Route } from"react-router-dom"
import Home from "./component/Home";
import About from "./component/About";
import Product from "./component/Product";
import State from "./component/State";
import Form from "./component/Form";

 export default function App(){
  //javascript,
return ( 
//design html like code
<>
<BrowserRouter>
<Routes>
  <Route path="/" element={<Home/>} />
  <Route path="/sdm"element={<About/>}/>
  <Route path="/product" element={<Product/>}/>
  <Route path="/state" element={<State/>}/>
  <Route path="/form" element={<Form/>}/>
</Routes>
</BrowserRouter>
</>
)
}
