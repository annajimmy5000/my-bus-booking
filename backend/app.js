require("dotenv").config();
const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const expressLayouts = require("express-ejs-layouts");
const session = require("express-session");

const { sequelize, Bus, Booking, User } = require("./models"); // Import models

const app = express();

// ------------------- MIDDLEWARE -------------------

// Body parsers
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, "../frontend/public")));

// EJS setup
app.set("views", path.join(__dirname, "../frontend/views"));
app.set("view engine", "ejs");
app.use(expressLayouts);
app.set("layout", "layouts/main");

// ------------------- SESSION -------------------
app.use(
  session({
    secret: process.env.SESSION_SECRET || "mysecret123",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 24 * 60 * 60 * 1000 }, // 1 day
  })
);

// Make user available in all views
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  res.locals.page = req.path === "/" ? "home" : "other";
  next();
});

// ------------------- ROUTES -------------------
app.use("/auth", require("./routes/auth"));
app.use("/search", require("./routes/search"));
app.use("/booking", require("./routes/booking"));
app.use("/cancel", require("./routes/cancel"));

// Redirect logged-in users from home to search
app.get("/", (req, res) => {
  res.render("index", {
    title: "Welcome to Bus Booking",
    page: "home",
  });
});

// ------------------- DATABASE SYNC & SEED -------------------
const PORT = process.env.PORT || 3000;

sequelize
  .sync({ force: true }) // remove force in production
  .then(async () => {
    console.log("✅ Database synced successfully");

    // Seed 5 sample buses
    await Bus.bulkCreate([
      {
        busName: "Volvo Express",
        totalSeats: 40,
        busType: "AC Sleeper",
        source: "Bangalore",
        destination: "Chennai",
        departureTime: "2025-10-15 20:00",
        arrivalTime: "2025-10-16 06:00",
        fare: 1200,
        availableSeats: 40,
      },
      {
        busName: "KSRTC SuperFast",
        totalSeats: 30,
        busType: "Non-AC Seater",
        source: "Bangalore",
        destination: "Mysore",
        departureTime: "2025-10-15 09:00",
        arrivalTime: "2025-10-15 12:00",
        fare: 350,
        availableSeats: 30,
      },
      {
        busName: "Greenline Travels",
        totalSeats: 35,
        busType: "AC Seater",
        source: "Bangalore",
        destination: "Hyderabad",
        departureTime: "2025-10-15 18:00",
        arrivalTime: "2025-10-16 05:00",
        fare: 1500,
        availableSeats: 35,
      },
      {
        busName: "VRL Travels",
        totalSeats: 45,
        busType: "AC Sleeper",
        source: "Bangalore",
        destination: "Mumbai",
        departureTime: "2025-10-15 19:00",
        arrivalTime: "2025-10-16 08:00",
        fare: 2000,
        availableSeats: 45,
      },
      {
        busName: "SRS Travels",
        totalSeats: 40,
        busType: "Non-AC Seater",
        source: "Bangalore",
        destination: "Pune",
        departureTime: "2025-10-15 17:00",
        arrivalTime: "2025-10-16 06:00",
        fare: 1800,
        availableSeats: 40,
      },
    ]);

    console.log("🚌 Sample buses inserted successfully");

    app.listen(PORT, () => {
      console.log(`🚍 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error("❌ Error syncing database:", err));
