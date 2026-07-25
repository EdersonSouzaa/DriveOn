import AdminSidebar from './AdminSidebar';
import '../styles/tela_admin.css';

export default function AdminLayout({ active, children }) {
  return (
    <div className="dashboard-layout">
      <AdminSidebar active={active} />
      <div className="main-content">{children}</div>
    </div>
  );
}
