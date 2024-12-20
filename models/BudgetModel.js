const mongoose = require("mongoose");

const budgetSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  name: {
    type: String,
    required: [true, "Name is required."],
    minlength: [3, "Name must be at least 3 characters long."],
    maxlength: [50, "Name cannot exceed 50 characters."],
  },

  categories: [
    {
      type: String,
      // required: [true, "Category is required."],
      minlength: [3, "Category must be at least 3 characters long."],
      maxlength: [50, "Category cannot exceed 50 characters."],
    },
  ],

  amount: {
    type: Number,
    required: [true, "Amount is required."],
    min: [0, "Total amount cannot be negative."],
  },

  spent: {
    type: Number,
    default: 0,
  },

  duration: {
    type: String,
    enum: ["One-Time", "Week", "Month", "Year"],
    required: false,
  },

  // date: {
  //   type: Date,
  //   required: [true, "Date is required."],
  // validate: {
  //   validator: function (value) {
  //     return value <= new Date();
  //   },
  //   message: "Date cannot be in the future.",
  // },
  // },

  startDate: {
    type: Date,
    validate: {
      validator: function (value) {
        return !this.end_date || value <= this.end_date;
      },
      message: "Start date must be before end date.",
    },
  },

  endDate: {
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
