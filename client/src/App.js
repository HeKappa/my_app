import React from 'react';
import './index.css'; 
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './views/Login';
import Register from './views/Register';
import Home from './views/Home';
import UserProfile from './views/UserProfile';
import DestinationSuggestions from './views/DestinationSuggestions';
import MyTrips from './views/MyTrips';
import CreateTrip from './views/CreateTripForm';
import NavBar from './partials/NavBar';
import UserPreferences from './views/UserPreferences';
import ViewProfile from './views/ViewProfile';


/* Updated route declaration */
function App() {
  return (
    <Router>
      <NavBar /> 
      <Routes>
        <Route path="/login" element={<Login />} /> 
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<Home />} />
        <Route path="/userProfile" element={<UserProfile />} />
        <Route path="/userPreferences" element={<UserPreferences/>} />
        <Route path="/suggestions" element={<DestinationSuggestions />} />
        <Route path="/tripPlanning" element={<MyTrips />} />
        <Route path="/createTrip" element={<CreateTrip />} />
        <Route path="/viewProfile/:name" element={<ViewProfile/>} />
        {/* Other routes */}
      </Routes>
    </Router>
  );
}

export default App;