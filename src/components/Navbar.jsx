
import { NavLink, Link } from 'react-router-dom';

function Navbar({ theme, onThemeToggle }) {

  return (
    <header className="navbar">

      <div className="navbar-container">

        {/* Website Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">☀</span>
          <span>WeatherNow</span>
        </Link>

        {/* Navigation Links */}
        <nav className="nav-links">

          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/about">
            About
          </NavLink>

          <NavLink to="/contact">
            Contact
          </NavLink>

        </nav>

        {/* Dark and Light Theme Toggle */}
        <button
          type="button"
          className="theme-toggle"
          onClick={onThemeToggle}
          aria-label={
            theme === 'light'
              ? 'Switch to dark mode'
              : 'Switch to light mode'
          }
          title={
            theme === 'light'
              ? 'Switch to dark mode'
              : 'Switch to light mode'
          }
        >
          {theme === 'light' ? '☾' : '☀'}
        </button>

      </div>

    </header>
  );
}

export default Navbar;
