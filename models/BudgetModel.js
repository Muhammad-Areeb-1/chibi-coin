const mongoose = require("mongoose");

const budgetSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  category: {
    type: String,
    required: [true, "Category is required."],
    minlength: [3, "Category must be at least 3 characters long."],
    maxlength: [50, "Category cannot exceed 50 characters."],
  },

  total_amount: {
    type: Number,
    required: [true, "Total amount is required."],
    min: [0, "Total amount cannot be negative."],
  },

  period: {
    type: String,
    enum: ["weekly", "monthly", "yearly"],
    required: false,
  },

  start_date: {
    type: Date,
    validate: {
      validator: function (value) {
        return !this.end_date || value <= this.end_date;
      },
      message: "Start date must be before end date.",
    },
  },

  end_date: {
    type: Date,
    validate: {
      validator: function (value) {
        return !this.start_date || value >= this.start_date;
      },
      message: "End date must be after start date.",
    },
  },
});

module.exports = mongoose.model("Budget", budgetSchema);
