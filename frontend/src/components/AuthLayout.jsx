import { Link } from 'react-router-dom';
import Brand from './ui/Brand';
import Icon from './ui/Icon';
import Photo from './ui/Photo';

// Painel em "D" encostado à esquerda; a fotografia ocupa o restante da tela.
export default function AuthLayout({ photo, wide = false, back = true, children }) {
  return (
    <main className={`auth${wide ? ' auth--wide' : ''}`}>
      <div className="auth__photo">
        <Photo {...photo} eager sizes="(min-width: 60rem) 62vw, 100vw" />
      </div>

      <div className="auth__panel">
        <div className="auth__top">
          <Link to="/home">
            <Brand />
          </Link>
          {back && (
            <Link to="/home" className="link link--back">
              <Icon name="arrow-left" size={18} />
              Voltar para o início
            </Link>
          )}
        </div>
        <div className="auth__content">{children}</div>
      </div>
    </main>
  );
}
