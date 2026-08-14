const rateLimit = require("express-rate-limit");

// Create a rate limiter specifically for AI API requests
const aiRateLimiter = rateLimit({
  // Set the rate-limit window to 15 minutes
  windowMs: 15 * 60 * 1000,

  // Allow a maximum of 15 requests per user within the window
  max: 15,

  // Include rate-limit information in standard response headers
  standardHeaders: true,

  // Disable deprecated X-RateLimit-* headers
  legacyHeaders: false,

  // Message returned when the request limit is exceeded
  message: {
    error: "Too many AI requests. Please try again later."
  }
});

// Export the middleware for use in AI-related routes
module.exports = aiRateLimiter;