const { validationResult } = require("express-validator");
const AppError = require("../utils/AppError");

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.array().map((err) => `${err.param}: ${err.msg}`);
    return next(new AppError(messages.join("; "), 400)); // Use AppError for validation errors
  }
  next();
};

module.exports = { validateRequest };
