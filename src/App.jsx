import { NavBar } from "./components/Navbar.jsx";
import { useState, useEffect } from "react";
import { Practice } from "./pages/Practice.jsx";
import { Home } from "./pages/Home.jsx";

function App() {
  const [theme, setTheme] = useState(
    () =>
      localStorage.getItem("theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"),
  );
  const [currentPage, setCurrentPage] = useState("home");

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="container-fluid">
      <NavBar
        theme={theme}
        setTheme={setTheme}
        setCurrentPage={setCurrentPage}
      />

      {currentPage === "home" && (
        <Home onStartPractice={() => setCurrentPage("practice")} />
      )}
      {currentPage === "practice" && <Practice />}
    </div>
  );
}

export default App;
