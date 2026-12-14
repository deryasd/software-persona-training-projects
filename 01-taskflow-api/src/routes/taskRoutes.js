
const express = require("express");

const taskController = require(
    "../controllers/taskController"
);

const {
    validateTask,
    validateId,
    validateQuery
} = require("../middleware/validation");

const router = express.Router();

// GET all tasks with optional filters
router.get(
    "/",
    validateQuery,
    taskController.getAllTasks
);

// Search tasks
router.get(
    "/search",
    validateQuery,
    taskController.searchTasks
);

// Get tasks by assignee
router.get(
    "/assignee/:name",
    taskController.getTasksByAssignee
);

// Get task by ID
router.get(
    "/:id",
    validateId,
    taskController.getTaskById
);

// Create task
router.post(
    "/",
    validateTask,
    taskController.createTask
);

// Update task
router.put(
    "/:id",
    validateId,
    validateTask,
    taskController.updateTask
);

// Delete task
router.delete(
    "/:id",
    validateId,
    taskController.deleteTask
);

module.exports = router;
