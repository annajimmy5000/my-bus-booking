const express = require("express");
const router = express.Router();
const { searchBuses } = require("../controllers/searchController");

// Middleware to validate search input
const validateSearchInput = (req, res, next) => {
  const { source, destination, date } = req.body;
  if (!source || !destination || !date) {
    return res.status(400).render("search/search", {
      title: "Search Buses",
      error: "Please fill in all fields to search.",
    });
  }
  next();
};

// GET /search – Render the search form
router.get("/", (req, res) => {
  res.render("search/search", { title: "Search Buses" });
});

// POST /search – Handle form submission with validation
router.post("/", validateSearchInput, searchBuses);

module.exports = router;
