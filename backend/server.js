const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { PrismaClient } = require("@prisma/client");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const errorHandler = require("./middleware/errorMiddleware");

const app = express();
const prisma = new PrismaClient();

// ================== MIDDLEWARE ==================

// CORS
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

// JSON parser
app.use(express.json());

// SECURITY HEADERS
app.use(helmet());

// RATE LIMITING
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 mins
  max: 100,
  message: "Too many requests, try again later",
});
app.use(limiter);

// ================== ROUTES ==================

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Test DB
app.get("/test-db", async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    next(error);
  }
});

// Auth routes
app.use("/api/auth", authRoutes);

// Task routes
app.use("/api/tasks", taskRoutes);

// ================== ERROR HANDLER ==================
app.use(errorHandler);

// ================== SERVER ==================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});