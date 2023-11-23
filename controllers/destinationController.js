const Destination = require('../models/Destination');
const User = require('../models/User');

const getSuggestions = async (req, res) => {
    try {
        const userId = req.user.id; // Assuming you have user authentication in place
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Sample logic to match destinations with user preferences
        const destinations = await Destination.find({
            weatherConditions: { $in: user.preferences.weatherPreferences },
            attractions: { $in: user.preferences.activityPreferences },
            // Add more filters based on user preferences
        });

        res.json(destinations);
    } catch (error) {
        res.status(500).json({ message: "Error fetching suggestions" });
    }
};

module.exports = {
    getSuggestions
  };