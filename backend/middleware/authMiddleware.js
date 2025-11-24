// backend/middleware/authMiddleware.js
exports.verifyUser = (req, res, next) => {
  // Temporary: simulate an authenticated user
  req.user = { id: 1, name: "Demo User" };
  next();
};
