const express = require("express");
const Budget = require("../models/BudgetModel");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const budgets = await Budget.find({});
    res.status(200).json(budgets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const budget = new Budget(req.body);
    await budget.save();
    res.status(200).json(budget);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
