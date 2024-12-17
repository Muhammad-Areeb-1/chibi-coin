const express = require("express");
const {
  addBudget,
  getBudgets,
  getBudget,
  updateBudget,
  deleteBudget,
} = require("../controllers/budgetController");
const { validateBudget } = require("../validators/budgetValidator");
const { validateRequest } = require("../middlewares/validateRequest");

const router = express.Router();

router.get("/", getBudgets);
router.post("/", validateBudget, validateRequest, addBudget);
router.get("/:id", getBudget);
router.put("/:id", validateBudget, validateRequest, updateBudget);
router.delete("/:id", deleteBudget);

module.exports = router;
