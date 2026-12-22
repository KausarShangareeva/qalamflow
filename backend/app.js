const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const suggestionRoutes = require("./routes/suggestions");
const feedbackRoutes = require("./routes/feedback");
const planRoutes = require("./routes/plans");
const aiRoutes = require("./routes/ai");

const app = express();

// One proxy (Render) stands in front, so rate limits see the real visitor.
app.set("trust proxy", 1);
app.use(cors());
app.use(express.json({ limit: "5mb" }));

app.get("/", (_req, res) => {
  res.json({ message: "QalamFlow API running" });
});
app.use("/api/auth", authRoutes);
app.use("/api/suggestions", suggestionRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/plans", planRoutes);
app.use("/api/ai", aiRoutes);

module.exports = app;
