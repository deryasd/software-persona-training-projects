import { useState } from 'react'

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('')
  const [course, setCourse] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [priority, setPriority] = useState('Medium')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!title.trim() || !course.trim()) return

    const newTask = {
      id: crypto.randomUUID(),
      title: title.trim(),
      course: course.trim(),
      dueDate,
      priority,
      completed: false
    }

    onAddTask(newTask)

    setTitle('')
    setCourse('')
    setDueDate('')
    setPriority('Medium')
  }

  return (
    <div className="card border-0 shadow-sm mb-4">
      <div className="card-body p-4">
        <h5 className="mb-4">
          <i className="bi bi-plus-circle me-2"></i>
          Add New Task
        </h5>

        <form onSubmit={handleSubmit}>
          <div className="row g-3">

            <div className="col-md-6">
              <label className="form-label">
                Task Title
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Enter task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">
                Course
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Enter course name"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">
                Due Date
              </label>

              <input
                type="date"
                className="form-control"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">
                Priority
              </label>

              <select
                className="form-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="col-12">
              <button
                type="submit"
                className="btn btn-primary w-100"
              >
                <i className="bi bi-plus-lg me-2"></i>
                Add Task
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  )
}

export default TaskForm