const { body } = require("express-validator");

const validateUser = [
  body("name")
    .trim()
    .escape()
    .notEmpty()
    .withMessage("Name is required.")
    .isLength({ min: 3, max: 50 })
    .withMessage("Name must be between 3 and 50 characters."),

  body("email").trim().isEmail().withMessage("Invalid email address."),

  body("password")
    .notEmpty()
    .withMessage("Password is required.")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long."),

  body("profile_picture")
    // .isURL()
    // .withMessage("Profile picture must be a valid URL."),
    .optional(),

  body("expenses.*")
    .optional()
    .isMongoId()
    .withMessage("Each expense ID must be a valid MongoDB ObjectId."),

  body("budgets.*")
    .optional()
    .isMongoId()
    .withMessage("Each budget ID must be a valid MongoDB ObjectId."),

  body("saving_goals.*")
    .optional()
    .isMongoId()
    .withMessage("Each saving goal ID must be a valid MongoDB ObjectId."),
];

module.exports = { validateUser };
