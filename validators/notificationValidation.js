const { body } = require("express-validator");

const validateNotification = [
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
    .isLength({ min: 3, max: 50 })
    .withMessage("Title must be between 3 and 50 characters."),

  body("details")
    // .notEmpty()
    // .withMessage("Detail is required.")
    .isString()
    .withMessage("Details must be a string.")
    .isLength({ min: 3, max: 200 })
    .withMessage("Details must be between 3 and 200 characters."),

  // body("read")
  //   .optional()
  //   .isBoolean()
  //   .withMessage("Read must be a boolean value."),
];

module.exports = { validateNotification };
