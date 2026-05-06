require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Global Middlewares
app.use(cors());
app.use(express.json());

// Routes Imports
const contactRoute = require("./Routes/contactRoute");
const quoteRoute = require("./Routes/quoteRoutes");
const errorHandler = require("./Middlewares/error");

// MongoDB Connection
let isConnected = false;

const mongoDbConnection = async () => {
  if (isConnected) return;

  if (!process.env.DB_CONNECTION) {
    throw new Error("DB_CONNECTION environment variable is not set");
  }

  try {
    await mongoose.connect(process.env.DB_CONNECTION, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    isConnected = true;
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    isConnected = false;
    console.error("❌ MongoDB connection failed:", error.message);
    throw error;
  }
};

// Security Headers Middleware
app.use((req, res, next) => {
  res.removeHeader("Content-Security-Policy");
  res.setHeader("X-Content-Type-Options", "nosniff");
  next();
});

// DB connection middleware (per-request for serverless)
app.use(async (req, res, next) => {
  try {
    await mongoDbConnection();
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Database connection failed",
      error: error.message,
    });
  }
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

// app.listen(PORT, () => {
//   console.log(`Server is running at port ${PORT}`);
// });

module.exports = app;