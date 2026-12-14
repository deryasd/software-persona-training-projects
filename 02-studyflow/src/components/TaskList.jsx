import TaskItem from './TaskItem'

function TaskList({ tasks, onUpdateTask, onDeleteTask }) {
  return (
    <div className="mt-4">

      <h4 className="fw-bold mb-3">
        <i className="bi bi-list-task me-2"></i>
        My Tasks
      </h4>

      {tasks.length === 0 ? (
        <div className="card border-0 shadow-sm">
          <div className="card-body text-center py-5">

            <i className="bi bi-inbox fs-1 text-muted"></i>

            <h5 className="mt-3">No tasks yet</h5>

            <p className="text-muted mb-0">
              Add your first task to get started.
            </p>

          </div>
        </div>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onUpdateTask={onUpdateTask}
            onDeleteTask={onDeleteTask}
          />
        ))
      )}

    </div>
  )
}

export default TaskList