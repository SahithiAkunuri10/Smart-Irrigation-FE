import React from "react";
import { Link } from "react-router-dom";
import "./css/HomeNavbar.css";
 
const Navbar = () => {
  return (
    <nav className="navbarHome">
      <div className="logo">
        <Link to="/">🌿 Smart Irrigation</Link>
      </div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/login" className="btn btn-login">Login</Link></li>
        <li><Link to="/signup" className="btn btn-signup">Sign Up</Link></li>
      </ul>
    </nav>
  );
};
 
export default Navbar;