import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaBars, FaSearch, FaShoppingBag, FaTimes } from "react-icons/fa";
import "./navbar.css";

function Navbar({ cartCount, onCartOpen, searchTerm, onSearchChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
    setSearchOpen(false);
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    setSearchOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="vogue-navbar page-shell" aria-label="Main navigation">
        <button
          className="mobile-menu-toggle icon-button"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? (
            <FaTimes aria-hidden="true" />
          ) : (
            <FaBars aria-hidden="true" />
          )}
        </button>
        <Link className="brand-mark" to="/" onClick={closeMenu}>
          VOGUE <span>AURA</span>
        </Link>
        <div className={`nav-links${menuOpen ? " nav-links-open" : ""}`}>
          <NavLink to="/collection" onClick={closeMenu}>
            Dresses
          </NavLink>
          <NavLink to="/new-arrivals" onClick={closeMenu}>
            New in
          </NavLink>
          <NavLink to="/occasion" onClick={closeMenu}>
            Occasion
          </NavLink>
          <NavLink to="/story" onClick={closeMenu}>
            Our story
          </NavLink>
        </div>
        <div className="nav-actions">
          <button
            className="icon-button search-toggle"
            type="button"
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((isOpen) => !isOpen)}
          >
            {searchOpen ? (
              <FaTimes aria-hidden="true" />
            ) : (
              <FaSearch aria-hidden="true" />
            )}
          </button>
          <button
            className="bag-button"
            type="button"
            onClick={onCartOpen}
            aria-label={`Open shopping bag, ${cartCount} items`}
          >
            <FaShoppingBag aria-hidden="true" />
            <span>Bag</span>
            <span className="bag-count">{cartCount}</span>
          </button>
        </div>
      </nav>
      {searchOpen && (
        <form className="search-panel" onSubmit={handleSearchSubmit}>
          <label className="visually-hidden" htmlFor="site-search">
            Search dresses
          </label>
          <FaSearch aria-hidden="true" />
          <input
            autoFocus
            id="site-search"
            type="search"
            placeholder="Search dresses..."
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
          />
          {searchTerm && (
            <button
              type="button"
              className="search-clear"
              onClick={() => onSearchChange("")}
            >
              Clear
            </button>
          )}
        </form>
      )}
    </header>
  );
}

export default Navbar;