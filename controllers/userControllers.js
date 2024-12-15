const fs = require("fs");

const AppError = require("../utils/AppError");
const User = require("../models/UserModel");
const { uploadImageToDrive } = require("../services/driveService");

// Add a new user with optional image upload
const addUser = async (req, res, next) => {
  try {
    const userData = req.body;
    let imageLink = "";

    if (req.file) {
      // Handle image upload
      const uploadResult = await uploadImageToDrive(
        req.file.path,
        userData._id.toString()
      );
      imageLink = uploadResult.link;

      // Cleanup the temporary file after upload
      fs.unlinkSync(req.file.path);
    }

    const user = new User({
      ...userData,
      profile_picture: imageLink,
    });

    await user.save();

    res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    if (error.code === 11000) {
      return next(new AppError("Email already exists", 400));
    }
    next(error);
  }
};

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

// Get a single user
const getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      throw new AppError("User not found", 404);
    }
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// Update a user
const updateUser = async (req, res, next) => {
  try {
    const userData = req.body;
    let imageLink = "";

    if (req.file) {
      // Handle image upload
      const uploadResult = await uploadImageToDrive(
        req.file.path,
        userData._id.toString()
      );
      imageLink = uploadResult.link;

      // Cleanup the temporary file after upload
      fs.unlinkSync(req.file.path);
    }

    const newUser = new User({
      ...userData,
      profile_picture: imageLink,
    });

    const user = await User.findByIdAndUpdate(req.paramas.id, newUser, {
      new: true,
      runValidators: true,
    });
    if (!user) {
      throw new AppError("User not found", 404);
    }
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// Delete a user
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      throw new AppError("User not found", 404);
    }
    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { addUser, getUsers, getUser, updateUser, deleteUser };
