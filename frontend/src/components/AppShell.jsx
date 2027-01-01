import { useEffect, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useHideOnScroll, useReveal } from '../lib/motion';
import Brand from './ui/Brand';
import Icon from './ui/Icon';

// Estrutura comum das áreas logadas.
// "client": barra clara no topo. "admin": trilho lateral escuro. Abaixo de 1100px, menu recolhível.
export default function AppShell({ variant, homePath, links, logoutLabel, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const main = useRef(null);
  const hidden = useHideOnScroll();
  useReveal(main);
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className={`shell shell--${variant}`}>
      <header className={`shell__bar${variant === 'client' ? ' on-dark' : ''}${hidden ? ' shell__bar--hidden' : ''}${menuOpen ? ' is-open' : ''}`}>
        <NavLink to={homePath} className="shell__brand" onClick={() => setMenuOpen(false)}>
          <Brand />
        </NavLink>

        <button
          type="button"
          className="icon-btn shell__toggle"
          aria-label="Alternar menu"
          aria-expanded={menuOpen}
          aria-controls="shell-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
        </button>

        <div className="shell__menu" id="shell-menu">
          <nav aria-label="Menu principal">
            <ul className="shell__links">
              {links.map((link) => (
                <li key={link.path}>
                  <NavLink to={link.path} className="shell__link" onClick={() => setMenuOpen(false)}>
                    <Icon name={link.icon} />
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <button type="button" className="shell__link shell__logout" onClick={handleLogout}>
            <Icon name="logout" />
            {logoutLabel}
          </button>
        </div>
      </header>

      <main className="shell__main" ref={main}>{children}</main>
    </div>
  );
}
