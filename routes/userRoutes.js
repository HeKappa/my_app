const express = require('express');
const router = express.Router();
const userController = require('../controllers/userControllers');
const authMiddleware = require('../middleware/authMiddleware');

// POST /register - Register a new user
router.post('/register', userController.registerUser);

// POST /login - Log in a user and return a token
router.post('/login', userController.loginUser);

// GET /api/user/profile - Get the user profile for the logged-in user
router.get('/userProfile', authMiddleware, userController.getUserProfile);

router.put('/userProfile', authMiddleware, userController.updateUserProfile);

router.get('/searchUsers', authMiddleware, userController.getUsersByName);

router.get('/viewProfile/:name', authMiddleware, userController.getSingleUserByName);

router.post('/makePost',  authMiddleware, userController.makePost);

module.exports = router;