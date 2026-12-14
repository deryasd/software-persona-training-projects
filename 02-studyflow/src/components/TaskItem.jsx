import { useState } from 'react'

function TaskItem({ task, onUpdateTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedTask, setEditedTask] = useState(task)

  const priorityColors = {
    Low: 'success',
    Medium: 'warning',
    High: 'danger'
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    setEditedTask((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  const handleSave = (e) => {
    e.preventDefault()

    if (!editedTask.title.trim() || !editedTask.course.trim()) {
      return
    }

    onUpdateTask({
      ...editedTask,
      title: editedTask.title.trim(),
      course: editedTask.course.trim()
    })

    setIsEditing(false)
  }

  const handleToggle = () => {
    onUpdateTask({
      ...task,
      completed: !task.completed
    })
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDeleteTask(task.id)
    }
  }

  const handleEdit = () => {
    setEditedTask({ ...task })
    setIsEditing(true)
  }

  return (
    <div className="card border-0 shadow-sm mb-3">
      <div className="card-body p-3">

        {isEditing ? (
          <form onSubmit={handleSave}>
            <div className="row g-3">

              <div className="col-md-6">
                <label className="form-label">Task Title</label>
                <input
                  className="form-control"
                  name="title"
                  value={editedTask.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Course</label>
                <input
                  className="form-control"
                  name="course"
                  value={editedTask.course}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Due Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="dueDate"
                  value={editedTask.dueDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Priority</label>
                <select
                  className="form-select"
                  name="priority"
                  value={editedTask.priority}
                  onChange={handleChange}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div className="col-12 d-flex gap-2">
                <button
                  type="submit"
                  className="btn btn-success"
                >
                  <i className="bi bi-check-lg me-2"></i>
                  Save
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
              </div>

            </div>
          </form>
        ) : (
          <div className="d-flex align-items-center flex-wrap gap-3">

            <button
              className="btn border-0 p-0"
              onClick={handleToggle}
              aria-label="Toggle task status"
            >
              <i
                className={`bi fs-4 ${
                  task.completed
                    ? 'bi-check-circle-fill text-success'
                    : 'bi-circle text-secondary'
                }`}
              ></i>
            </button>

            <div className="flex-grow-1">
              <h5
                className={`mb-1 ${
                  task.completed
                    ? 'text-decoration-line-through text-muted'
                    : ''
                }`}
              >
                {task.title}
              </h5>

              <p className="text-muted mb-1">
                <i className="bi bi-book me-2"></i>
                {task.course}
              </p>

              <small className="text-muted">
                <i className="bi bi-calendar-event me-2"></i>
                {task.dueDate}
              </small>
            </div>

            <span
              className={`badge text-bg-${priorityColors[task.priority]}`}
            >
              {task.priority}
            </span>

            <button
              className="btn btn-outline-primary btn-sm"
              onClick={handleEdit}
              aria-label="Edit task"
            >
              <i className="bi bi-pencil-square"></i>
            </button>

            <button
              className="btn btn-outline-danger btn-sm"
              onClick={handleDelete}
              aria-label="Delete task"
            >
              <i className="bi bi-trash"></i>
            </button>

          </div>
        )}

      </div>
    </div>
  )
}

export default TaskItem