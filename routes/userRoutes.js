const express = require("express");
const { getUsers, addUser } = require("../controllers/userController");
const { validateUser } = require("../validators/userValidation");

const router = express.Router();

router.get("/", getUsers);
router.post("/", validateUser, addUser);

module.exports = router;
