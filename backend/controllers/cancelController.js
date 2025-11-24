const { Booking, Bus, sequelize } = require("../models");

exports.cancelBooking = async (req, res) => {
  const bookingId = req.body.bookingId; // from form input

  try {
    const booking = await Booking.findByPk(bookingId);

    if (!booking) {
      return res.render("cancel/cancel", {
        title: "Cancel Ticket",
        message: "❌ Booking not found.",
      });
    }

    if (booking.status === "Cancelled") {
      return res.render("cancel/cancel", {
        title: "Cancel Ticket",
        message: "⚠️ Booking is already cancelled.",
      });
    }

    const bus = booking.busId ? await Bus.findByPk(booking.busId) : null;

    // Transaction to update booking & bus seats atomically
    await sequelize.transaction(async (t) => {
      booking.status = "Cancelled";
      await booking.save({ transaction: t });

      if (bus && typeof bus.availableSeats === "number") {
        bus.availableSeats = Math.min(bus.availableSeats + 1, bus.totalSeats);
        await bus.save({ transaction: t });
      }
    });

    return res.render("cancel/cancel", {
      title: "Cancel Ticket",
      message: "✅ Booking cancelled successfully!",
    });
  } catch (error) {
    console.error(`Error cancelling booking ${bookingId}:`, error);
    return res.render("cancel/cancel", {
      title: "Cancel Ticket",
      message: "❌ An unexpected error occurred.",
    });
  }
};
