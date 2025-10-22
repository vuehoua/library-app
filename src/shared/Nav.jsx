import React from "react";
import { NavLink } from "react-router-dom";

function Nav() {
  const getClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";
  return (
    <nav className="nav">
      <NavLink to="/" className={getClass}>
        Home
      </NavLink>
      <NavLink to="/add-book" className={getClass}>
        Add Book
      </NavLink>
    </nav>
  );
}

export default Nav;
