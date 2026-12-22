const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { aiLimiter } = require("../middleware/rateLimit");
const { chat } = require("../controllers/aiController");

router.post("/chat", auth, aiLimiter, chat);

module.exports = router;
