const errorHandler = (err, req, res, next) => {
  console.error("[v0] Error encountered:", {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  })

  // Mongoose validation error
  if (err.name === "ValidationError") {
    return res.status(400).json({
      error: "Validation Error",
      details: Object.values(err.errors).map((e) => e.message),
    })
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    return res.status(400).json({
      error: "Duplicate Entry",
      details: `Duplicate value for field: ${Object.keys(err.keyPattern)[0]}`,
    })
  }

  // JWT errors
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({
      error: "Invalid Token",
      details: "The provided token is invalid",
    })
  }

  if (err.name === "TokenExpiredError") {
    return res.status(401).json({
      error: "Token Expired",
      details: "Please login again",
    })
  }

  // Custom validation errors
  if (err.name === "CustomValidationError") {
    return res.status(400).json({
      error: "Validation Error",
      details: err.message,
    })
  }

  // Generic server error
  res.status(err.status || 500).json({
    error: "Internal Server Error",
    message: process.env.NODE_ENV === "development" ? err.message : "Something went wrong",
  })
}

module.exports = errorHandler
