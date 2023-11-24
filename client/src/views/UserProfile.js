import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
// Import other necessary components

const UserProfile = () => {
    const [userData, setUserData] = useState({
        name: '', // User's name
        email: '', // User's email
        destinations: [],
        accommodationPreferences: [],
        transportModes: [],
        activities: [],
        followers: [],
        following: [],
        posts: []
    });

    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('http://localhost:5000/userProfile')
            .then(response =>{
                setUserData(response.data)})
            .catch(error => {
                setError('Error fetching profile. Please try again.');
            });
    }, []);

    const handleUpdatePreferences = () => {
        navigate('/userPreferences'); // Redirect to UserPreferences page
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold text-gray-800 mb-4">User Profile</h1>

            <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
                <h2 className="text-lg font-semibold text-gray-700 mb-2">Personal Details</h2>
                <p><strong>Name:</strong> {userData.name}</p>
                <p><strong>Email:</strong> {userData.email}</p>
                {/* Add other personal details as needed */}

                <h2 className="text-lg font-semibold text-gray-700 mt-4 mb-2">Travel Preferences</h2>
                <div>
                    <strong>Destinations:</strong>
                    <ul className="list-disc list-inside">
                        {userData.destinations.map(destination => (
                            <li key={destination}>{destination}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <strong>Accommodation Preferences:</strong>
                    <ul className="list-disc list-inside">
                        {userData.accommodationPreferences.map(pref => (
                            <li key={pref}>{pref}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <strong>Transport Modes:</strong>
                    <ul className="list-disc list-inside">
                        {userData.transportModes.map(mode => (
                            <li key={mode}>{mode}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <strong>Activities:</strong>
                    <ul className="list-disc list-inside">
                        {userData.activities.map(activity => (
                            <li key={activity}>{activity}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <strong>Followers:</strong>
                    <ul className="list-disc list-inside">
                        {userData.followers.map(follower => (
                            <li key={follower}>{follower}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <strong>Following:</strong>
                    <ul className="list-disc list-inside">
                        {userData.following.map(follow => (
                            <li key={follow}>{follow}</li>
                        ))}
                    </ul>
                </div>
            </div>
            <button
                onClick={handleUpdatePreferences}
                className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
                Update User Preferences
            </button>
        </div>
    );
};

export default UserProfile;