const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  title: {
    type: String,
    required: [true, "Title is required."],
    minlength: [3, "Title must be at least 3 characters long."],
    maxlength: [50, "Title cannot exceed 50 characters."],
  },

  details: {
    type: String,
    // required: [true, "Detail is required."],
    minlength: [3, "Detail must be at least 3 characters long."],
    maxlength: [200, "Detail cannot exceed 200 characters."],
  },

  destinationUrl: {
    type: String,
  },

  isRead: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model("Notification", notificationSchema);
