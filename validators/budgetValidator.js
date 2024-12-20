const { body } = require("express-validator");

const validateBudget = [
  body("user_id")
    .notEmpty()
    .withMessage("User ID is required.")
    .isMongoId()
    .withMessage("User ID must be a valid MongoDB ObjectId."),

  body("name")
    .notEmpty()
    .withMessage("name is required.")
    .isString()
    .withMessage("name must be a string.")
    .isLength({ min: 3, max: 50 })
    .withMessage("name must be between 3 and 50 characters."),

  // body("category")
  //     .notEmpty()
  //     .withMessage("Category is required.")
  //     .isString()
  //     .withMessage("Category must be a string.")
  //     .isLength({ min: 3, max: 50 })
  //     .withMessage("Category must be between 3 and 50 characters."),

  body("amount")
    .notEmpty()
    .withMessage("Amount is required.")
    .isFloat({ min: 0 })
    .withMessage("Amount must be a positive number.")
    .toFloat(),

  body("duration")
    .optional()
    .isString()
    .withMessage("duration must be a string.")
    .isIn(["One-Time", "Week", "Month", "Year"])
    .withMessage(
      'duration must be one of: "One-Time", "Week", "Month", or "Year"'
    ),

  // body("date")
  //   .isISO8601()
  //   .withMessage("Date must be a valid date (ISO format)."),

  body("startDate")
    .optional()
    .isISO8601()
    .withMessage("Start date must be a valid date (ISO format).")
    .custom((value, { req }) => {
      if (req.body.end_date && new Date(value) > new Date(req.body.end_date)) {
        throw new Error("Start date must be before end date.");
      }
      return true;
    }),

  body("endDate")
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
