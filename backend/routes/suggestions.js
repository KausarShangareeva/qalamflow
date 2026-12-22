const express = require("express");
const router = express.Router();
const { formLimiter } = require("../middleware/rateLimit");
const optionalAuth = require("../middleware/optionalAuth");
const { createSuggestion } = require("../controllers/suggestionController");

router.post("/", formLimiter, optionalAuth, createSuggestion);

module.exports = router;

