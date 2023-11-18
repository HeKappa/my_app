import React from 'react';
import './index.css'; 
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './views/Login';
import Register from './views/Register';
import Home from './views/Home';
import UserProfile from './views/UserProfile';
import NavBar from './partials/NavBar';

function App() {
  return (
    <Router>
      <NavBar /> 
      <Routes>
        <Route path="/login" element={<Login />} /> {/* Updated route declaration */}
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<Home />} />
        <Route path="/userProfile" element={<UserProfile />} />
        {/* Other routes */}
      </Routes>
    </Router>
  );
}

export default App;