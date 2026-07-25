import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LINKS = [
  { key: 'inicio', label: 'Início', icon: 'icon_home.png', path: '/tela_usuario', btnClass: 'botao_inicios', iconClass: 'icone_botao', textClass: 'text_inicio' },
  { key: 'carros', label: 'Carros', icon: 'icone_cars.png', path: '/tela_carros', btnClass: 'botao_inicio2', iconClass: 'icone_botao2', textClass: 'text_inicio2' },
  { key: 'historico', label: 'Histórico', icon: 'icone_historico.png', path: '/tela_historico', btnClass: 'botao_inicio3', iconClass: 'icone_botao3', textClass: 'text_inicio3' },
  { key: 'calculadora', label: 'Calculadora', icon: 'icone_calculator.png', path: '/tela_calculadora', btnClass: 'botao_inicio4', iconClass: 'icone_botao4', textClass: 'text_inicio4' },
  { key: 'perfil', label: 'Perfil', icon: 'icone_profile.png', path: '/tela_perfil_cliente', btnClass: 'botao_inicio5', iconClass: 'icone_botao5', textClass: 'text_inicio5' },
  { key: 'duvidas', label: 'Dúvidas', icon: 'icone_duvidas.png', path: '/tela_duvidas', btnClass: 'botao_inicio6', iconClass: 'icone_botao6', textClass: 'text_inicio6' },
];

export default function ClientSidebar({ active, open, onNavigate }) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  function goTo(path) {
    navigate(path);
    onNavigate?.();
  }

  return (
    <aside className={`sidebar_cliente${open ? ' open' : ''}`} aria-label="Menu lateral">
      <div className="logo-group">
        <div className="container_img">
          <img src="/assets/icon_page.png" alt="Logo DriveOn" />
        </div>
        <p className="text_logo">DriveOn</p>
      </div>

      {LINKS.map((link) => (
        <button
          key={link.key}
          type="button"
          className={`${link.btnClass}${active === link.key ? ' active' : ''}`}
          onClick={() => goTo(link.path)}
        >
          <img src={`/assets/${link.icon}`} alt="" className={link.iconClass} />
          <p className={link.textClass}>{link.label}</p>
        </button>
      ))}

      <button
        className="botao_deslogar"
        type="button"
        onClick={() => {
          handleLogout();
          onNavigate?.();
        }}
      >
        Deslogar
      </button>
    </aside>
  );
}
