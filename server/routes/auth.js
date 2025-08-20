// server/routes/auth.js
const express = require("express");
const router = express.Router();
const { signup, login } = require("../controllers/authController");
const { protect } = require("../middlewares/auth");

// Public routes
router.post("/signup", signup);
router.post("/login", login);

// Protected routes
router.get("/me", protect, (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
      },
    },
  });
});

// Test protected route
router.get("/test-protected", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "You have access to this protected route!",
    user: {
      id: req.user._id,
      name: req.user.name,
    },
  });
});

module.exports = router;
