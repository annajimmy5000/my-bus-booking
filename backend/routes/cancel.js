const express = require("express");
const router = express.Router();
const { cancelBooking } = require("../controllers/cancelController");

// GET route to render cancellation form
router.get("/", (req, res) => {
  res.render("cancel/cancel", { title: "Cancel Ticket", message: null });
});

// POST route to cancel booking
router.post("/", cancelBooking);

module.exports = router;
