const express = require("express");

const router = express.Router();

const { chatWithAI } = require("../controllers/ai.controller");

const aiRateLimiter = require("../middleware/rateLimiter");
const globalAILimit = require("../middleware/globalLimit");
const validateChatRequest = require("../middleware/validateRequest");

router.post(
  "/chat",
  aiRateLimiter,
  globalAILimit,
  validateChatRequest,
  chatWithAI
);

module.exports = router;