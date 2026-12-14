
const taskService = require("./taskService");

// Get completed tasks
const getCompletedTasks = () => {
    return taskService.getAllTasks({
        status: "completed"
    });
};

// Get pending tasks
const getPendingTasks = () => {
    return taskService.getAllTasks({
        status: "pending"
    });
};

// Generate task summary
const getSummary = () => {
    const tasks = taskService.getAllTasks();

    const totalTasks = tasks.length;

    const completed = tasks.filter(
        task => task.status === "completed"
    ).length;

    const pending = tasks.filter(
        task => task.status === "pending"
    ).length;

    const inProgress = tasks.filter(
        task => task.status === "in-progress"
    ).length;

    const highPriority = tasks.filter(
        task => task.priority === "high"
    ).length;

    const mediumPriority = tasks.filter(
        task => task.priority === "medium"
    ).length;

    const lowPriority = tasks.filter(
        task => task.priority === "low"
    ).length;

    const completionRate = totalTasks > 0
        ? Number(
            ((completed / totalTasks) * 100).toFixed(2)
        )
        : 0;

    return {
        totalTasks,

        statusSummary: {
            completed,
            pending,
            inProgress
        },

        prioritySummary: {
            high: highPriority,
            medium: mediumPriority,
            low: lowPriority
        },

        completionRate
    };
};

module.exports = {
    getCompletedTasks,
    getPendingTasks,
    getSummary
};
