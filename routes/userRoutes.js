const express = require("express");
const { verifyFirebaseToken } = require("../middlewares/authMiddleware");
const upload = require("../middlewares/multer");
const { validateUser } = require("../validators/userValidation");

const {
  getUsers,
  addUser,
  getUser,
  updateUser,
  deleteUser,
} = require("../controllers/userControllers");

const router = express.Router();

// Endpoint to verify Firebase token
router.post("/verify-token", (req, res) => {
  res.status(200).json({
    success: true,
    data: req.user,
  });
});

router.post("/", validateUser, upload.single("profile_picture"), addUser);

router.get("/", getUsers);

router.get("/:id", getUser);

router.put(
  "/:id",
  validateUser,
  upload.single("profile_picture"),
  verifyFirebaseToken,
  updateUser
);

router.delete("/:id", verifyFirebaseToken, deleteUser);

module.exports = router;
