const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// Import routes
const userRoutes = require('./routes/userRoutes'); // Adjust the path as necessary

// Initialize dotenv to use environment variables
dotenv.config();

// Create an Express application
const app = express();

//  JSON middleware
app.use(express.json());
// CORS middleware This should come before your route definitions
app.use(cors()); 

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Could not connect to MongoDB:', err));

// Use the user routes
app.use(userRoutes);

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));