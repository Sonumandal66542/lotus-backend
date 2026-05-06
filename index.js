const express = require("express");
const app = express();
const PORT = process.env.PORT ;
const mongoose = require("mongoose");

require("dotenv").config();
const cors = require("cors");

// Global Middlewares
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running");
});
//Routes Imports
const contactRoute = require("./Routes/contactRoute");
const quoteRoute = require("./Routes/quoteRoutes");


const errorHandler = require("./Middlewares/error");



let isConnected = false;
const mongoDbConnection = async () => {
  try {
    await mongoose.connect(process.env.DB_CONNECTION, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Mongo connected");
    isConnected = true;
  } catch (error) {
    console.error("Mongo connection failed:", error.message || error);
    throw error;
  }
};

app.use(async (req, res, next) => {
  if (!mongoose.connection.readyState) {
    try {
      await mongoDbConnection();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Database connection failed",
        error: error.message,
      });
    }
  }

  res.removeHeader("Content-Security-Policy");
  res.setHeader("X-Content-Type-Options", "nosniff");
  next();
});

app.get("/", (req, res) => {
  res.json({ success: true, message: "API is running" });
});

//Routes Middlewares
app.use("/api/v1/", contactRoute);
app.use("/api/v1", quoteRoute);

app.use(errorHandler);


// app.listen(PORT, () => {
//   console.log(`Server is running at ${PORT}`);
// });
module.exports=app