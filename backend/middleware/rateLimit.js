const rateLimit = require("express-rate-limit");

const limit = (minutes, max) =>
  rateLimit({
    windowMs: minutes * 60 * 1000,
    limit: max,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: "Too many requests. Please try again later." },
  });

module.exports = {
  authLimiter: limit(15, 20),
  formLimiter: limit(60, 10),
  aiLimiter: limit(60, 30),
};
