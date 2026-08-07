const express = require("express");
const router = express.Router();

const { register, login, logout } = require("../controllers/Authcontroller");

// Registration
router.post("/register", register);

// Login
router.post("/login", login);

// Logout
router.post("/logout", logout);

module.exports = router;