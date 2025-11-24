const { DataTypes } = require("sequelize");
const sequelize = require("./sequelize"); // import sequelize instance

const Bus = sequelize.define("Bus", {
  busName: { type: DataTypes.STRING, allowNull: false },
  totalSeats: { type: DataTypes.INTEGER, allowNull: false },
  busType: { type: DataTypes.STRING },
  source: { type: DataTypes.STRING, allowNull: false },
  destination: { type: DataTypes.STRING, allowNull: false },
  departureTime: { type: DataTypes.DATE },
  arrivalTime: { type: DataTypes.DATE },
  fare: { type: DataTypes.FLOAT },
  available: { type: DataTypes.BOOLEAN, defaultValue: true },
}, {
  tableName: "Buses",
});

module.exports = Bus;
