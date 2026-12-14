function Statistics({ tasks }) {
  const total = tasks.length

  const completed = tasks.filter(
    (task) => task.completed
  ).length

  const pending = total - completed

  const progress = total === 0
    ? 0
    : Math.round((completed / total) * 100)

  return (
    <div className="mb-4">

      <div className="row g-3 mb-3">

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <i className="bi bi-list-task fs-2 text-primary"></i>
              <p className="text-muted mt-2 mb-1">
                Total Tasks
              </p>
              <h2 className="fw-bold mb-0">{total}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <i className="bi bi-check-circle fs-2 text-success"></i>
              <p className="text-muted mt-2 mb-1">
                Completed
              </p>
              <h2 className="fw-bold mb-0 text-success">
                {completed}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <i className="bi bi-clock fs-2 text-warning"></i>
              <p className="text-muted mt-2 mb-1">
                Pending
              </p>
              <h2 className="fw-bold mb-0 text-warning">
                {pending}
              </h2>
            </div>
          </div>
        </div>

      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">

          <div className="d-flex justify-content-between mb-2">
            <span className="fw-semibold">
              Completion Progress
            </span>
            <span>{progress}%</span>
          </div>

          <div
            className="progress"
            role="progressbar"
            aria-label="Completion progress"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="progress-bar bg-success"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Statistics