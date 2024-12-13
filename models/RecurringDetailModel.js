const mongoose = require("mongoose");

const recurringDetailSchema = new mongoose.Schema({
  expenseId: {
    type: Number,
    ref: "Expense",
    required: true,
  },

  frequency: {
    type: String,
    required: true,
    enum: ["daily", "weekly", "monthly", "yearly"],
  },

  start_date: {
    type: Date,
    required: true,
    validate: {
      validator: function (value) {
        return value >= new Date();
      },
      message: "Start date cannot be in the past.",
    },
  },

  end_date: {
    type: Date,
    validate: {
      validator: function (value) {
        return !value || value > this.start_date;
      },
      message: "End date must be after the start date.",
    },
  },
});

module.exports = mongoose.model("RecurringDetail", recurringDetailSchema);
