const mongoose = require('mongoose');

const DestinationSchema = new mongoose.Schema({
    city: String,
    country: String,
    bestTravelTimes: [String], // e.g., ["June", "July"]
    weatherConditions: [String], // e.g., ["Sunny", "Warm"]
    attractions: [String], // e.g., ["Beach", "Historic"]
    // Add other relevant fields
});

module.exports = mongoose.model('Destination', DestinationSchema);