const express = require("express");
const app = express();
const routes = require("./routes");

const PORT = 3000;

// Middleware to read JSON
app.use(express.json());

// Use routes
app.use("/", routes);

// Handle unknown routes (Bonus)
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
