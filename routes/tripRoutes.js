const express = require('express');
const router = express.Router();
const tripController = require('../controllers/tripController');

router.post('/createTrip', tripController.createTrip);
router.get('/:tripId', tripController.getTrip);
router.get('/trips', tripController.getTrips);

module.exports = router;