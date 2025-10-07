

const express =require("express");
const userController = require('../controllers/userControllers.js')

const router = express.Router();

// Bookings routes
// router.post('/booking', userController.createBooking)
// router.get('/bookings', userController.getBookings);
// router.get('/booking/:id', userController.getBookingById);
// router.put('/booking/:id', userController.updateBooking);
// router.delete('/booking/:id', userController.deleteBooking);



// Bookings routes
router.post('/bookings', userController.createBooking);     // create
router.get('/bookings', userController.getBookings);        // list all
router.get('/bookings/:id', userController.getBookingById); // get one
router.put('/bookings/:id', userController.updateBooking);  // update
router.delete('/bookings/:id', userController.deleteBooking); // delete

// Available Dated
router.post('/available-date', userController.createAvailableDate);
router.get('/available-dates', userController.getAvailableDates);
router.get('/available-date/:id', userController.getAvailableDateById);
router.put('/available-date/:id', userController.updateAvailableDate);
router.delete('/available-date/:id', userController.deleteAvailableDate);

 
module.exports = router;


