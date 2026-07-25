import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/home.css';

const NAV_LINKS = [
  { href: '#frota', label: 'Frota' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#depoimentos', label: 'Depoimentos' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  const dashboardPath = user?.tipoUsuario === 'ADMINISTRADOR' ? '/tela_admin' : '/tela_usuario';
  const initial = user?.nome ? user.nome.charAt(0).toUpperCase() : 'U';

  return (
    <nav className={`ld-nav${scrolled ? ' ld-nav--scrolled' : ''}`}>
      <div className="ld-nav-inner">
        <Link to="/" className="ld-logo" onClick={closeMenu}>
          <div className="ld-logo-box">
            <img src="/assets/icon_logo.png" alt="Logo DriveOn" style={{ width: '55%', height: '55%' }} />
          </div>
          <h1 className="ld-logo-text">DriveOn</h1>
        </Link>

        <div className="ld-nav-links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="ld-nav-link">
              {link.label}
            </a>
          ))}
        </div>

        <div className="ld-nav-actions">
          {user ? (
            <div className="ld-nav-user">
              <Link to={dashboardPath} className="ld-btn-text">
                Meu painel
              </Link>
              <button type="button" className="ld-btn-pill" onClick={logout}>
                Sair
              </button>
              <div className="ld-nav-avatar">{initial}</div>
            </div>
          ) : (
            <>
              <Link to="/login" className="ld-btn-text">
                Entrar
              </Link>
              <Link to="/signup" className="ld-btn-pill">
                Cadastrar
              </Link>
            </>
          )}
        </div>

        <button
          className={`ld-menu-btn${menuOpen ? ' is-open' : ''}`}
          aria-label="Alternar menu"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {menuOpen && (
        <div className="ld-mobile-menu">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="ld-nav-link" onClick={closeMenu}>
              {link.label}
            </a>
          ))}

          {user ? (
            <div className="ld-actions-row">
              <Link to={dashboardPath} className="ld-btn-text" onClick={closeMenu}>
                Meu painel
              </Link>
              <button
                type="button"
                className="ld-btn-pill"
                onClick={() => {
                  logout();
                  closeMenu();
                }}
              >
                Sair
              </button>
            </div>
          ) : (
            <div className="ld-actions-row">
              <Link to="/login" className="ld-btn-text" onClick={closeMenu}>
                Entrar
              </Link>
              <Link to="/signup" className="ld-btn-pill" onClick={closeMenu}>
                Cadastrar
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
