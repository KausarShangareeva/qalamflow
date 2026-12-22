const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { formLimiter } = require("../middleware/rateLimit");
const optionalAuth = require("../middleware/optionalAuth");
const { getFeedback, createFeedback, deleteFeedback, updateFeedback } = require("../controllers/feedbackController");

router.get("/", getFeedback);
router.post("/", formLimiter, optionalAuth, createFeedback);
router.patch("/:id", auth, updateFeedback);
router.delete("/:id", auth, deleteFeedback);

module.exports = router;
