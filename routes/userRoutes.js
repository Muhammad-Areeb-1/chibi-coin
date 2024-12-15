const express = require("express");
const { getUsers, addUser, getUser, updateUser, deleteUser } = require("../controllers/userControllers");
const { validateUser } = require("../validators/userValidation");
const router = express.Router();

router.get("/", getUsers);
router.post("/", validateUser, addUser);
router.get("/:id", getUser);
router.put("/:id", validateUser, updateUser);
router.delete("/:id", deleteUser);

module.exports = router;
