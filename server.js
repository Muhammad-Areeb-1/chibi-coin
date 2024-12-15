const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser");
const connectDB = require("./config/db");
const errorHandler = require("./middlewares/errorHandler");
const userRoutes = require("./routes/userRoutes");

dotenv.config();
connectDB();

const app = express();

// --------------------------------------------  MIDDLEWARE  -------------------------------------------
app.use(cors());
app.use(bodyParser.json());
app.use(errorHandler);

// // --------------------------------------------  CORS  -------------------------------------------

// const corsOptions = {
//   origin: process.env.CLIENT_URL || "*", // Allow specific frontend origin
//   methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
//   credentials: true,
// };

// app.use(cors(corsOptions));

// // -----------------------------------------------------------------------------------------------

app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running at:  http://localhost:${PORT}`);
});
