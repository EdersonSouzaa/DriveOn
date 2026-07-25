import { useState } from 'react';
import ClientSidebar from './ClientSidebar';
import '../styles/tela_cliente.css';

export default function ClientLayout({ active, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <header className="mobile-header">
        <div className="mobile-logo">
          <img src="/assets/icon_page.png" alt="DriveOn" />
          <span>DriveOn</span>
        </div>

        <button className="hamburger" type="button" onClick={() => setSidebarOpen((open) => !open)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      <div className="dashboard-layout">
        <ClientSidebar active={active} open={sidebarOpen} onNavigate={() => setSidebarOpen(false)} />
        <div className="main-content">{children}</div>
      </div>
    </>
  );
}
