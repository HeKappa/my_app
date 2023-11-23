const jwt = require('jsonwebtoken');
const User = require('../models/userModels'); // Adjust the path as necessary

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.header('Authorization').replace('Bearer ', '');

        // Verify the token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find the user with the decoded id and add user to request object
        const user = await User.findById(decoded._id);
        if (!user) {
            throw new Error();
        }

        req.user = user;
        req.token = token; // If you want to pass the token as well

        next();
    } catch (error) {
        res.status(401).send({ error: 'Please authenticate.' });
    }
};

module.exports = authMiddleware;