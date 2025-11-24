const Booking = require("../models/Booking");
const Bus = require("../models/Bus");

exports.selectSeat = async (req, res) => {
  try {
    const { busId } = req.params;

    // Fetch bus details and booked seats
    const bus = await Bus.findByPk(busId);
    const bookedSeats = await Booking.findAll({
      where: { busId, status: "Confirmed" },
      attributes: ["seatNumber"],
    });

    const bookedSeatNumbers = bookedSeats.map((b) => b.seatNumber);

    res.render("booking/seats", {
      title: "Select Seats",
      bus,
      busId,
      bookedSeatNumbers,
    });
  } catch (error) {
    console.error("Error loading seats:", error);
    res.status(500).send("Server Error");
  }
};

exports.confirmBooking = async (req, res) => {
  try {
    const { busId } = req.params;
    const { seatNumber } = req.body;
    const userId = req.user.id; // from auth middleware

    // Check if seat is already booked
    const existing = await Booking.findOne({
      where: { busId, seatNumber, status: "Confirmed" },
    });
    if (existing) {
      return res.status(400).send("Seat already booked. Please choose another seat.");
    }

    // Save booking and capture Booking ID
    const booking = await Booking.create({ busId, seatNumber, userId, status: "Confirmed" });

    // Render confirmation page with Booking ID
    res.render("booking/confirm", {
      title: "Booking Confirmed",
      seatNumber,
      busId,
      bookingId: booking.id, // ✅ Booking ID
    });
  } catch (error) {
    console.error("Booking error:", error);
    res.status(500).send("Server Error");
  }
};
