
const allowedStatuses = [
    "pending",
    "in-progress",
    "completed"
];

const allowedPriorities = [
    "low",
    "medium",
    "high"
];

const allowedSortFields = [
    "id",
    "title",
    "status",
    "priority",
    "assignee",
    "createdAt",
    "updatedAt"
];

const allowedTaskFields = [
    "title",
    "description",
    "status",
    "priority",
    "assignee"
];

const isNonEmptyString = (value) => {
    return typeof value === "string" &&
        value.trim().length > 0;
};

// Validate task request body
const validateTask = (req, res, next) => {
    const errors = [];

    if (
        !req.body ||
        typeof req.body !== "object" ||
        Array.isArray(req.body)
    ) {
        return res.status(400).json({
            message: "A valid JSON body is required"
        });
    }

    const {
        title,
        description,
        status,
        priority,
        assignee
    } = req.body;

    const isCreate = req.method === "POST";

    // Title validation
    if (isCreate || title !== undefined) {
        if (!isNonEmptyString(title)) {
            errors.push(
                "Title is required and must be a non-empty string"
            );
        }
    }

    // Description validation
    if (isCreate || description !== undefined) {
        if (!isNonEmptyString(description)) {
            errors.push(
                "Description is required and must be a non-empty string"
            );
        }
    }

    // Assignee validation
    if (isCreate || assignee !== undefined) {
        if (!isNonEmptyString(assignee)) {
            errors.push(
                "Assignee is required and must be a non-empty string"
            );
        }
    }

    // Status validation
    if (
        status !== undefined &&
        !allowedStatuses.includes(status)
    ) {
        errors.push(
            "Status must be pending, in-progress or completed"
        );
    }

    // Priority validation
    if (
        priority !== undefined &&
        !allowedPriorities.includes(priority)
    ) {
        errors.push(
            "Priority must be low, medium or high"
        );
    }

    // Reject unknown fields
    const unknownFields = Object.keys(req.body).filter(
        field => !allowedTaskFields.includes(field)
    );

    if (unknownFields.length > 0) {
        errors.push(
            `Unknown fields: ${unknownFields.join(", ")}`
        );
    }

    // Reject empty update requests
    if (
        req.method === "PUT" &&
        Object.keys(req.body).length === 0
    ) {
        errors.push(
            "At least one field must be provided for update"
        );
    }

    if (errors.length > 0) {
        return res.status(400).json({
            message: "Validation failed",
            errors
        });
    }

    next();
};

// Validate task ID
const validateId = (req, res, next) => {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Task ID must be a positive integer"
        });
    }

    next();
};

// Validate query parameters
const validateQuery = (req, res, next) => {
    const errors = [];

    const {
        status,
        priority,
        assignee,
        keyword,
        page,
        limit,
        sortBy,
        order
    } = req.query;

    if (
        status !== undefined &&
        !allowedStatuses.includes(status)
    ) {
        errors.push("Invalid status filter");
    }

    if (
        priority !== undefined &&
        !allowedPriorities.includes(priority)
    ) {
        errors.push("Invalid priority filter");
    }

    if (
        assignee !== undefined &&
        !isNonEmptyString(assignee)
    ) {
        errors.push("Invalid assignee");
    }

    if (
        keyword !== undefined &&
        !isNonEmptyString(keyword)
    ) {
        errors.push("Invalid search keyword");
    }

    if (
        page !== undefined &&
        (
            typeof page !== "string" ||
            !Number.isSafeInteger(Number(page)) ||
            Number(page) < 1
        )
    ) {
        errors.push("Page must be a positive integer");
    }

    if (
        limit !== undefined &&
        (
            typeof limit !== "string" ||
            !Number.isSafeInteger(Number(limit)) ||
            Number(limit) < 1 ||
            Number(limit) > 100
        )
    ) {
        errors.push(
            "Limit must be an integer between 1 and 100"
        );
    }

    if (
        sortBy !== undefined &&
        !allowedSortFields.includes(sortBy)
    ) {
        errors.push("Invalid sorting field");
    }

    if (
        order !== undefined &&
        !["asc", "desc"].includes(order)
    ) {
        errors.push("Order must be asc or desc");
    }

    if (errors.length > 0) {
        return res.status(400).json({
            message: "Invalid query parameters",
            errors
        });
    }

    next();
};

module.exports = {
    validateTask,
    validateId,
    validateQuery
};
