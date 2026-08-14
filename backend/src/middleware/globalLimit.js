let requestCount = 0;

let currentDay = new Date().toISOString().slice(0, 10);

const DAILY_LIMIT = Number(process.env.DAILY_AI_LIMIT || 500);

function globalAILimit(req, res, next) {
  const today = new Date().toISOString().slice(0, 10);

  // Reset counter when a new day starts
  if (today !== currentDay) {
    currentDay = today;
    requestCount = 0;
  }

  if (requestCount >= DAILY_LIMIT) {
    return res.status(429).json({
      error: "AI daily limit reached. Please try again tomorrow."
    });
  }

  requestCount++;

  next();
}

module.exports = globalAILimit;