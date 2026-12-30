export function NavBar({ setTheme, setCurrentPage }) {
  return (
    <nav className="nav bg-success text-white justify-content-end fw-bold border-end p-3 mb-3">
      <a className="navbar-brand text-white fs-4 me-auto" href="#">
        OGMathSkills
      </a>
      <a
        className="nav-link text-white active"
        aria-current="page"
        href="#"
        onClick={() => setCurrentPage("home")}
      >
        Home
      </a>
      <a className="nav-link text-white" href="#" onClick={() => setCurrentPage("practice")}>
        Practice
      </a>
      <div className="dropdown">
        <button
          className="btn btn-secondary dropdown-toggle"
          type="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          ⚙️Settings
        </button>
        <ul className="dropdown-menu dropdown-menu-end">
          <h6 className="dropdown-header">Theme</h6>
          <li>
            <a
              className="dropdown-item"
              href="#"
              onClick={() => setTheme("light")}
            >
              Light Mode
            </a>
          </li>
          <li>
            <a
              className="dropdown-item"
              href="#"
              onClick={() => setTheme("dark")}
            >
              Dark Mode
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
