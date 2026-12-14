
const reportService = require("../services/reportService");

// GET /reports/completed
const getCompletedTasks = (req, res, next) => {
    try {
        const tasks = reportService.getCompletedTasks();

        res.status(200).json({
            totalCompleted: tasks.length,
            tasks
        });

    } catch (error) {
        next(error);
    }
};

// GET /reports/pending
const getPendingTasks = (req, res, next) => {
    try {
        const tasks = reportService.getPendingTasks();

        res.status(200).json({
            totalPending: tasks.length,
            tasks
        });

    } catch (error) {
        next(error);
    }
};

// GET /reports/summary
const getSummary = (req, res, next) => {
    try {
        const summary = reportService.getSummary();

        res.status(200).json(summary);

    } catch (error) {
        next(error);
    }
};

module.exports = {
    getCompletedTasks,
    getPendingTasks,
    getSummary
};
