const AppError = require("../utils/AppError");
const Budget = require("../models/BudgetModel");
const User = require("../models/UserModel");

// Add a new budget
const addBudget = async (req, res, next) => {
  try {
    const budget = new Budget(req.body);
    await budget.save();

    // Update the user's budgets array
    const user = await User.findById(req.body.user_id);
    if (!user) {
      throw new AppError("User not found", 404);
    }
    user.budgets.push(budget._id);
    await user.save();

    res.status(201).json({
      success: true,
      message: "Budget created successfully",
      data: budget,
    });
  } catch (error) {
    next(error);
  }
};

// Get all budgets
const getBudgets = async (req, res, next) => {
  try {
    const budgets = await Budget.find({});
    if (!budgets || budgets.length === 0) {
      throw new AppError("No budgets found", 404);
    }
    res.status(200).json({
      success: true,
      message: "All budgets fetched successfully",
      data: budgets,
    });
  } catch (error) {
    next(error);
  }
};

// Get a single budget
const getBudget = async (req, res, next) => {
  try {
    const budget = await Budget.findById(req.params.id);
    if (!budget) {
      throw new AppError("Budget not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "Budget fetched successfully",
      data: budget,
    });
  } catch (error) {
    next(error);
  }
};

// Update a budget
const updateBudget = async (req, res, next) => {
  try {
    const budget = await Budget.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      // runValidators: true,
    });
    if (!budget) {
      throw new AppError("Budget not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "Budget updated successfully",
      data: budget,
    });
  } catch (error) {
    next(error);
  }
};

// Delete a budget
const deleteBudget = async (req, res, next) => {
  try {
    const budget = await Budget.findByIdAndDelete(req.params.id);
    if (!budget) {
      throw new AppError("Budget not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "Budget deleted successfully",
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addBudget,
  getBudgets,
  getBudget,
  updateBudget,
  deleteBudget,
};
