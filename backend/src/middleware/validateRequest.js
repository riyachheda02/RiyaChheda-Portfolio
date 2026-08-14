// Validate incoming chat requests before processing them
function validateChatRequest(req, res, next) {
  const { message } = req.body;

  // Check if a message was provided
  if (!message) {
    return res.status(400).json({
      error: "Message is required."
    });
  }

  // Ensure the message is a string
  if (typeof message !== "string") {
    return res.status(400).json({
      error: "Message must be a string."
    });
  }

  // Remove unnecessary whitespace
  const trimmedMessage = message.trim();

  // Prevent empty messages
  if (trimmedMessage.length === 0) {
    return res.status(400).json({
      error: "Message cannot be empty."
    });
  }

  // Limit message length to prevent excessive input
  if (trimmedMessage.length > 1500) {
    return res.status(400).json({
      error: "Message is too long. Please keep it under 1500 characters."
    });
  }

  // Store the cleaned message for further processing
  req.body.message = trimmedMessage;

  // Continue to the next middleware
  next();
}

// Export the validation middleware
module.exports = validateChatRequest;