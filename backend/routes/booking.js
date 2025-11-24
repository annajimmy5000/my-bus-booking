// backend/routes/booking.js
const express = require("express");
const router = express.Router();
const { selectSeat, confirmBooking } = require("../controllers/bookingController");
const { verifyUser } = require("../middleware/authMiddleware");

// Seat selection page
router.get("/:busId", verifyUser, selectSeat);

// Confirm booking
router.post("/:busId", verifyUser, confirmBooking);

module.exports = router;
