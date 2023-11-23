const mongoose = require('mongoose');

const TripSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    destination: String,
    description: String,
    startDate: Date,
    endDate: Date,
    preferences: {
        activities: [String],
        accommodation: String,
        // Add any other preferences
    }
});

module.exports = mongoose.model('Trip', TripSchema);