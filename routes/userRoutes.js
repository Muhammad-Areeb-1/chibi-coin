const express = require("express");
const { getUsers, addUser } = require("../controllers/userControllers");
const { validateUser } = require("../validators/userValidation");
const upload = require("../middlewares/multer");

const router = express.Router();

router.get("/", getUsers);
router.post("/", validateUser, upload.single("profile_picture"), addUser);

module.exports = router;
