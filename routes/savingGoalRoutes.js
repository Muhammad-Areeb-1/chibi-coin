const express = require("express");
const SavingGoal = require("../models/SavingGoalModel");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const savingGoals = await SavingGoal.find({});
    res.status(200).json(savingGoals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const savingGoal = new SavingGoal(req.body);
    await savingGoal.save();
    res.status(200).json(savingGoal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
