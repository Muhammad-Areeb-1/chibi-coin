const AppError = require("../utils/AppError");
const Expense = require("../models/ExpenseModel");

// Add a new expense
const addExpense = async (req, res, next) => {
  try {
    const expense = new Expense(req.body);
    await expense.save();
    res.status(201).json({
      success: true,
      data: expense,
    });
  } catch (error) {
    next(error);
  }
};

// Get all expenses
const getExpenses = async (req, res, next) => {
  try {
    const expenses = await Expense.find({});
    if (!expenses || expenses.length === 0) {
      throw new AppError("No expenses found", 404);
    }
    res.status(200).json({
      success: true,
      data: expenses,
    });
  } catch (error) {
    next(error);
  }
};

// Get a single expense
const getExpense = async (req, res, next) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) {
      throw new AppError("Expense not found", 404);
    }
    res.status(200).json({
      success: true,
      data: expense,
    });
  } catch (error) {
    next(error);
  }
};

// Update an expense
const updateExpense = async (req, res, next) => {
  try {
    const expense = await Expense.findByIdAndUpdate(req.params, req.body, {
      new: true,
      runValidators: true,
    });
    if (!expense) {
      throw new AppError("Expense not found", 404);
    }
    res.status(200).json({
      success: true,
      data: expense,
    });
  } catch (error) {
    next(error);
  }
};

// Delete an expense
const deleteExpense = async (req, res, next) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);
    if (!expense) {
      throw new AppError("Expense not found", 404);
    }
    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getExpenses, addExpense };
