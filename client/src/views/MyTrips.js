import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const MyTrips = () => {
    const [trips, setTrips] = useState([]);
    const [error, setError] = useState('');
    
    const navigate = useNavigate();

    useEffect(() => {
        const fetchTrips = async () => {
            try {
                const response = await axios.get('http://localhost:5000/trips'); // Replace with your actual API endpoint
                setTrips(response.data);
            } catch (err) {
                setError('Error fetching trips. Please try again later.');
            }
        };

        fetchTrips();
    }, []);

    const handleCreateTrip = () => {
        navigate('/createTrip'); // Replace with your actual path to the CreateTripForm
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold text-gray-800 mb-4">My Trips</h1>
            <button onClick={handleCreateTrip} className="mb-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                Create New Trip
            </button>
            {error && <p className="text-red-500">{error}</p>}
            <div className="space-y-4">
                {trips.map(trip => (
                    <div key={trip._id} className="border border-gray-300 p-4 rounded-lg">
                        <h2 className="font-bold text-lg">{trip.destination}</h2>
                        {/* Add more details as needed */}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyTrips;