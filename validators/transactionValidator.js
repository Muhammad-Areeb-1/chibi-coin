const { body } = require("express-validator");

const validateTransaction = [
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

  body("amount")
    .notEmpty()
    .withMessage("Amount is required.")
    .isFloat({ min: 0 })
    .withMessage("Amount must be a positive number.")
    .toFloat(),

  // body("currency")
  //   .notEmpty()
  //   .withMessage("Currency is required.")
  //   .isIn(["USD", "PKR"])
  //   .withMessage("Currency must be either 'USD' or 'PKR'."),

  body("type")
    .notEmpty()
    .withMessage("Type is required.")
    .isString()
    .withMessage("Type must be a string.")
    .isIn(["deducted", "added"])
    .withMessage("Type must be either 'deducted' or 'added'."),

  body("notes")
    // .notEmpty()
    // .withMessage("notes is required.")
    .isString()
    .withMessage("notes must be a string."),
  // .isLength({ min: 5, max: 200 })
  // .withMessage("notes must be between 5 and 200 characters.")
  body("date")
    .notEmpty()
    .withMessage("Date is required.")
    .isISO8601()
    .withMessage("Date must be a valid date (ISO format)."),
  // .custom((value) => {
  //   if (new Date(value) > Date.now()) {
  //     throw new Error("Date cannot be in the future.");
  //   }
  //   return true;
  // }),

  body("isRecurring")
    .optional()
    .isBoolean()
    .withMessage("Recurring detail must have a boolean value."),

  body("frequency")
    .optional()
    .isString()
    .withMessage("Frequency must be a string.")
    .isIn(["daily", "weekly", "monthly", "yearly"])
    .withMessage(
      "Frequency must be one of: 'Daily', 'Weekly', 'Monthly', or 'Yearly'."
    ),

  body("startdate")
    .optional()
    .isISO8601()
    .withMessage("Start date must be a valid date (ISO format).")
    .custom((value) => {
      if (new Date(value) < Date.now()) {
        throw new Error("Start date cannot be in the past.");
      }
      return true;
    }),

  body("endDate")
    .optional()
    .isISO8601()
    .withMessage("End date must be a valid date (ISO format).")
    .custom((value, { req }) => {
      if (value && new Date(value) <= new Date(req.body.startdate)) {
        throw new Error("End date must be after the start date.");
      }
      return true;
    }),
];

module.exports = { validateTransaction };
