const Trip = require('../models/Trip');

const createTrip = async (req, res) => {
    try {
        const { userId, destination,description, startDate,endDate, preferences } = req.body;
        
        const newTrip = new Trip({
            user: userId,
            destination,
            description,
            startDate,
            endDate,
            preferences
        });

        await newTrip.save();

        res.status(201).json({ message: "Trip created successfully", tripId: newTrip._id });
    } catch (error) {
        res.status(500).json({ message: "Error creating trip" });
    }
};

const getTrip = async (req, res) => {
    try {
        const tripId = req.params.tripId;
        const trip = await Trip.findById(tripId);

        if (!trip) {
            return res.status(404).json({ message: "Trip not found" });
        }

        res.json(trip);
    } catch (error) {
        res.status(500).json({ message: "Error fetching trip details" });
    }
};

const getTrips = async (req, res) => {
    try {
        const trips = await Trip.findById(tripId);

        if (!trips) {
            return res.status(404).json({ message: "Trips not found" });
        }

        res.json(trips);
    } catch (error) {
        res.status(500).json({ message: "Error fetching trip details" });
    }
};

module.exports = {
    getTrip,
    createTrip,
    getTrips
  };