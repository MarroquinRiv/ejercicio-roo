/**
 * Global error handling middleware
 * @param {Error} err - The error object
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const errorHandler = (err, req, res, next) => {
  // Default error values
  let statusCode = err.statusCode || 500;
  let errorCode = 'INTERNAL_ERROR';
  let message = err.message || 'Internal Server Error';
  let details = [];

  // Handle different types of errors
  if (err.name === 'ValidationError') {
    errorCode = 'VALIDATION_ERROR';
    details = err.details || [];
  } else if (err.name === 'AuthenticationError') {
    errorCode = 'AUTHENTICATION_ERROR';
    statusCode = 401;
  } else if (err.name === 'AuthorizationError') {
    errorCode = 'AUTHORIZATION_ERROR';
    statusCode = 403;
  } else if (err.name === 'NotFoundError') {
    errorCode = 'NOT_FOUND';
    statusCode = 404;
  } else if (err.name === 'ConflictError') {
    errorCode = 'CONFLICT_ERROR';
    statusCode = 409;
  } else if (err.name === 'DatabaseError') {
    errorCode = 'DATABASE_ERROR';
  }

  // Log the error for debugging (in production, use a proper logging solution)
  console.error(`[${new Date().toISOString()}] ${err.name}: ${message}`);
  if (err.stack) {
    console.error(err.stack);
  }

  // Send error response
  res.status(statusCode).json({
    success: false,
    error: {
      code: errorCode,
      message: message,
      details: details.length > 0 ? details : undefined
    }
  });
};

module.exports = {
  errorHandler
};