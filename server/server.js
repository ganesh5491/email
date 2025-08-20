// server/server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/database");

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173", // Your Vite frontend URL
    credentials: true,
  })
);
app.use(express.json());

// Routes - THIS IS THE CRITICAL PART
app.use("/api/auth", require("./routes/auth"));

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "Server is running" });
});

// Test if your auth routes are working
app.get("/api/test-auth", (req, res) => {
  res.status(200).json({ message: "Auth routes are working!" });
});

// Add these test routes to server.js before the app.listen call

// Test basic server response
app.get('/api/test', (req, res) => {
  res.json({ message: 'Server is working!' });
});

// Test if auth routes are mounted correctly
app.get('/api/auth/test', (req, res) => {
  res.json({ message: 'Auth routes are mounted correctly!' });
});

// Manual signup test endpoint
app.post('/api/auth/manual-signup', (req, res) => {
  res.json({ 
    message: 'Manual signup endpoint works!',
    data: req.body 
  });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
