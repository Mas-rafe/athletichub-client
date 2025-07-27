



import {  signOut } from "firebase/auth";

import { Link, NavLink, useNavigate } from "react-router";
import Swal from "sweetalert2";
import UseAuth from "../../Hooks/UseAuth";
import { FaSignOutAlt } from "react-icons/fa";

import { auth } from "../../firebase/firebase.init";



const Navbar = () => {
  const { user } = UseAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      Swal.fire("Logged out!", "You have been signed out.", "success");
      navigate("/");
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  };

  const navLinks = (
    <>
      <li><NavLink to="/">Home</NavLink></li>
      <li><NavLink to="/events">Events</NavLink></li>
      {user && (
        <>
          <li><NavLink to="/create-event">Book Event</NavLink></li>
          <li><NavLink to="/my-bookings">My Bookings</NavLink></li>
          <li><NavLink to="/manage-events">Manage Events</NavLink></li>
        </>
      )}
    </>
  );

  return (
    <div className="bg-base-100 shadow-md z-50 sticky top-0">
      <div className="navbar max-w-7xl mx-auto px-4">
        <div className="flex-1">
          <Link to="/" className="text-xl md:text-2xl font-bold text-primary">AthleticHub</Link>
        </div>
        <div className="hidden md:flex">
          <ul className="menu menu-horizontal px-1 gap-2 font-medium">
            {navLinks}
          </ul>
        </div>

        <div className="flex-none gap-2">
          {user ? (
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full">
                  <img src={user.photoURL || "https://i.ibb.co/2nYkdbM/avatar.png"} alt="User" />
                </div>
              </label>
              <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                <li><span className="text-sm px-2 text-center">{user.displayName}</span></li>
                <li>
                  <button onClick={handleLogout} className="text-red-500 flex items-center gap-1">
                    <FaSignOutAlt /> Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
          )}
        </div>

        {/* Mobile Nav */}
        <div className="dropdown md:hidden dropdown-end">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </label>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] shadow bg-base-100 rounded-box w-52">
            {navLinks}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
