function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark shadow-sm">
      <div className="container py-2">
        <a className="navbar-brand fw-bold" href="/">
          <i className="bi bi-mortarboard-fill me-2"></i>
          StudyFlow
        </a>

        <span className="text-light">
          Student Task Management
        </span>
      </div>
    </nav>
  )
}

export default Navbar