const express = require("express");
const {
  addBudget,
  getBudgets,
  getBudget,
  updateBudget,
  deleteBudget,
} = require("../controllers/budgetControllers"); 
const { validateBudget } = require("../validators/recuringDetailValidator"); 

const router = express.Router();

router.get("/", getBudgets);
router.post("/", validateBudget, addBudget);
router.get("/:id", getBudget);
router.put("/:id", validateBudget, updateBudget);
router.delete("/:id", deleteBudget);

module.exports = router;
