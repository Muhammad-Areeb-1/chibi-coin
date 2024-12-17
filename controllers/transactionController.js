const AppError = require("../utils/AppError");
const Transaction = require("../models/TransactionModel");
const User = require("../models/UserModel");

// Add a new transaction
const addTransaction = async (req, res, next) => {
  try {
    const transaction = new Transaction(req.body);
    await transaction.save();

    // Update the user's transactions array
    const user = await User.findById(req.body.user_id);
    if (!user) {
      throw new AppError("User not found", 404);
    }
    user.transactions.push(transaction._id);
    await user.save();

    res.status(201).json({
      success: true,
      message: "Transaction created successfully",
      data: transaction,
    });
  } catch (error) {
    next(error);
  }
};

// Get all transactions
const getTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.find({});
    if (!transactions || transactions.length === 0) {
      throw new AppError("No transactions found", 404);
    }
    res.status(200).json({
      success: true,
      message: "All transactions fetched successfully",
      data: transactions,
    });
  } catch (error) {
    next(error);
  }
};

// Get a single transaction
const getTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      throw new AppError("Transaction not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "Transaction fetched successfully",
      data: transaction,
    });
  } catch (error) {
    next(error);
  }
};

// Update an transaction
const updateTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        // runValidators: true,
      }
    );
    if (!transaction) {
      throw new AppError("Transaction not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "Transaction updated successfully",
      data: transaction,
    });
  } catch (error) {
    next(error);
  }
};

// Delete an transaction
const deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findByIdAndDelete(req.params.id);
    if (!transaction) {
      throw new AppError("Expense not found", 404);
    }
    res.status(200).json({
      success: true,
      message: "Transaction deleted successfully",
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addTransaction,
  getTransactions,
  getTransaction,
  updateTransaction,
  deleteTransaction,
};
