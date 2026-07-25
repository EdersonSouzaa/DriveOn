import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LINKS = [
  { key: 'dashboard', label: 'Dashboard', icon: 'icon_home.png', path: '/tela_admin', btnClass: 'botao_inicios', iconClass: 'icone_botao', textClass: 'text_inicio' },
  { key: 'carros', label: 'Gerenciar Carros', icon: 'icone_cars.png', path: '/tela_gerenciar_carros', btnClass: 'botao_inicio2', iconClass: 'icone_botao2', textClass: 'text_inicio2' },
  { key: 'clientes', label: 'Gerenciar Usuários', icon: 'icone_profile.png', path: '/tela_gerencia_clientes', btnClass: 'botao_inicio3', iconClass: 'icone_botao3', textClass: 'text_inicio3' },
  { key: 'relatorios', label: 'Gerar Relatórios', icon: 'icone_historico.png', path: '/tela_gerar_relatorios', btnClass: 'botao_inicio5', iconClass: 'icone_botao5', textClass: 'text_inicio5' },
];

export default function AdminSidebar({ active }) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <aside className="sidebar_admin">
      <div className="logo-group">
        <div className="container_img">
          <img src="/assets/icon_logo.png" alt="DriveOn Logo" />
        </div>
        <div className="text_logo">DriveOn</div>
      </div>

      {LINKS.map((link) => (
        <button
          key={link.key}
          type="button"
          className={`${link.btnClass}${active === link.key ? ' active' : ''}`}
          onClick={() => navigate(link.path)}
        >
          <img src={`/assets/${link.icon}`} alt={link.label} className={link.iconClass} />
          <span className={link.textClass}>{link.label}</span>
        </button>
      ))}

      <button className="botao_deslogar" type="button" onClick={handleLogout}>
        Sair
      </button>
    </aside>
  );
}
