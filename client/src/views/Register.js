import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [userData, setUserData] = useState({ name: '', email: '', password: '', travelPreferences: {
    destinations: [],
    budgetRange: '',
    accommodationPreferences: [],
    transportModes: [],
    activities: []
}});

  const navigate = useNavigate();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // client side error handling here
    registerUser(userData);
  };

  const registerUser = (userData) => {
    axios.post('http://localhost:5000/register', userData)
      .then(response => {
        console.log(response.data);
        // Handle successful registration, e.g., redirect to login page
        navigate('/login');
      })
      .catch(error => {
        console.error('Error:', error);
        
      });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Name" value={userData.name} onChange={e => setUserData({ ...userData, name: e.target.value })} />
      <input type="email" placeholder="Email" value={userData.email} onChange={e => setUserData({ ...userData, email: e.target.value })} />
      <input type="password" placeholder="Password" value={userData.password} onChange={e => setUserData({ ...userData, password: e.target.value })} />
      <button type="submit">Register</button>
    </form>
  );
};

export default Register;