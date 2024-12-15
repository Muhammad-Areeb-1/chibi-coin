const { body, validationResult } = require("express-validator");

const validateRecurringDetail = [
 
  body("expenseId")
    .notEmpty()
    .withMessage("Expense ID is required.")
    .isInt()
    .withMessage("Expense ID must be a valid number.")
    .toInt(),
  
  body("frequency")
    .notEmpty()
    .withMessage("Frequency is required.")
    .isIn(["daily", "weekly", "monthly", "yearly"])
    .withMessage('Frequency must be one of: "daily", "weekly", "monthly", "yearly"'),


  body("start_date")
    .notEmpty()
    .withMessage("Start date is required.")
    .isISO8601()
    .withMessage("Start date must be a valid date (ISO format).")
    .custom((value) => {
      if (new Date(value) < Date.now()) {
        throw new Error("Start date cannot be in the past.");
      }
      return true;
    }),

  body("end_date")
    .optional()
    .isISO8601()
    .withMessage("End date must be a valid date (ISO format).")
    .custom((value, { req }) => {
      if (value && new Date(value) <= new Date(req.body.start_date)) {
        throw new Error("End date must be after the start date.");
      }
      return true;
    }),
];

const checkValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array(),
    });
  }
  next();
};

module.exports = { validateRecurringDetail, checkValidationErrors };
