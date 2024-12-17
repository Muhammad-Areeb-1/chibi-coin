const { body } = require("express-validator");

const validateBudget = [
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

  body("total_amount")
    .notEmpty()
    .withMessage("Total amount is required.")
    .isFloat({ min: 0 })
    .withMessage("Total amount must be a positive number.")
    .toFloat(),

  body("period")
    .optional()
    .isString()
    .withMessage("Period must be a string.")
    .isIn(["weekly", "monthly", "yearly"])
    .withMessage("Period must be one of: 'weekly', 'monthly', or 'yearly'."),

  body("start_date")
    .optional()
    .isISO8601()
    .withMessage("Start date must be a valid date (ISO format).")
    .custom((value, { req }) => {
      if (req.body.end_date && new Date(value) > new Date(req.body.end_date)) {
        throw new Error("Start date must be before end date.");
      }
      return true;
    }),

  body("end_date")
    .optional()
    .isISO8601()
    .withMessage("End date must be a valid date (ISO format).")
    .custom((value, { req }) => {
      if (
        req.body.start_date &&
        new Date(value) < new Date(req.body.start_date)
      ) {
        throw new Error("End date must be after start date.");
      }
      return true;
    }),
];

module.exports = { validateBudget };
