import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">Real Trust</div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/clients">Clients</Link></li>
        <li><Link to="/contact">Contact</Link></li>

        
        <li><Link to="/admin">Admin Panel</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
