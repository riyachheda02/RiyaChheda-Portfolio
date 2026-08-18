require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const aiRoutes = require("./routes/ai.routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
app.set("trust proxy", 1);
const PORT = process.env.PORT || 5000;

// Security headers
app.use(helmet());

// CORS
const allowedOrigin = process.env.FRONTEND_URL;
app.use(
  cors({
    origin: allowedOrigin ? [allowedOrigin, "https://portfo1.onrender.com"] : "*",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"]
  })
);

// Request body limit
app.use(
  express.json({
    limit: "10kb"
  })
);

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Portfolio AI backend is running."
  });
});

// AI routes
app.use("/api/ai", aiRoutes);

// Error handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server running on https://portfo1.onrender.com`);
});