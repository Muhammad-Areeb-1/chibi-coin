const express = require("express");
const {
  getSavingGoals,
  addSavingGoal,
  getSavingGoal,
  updateSavingGoal,
  deleteSavingGoal,
} = require("../controllers/savingGoalControllers");
const {
  validateSavingGoal,
} = require("../validators/savingGoalsModulesValidation");

const router = express.Router();

router.get("/", getSavingGoals);
router.post("/", validateSavingGoal, addSavingGoal);
router.get("/:id", getSavingGoal);
router.put("/:id", validateSavingGoal, updateSavingGoal);
router.delete("/:id", deleteSavingGoal);

module.exports = router;
