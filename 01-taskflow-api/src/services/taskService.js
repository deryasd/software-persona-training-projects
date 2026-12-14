
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/tasks.json");

// Read all tasks with optional filters
const getAllTasks = (filters = {}) => {
    const data = fs.readFileSync(filePath, "utf8");
    let tasks = JSON.parse(data);

    // Filter by status
    if (filters.status) {
        tasks = tasks.filter(
            task => task.status === filters.status
        );
    }

    // Filter by priority
    if (filters.priority) {
        tasks = tasks.filter(
            task => task.priority === filters.priority
        );
    }

    // Filter by assignee
    if (filters.assignee) {
        tasks = tasks.filter(
            task =>
                task.assignee.toLowerCase() ===
                filters.assignee.toLowerCase()
        );
    }

    // Search by title and description
    if (filters.keyword) {
        const keyword = filters.keyword.toLowerCase();

        tasks = tasks.filter(
            task =>
                task.title.toLowerCase().includes(keyword) ||
                task.description.toLowerCase().includes(keyword)
        );
    }

    // Sorting
    if (filters.sortBy) {
        const sortBy = filters.sortBy;
        const order = filters.order === "desc" ? -1 : 1;

        const priorityRank = {
            low: 1,
            medium: 2,
            high: 3
        };

        tasks.sort((a, b) => {
            let valueA = a[sortBy];
            let valueB = b[sortBy];

            if (sortBy === "priority") {
                valueA = priorityRank[valueA];
                valueB = priorityRank[valueB];
            }

            if (typeof valueA === "string") {
                valueA = valueA.toLowerCase();
                valueB = valueB.toLowerCase();
            }

            if (valueA < valueB) return -1 * order;
            if (valueA > valueB) return 1 * order;

            return 0;
        });
    }

    return tasks;
};

// Get a task by ID
const getTaskById = (id) => {
    const tasks = getAllTasks();

    return tasks.find(task => task.id === id);
};

// Save tasks to JSON file
const saveTasks = (tasks) => {
    fs.writeFileSync(
        filePath,
        JSON.stringify(tasks, null, 2),
        "utf8"
    );
};

// Create a new task
const createTask = (taskData) => {
    const tasks = getAllTasks();

    const newId = tasks.length > 0
        ? Math.max(...tasks.map(task => task.id)) + 1
        : 1;

    const timestamp = new Date().toISOString();

    const newTask = {
        id: newId,
        title: taskData.title,
        description: taskData.description,
        status: taskData.status ?? "pending",
        priority: taskData.priority ?? "medium",
        assignee: taskData.assignee,
        createdAt: timestamp,
        updatedAt: timestamp
    };

    tasks.push(newTask);

    saveTasks(tasks);

    return newTask;
};

// Update an existing task
const updateTask = (id, taskData) => {
    const tasks = getAllTasks();

    const index = tasks.findIndex(
        task => task.id === id
    );

    if (index === -1) {
        return null;
    }

    const updatedTask = {
        ...tasks[index],

        title:
            taskData.title ?? tasks[index].title,

        description:
            taskData.description ?? tasks[index].description,

        status:
            taskData.status ?? tasks[index].status,

        priority:
            taskData.priority ?? tasks[index].priority,

        assignee:
            taskData.assignee ?? tasks[index].assignee,

        updatedAt: new Date().toISOString()
    };

    tasks[index] = updatedTask;

    saveTasks(tasks);

    return updatedTask;
};

// Delete a task
const deleteTask = (id) => {
    const tasks = getAllTasks();

    const index = tasks.findIndex(
        task => task.id === id
    );

    if (index === -1) {
        return null;
    }

    const deletedTask = tasks.splice(index, 1)[0];

    saveTasks(tasks);

    return deletedTask;
};

// Search tasks
const searchTasks = (keyword) => {
    return getAllTasks({ keyword });
};

// Get tasks by assignee
const getTasksByAssignee = (assignee) => {
    return getAllTasks({ assignee });
};

// Paginate tasks
const paginateTasks = (tasks, page, limit) => {
    const totalTasks = tasks.length;
    const totalPages = Math.ceil(totalTasks / limit);

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    return {
        page,
        limit,
        totalTasks,
        totalPages,
        tasks: tasks.slice(startIndex, endIndex)
    };
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    searchTasks,
    getTasksByAssignee,
    paginateTasks
};
