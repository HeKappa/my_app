import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [userData, setUserData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/login', userData);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('isLoggedIn', 'true'); // Set the login flag
      navigate('/home');
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="p-6 max-w-sm w-full bg-white rounded shadow-md">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" placeholder="Email" value={userData.email} onChange={e => setUserData({ ...userData, email: e.target.value })}
              className="mt-1 px-3 py-2 border border-gray-300 rounded w-full" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input type="password" placeholder="Password" value={userData.password} onChange={e => setUserData({ ...userData, password: e.target.value })}
              className="mt-1 px-3 py-2 border border-gray-300 rounded w-full" />
          </div>
          <button type="submit" className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;