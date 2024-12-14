const AppError = require("../utils/AppError");
const SavingGoal = require("../models/SavingGoalModel");

// Add a new saving goal
const addSavingGoal = async (req, res, next) => {
  try {
    const savingGoal = new SavingGoal(req.body);
    await savingGoal.save();
    res.status(201).json({
      success: true,
      data: savingGoal,
    });
  } catch (error) {
    next(error);
  }
};

// Get all saving goals
const getSavingGoals = async (req, res, next) => {
  try {
    const savingGoals = await SavingGoal.find({});
    if (!savingGoals || savingGoals.length === 0) {
      throw new AppError("No saving goals found", 404);
    }
    res.status(200).json({
      success: true,
      data: savingGoals,
    });
  } catch (error) {
    next(error);
  }
};

// Get a single saving goal
const getSavingGoal = async (req, res, next) => {
  try {
    const savingGoal = await SavingGoal.findById(req.params.id);
    if (!savingGoal) {
      throw new AppError("Saving goal not found", 404);
    }
    res.status(200).json({
      success: true,
      data: savingGoal,
    });
  } catch (error) {
    next(error);
  }
};

// Update a saving goal
const updateSavingGoal = async (req, res, next) => {
  try {
    const savingGoal = await SavingGoal.findByIdAndUpdate(
      req.params,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );
    if (!savingGoal) {
      throw new AppError("Saving goal not found", 404);
    }
    res.status(200).json({
      success: true,
      data: savingGoal,
    });
  } catch (error) {
    next(error);
  }
};

// Delete a saving goal
const deleteSavingGoal = async (req, res, next) => {
  try {
    const savingGoal = await SavingGoal.findByIdAndDelete(req.params.id);
    if (!savingGoal) {
      throw new AppError("Saving goal not found", 404);
    }
    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addSavingGoal,
  getSavingGoals,
  getSavingGoal,
  updateSavingGoal,
  deleteSavingGoal,
};
