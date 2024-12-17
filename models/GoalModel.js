const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  name: {
    type: String,
    required: [true, "Name is required."],
    minlength: [3, "Title must be at least 3 characters long."],
    maxlength: [100, "Title cannot exceed 100 characters."],
  },

  target: {
    type: Number,
    required: [true, "Target amount is required."],
    min: [0, "Target amount cannot be negative."],
  },

  saved: {
    type: Number,
    required: [true, "Saved amount is required."],
    min: [0, "Saved amount cannot be negative."],
  },

  desiredDate: {
    type: Date,
    required: [true, "Desired date is required."],
    validate: {
      validator: function (value) {
        return value > Date.now();
      },
      message: "Desired date must be in the future.",
    },
  },
});

module.exports = mongoose.model("Goal", goalSchema);
