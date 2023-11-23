import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NavBar = () => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'; // Adjust according to your state management
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token'); // Clear the auth token
    localStorage.setItem('isLoggedIn', 'false'); // Update login state
    // Redirect to home or login page as needed
    navigate('/home');
  };




  return (
    <nav className="bg-blue-500 text-white shadow-lg flex justify-between space-x-7">
              <Link to="/home" className="flex items-center py-4 px-2 font-semibold text-xl tracking-tight">TravelApp Home</Link>
              {!isLoggedIn ? (
                    <>
                      <Link to="/login" className="py-4 px-2 text-white rounded hover:bg-blue-700 transition duration-300">Login</Link>
                      <Link to="/register" className="py-4 px-2 text-white rounded hover:bg-blue-700 transition duration-300">Register</Link>
                    </>
                ) : (
                    <>
                      <Link to="/suggestions" className="py-4 px-2 text-white rounded hover:bg-blue-700 transition duration-300">Suggestions</Link>
                      <Link to="/tripPlanning" className="py-4 px-2 text-white rounded hover:bg-blue-700 transition duration-300">Planning</Link>  
                      <Link to="/userProfile" className="py-4 px-2 text-white rounded hover:bg-blue-700 transition duration-300 ">My Profile</Link>                 
                      <button onClick={handleLogout} className="hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Logout</button>
                    </>
              )}
    </nav>
  );
};

export default NavBar;