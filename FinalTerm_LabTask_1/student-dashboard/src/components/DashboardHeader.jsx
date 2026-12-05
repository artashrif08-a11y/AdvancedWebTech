
import { useContext } from "react";
import PropTypes from "prop-types";
import { ThemeContext } from "../context/ThemeContext";

function DashboardHeader({ title, tagline, favoriteCount }) {

  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className="dashboard-header">

      <div className="header-content">
        <h1>{title}</h1>
        <p>{tagline}</p>
      </div>

      <div className="header-favorites">
        ❤️ Favorite Students: {favoriteCount}
      </div>

      <button onClick={toggleTheme} className="theme-button">
        {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </button>

      <nav className="navbar">
        <a href="#home">Home</a>
        <a href="#students">Students</a>
        <a href="#courses">Courses</a>
        <a href="#about">About</a>
      </nav>

    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  favoriteCount: PropTypes.number.isRequired,
};

export default DashboardHeader;
