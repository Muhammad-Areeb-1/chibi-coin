const express = require("express");
const {
  addTransaction,
  getTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
} = require("../controllers/transactionController");
const { validateTransaction } = require("../validators/transactionValidator");
const { validateRequest } = require("../middlewares/validateRequest");

const router = express.Router();

router.post("/", validateTransaction, validateRequest, addTransaction);
router.get("/", getTransactions);
router.get("/:id", getTransaction);
router.put("/:id", validateTransaction, validateRequest, updateTransaction);
router.delete("/:id", deleteTransaction);

module.exports = router;
