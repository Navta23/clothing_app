import React from 'react'
import './Header.css'
import Button from 'react-bootstrap/Button';
function Header() {
  return (
    <div className='header'>
        <div className='header-text'>
            <h1>20%</h1>
            <h2>discount</h2>
            <h3>for limited days!</h3>
            <Button variant="dark">Shop Now</Button>
        </div>
    </div>
  )
}
export default Header