const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required."],
    minlength: [3, "Name must be at least 3 characters long."],
    maxlength: [50, "Name cannot exceed 50 characters."],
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

  currency: {
    type: String,
    // required: [true, "Currency is required."],
    enum: ["USD", "PKR"],
  },

  imageUri: {
    type: String,
    required: false,
    // validate: {
    //   validator: function (url) {
    //     return /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i.test(url);
    //   },
    //   message: "Profile picture must have a valid URL.",
    // },
  },

  balance: {
    type: Number,
    default: 0,
  },

  income: {
    type: Number,
    default: 0,
  },

  expense: {
    type: Number,
    default: 0,
  },

  transactions: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Transaction",
    },
  ],

  budgets: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Budget",
    },
  ],

  goals: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Goal",
    },
  ],

  notifications: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Notification",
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
