const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser");
// For Logging
const morgan = require("morgan");

const connectDB = require("./config/db");
const errorHandler = require("./middlewares/errorHandler");

const userRoutes = require("./routes/userRoutes");
const transactionRoutes = require("./routes/transactionRoutes");
const budgetRoutes = require("./routes/budgetRoutes");
const goalRoutes = require("./routes/goalRoutes");
const notificationRoutes = require("./routes/notificationRoutes");

dotenv.config();
// connectDB();

const app = express();

// --------------------------------------------  MIDDLEWARE  -------------------------------------------
// app.use(cors());
app.use(bodyParser.json());
app.use(errorHandler);
app.use(morgan("dev"));

// // --------------------------------------------  CORS  -------------------------------------------

const corsOptions = {
  origin: "*", // Allow specific frontend origin
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
};

app.use(cors(corsOptions));

// // -----------------------------------------------------------------------------------------------

app.use("/api/users", userRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/budgets", budgetRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/notifications", notificationRoutes);

if (process.env.NODE_ENV !== "test") {
  const PORT = process.env.PORT || 5000;
  connectDB();
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at:  http://0.0.0.0:${PORT}`);
  });
}

module.exports = app;
