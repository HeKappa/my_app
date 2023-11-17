const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  travelPreferences: {
    destinations: [String],
    budgetRange: String,
    accommodationPreferences: [String],
    transportModes: [String],
    activities: [String]
  }
});

module.exports = mongoose.model('User', userSchema);