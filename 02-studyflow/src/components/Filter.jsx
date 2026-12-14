function Filter({ filter, onFilterChange }) {
  const filters = [
    { value: 'all', label: 'All Tasks' },
    { value: 'pending', label: 'Pending' },
    { value: 'completed', label: 'Completed' }
  ]

  return (
    <div className="card border-0 shadow-sm mb-3">
      <div className="card-body">

        <div className="d-flex align-items-center flex-wrap gap-2">

          <span className="fw-semibold me-2">
            <i className="bi bi-funnel me-2"></i>
            Filter:
          </span>

          {filters.map((item) => (
            <button
              key={item.value}
              className={`btn ${
                filter === item.value
                  ? 'btn-primary'
                  : 'btn-outline-secondary'
              }`}
              onClick={() => onFilterChange(item.value)}
            >
              {item.label}
            </button>
          ))}

        </div>

      </div>
    </div>
  )
}

export default Filter