const AppError = require("../utils/AppError");
const Notification = require("../models/NotificationModel");
const User = require("../models/UserModel");

// Add a new notification
const addNotification = async (req, res, next) => {
  try {
    const notification = new Notification(req.body);
    await notification.save();

    // Upadte the user's notifications array
    const user = await User.findById(req.body.user_id);
    if (!user) {
      throw new AppError("User not found", 404);
    }
    user.notifications.push(notification._id);
    await user.save();

    res.status(201).json({
      success: true,
      message: "Notification created successfully",
      data: notification,
    });
  } catch (error) {
    next(error);
  }
};

// Get all notifications
const getNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find({});
    if (!notifications || notifications.length === 0) {
      throw new AppError("No notifications found", 404);
    }
    res.status(200).json({
      success: true,
      message: "All notifications fetched successfully",
      data: notifications,
    });
  } catch (error) {
    next(error);
  }
};

// Get a single notification
const getNotification = async (req, res, next) => {
  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) {
      throw new AppError("Notification not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "Notification fetched successfully",
      data: notification,
    });
  } catch (error) {
    next(error);
  }
};

// Update a notification
const updateNotification = async (req, res, next) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        // runValidators: true,
      }
    );
    if (!notification) {
      throw new AppError("Notification not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "Notification updated successfully",
      data: notification,
    });
  } catch (error) {
    next(error);
  }
};

// Delete a notification
const deleteNotification = async (req, res, next) => {
  try {
    const notification = await Notification.findByIdAndDelete(req.params.id);
    if (!notification) {
      throw new AppError("Notification not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "Notification deleted successfully",
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addNotification,
  getNotifications,
  getNotification,
  updateNotification,
  deleteNotification,
};
