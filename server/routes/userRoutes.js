


// const express = require("express");
// const userControllers = require('../controllers/userControllers.js');

// const router = express.Router();

// // Available Dates routes
// router.post('/available-date', userControllers.createAvailableDate);
// router.get('/available-dates', userControllers.getAvailableDates);
// router.get('/available-date/:id', userControllers.getAvailableDateById);
// router.put('/available-date/:id', userControllers.updateAvailableDate);
// router.delete('/available-date/:id', userControllers.deleteAvailableDate);

// module.exports = router;



const express = require("express");
const userControllers = require("../controllers/userControllers.js");

const router = express.Router();

// Available Dates routes
router.get("/available-dates", userControllers.getAvailableDates);
router.get("/available-date/:id", userControllers.getAvailableDateById);



// ✅ Only POST booking route
router.post("/booking", userControllers.createBooking);

module.exports = router;



