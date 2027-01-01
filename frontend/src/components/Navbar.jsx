import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Brand from './ui/Brand';
import Icon from './ui/Icon';

const NAV_LINKS = [
  { href: '#frota', label: 'Frota' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#depoimentos', label: 'Depoimentos' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    let last = window.scrollY;

    function onScroll() {
      // Ignora o efeito elástico do celular no topo e no fim da página
      const end = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, end));
      setScrolled(y > 40);

      if (y <= 80) setHidden(false);
      else if (Math.abs(y - last) < 8) return;
      else setHidden(y > last);
      last = y;
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  const dashboardPath = user?.tipoUsuario === 'ADMINISTRADOR' ? '/tela_admin' : '/tela_usuario';
  const initial = user?.nome ? user.nome.charAt(0).toUpperCase() : 'U';

  return (
    <header className={`nav on-dark${scrolled ? ' nav--solid' : ''}${hidden ? ' nav--hidden' : ''}${menuOpen ? ' is-open' : ''}`}>
      <div className="wrap nav__inner">
        <Link to="/" className="nav__brand" onClick={closeMenu}>
          <Brand />
        </Link>

        <button
          type="button"
          className="icon-btn nav__toggle"
          aria-label="Alternar menu"
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
        </button>

        <div className="nav__menu" id="nav-menu">
          <nav aria-label="Menu principal" className="nav__links">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="nav__link" onClick={closeMenu}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            {user ? (
              <>
                <Link to={dashboardPath} className="nav__link nav__link--strong" onClick={closeMenu}>
                  Meu painel
                </Link>
                <button
                  type="button"
                  className="btn btn--primary nav__cta"
                  onClick={() => {
                    logout();
                    closeMenu();
                  }}
                >
                  Sair
                </button>
                <span className="avatar nav__avatar" aria-hidden="true">
                  {initial}
                </span>
              </>
            ) : (
              <>
                <Link to="/login" className="nav__link nav__link--strong" onClick={closeMenu}>
                  Entrar
                </Link>
                <Link to="/signup" className="btn btn--primary nav__cta" onClick={closeMenu}>
                  Cadastrar
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
