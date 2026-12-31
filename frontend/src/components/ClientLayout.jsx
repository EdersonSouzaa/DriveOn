import AppShell from './AppShell';

const LINKS = [
  { label: 'Início', icon: 'home', path: '/tela_usuario' },
  { label: 'Carros', icon: 'car', path: '/tela_carros' },
  { label: 'Histórico', icon: 'history', path: '/tela_historico' },
  { label: 'Calculadora', icon: 'calculator', path: '/tela_calculadora' },
  { label: 'Perfil', icon: 'user', path: '/tela_perfil_cliente' },
  { label: 'Dúvidas', icon: 'help', path: '/tela_duvidas' },
];

export default function ClientLayout({ children }) {
  return (
    <AppShell
      variant="client"
      homePath="/tela_usuario"
      links={LINKS}
      logoutLabel="Deslogar"
    >
      {children}
    </AppShell>
  );
}
