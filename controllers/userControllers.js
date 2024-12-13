const AppError = require("../utils/AppError");
const User = require("../models/UserModel");

// Get all users
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find({});
    if (!users || users.length === 0) {
      throw new AppError("No users found", 404);
    }
    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

// Add a new user
const addUser = async (req, res, next) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    // Handle MongoDB duplicate key error
    if (error.code === 11000) {
      return next(new AppError("Email already exists", 400));
    }
    next(error);
  }
};

module.exports = { getUsers, addUser };
