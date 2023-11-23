import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DestinationSuggestions = () => {
    const [destinations, setDestinations] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchDestinations = async () => {
            try {
                const response = await axios.get('http://localhost:5000/suggestions');
                setDestinations(response.data);
                setError(''); // Resetting error on successful fetch
            } catch (err) {
                setError('Failed to load destinations. Please try again.');
            }
        };

        fetchDestinations();
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold text-gray-800 mb-4">Destination Suggestions</h1>
            {error && <p className="text-red-500">{error}</p>}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {destinations.map(destination => (
                    <div key={destination._id} className="p-4 border border-gray-300 rounded-lg shadow-sm">
                        <h2 className="font-bold text-lg text-gray-700">{destination.name}</h2>
                        {/* Additional destination details can go here */}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DestinationSuggestions;