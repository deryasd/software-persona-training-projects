
const express = require("express");

const taskRoutes = require("./routes/taskRoutes");
const reportRoutes = require("./routes/reportRoutes");

const logger = require("./middleware/logger");

const {
    notFound,
    errorHandler
} = require("./middleware/errorHandler");

const app = express();

// Global logger
app.use(logger);

// JSON body parser
app.use(express.json());

// Welcome endpoint
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to TaskFlow API",
        status: "success",
        version: "1.0.0"
    });
});

// API routes
app.use("/tasks", taskRoutes);
app.use("/reports", reportRoutes);

// Handle unknown routes
app.use(notFound);

// Global error handler
app.use(errorHandler);

module.exports = app;
