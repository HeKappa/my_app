const User = require('../models/userModels');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const registerUser = async (req, res) => {
  try {
      const user = new User(req.body);
      await user.save();
      res.status(201).send({ user });
  } catch (error) {
      console.error('Registration Error:', error);
      res.status(400).send(error.message);
  }
};

const loginUser = async (req, res) => {
  try {
      const user = await User.findOne({ email: req.body.email });
      if (!user) {
          return res.status(404).send('User not found');
      }

      const isMatch = await bcrypt.compare(req.body.password, user.password);
      if (!isMatch) {
          return res.status(401).send('Incorrect password');
      }

      const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET);
      res.send({ token });
  } catch (error) {
      console.error(error);
      res.status(500).send('Internal Server Error');
  }
};


const getUserProfile = async (req, res) => {
  try {
      // The user is already attached to the request in authMiddleware
      // req.user should be available here thanks to authMiddleware
      // res.send(req.user);
      res.status(200).json({
          id: req.user._id,
          name: req.user.name,
          email: req.user.email,
          destinations: req.user.destinations,
          accommodationPreferences: req.user.accommodationPreferences,
          transportModes: req.user.transportModes,
          activities: req.user.activities,
          followers: req.user.followers,
          following: req.user.following
          // Add other user fields that you want to return
      });
  } catch (error) {
      console.error('Error fetching user profile:', error);
      res.status(500).send('Error fetching user profile');
  }
};

const updateUserProfile = async (req, res) => {
    try {
        const updates = req.body; // Data from the front end
        const userId = req.user._id; // Assuming req.user is set by your auth middleware

        // Find the user and update their profile
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).send({ error: 'User not found' });
        }

        // Update the fields from the request
        Object.keys(updates).forEach((update) => user[update] = updates[update]);
        await user.save();

        // Respond with updated user data
        // Exclude sensitive data like passwords
        const updatedUserData = {
            name: user.name,
            email: user.email,
            destinations: req.user.destinations,
            accommodationPreferences: req.user.accommodationPreferences,
            transportModes: req.user.transportModes,
            activities: req.user.activities,
            followers: req.user.followers,
            following: req.user.following // Include other fields as needed
        };
        res.status(200).send(updatedUserData);
    } catch (error) {
        console.error('Error updating user profile:', error);
        res.status(500).send({ error: 'Error updating user profile' });
    }
};

const getUsersByName = async (req, res) => {
    try {
        const users = await User.find({
            name: { $regex: req.query.name, $options: 'i' } // Case-insensitive search
        }).limit(5); // Limiting to 5 results
        console.log(users);
        res.json(users);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ message: 'Error fetching users' });
    }
};

const getSingleUserByName = async (req, res) => {
    try {
        const user = await User.findOne({ name: req.params.name}); // Case-insensitive search
        res.json(user);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ message: 'Error fetching users' });
    }
};

const makePost = async (req, res) => {
    const userId = req.user._id;

    // Find the user and update their profile
    const user = await User.findById(userId);
    if (!user) {
        return res.status(404).send({ error: 'User not found' });
    }
    user.posts.concat(req.body.params.post);

};

module.exports = {
    registerUser,
    loginUser,
    getUserProfile,
    updateUserProfile,
    getUsersByName,
    getSingleUserByName,
    makePost
  };