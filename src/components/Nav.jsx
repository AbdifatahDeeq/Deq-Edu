import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router"; // ✅ react-router-dom
import { Authcontext } from "../Authcontext";

const activeClass = ({ isActive }) =>
  isActive ? "text-green-500 text-lg" : undefined;

export const Nav = () => {
  const { isAuthenticated, logout } = useContext(Authcontext);
  const navigate = useNavigate();

  const LogoutHandle = () => {
    if (window.confirm("Are you sure to logout?")) {
      logout();
      navigate("/Login");
    }
  };

  return (
    <div className="flex justify-between items-center p-6 mt-2 bg-gray-800 text-white ">
      <h2>Deq-Educ</h2>
      <nav className="space-x-6">
        <NavLink to="/" className={activeClass}>
          Home
        </NavLink>
        <NavLink to="/About" className={activeClass}>
          About
        </NavLink>
        <NavLink to="/Contact" className={activeClass}>
          Contact
        </NavLink>

        {!isAuthenticated && (
          <NavLink to="/Login" className={activeClass}>
            Login
          </NavLink>
        )}

        {isAuthenticated && (
          <>
            <NavLink to="/AllPosts" className={activeClass}>
              Posts
            </NavLink>
            <NavLink to="/CreatePosts" className={activeClass}>
              Create Post
            </NavLink>
            
          </>
        )}
      </nav>
    </div>
  );
};
