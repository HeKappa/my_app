import SearchBar from '../partials/SearchBar';
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Home = () => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const [activeTab, setActiveTab] = useState('following');
  const [postText, setPostText] = useState('');
  const [refreshContent, setRefreshContent] = useState(false);

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    // Submit postText to your API
    try {
        await axios.post('http://localhost:5000/makePost', postText );
        setPostText(''); // Reset input field
        setRefreshContent(!refreshContent); // Trigger refresh
    } catch (error) {
        console.error('Error submitting post:', error);
        // Handle error
    }
  };
  
    return (
        <div>
            {/* Conditionally render SearchBar based on user's login status */}
            {isLoggedIn ? (
                <SearchBar />
                
            ) : (
                <div className="text-center p-4">
                    <h1 className="text-2xl font-semibold">Welcome to the Travel App</h1>
                    {/* Additional welcome content */}
                </div>
            )}
              {isLoggedIn ?(
                <div>
                <div className="flex border-b">
                <button
                    className={`py-2 px-4 ${activeTab === 'following' ? 'border-b-2 border-blue-500' : ''}`}
                    onClick={() => setActiveTab('following')}
                >
                    Following Activity
                </button>
                <button
                    className={`py-2 px-4 ${activeTab === 'allUsers' ? 'border-b-2 border-blue-500' : ''}`}
                    onClick={() => setActiveTab('allUsers')}
                >
                    All Users Activity
                </button>
                </div>
                <form onSubmit={handlePostSubmit} className="my-4">
                <textarea
                    className="w-full border p-2"
                    value={postText}
                    onChange={(e) => setPostText(e.target.value)}
                    placeholder="What's on your mind?"
                ></textarea>
                <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Post</button>
                </form>

              <div>
                {activeTab === 'following' ? (
                    <div>
                        {/* Content for Following Activity */}
                        <p>Activity from users you follow will appear here.</p>
                    </div>
                ) : (
                    <div>
                        {/* Content for All Users Activity */}
                        <p>Activity from all users will appear here.</p>
                    </div>
                )}
              </div>
              </div>
              ) : (
                <div> </div>
              )}
        </div>
    );
};

export default Home;