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

module.exports = {
    registerUser,
    loginUser
  };