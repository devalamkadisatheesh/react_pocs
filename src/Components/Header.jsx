import { useContext, useState } from "react";
import { ThemeContext } from "../ThemeContext";
import { Link } from "react-router";
import "./Header.css";

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`header ${theme}`}>
      <div className="logo">REACT POCS</div>

      {/* Hamburger button (visible only on mobile) */}
      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <div></div>
        <div></div>
        <div></div>
      </div>

      {/* Navigation links */}
      <nav className={`nav ${menuOpen ? "open" : ""}`}>
        <Link to="/" className="nav-item" onClick={() => setMenuOpen(false)}>
          Home
        </Link>
        <Link
          to="/calculator"
          className="nav-item"
          onClick={() => setMenuOpen(false)}
        >
          Calculator
        </Link>
        <Link
          to="/loancalci"
          className="nav-item"
          onClick={() => setMenuOpen(false)}
        >
          LoanCalci
        </Link>
        <Link
          to="/progressbar"
          className="nav-item"
          onClick={() => setMenuOpen(false)}
        >
          ProgressBar
        </Link>
        <Link
          to="/circleprogressbar"
          className="nav-item"
          onClick={() => setMenuOpen(false)}
        >
          CircleProgressBar
        </Link>
        <Link
          to="/todo"
          className="nav-item"
          onClick={() => setMenuOpen(false)}
        >
          Todo
        </Link>
        <Link
          to="/counter"
          className="nav-item"
          onClick={() => setMenuOpen(false)}
        >
          Counter
        </Link>
        <Link
          to="/clock"
          className="nav-item"
          onClick={() => setMenuOpen(false)}
        >
          Clock
        </Link>
        <Link
          to="/timer"
          className="nav-item"
          onClick={() => setMenuOpen(false)}
        >
          Timer
        </Link>
        <Link
          to="/game"
          className="nav-item"
          onClick={() => setMenuOpen(false)}
        >
          Clicker Game
        </Link>
        <Link
          to="/dicegame"
          className="nav-item"
          onClick={() => setMenuOpen(false)}
        >
          Dice Game
        </Link>
      </nav>

      {/* Theme Toggle */}
      <button className="toggle-btn" onClick={toggleTheme}>
        {theme === "light" ? "dark" : "light"}
      </button>
    </header>
  );
}

export default Header;
