const mongoose = require("mongoose");

const savingGoalSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  title: {
    type: String,
    required: [true, "Title is required."],
    minlength: [3, "Title must be at least 3 characters long."],
    maxlength: [100, "Title cannot exceed 100 characters."],
  },

  target_amount: {
    type: Number,
    required: [true, "Target amount is required."],
    min: [0, "Target amount cannot be negative."],
  },

  current_amount: {
    type: Number,
    required: [true, "Current amount is required."],
    min: [0, "Current amount cannot be negative."],
  },

  target_date: {
    type: Date,
    required: [true, "Target date is required."],
    validate: {
      validator: function (value) {
        return value > Date.now();
      },
      message: "Target date must be in the future.",
    },
  },
});

module.exports = mongoose.model("SavingGoal", savingGoalSchema);
