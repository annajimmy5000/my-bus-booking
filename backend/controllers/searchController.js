exports.searchBuses = (req, res) => {
  const { source, destination } = req.body;

  // Fake bus data (replace with DB later)
  const buses = [
    {
      id: 1,
      busName: "Volvo Express",
      totalSeats: 40,
      busType: "AC Sleeper",
      source: "Bangalore",
      destination: "Chennai",
      departureTime: "2025-10-15 20:00",
      arrivalTime: "2025-10-16 06:00",
      fare: 1200,
    },
    {
      id: 2,
      busName: "KSRTC SuperFast",
      totalSeats: 30,
      busType: "Non-AC Seater",
      source: "Bangalore",
      destination: "Mysore",
      departureTime: "2025-10-15 09:00",
      arrivalTime: "2025-10-15 12:00",
      fare: 350,
    },
    {
      id: 3,
      busName: "Greenline Travels",
      totalSeats: 35,
      busType: "AC Seater",
      source: "Bangalore",
      destination: "Hyderabad",
      departureTime: "2025-10-15 18:00",
      arrivalTime: "2025-10-16 05:00",
      fare: 1500,
    },
    {
      id: 4,
      busName: "VRL Travels",
      totalSeats: 45,
      busType: "AC Sleeper",
      source: "Bangalore",
      destination: "Mumbai",
      departureTime: "2025-10-15 19:00",
      arrivalTime: "2025-10-16 08:00",
      fare: 2000,
    },
    {
      id: 5,
      busName: "SRS Travels",
      totalSeats: 40,
      busType: "Non-AC Seater",
      source: "Bangalore",
      destination: "Pune",
      departureTime: "2025-10-15 17:00",
      arrivalTime: "2025-10-16 06:00",
      fare: 1800,
    },
  ];

  // ✅ Filter only by source & destination (case-insensitive)
  const filteredBuses = buses.filter(bus =>
    bus.source.toLowerCase() === source.toLowerCase() &&
    bus.destination.toLowerCase() === destination.toLowerCase()
  );

  res.render("search/results", {
    title: "Search Results",
    buses: filteredBuses,
  });
};
