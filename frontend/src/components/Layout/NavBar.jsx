import { useState } from "react";
import { HiMagnifyingGlass, HiBars3, HiXMark } from "react-icons/hi2";
import { Link } from "react-router-dom";
import "./Navbar.css";

function NavBar() {
  const [open, setOpen] = useState(false);

  const menuItems = ["Home", "Trips", "About", "Gallery", "Contact", "Login"];

  return (
    <>
      <nav className="navbar">
        {/* TOP NAV */}
        <div className="top-nav">
          <Link to="/" className="logo-link">
            <img src="/src/assets/logo.png" alt="logo" className="logo" />
          </Link>

          <div className="nav-actions">
            {/* Search for desktop */}
            <div className="search-wrapper">
              <HiMagnifyingGlass className="search-icon" />
              <input type="text" className="search-input" placeholder="Search..." />
            </div>

            {/* Hamburger menu (mobile) */}
            <p className="menu-btn" onClick={() => setOpen(true)} aria-label="Open menu">
              <HiBars3 />
            </p>
          </div>
        </div>

        {/* BOTTOM NAV (desktop) */}
        <ul className="bottom-nav">
          {menuItems.map((item) => (
            <li key={item} className="nav-item">
              <Link to={`/${item === "Home" ? "" : item.toLowerCase()}`} className="nav-link">
                {item}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* MOBILE SIDEBAR */}
      <div className={`side-nav ${open ? "open" : ""}`}>
        <p className="close-btn" onClick={() => setOpen(false)} aria-label="Close menu">
          <HiXMark />
        </p>

        <ul className="side-links">
          {menuItems.map((item) => (
            <li key={item}>
              <Link className="side-link" onClick={() => setOpen(false)} to={`/${item.toLowerCase()}`}>
                {item}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Overlay */}
      {open && <div className="overlay" onClick={() => setOpen(false)} />}
    </>
  );
}

export default NavBar;
