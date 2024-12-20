const { body } = require("express-validator");

const validateGoal = [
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
    .isLength({ min: 3, max: 100 })
    .withMessage("name must be between 3 and 100 characters."),

  body("target")
    .notEmpty()
    .withMessage("Target is required.")
    .isFloat({ gt: 0 })
    .withMessage("Target must be a positive number.")
    .toFloat(),

  body("saved")
    .notEmpty()
    .withMessage("Saved is required.")
    .isFloat({ min: 0 })
    .withMessage("Saved cannot be negative.")
    .toFloat()
    .custom((value, { req }) => {
      if (value > req.body.target_amount) {
        throw new Error("Saved cannot exceed the target amount.");
      }
      return true;
    }),

  body("desiredDate")
    .notEmpty()
    .withMessage("Desired date is required.")
    .isISO8601()
    .withMessage("Desired date must be a valid date (ISO format).")
    .custom((value) => {
      if (new Date(value) <= Date.now()) {
        throw new Error("Desired date must be in the future.");
      }
      return true;
    }),

  // body("description")
  //   .optional()
  //   .isString()
  //   .withMessage("Description must be a string.")
  //   .isLength({ max: 500 })
  //   .withMessage("Description cannot exceed 500 characters."),

  // body("status")
  //   .optional()
  //   .isIn(["active", "completed", "paused"])
  //   .withMessage('Status must be one of: "active", "completed", or "paused"'),
];

module.exports = { validateGoal };
