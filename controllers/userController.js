const fs = require("fs");

const AppError = require("../utils/AppError");
const User = require("../models/UserModel");
const { uploadImageToDrive } = require("../services/driveService");

// Login a user
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findByCredentials(email, password);
    const token = await user.generateAuthToken();
    res.status(200).json({
      success: true,
      message: "User logged in successfully",
      data: { user, token },
    });
  } catch (error) {
    next(error);
  }
};

// Add a new user with optional image upload
const addUser = async (req, res, next) => {
  try {
    const userData = req.body;
    // let imageLink = "";

    // if (req.file) {
    //   // Handle image upload
    //   const uploadResult = await uploadImageToDrive(
    //     req.file.path,
    //     userData._id.toString()
    //   );
    //   imageLink = uploadResult.link;

    //   // Cleanup the temporary file after upload
    //   fs.unlinkSync(req.file.path);
    // }

    const user = new User(userData);

    await user.save();

    res.status(201).json({
      success: true,
      message: "User created successfully",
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
      message: "All users fetched successfully",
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
      message: "User fetched successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// Get a single user using email
const getUserFromEmail = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.params.email });
    if (!user) {
      throw new AppError("User not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "User fetched successfully",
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

    const updatedUser = {
      ...userData,
      profile_picture: imageLink,
    };

    const user = await User.findByIdAndUpdate(req.params.id, updatedUser, {
      new: true,
      // runValidators: true,
    });
    if (!user) {
      throw new AppError("User not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "User updated successfully",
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
      message: "User deleted successfully",
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

// ----------------------------------------------------------  Combined APIs  ----------------------------------------------------------

// Get notifications for a user
const getUserNotifications = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).populate("notifications");
    if (!user.notifications || user.notifications.length === 0) {
      throw new AppError("No notifications found", 404);
    }
    if (!user) {
      throw new AppError("User not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "User notifications fetched successfully",
      data: user.notifications,
    });
  } catch (error) {
    next(error);
  }
};

// Get transactions for a user
const getUserTransactions = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).populate("transactions");
    if (!user.transactions || user.transactions.length === 0) {
      throw new AppError("No transactions found", 404);
    }
    if (!user) {
      throw new AppError("User not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "User transactions fetched successfully",
      data: user.transactions,
    });
  } catch (error) {
    next(error);
  }
};

// Get budgets for a user
const getUserBudgets = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).populate("budgets");
    if (!user.budgets || user.budgets.length === 0) {
      throw new AppError("No budgets found", 404);
    }
    if (!user) {
      throw new AppError("User not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "User budgets fetched successfully",
      data: user.budgets,
    });
  } catch (error) {
    next(error);
  }
};

// Get goals for a user
const getUserGoals = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).populate("goals");
    if (!user.goals || user.goals.length === 0) {
      throw new AppError("No goals found", 404);
    }
    if (!user) {
      throw new AppError("User not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "User goals fetched successfully",
      data: user.goals,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  loginUser,
  addUser,
  getUsers,
  getUser,
  getUserFromEmail,
  updateUser,
  deleteUser,
  getUserNotifications,
  getUserTransactions,
  getUserBudgets,
  getUserGoals,
};
