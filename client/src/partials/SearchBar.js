import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const SearchBar = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [results, setSearchResults] = useState([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (searchTerm) {
            const fetchResults = async () => {
                try {
                    const response = await axios.get(`http://localhost:5000/searchUsers`, {
                        params: { name: searchTerm }
                    });
                    // Sort results based on some criteria, if necessary, before slicing
                    setSearchResults(response.data.slice(0, 5)); // Keep only the top 5 results
                    console.log(response.data);
                    if(response.data.length > 0){setShowDropdown('true');}else{setShowDropdown('false');}
                } catch (error) {
                    console.error('Error during search:', error);
                    setSearchResults([]);
                }
            };

            fetchResults();
        } else {
            setSearchResults([]);
        }
    }, [searchTerm]);

    const handleResultClick = (name) => {
        navigate(`/viewProfile/${name}`);
    };

    return (
        <div className="relative p-4 justify-center">
            <input 
                type="text" 
                placeholder="Search by username..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border rounded p-2 items-center w-1/2 justify-center"
            />
            {showDropdown && Array.isArray(results) && (
                <div className="absolute top-full left-0 right-0 mt-1 border rounded bg-white ">
                    {results.length > 0 ? (
                        results.map(user => (
                            <div key={user.password} className="p-2 hover:bg-gray-100" onClick={() => handleResultClick(user.name)}>
                                {user.name} {/* Adjust display as needed */}
                            </div>
                        ))
                    ) : (
                        <div className="p-2 text-gray-700">No results found.</div>
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchBar;