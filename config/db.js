const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected`);
  } catch (err) {
    if (
      err.name === "MongoNetworkError" &&
      err.message.includes("queryTxt ETIMEOUT")
    ) {
      console.error(
        "Error: Failed to connect to MongoDB. Please check your network connection and MongoDB URI."
      );
    } else {
      console.error(`Error: ${err.message}`);
    }
    process.exit(1);
  }
};

module.exports = connectDB;
