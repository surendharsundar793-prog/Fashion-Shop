import React from 'react'
import '../assets/styles/landingpage.css'
import { NavLink } from 'react-router-dom'
// import banner from '../assets/banner_img.png'

const Landingpage = () => {
  return (
    <>
      <div className="landingpage">
        <div className="land">
          <h1>Discover Your Style</h1>
          <p>
            Trendy, comfortable, and affordable fashion designed just for you.
          </p>
          <div className="buttons">
            <NavLink to="/product"><button>Shop Now</button></NavLink>
            <button className="outline">Explore</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Landingpage