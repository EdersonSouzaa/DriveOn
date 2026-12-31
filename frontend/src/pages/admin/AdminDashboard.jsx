import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import Welcome from '../../components/Welcome';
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
    <AdminLayout>
      <Welcome
        title="Bem-vindo ao Painel Administrativo"
        subtitle="Gerencie sua frota de veículos e usuários com eficiência"
        photo={{
          name: 'vehicles/electric/electric-hyundai-ioniq6-city',
          widths: [1000, 2000],
          ratio: 2.21,
        }}
        metrics={[
          { icon: 'car', label: 'Total de Carros', value: totalVeiculos },
          { icon: 'users', label: 'Total de Usuários', value: totalClientes },
          { icon: 'file', label: 'Relatórios Gerados', value: 8 },
        ]}
      />
    </AdminLayout>
  );
}
