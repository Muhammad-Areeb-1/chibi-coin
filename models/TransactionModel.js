const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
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

  amount: {
    type: Number,
    required: [true, "Amount is required."],
    min: [0, "Amount cannot be negative."],
  },

  currency: {
    type: String,
    required: [true, "Currency is required."],
    enum: ["USD", "PKR"],
    default: "PKR",
  },

  type: {
    type: String,
    required: [true, "Type is required."],
    enum: ["deducted", "added"],
  },

  notes: {
    type: String,
    // required: [true, "Notes is required."],
    // minlength: [5, "Notes must be at least 5 characters long."],
    maxlength: [200, "Notes cannot exceed 200 characters."],
  },

  date: {
    type: Date,
    required: [true, "Date is required."],
    // validate: {
    //   validator: function (value) {
    //     return value <= new Date();
    //   },
    //   message: "Date cannot be in the future.",
    // },
  },

  isRecurring: {
    type: Boolean,
  },

  frequency: {
    type: String,
    enum: ["daily", "weekly", "monthly", "yearly"],
  },

  startdate: {
    type: Date,
    validate: {
      validator: function (value) {
        return !this.isRecurring || value >= this.date;
      },
      message: "Start date must be after or equal to date.",
    },
  },

  endDate: {
    type: Date,
    validate: {
      validator: function (value) {
        return !this.isRecurring || value >= this.date;
      },
      message: "End date must be after start date.",
    },
  },
});

module.exports = mongoose.model("Transaction", transactionSchema);
