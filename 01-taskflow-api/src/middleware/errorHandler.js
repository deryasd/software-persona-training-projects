
// Handle unknown routes
const notFound = (req, res) => {
    res.status(404).json({
        message: "Endpoint not found",
        method: req.method,
        path: req.originalUrl
    });
};

// Global error handling middleware
const errorHandler = (error, req, res, next) => {
    console.error(
        `[ERROR] ${new Date().toISOString()}`,
        error.message
    );

    if (res.headersSent) {
        return next(error);
    }

    // Invalid JSON request
    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON format"
        });
    }

    const statusCode =
        Number.isInteger(error.status) &&
        error.status >= 400 &&
        error.status < 500
            ? error.status
            : 500;

    res.status(statusCode).json({
        message: statusCode === 500
            ? "Internal server error"
            : "Invalid request"
    });
};

module.exports = {
    notFound,
    errorHandler
};
