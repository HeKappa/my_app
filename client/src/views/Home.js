// Home.js
import SearchBar from '../partials/SearchBar';

const Home = () => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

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


            {/* Other components or content */}
        </div>
    );
};

export default Home;