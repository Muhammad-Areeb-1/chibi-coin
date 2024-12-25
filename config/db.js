const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(`[${new Date().toISOString()}] MongoDB Connected`);
  } catch (err) {
    if (
      err.name === "MongoNetworkError" ||
      err.message.includes("queryTxt ETIMEOUT")
    ) {
      console.error(
        `[${new Date().toISOString()}] Error: Failed to connect to MongoDB.`
      );
    } else {
      console.error(`[${new Date().toISOString()}] Error: ${err.message}`);
    }

    // Retry Logic: Retry connection after a delay
    const retrySeconds = 5;
    // console.log(
    //   `[${new Date().toISOString()}] Retrying connection in ${retrySeconds} seconds...`
    // );

    for (let i = 0; i < retrySeconds - 1; i++) {
      setTimeout(() => {
        console.log(
          `[${new Date().toISOString()}] Retrying connection in ${
            retrySeconds - i
          } seconds...`
        );
      }, i * 1000);
    }
    setTimeout(() => {
      console.log(
        `[${new Date().toISOString()}] Retrying connection in 1 second...`
      );
    }, (retrySeconds - 1) * 1000);

    setTimeout(() => {
      console.log(`[${new Date().toISOString()}] Retrying connection now...`);
      connectDB();
    }, retrySeconds * 1000);
  }
};

// Graceful Shutdown
const gracefulShutdown = () => {
  mongoose.connection.close(() => {
    console.log(`[${new Date().toISOString()}] MongoDB connection closed.`);
    process.exit(0);
  });
};

process.on("SIGINT", gracefulShutdown);
process.on("SIGTERM", gracefulShutdown);

module.exports = connectDB;
