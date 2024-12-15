const { body, validationResult } = require("express-validator");

const validateExpense = [
  
  body("user_id")
    .notEmpty()
    .withMessage("User ID is required.")
    .isMongoId()
    .withMessage("User ID must be a valid MongoDB ObjectId."),

  
  body("category")
    .notEmpty()
    .withMessage("Category is required.")
    .isString()
    .withMessage("Category must be a string.")
    .isLength({ min: 3, max: 50 })
    .withMessage("Category must be between 3 and 50 characters."),

  
  body("amount")
    .notEmpty()
    .withMessage("Amount is required.")
    .isFloat({ min: 0 })
    .withMessage("Amount must be a positive number.")
    .toFloat(),

  
  body("description")
    .notEmpty()
    .withMessage("Description is required.")
    .isString()
    .withMessage("Description must be a string.")
    .isLength({ min: 5, max: 200 })
    .withMessage("Description must be between 5 and 200 characters."),


  body("date")
    .notEmpty()
    .withMessage("Date is required.")
    .isISO8601()
    .withMessage("Date must be a valid date (ISO format).")
    .custom((value) => {
      if (new Date(value) > Date.now()) {
        throw new Error("Date cannot be in the future.");
      }
      return true;
    }),


  body("recurring")
    .optional()
    .isMongoId()
    .withMessage("Recurring detail must be a valid MongoDB ObjectId."),


  body("receipt")
    .optional()
    .isURL()
    .withMessage("Receipt must be a valid URL."),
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

module.exports = { validateExpense, checkValidationErrors };
