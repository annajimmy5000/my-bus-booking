const sequelize = require("./sequelize"); // import instance

const Bus = require("./Bus");
const User = require("./User");
const Booking = require("./Booking");

module.exports = {
  sequelize,
  Bus,
  User,
  Booking,
};
