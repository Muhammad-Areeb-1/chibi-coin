const express = require("express");

const { getUsers, addUser, getUser, updateUser, deleteUser } = require("../controllers/userControllers");
const { validateUser } = require("../validators/userValidation");
const upload = require("../middlewares/multer");

const router = express.Router();

router.post("/", validateUser, upload.single("profile_picture"), addUser);
router.get("/", getUsers);
router.get("/:id", getUser);
router.put("/:id", validateUser, updateUser);
router.delete("/:id", deleteUser);

module.exports = router;
