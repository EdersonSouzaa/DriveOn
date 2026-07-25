import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="header">
      <div className="container header-content d-flex justify-content-between align-items-center p-3 p-md-4">
        <Link to="/" className="logo d-flex align-items-center text-decoration-none">
          <div className="logo-box me-2 d-flex justify-content-center align-items-center">
            <img
              src="/assets/icon_logo.png"
              alt="Logo DriveOn"
              style={{ width: '55%', height: '55%' }}
            />
          </div>
          <h1 className="logo-text m-0">DriveOn</h1>
        </Link>

        <nav className="nav d-none d-md-flex" />

        <div className={`auth-buttons d-none d-md-flex align-items-center${menuOpen ? ' auth-open' : ''}`}>
          <Link to="/login" className="btn-login text-decoration-none px-3 py-2 me-2" onClick={closeMenu}>
            Entrar
          </Link>
          <Link
            to="/signup"
            className="btn-signup text-white text-decoration-none px-3 py-2 ms-2"
            onClick={closeMenu}
          >
            Cadastrar
          </Link>
        </div>

        <button
          className={`menu-button d-flex d-md-none${menuOpen ? ' menu-open' : ''}`}
          aria-label="Toggle menu"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
