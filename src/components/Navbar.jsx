export function NavBar({ theme, setTheme, setCurrentPage }) {
  function toggleTheme() {
    setTheme(theme === "dark" ? "light" : "dark");
  }

  return (
    <nav className="nav bg-success text-white justify-content-end fw-bold border-end p-3 mb-3">
      <a
        className="navbar-brand text-white fs-4 me-auto"
        href="#"
        onClick={() => setCurrentPage("home")}
      >
        OGMathSkills
      </a>

      <a
        className="nav-link text-white"
        href="#"
        onClick={() => setCurrentPage("home")}
      >
        Home
      </a>

      <a
        className="nav-link text-white"
        href="#"
        onClick={() => setCurrentPage("practice")}
      >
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
          <li>
            <h6 className="dropdown-header">Theme</h6>
          </li>

          <li className="px-3 py-2">
            <div className="form-check form-switch">
              <input
                className="form-check-input"
                type="checkbox"
                role="switch"
                id="darkModeSwitch"
                checked={theme === "dark"}
                onChange={toggleTheme}
              />

              <label
                className="form-check-label"
                htmlFor="darkModeSwitch"
              >
                Dark Mode
              </label>
            </div>
          </li>
        </ul>
      </div>
    </nav>
  );
}