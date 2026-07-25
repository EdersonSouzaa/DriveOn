import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { usersApi } from '../../api/usersApi';
import { carsApi } from '../../api/carsApi';

export default function AdminDashboard() {
  const [totalVeiculos, setTotalVeiculos] = useState(0);
  const [totalClientes, setTotalClientes] = useState(0);

  useEffect(() => {
    loadDados();
    const interval = setInterval(loadDados, 10000);
    return () => clearInterval(interval);
  }, []);

  async function loadDados() {
    try {
      const [clientes, cars] = await Promise.all([usersApi.listClients(), carsApi.list()]);
      setTotalClientes(clientes.length);
      setTotalVeiculos(cars.length);
    } catch (error) {
      console.error('Erro ao buscar dados do dashboard:', error);
    }
  }

  return (
    <AdminLayout active="dashboard">
      <div className="header-saudacao">
        <h1 className="title-header">Bem-vindo ao Painel Administrativo</h1>
        <p className="subtitle-header">Gerencie sua frota de veículos e usuários com eficiência</p>
      </div>

      <div className="cards-metricas-grid">
        <div className="card-metrica">
          <div className="icon-metrica icon-azul-escuro">
            <img src="/assets/icone_cars.png" alt="Carros" style={{ width: 30, height: 30 }} />
          </div>
          <div className="info-metrica">
            <div className="metrica-titulo">Total de Carros</div>
            <div className="metrica-valor">{totalVeiculos}</div>
          </div>
        </div>

        <div className="card-metrica">
          <div className="icon-metrica3 icon-laranja">
            <img src="/assets/icone_profile.png" alt="Usuários" style={{ width: 30, height: 30 }} />
          </div>
          <div className="info-metrica">
            <div className="metrica-titulo">Total de Usuários</div>
            <div className="metrica-valor">{totalClientes}</div>
          </div>
        </div>

        <div className="card-metrica">
          <div className="icon-metrica5 icon-azul">
            <img src="/assets/calendar.png" alt="Relatórios" style={{ width: 30, height: 30 }} />
          </div>
          <div className="info-metrica">
            <div className="metrica-titulo">Relatórios Gerados</div>
            <div className="metrica-valor">8</div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
