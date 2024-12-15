const { body, validationResult } = require("express-validator");


const validateSavingGoal = [
  body("user_id")
    .notEmpty()
    .withMessage("User ID is required.")
    .isMongoId()
    .withMessage("User ID must be a valid MongoDB ObjectId."),
  
  body("title")
    .notEmpty()
    .withMessage("Title is required.")
    .isString()
    .withMessage("Title must be a string.")
    .isLength({ min: 3, max: 100 })
    .withMessage("Title must be between 3 and 100 characters."),

  body("target_amount")
    .notEmpty()
    .withMessage("Target amount is required.")
    .isFloat({ gt: 0 })
    .withMessage("Target amount must be a positive number.")
    .toFloat(),

  body("current_amount")
    .notEmpty()
    .withMessage("Current amount is required.")
    .isFloat({ min: 0 })
    .withMessage("Current amount cannot be negative.")
    .toFloat()
    .custom((value, { req }) => {
      if (value > req.body.target_amount) {
        throw new Error("Current amount cannot exceed the target amount.");
      }
      return true;
    }),

  body("target_date")
    .notEmpty()
    .withMessage("Target date is required.")
    .isISO8601()
    .withMessage("Target date must be a valid date (ISO format).")
    .custom((value) => {
      if (new Date(value) <= Date.now()) {
        throw new Error("Target date must be in the future.");
      }
      return true;
    }),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string.")
    .isLength({ max: 500 })
    .withMessage("Description cannot exceed 500 characters."),

  body("status")
    .optional()
    .isIn(["active", "completed", "paused"])
    .withMessage('Status must be one of: "active", "completed", or "paused"'),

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

module.exports = { validateSavingGoal, checkValidationErrors };
