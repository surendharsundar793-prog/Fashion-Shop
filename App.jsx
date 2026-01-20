import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Landingpage from './Component/Landingpage'
import Navbar from './Component/Navbar'
import Product from './Component/Pages/Product'
import './App.css'
import Cartitem from './Component/Pages/Cartitem'
import Addproduct from './Component/Pages/Addproduct'

const App = () => {
  return (
    <>
    <div className="app">
      <Navbar/>
      <Routes>
        <Route element={<Landingpage/>} path='/'/>
        <Route element={<Product/>} path='/product'/>
        <Route element={<Cartitem/>} path='/cartitem'/>
        <Route element={<Addproduct/>} path='/addproduct'/>
      </Routes>
    </div>
    </>
  )
}

export default App