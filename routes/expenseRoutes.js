const express = require("express");
const {
  getExpenses,
  addExpense,
  getExpense,
  updateExpense,
  deleteExpense,
} = require("../controllers/expenseControllers"); 
const { validateExpense } = require("../validators/validateExpense"); 

const router = express.Router();

router.get("/", getExpenses);
router.post("/", validateExpense, addExpense)
router.get("/:id", getExpense);
router.put("/:id", validateExpense, updateExpense);
router.delete("/:id", deleteExpense);

module.exports = router;
