import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UserProfile = () => {
    const [userProfile, setUserProfile] = useState({
        name: '',
        email: '',
        travelPreferences: {
        destinations: [],
        budgetRange: '',
        accommodation: '',
        transport: ''
        }
    });

    useEffect(() => {
        // Replace with actual API call to fetch user profile
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem('token');
                const config = {
                    headers: { Authorization: `Bearer ${token}` }
                };
                const response = await axios.get('http://localhost:5000/userProfile', config);
                setUserProfile(response.data);
            } catch (error) {
                console.error('Error fetching user profile', error);
            }
        };

        fetchProfile();
    }, []);

    return (
        <div className="container mx-auto p-6 bg-white shadow-lg rounded-lg max-w-2xl mt-10">
            <h1 className="text-2xl font-semibold text-gray-800 mb-4">User Profile</h1>
            <div className="border-b-2 border-gray-100 mb-4"></div>
            <div className="space-y-3">
                <div>
                    <h2 className="text-lg font-semibold text-gray-600">Name:</h2>
                    <p className="text-gray-700">{userProfile.name}</p>
                </div>
                <div>
                    <h2 className="text-lg font-semibold text-gray-600">Email:</h2>
                    <p className="text-gray-700">{userProfile.email}</p>
                </div>
                <div>
                    <h2 className="text-lg font-semibold text-gray-600">Travel Preferences:</h2>
                    <div className="text-gray-700">
                        <p className="text-gray-700">{userProfile.travelPreferences.destinations.join(', ')}</p>
                        <p className="text-gray-700">{userProfile.travelPreferences.budgetRange}</p>
                        <p className="text-gray-700">{userProfile.travelPreferences.accommodation}</p>
                        <p className="text-gray-700">{userProfile.travelPreferences.transport}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;