import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ClientLayout from '../components/ClientLayout';
import Welcome from '../components/Welcome';
import Icon from '../components/ui/Icon';
import Photo from '../components/ui/Photo';
import { useAuth } from '../context/AuthContext';
import { rentalsApi } from '../api/rentalsApi';
import { carsApi } from '../api/carsApi';

const currencyFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export default function UserDashboard() {
  const { user } = useAuth();
  const [locacoesAtivas, setLocacoesAtivas] = useState(0);
  const [carrosDisponiveis, setCarrosDisponiveis] = useState(0);
  const [totalGasto, setTotalGasto] = useState(0);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [rentals, cars] = await Promise.all([
          rentalsApi.listMine(user.id),
          carsApi.list(),
        ]);

        const ativas = rentals.filter((r) => r.status === 'ATIVA');
        setLocacoesAtivas(ativas.length);
        setTotalGasto(ativas.reduce((sum, r) => sum + Number(r.valorTotal), 0));
        setCarrosDisponiveis(cars.filter((c) => c.status === 'DISPONIVEL').length);
      } catch (error) {
        console.error('Erro ao carregar dashboard:', error);
      }
    }

    loadDashboard();
  }, [user.id]);

  return (
    <ClientLayout>
      <Welcome
        title={`Olá, ${user.nome}`}
        subtitle="Bem vindo ao sistema de locação de veículos"
        photo={{ name: 'vehicles/luxury/coupe-aston-martin', widths: [640, 1280], ratio: 1.778 }}
        metrics={[
          { icon: 'calendar', label: 'Locações Ativas', value: locacoesAtivas },
          { icon: 'car', label: 'Carros Disponíveis', value: carrosDisponiveis },
          { icon: 'wallet', label: 'Total Gasto', value: currencyFormatter.format(totalGasto) },
        ]}
      />

      <div className="shortcuts">
        <Link to="/tela_carros" className="shortcut shortcut--photo on-dark" data-reveal="photo">
          <Photo
            name="vehicles/suv/suv-audi-q8-city"
            widths={[800, 1600]}
            ratio={1.616}
            sizes="(min-width: 64rem) 52rem, 100vw"
          />
          <span className="shortcut__text">
            <strong>Ver Carros</strong>
            <span>confira nossos veículos Disponíveis</span>
          </span>
          <Icon name="arrow-right" size={28} />
        </Link>

        <Link to="/tela_calculadora" className="shortcut" data-reveal="up" style={{ '--i': 2 }}>
          <Icon name="calculator" size={28} />
          <span className="shortcut__text">
            <strong>Calculadora</strong>
            <span>estime o valor da sua locação</span>
          </span>
          <Icon name="arrow-right" />
        </Link>

        <Link to="/tela_duvidas" className="shortcut" data-reveal="up" style={{ '--i': 4 }}>
          <Icon name="help" size={28} />
          <span className="shortcut__text">
            <strong>Dúvidas?</strong>
            <span>consulte nossas perguntas frequentes</span>
          </span>
          <Icon name="arrow-right" />
        </Link>
      </div>
    </ClientLayout>
  );
}
