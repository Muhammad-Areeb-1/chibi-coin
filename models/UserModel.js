const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  first_name: {
    type: String,
    required: [true, "First name is required."],
    minlength: [2, "First name must be at least 2 characters long."],
    maxlength: [50, "First name cannot exceed 50 characters."],
  },

  last_name: {
    type: String,
    required: [true, "Last name is required."],
    minlength: [2, "Last name must be at least 2 characters long."],
    maxlength: [50, "Last name cannot exceed 50 characters."],
  },

  email: {
    type: String,
    required: [true, "Email is required."],
    unique: true,
    match: [/^\S+@\S+\.\S+$/, "Invalid email format."],
  },

  password: {
    type: String,
    required: [true, "Password is required."],
    minlength: [6, "Password must be at least 6 characters long."],
  },

  profile_picture: {
    type: String,
    validate: {
      validator: function (url) {
        return /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i.test(url);
      },
      message: "Profile picture must have a valid URL.",
    },
  },

  expenses: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Expense",
    },
  ],

  budgets: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Budget",
    },
  ],

  saving_goals: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SavingGoal",
    },
  ],
});

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

module.exports = mongoose.model("User", userSchema);
