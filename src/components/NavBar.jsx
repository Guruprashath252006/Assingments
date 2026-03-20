import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <>
    <div>
        <div>

        </div>
        <div>
            <Link to="/">Home</Link>
            <Link to="/assignment1">assignment1</Link>
            <Link to="/assignment2">assignment2</Link>
        </div>
    </div>
    
    </>
  )
}

export default NavBar