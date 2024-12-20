const express = require("express");
const { verifyFirebaseToken } = require("../middlewares/authMiddleware");
const upload = require("../middlewares/multer");
const { validateUser } = require("../validators/userValidation");
const { validateRequest } = require("../middlewares/validateRequest");

const {
  loginUser,
  getUsers,
  addUser,
  getUser,
  getUserFromEmail,
  updateUser,
  deleteUser,
  getUserNotifications,
  getUserTransactions,
  getUserBudgets,
  getUserGoals,
} = require("../controllers/userController");

const router = express.Router();

// Endpoint to verify Firebase token
router.post("/verify-token", (req, res) => {
  res.status(200).json({
    success: true,
    data: req.user,
  });
});

// Login route
router.post("/login", loginUser);

router.post(
  "/",
  validateUser,
  validateRequest,
  // upload.single("profile_picture"),
  addUser
);

router.get("/", getUsers);

router.get("/:id", getUser);

router.get("/email/:email", getUserFromEmail);

router.put(
  "/:id",
  // validateUser,
  // validateRequest,
  upload.single("profile_picture"),
  // verifyFirebaseToken,
  updateUser
);

router.delete(
  "/:id",
  // verifyFirebaseToken,
  deleteUser
);

// ------------------------------------------------  Combined Routes  ------------------------------------------------

// Route to get notifications for a user
router.get("/:id/notifications", getUserNotifications);

// Route to get transactions for a user
router.get("/:id/transactions", getUserTransactions);

// Route to get budgets for a user
router.get("/:id/budgets", getUserBudgets);

// Route to get goals for a user
router.get("/:id/goals", getUserGoals);

module.exports = router;
