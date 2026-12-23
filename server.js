require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const path = require("path");
const rateLimit = require("express-rate-limit");

const pool = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const resourceRoutes = require("./routes/resourceRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const contactRoutes = require("./routes/contactRoutes");
const learningRoutes = require("./routes/learningRoutes");
const savedRoutes = require("./routes/savedRoutes");
const trainingRoutes = require("./routes/trainingRoutes");
const reportRoutes = require("./routes/reportRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: true }));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false
});

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false
});

const reportLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 25,
  standardHeaders: "draft-7",
  legacyHeaders: false
});

app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/resources", resourceRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/contacts", contactLimiter, contactRoutes);
app.use("/api/learning", learningRoutes);
app.use("/api/saved", savedRoutes);
app.use("/api/trainings", trainingRoutes);
app.use("/api/reports", reportLimiter, reportRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get("/api/health", async (req, res, next) => {
  try {
    await pool.query("SELECT 1");
    res.json({ success: true, message: "SkillConnect API and MySQL are connected." });
  } catch (error) {
    next(error);
  }
});

app.get("/api", (req, res) => {
  res.json({ name: "SkillConnect API", status: "running" });
});

app.use(express.static(path.join(__dirname, "public")));

app.use(notFound);
app.use(errorHandler);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`SkillConnect running at http://localhost:${PORT}`);
  });
}

module.exports = app;
