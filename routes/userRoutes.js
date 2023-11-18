const express = require('express');
const router = express.Router();
const userController = require('../controllers/userControllers');
const User = require('../models/userModels');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/register', userController.registerUser);

router.post('/login', userController.loginUser);

router.get('/userProfile', authMiddleware, async (req, res) => {
    try {
        // Assuming req.user is set by the authMiddleware
        const user = await User.findById(req.user.id);
        res.json(user);
    } catch (error) {
        res.status(500).send('Server error');
    }
});

module.exports = router;