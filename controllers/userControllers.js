const User = require('../models/userModels');

const registerUser = async (req, res) => {
  // Logic for user registration
};

const loginUser = async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(404).send('User not found');
      }
  
      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(400).send('Invalid password');
      }
  
      const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
      res.send({ token });
    } catch (error) {
      res.status(500).send('Error logging in user');
    }
  };

module.exports = {
    registerUser,
    loginUser
  };