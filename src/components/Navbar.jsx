import React from 'react'
import Button from './Button'

const Navbar = () => {
  
  return (
    <div className='navbar'>
      <h1>INTERIOR DOM</h1>
      <div className="navigation-links">
        <a href="#" className='nav-select'>The Blueprint</a>
        <a href="#">Materials</a>
        <a href="#">Case Studies</a>
        <a href="#">The Studio</a>
        <a href="#">Contact us</a>
      </div>
      <Button placeholder="Get Started"/>
    </div>
  )
}

export default Navbar
