const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser");
const morgan = require("morgan");

const connectDB = require("./config/db");
const errorHandler = require("./middlewares/errorHandler");

const userRoutes = require("./routes/userRoutes");
const transactionRoutes = require("./routes/transactionRoutes");
const budgetRoutes = require("./routes/budgetRoutes");
const goalRoutes = require("./routes/goalRoutes");
const notificationRoutes = require("./routes/notificationRoutes");

dotenv.config();

// Initialize Express App
const app = express();

// ---------------------------------- MIDDLEWARE ----------------------------------
app.use(bodyParser.json());
app.use(morgan("dev"));
app.use(errorHandler);

// ------------------------------------ CORS --------------------------------------
const corsOptions = {
  origin: "*", // Allow all origins for now; can be restricted to specific domains in production
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
};
app.use(cors(corsOptions));

// ------------------------------------ ROUTES ------------------------------------
app.use("/api/users", userRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/budgets", budgetRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/notifications", notificationRoutes);

// ---------------------------------- SERVER --------------------------------------
if (process.env.NODE_ENV !== "test") {
  const PORT = process.env.PORT || 5000;

  connectDB(); // Connect to MongoDB

  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(
      `[${new Date().toISOString()}] Server running at http://0.0.0.0:${PORT}`
    );
  });

  // Graceful Shutdown
  const shutdown = () => {
    console.log(`[${new Date().toISOString()}] Shutting down server...`);
    server.close(() => {
      console.log(`[${new Date().toISOString()}] Server closed.`);
      process.exit(0);
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

module.exports = app;
