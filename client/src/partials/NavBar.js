import React from 'react';
import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <nav className="bg-blue-500 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between">
          <div className="flex space-x-7">
            <div>
              {/* Website Logo */}
              <Link to="/" className="flex items-center py-4 px-2">
                <span className="font-semibold text-xl tracking-tight">TravelApp</span>
              </Link>
            </div>
            {/* Primary Navbar items */}
            <div className="hidden md:flex items-center space-x-1">
              <Link to="/home" className="py-4 px-2 text-white rounded hover:bg-blue-700 transition duration-300">Home</Link>
              <Link to="/login" className="py-4 px-2 text-white rounded hover:bg-blue-700 transition duration-300">Login</Link>
              <Link to="/register" className="py-4 px-2 text-white rounded hover:bg-blue-700 transition duration-300">Register</Link>
            </div>
          </div>
        </div>
      </div>
      
    </nav>
  );
};

export default NavBar;