const express = require("express");
const {
  addNotification,
  getNotification,
  getNotifications,
  updateNotification,
  deleteNotification,
} = require("../controllers/notificationController");
const {
  validateNotification,
} = require("../validators/notificationValidation");
const { validateRequest } = require("../middlewares/validateRequest");

const router = express.Router();

router.get("/", getNotifications);
router.post("/", validateNotification, validateRequest, addNotification);
router.get("/:id", getNotification);
router.put("/:id", validateNotification, validateRequest, updateNotification);
router.delete("/:id", deleteNotification);

module.exports = router;
