const express = require("express");
const {
  getGoals,
  addGoal,
  getGoal,
  updateGoal,
  deleteGoal,
} = require("../controllers/goalController");
const { validateGoal } = require("../validators/goalValidation");
const { validateRequest } = require("../middlewares/validateRequest");

const router = express.Router();

router.get("/", getGoals);
router.post("/", validateGoal, validateRequest, addGoal);
router.get("/:id", getGoal);
router.put("/:id", validateGoal, validateRequest, updateGoal);
router.delete("/:id", deleteGoal);

module.exports = router;
