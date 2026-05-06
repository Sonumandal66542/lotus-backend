require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Validate required env vars at startup
if (!process.env.DB_CONNECTION) {
  throw new Error("FATAL: DB_CONNECTION environment variable is not set");
}

// Global Middlewares
app.use(cors());
app.use(express.json());

// Routes Imports
const contactRoute = require("./Routes/contactRoute");
const quoteRoute = require("./Routes/quoteRoutes");
const errorHandler = require("./Middlewares/error");

// MongoDB Connection
const mongoDbConnection = async () => {
  try {
    await mongoose.connect(process.env.DB_CONNECTION, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message || error);
    throw error;
  }
};

// Connect to DB once at startup (not per request)
mongoDbConnection().catch((err) => {
  console.error("Shutting down due to DB connection failure:", err.message);
  process.exit(1);
});

// Security Headers Middleware
app.use((req, res, next) => {
  res.removeHeader("Content-Security-Policy");
  res.setHeader("X-Content-Type-Options", "nosniff");
  next();
});

// DB connection guard middleware
app.use((req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: "Database not connected. Please try again shortly.",
    });
  }
  next();
});

// Health check route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "API is running",
    db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

// Routes Middlewares
app.use("/api/v1/", contactRoute);
app.use("/api/v1", quoteRoute);

// Error Handler
app.use(errorHandler);

// Start server locally (commented out for serverless)
// app.listen(PORT, () => {
//   console.log(`Server is running at port ${PORT}`);
// });

module.exports = app;