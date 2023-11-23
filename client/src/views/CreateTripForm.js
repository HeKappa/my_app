import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CreateTripForm = () => {
    const [tripData, setTripData] = useState({
        destination: '',
        startDate: '',
        endDate: '',
        description: '',
        preferences: {
            activities: [],
            accommodation: '',
            // Add any other preferences
        }
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        if (e.target.name.startsWith('travelDates.')) {
            const field = e.target.name.split('.')[1];
            setTripData({
                ...tripData,
                travelDates: {
                    ...tripData.travelDates,
                    [field]: e.target.value.split(',') // Assuming comma-separated values for array fields
                }
            });
        } if (e.target.name.startsWith('preferences.')) {
            const field = e.target.name.split('.')[1];
            setTripData({
                ...tripData,
                preferences: {
                    ...tripData.preferences,
                    [field]: e.target.value.split(',') // Assuming comma-separated values for array fields
                }
            });
        }else {
            setTripData({ ...tripData, [e.target.name]: e.target.value });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission, such as sending data to a server
        registerTrip(tripData);
        console.log(tripData);
    };

    const registerTrip = (tripData) => {
        axios.post('http://localhost:5000/createTrip', tripData)
          .then(response => {
            console.log(response.data);
            // Handle successful registration, e.g., redirect to login page
            navigate('/tripPlanning');
          })
          .catch(error => {
            console.error('Error:', error);
            
          });
      };

    return (
        <div className="max-w-md mx-auto mt-10">
            <form onSubmit={handleSubmit} className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
                <h2 className="text-xl mb-4 font-semibold text-gray-800">Create a New Trip</h2>
                
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="destination">
                        Destination
                    </label>
                    <input
                        type="text"
                        name="destination"
                        id="destination"
                        value={tripData.destination}
                        onChange={handleChange}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        placeholder="Destination"
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="startDate">
                        Start Date
                    </label>
                    <input
                        type="date"
                        name="startDate"
                        id="startDate"
                        value={tripData.startDate}
                        onChange={handleChange}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="endDate">
                        End Date
                    </label>
                    <input
                        type="date"
                        name="endDate"
                        id="endDate"
                        value={tripData.endDate}
                        onChange={handleChange}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    />
                </div>


                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="description">
                        Description
                    </label>
                    <textarea
                        name="description"
                        id="description"
                        value={tripData.description}
                        onChange={handleChange}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        placeholder="Description of the trip"
                    ></textarea>
                </div>

                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="activities">
                        Activities
                    </label>
                    <textarea
                        name="preferences.activities"
                        id="activities"
                        value={tripData.preferences.activities.join(',')}
                        onChange={handleChange}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        placeholder="Planned activities"
                    ></textarea>
                </div>

                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="accommodation">
                        Accommodation
                    </label>
                    <textarea
                        name="preferences.accommodation"
                        id="accommodation"
                        value={tripData.preferences.accommodation}
                        onChange={handleChange}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        placeholder="Planned accomodation"
                    ></textarea>
                </div>

                <div className="flex items-center justify-between">
                    <button
                        type="submit"
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                    >
                        Create Trip
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateTripForm;