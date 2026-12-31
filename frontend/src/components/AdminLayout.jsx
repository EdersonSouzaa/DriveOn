import AppShell from './AppShell';

const LINKS = [
  { label: 'Dashboard', icon: 'home', path: '/tela_admin' },
  { label: 'Gerenciar Carros', icon: 'car', path: '/tela_gerenciar_carros' },
  { label: 'Gerenciar Usuários', icon: 'users', path: '/tela_gerencia_clientes' },
  { label: 'Gerar Relatórios', icon: 'file', path: '/tela_gerar_relatorios' },
];

export default function AdminLayout({ children }) {
  return (
    <AppShell
      variant="admin"
      homePath="/tela_admin"
      links={LINKS}
      logoutLabel="Sair"
    >
      {children}
    </AppShell>
  );
}
