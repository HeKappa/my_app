import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
// Import other necessary components and hooks

const UserPreferences = () => {
    // The form and its logic goes here
    const [userData, setUserData] = useState({
        name: '', // User's name
        email: '', // User's email
        destinations: [],
        accommodationPreferences: [],
        transportModes: [],
        activities: [],
        followers: [],
        followeing: []
    });
    
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const ACCOMMODATION_OPTIONS = ['Hotel', 'Hostel', 'Apartment', 'Guest House'];
    const TRANSPORT_MODES = ['Car', 'Public Transport', 'Bicycle', 'Walking'];
    const ACTIVITIES = ['Sightseeing', 'Hiking', 'Beach', 'Cultural Experience'];
    const COUNTRIES = ['Austria','Belgium','Bulgaria','Croatia','Cyprus','Czech Republic','Denmark',
                        'Estonia','Finland','France','Germany','Greece','Hungary','Ireland','Italy',
                        'Latvia','Lithuania','Luxembourg','Malta','Netherlands','Poland','Portugal',
                        'Romania','Slovakia','Slovenia','Spain','Sweden'];

    useEffect(() => {
        axios.get('http://localhost:5000/userProfile')
            .then(response =>{
                console.log('Fetched userData:', response.data);
                setUserData(response.data)})
            .catch(error => {
                // Handle error (e.g., set error state, redirect to login)
                setError('Error fetching profile. Please try again.');
            });
    }, []);

    const handleCheckboxChange = (e, category) => {
        // Check if the category exists in userData and is an array
        if (!userData[category] || !Array.isArray(userData[category])) {
            console.error(`Invalid category: ${category}`);
            return;
        }

        const checked = e.target.checked;
        const value = e.target.value;
        setUserData({
            ...userData,
            [category]: checked
                ? [...userData[category], value]
                : userData[category].filter((item) => item !== value)
        });
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put('http://localhost:5000/userProfile', userData); // Update user profile API endpoint
            // Handle successful update, e.g., display a success message or redirect
            navigate('/userProfile');
        } catch (err) {
            setError('Error updating profile. Please try again.');
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold text-gray-800 mb-4">User Profile (Travel Preferences)</h1>
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">Destinations</label>
                    {COUNTRIES.map((option) => (
                        <div key={option} className="mb-2">
                            <input
                                type="checkbox"
                                id={`destination-${option}`}
                                name="destinations"
                                value={option}
                                checked={userData.destinations.includes(option)}
                                onChange={(e) => handleCheckboxChange(e, 'destinations')}
                                className="mr-2"
                            />
                            <label htmlFor={`destination-${option}`}>{option}</label>
                        </div>
                    ))}
                </div>
                <div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Accommodation Preferences</label>
                        {ACCOMMODATION_OPTIONS.map((option) => (
                            <div key={option} className="mb-2">
                                <input
                                    type="checkbox"
                                    id={`accommodation-${option}`}
                                    name="accommodationPreferences"
                                    value={option}
                                    checked={userData.accommodationPreferences.includes(option)}
                                    onChange={(e) => handleCheckboxChange(e, 'accommodationPreferences')}
                                    className="mr-2"
                                />
                                <label htmlFor={`accommodation-${option}`}>{option}</label>
                            </div>
                        ))}
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Transport Modes</label>
                        {TRANSPORT_MODES.map((option) => (
                            <div key={option} className="mb-2">
                                <input
                                    type="checkbox"
                                    id={`transportMode-${option}`}
                                    name="transportModes"
                                    value={option}
                                    checked={userData.transportModes.includes(option)}
                                    onChange={(e) => handleCheckboxChange(e, 'transportModes')}
                                    className="mr-2"
                                />
                                <label htmlFor={`transportMode-${option}`}>{option}</label>
                            </div>
                        ))}
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Activities</label>
                        {ACTIVITIES.map((option) => (
                            <div key={option} className="mb-2">
                                <input
                                    type="checkbox"
                                    id={`activity-${option}`}
                                    name="activities"
                                    value={option}
                                    checked={userData.activities.includes(option)}
                                    onChange={(e) => handleCheckboxChange(e, 'activities')}
                                    className="mr-2"
                                />
                                <label htmlFor={`activity-${option}`}>{option}</label>
                            </div>
                        ))}
                    </div>
                </div>
                {error && <p className="text-red-500">{error}</p>}
                <div className="md:col-span-2">
                    <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Update Profile</button>
                </div>
            </form>
        </div>
    );
};

export default UserPreferences;