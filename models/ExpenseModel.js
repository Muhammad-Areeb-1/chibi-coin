const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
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

  amount: {
    type: Number,
    required: [true, "Amount is required."],
    min: [0, "Amount cannot be negative."],
  },

  description: {
    type: String,
    required: [true, "Description is required."],
    minlength: [5, "Description must be at least 5 characters long."],
    maxlength: [200, "Description cannot exceed 200 characters."],
  },

  date: {
    type: Date,
    required: [true, "Date is required."],
    validate: {
      validator: function (value) {
        return value <= new Date();
      },
      message: "Date cannot be in the future.",
    },
  },

  recurring: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "RecurringDetail",
  },

  receipt: {
    type: String,
    validate: {
      validator: function (url) {
        return /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i.test(url);
      },
      message: "Receipt must have a valid URL.",
    },
  },
});

module.exports = mongoose.model("Expense", expenseSchema);
