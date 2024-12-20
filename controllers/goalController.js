const AppError = require("../utils/AppError");
const Goal = require("../models/GoalModel");
const User = require("../models/UserModel");

// Add a new goal
const addGoal = async (req, res, next) => {
  try {
    const goal = new Goal(req.body);
    await goal.save();

    // Update the user's goals array
    const user = await User.findById(req.body.user_id);
    if (!user) {
      throw new AppError("User not found", 404);
    }
    user.goals.push(goal._id);
    await user.save();

    res.status(201).json({
      success: true,
      message: "Goal created successfully",
      data: goal,
    });
  } catch (error) {
    next(error);
  }
};

// Get all goals
const getGoals = async (req, res, next) => {
  try {
    const goals = await Goal.find({});
    if (!goals || goals.length === 0) {
      throw new AppError("No goals found", 404);
    }
    res.status(200).json({
      success: true,
      message: "All goals fetched successfully",
      data: goals,
    });
  } catch (error) {
    next(error);
  }
};

// Get a single goal
const getGoal = async (req, res, next) => {
  try {
    const goal = await Goal.findById(req.params.id);
    if (!goal) {
      throw new AppError("Goal not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "Goal fetched successfully",
      data: goal,
    });
  } catch (error) {
    next(error);
  }
};

// Update a goal
const updateGoal = async (req, res, next) => {
  try {
    console.log(req.body);
    const goal = await Goal.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      // runValidators: true,
    });
    if (!goal) {
      throw new AppError("Goal not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "Goal updated successfully",
      data: goal,
    });
  } catch (error) {
    next(error);
  }
};

// Delete a goal
const deleteGoal = async (req, res, next) => {
  try {
    const goal = await Goal.findByIdAndDelete(req.params.id);
    if (!goal) {
      throw new AppError("Goal not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "Goal deleted successfully",
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addGoal,
  getGoals,
  getGoal,
  updateGoal,
  deleteGoal,
};
