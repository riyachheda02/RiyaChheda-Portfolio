const portfolioData = require("../data/portfolio.json");

const { askGemini } = require("../services/gemini.service");
const { askGroq } = require("../services/groq.service");


async function chatWithAI(req, res, next) {
  const { message } = req.body;

  if (process.env.AI_ENABLED !== "true") {
    return res.status(503).json({
      error: "AI assistant is currently unavailable."
    });
  }

  // Try Gemini first
  try {
    console.log("Trying Gemini...");
    const reply = await askGemini(message, portfolioData);
    return res.json({ provider: "gemini", reply });

  } catch (geminiError) {
    console.error("Gemini failed:", geminiError?.message || geminiError);
  }

  // Always fall back to Groq if Gemini fails for any reason
  try {
    console.log("Trying Groq fallback...");
    const reply = await askGroq(message, portfolioData);
    return res.json({ provider: "groq", reply });

  } catch (groqError) {
    console.error("Groq failed:", groqError?.message || groqError);
    return res.status(503).json({
      error: "Both AI providers are currently unavailable. Please try again later."
    });
  }
}

module.exports = {
  chatWithAI
};