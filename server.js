const express = require("express");
const app = express();
const path = require("path");

// Middleware to serve frontend
app.use(express.static(path.join(__dirname, "public")));

// Dynamic API route
app.get("/api/time", (req, res) => {
  res.json({
    serverTime: new Date().toLocaleString(),
    randomNumber: Math.floor(Math.random() * 1000),
    message: "Dynamic data served from AWS EC2!"
  });
});

// Start server
app.listen(3000, "0.0.0.0", () => {
  console.log("🚀 Server running on port 3000");
});
