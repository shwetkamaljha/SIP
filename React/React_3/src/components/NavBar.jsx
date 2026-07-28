import React from 'react'
import {Link ,NavLink} from "react-router" 

const NavBar = () => {
    const btns = {
        display:"flex",
        justifyContent: "space-evenly" ,
    };
  return (
    <div style={btns}>
      <Link>Home</Link>
      <Link>About</Link>
      <Link>Contact</Link>

      {/* <NavLink to="/">Home</NavLink>
      <NavLink to="/About">About us</NavLink>
      <NavLink className="navlink" to="/Contact">Contact us</NavLink> */}
    </div>
  )
}

export default NavBar


