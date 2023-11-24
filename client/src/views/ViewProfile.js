import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const ViewProfile = () => {
    const [profileData, setProfileData] = useState({
        name: '', // User's name
        email: '', // User's email
        destinations: [],
        accommodationPreferences: [],
        transportModes: [],
        activities: []
    });

    const { name } = useParams();

    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/viewProfile/${name}`,name);
                console.log(response.data);
                setProfileData(response.data);
            } catch (error) {
                console.error('Error fetching user profile:', error);
            }
        };

        fetchUserProfile();
    }, [ name]);

    

    return (
        <div className="p-4">
            <h1 className="text-2xl font-semibold">{profileData.name}'s Profile</h1>
            
            <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
                <h2 className="text-lg font-semibold text-gray-700 mb-2">Personal Details</h2>
                <p><strong>Name:</strong> {profileData.name}</p>
                <p><strong>Email:</strong> {profileData.email}</p>
                {/* Add other personal details as needed */}

                <h2 className="text-lg font-semibold text-gray-700 mt-4 mb-2">Travel Preferences</h2>
                <div>
                    <strong>Destinations:</strong>
                    <ul className="list-disc list-inside">
                        {profileData.destinations.map(destination => (
                            <li key={destination}>{destination}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <strong>Accommodation Preferences:</strong>
                    <ul className="list-disc list-inside">
                        {profileData.accommodationPreferences.map(pref => (
                            <li key={pref}>{pref}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <strong>Transport Modes:</strong>
                    <ul className="list-disc list-inside">
                        {profileData.transportModes.map(mode => (
                            <li key={mode}>{mode}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <strong>Activities:</strong>
                    <ul className="list-disc list-inside">
                        {profileData.activities.map(activity => (
                            <li key={activity}>{activity}</li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
            <h2 className="text-lg font-semibold text-gray-700 mb-2">{profileData.name}'s Posts</h2>
            </div>
        </div>
        
    );
};

export default ViewProfile;