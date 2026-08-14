// Global error-handling middleware
function errorHandler(err, req, res, next) {
  // Log the error for debugging and server monitoring
  console.error("Server Error:", err);

  // Send a generic error response to the client
  res.status(500).json({
    error: "Something went wrong. Please try again later."
  });
}

// Export the error handler middleware
module.exports = errorHandler;