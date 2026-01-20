import React from 'react'
import { NavLink } from 'react-router-dom'
import '../assets/styles/navbar.css'

const Navbar = () => {
  return (
    <>
    <div className="navbar">
      <h2>ZIVORA</h2>             
        <ul>
            <li><NavLink to="/">Home</NavLink></li>            
            <li><NavLink to="/product">Product</NavLink></li>
            <li><NavLink to="/cartitem">Cart Items</NavLink></li>
            <li><NavLink to="/addproduct">Add Products</NavLink></li>
        </ul>
    </div>
    </>
  )
}

export default Navbar
// npx json-server --watch src/jsondata/products.json --port 4000