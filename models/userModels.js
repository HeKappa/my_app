const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  destinations: [String],
  accommodationPreferences: [String],
  transportModes: [String],
  activities: [String],
  followers: [String],
  following: [String],
  posts:[String]
});

userSchema.pre('save', async function (next) {
  if (this.isModified('password')) {
      this.password = await bcrypt.hash(this.password, 8);
  }
  next();
});


module.exports = mongoose.model('User', userSchema);