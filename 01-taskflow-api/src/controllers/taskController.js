
const taskService = require("../services/taskService");

// GET /tasks
const getAllTasks = (req, res, next) => {
    try {
        const filters = {
            status: req.query.status,
            priority: req.query.priority,
            assignee: req.query.assignee,
            keyword: req.query.keyword,
            sortBy: req.query.sortBy,
            order: req.query.order
        };

        const tasks = taskService.getAllTasks(filters);

        // Apply pagination only when requested
        if (
            req.query.page !== undefined ||
            req.query.limit !== undefined
        ) {
            const page = Number(req.query.page ?? 1);
            const limit = Number(req.query.limit ?? 5);

            const result = taskService.paginateTasks(
                tasks,
                page,
                limit
            );

            return res.status(200).json(result);
        }

        res.status(200).json(tasks);

    } catch (error) {
        next(error);
    }
};

// GET /tasks/:id
const getTaskById = (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const task = taskService.getTaskById(id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);

    } catch (error) {
        next(error);
    }
};

// POST /tasks
const createTask = (req, res, next) => {
    try {
        const newTask = taskService.createTask(req.body);

        res.status(201).json({
            message: "Task created successfully",
            task: newTask
        });

    } catch (error) {
        next(error);
    }
};

// PUT /tasks/:id
const updateTask = (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const updatedTask = taskService.updateTask(
            id,
            req.body
        );

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task: updatedTask
        });

    } catch (error) {
        next(error);
    }
};

// DELETE /tasks/:id
const deleteTask = (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const deletedTask = taskService.deleteTask(id);

        if (!deletedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully",
            task: deletedTask
        });

    } catch (error) {
        next(error);
    }
};

// GET /tasks/search?keyword=backend
const searchTasks = (req, res, next) => {
    try {
        const keyword = req.query.keyword;

        if (!keyword || !keyword.trim()) {
            return res.status(400).json({
                message: "Search keyword is required"
            });
        }

        const tasks = taskService.searchTasks(
            keyword.trim()
        );

        res.status(200).json(tasks);

    } catch (error) {
        next(error);
    }
};

// GET /tasks/assignee/:name
const getTasksByAssignee = (req, res, next) => {
    try {
        const name = req.params.name;

        const tasks = taskService.getTasksByAssignee(name);

        res.status(200).json(tasks);

    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    searchTasks,
    getTasksByAssignee
};
