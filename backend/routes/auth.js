const express = require("express");
const router = express.Router();
const { register, login, googleLogin, getMe } = require("../controllers/authController");
const { authLimiter } = require("../middleware/rateLimit");
const auth = require("../middleware/auth");

router.post("/register", authLimiter, register);
router.post("/login", authLimiter, login);
router.post("/google", authLimiter, googleLogin);
router.get("/me", auth, getMe);

module.exports = router;
