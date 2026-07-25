import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ClientLayout from '../components/ClientLayout';
import { useAuth } from '../context/AuthContext';
import { rentalsApi } from '../api/rentalsApi';
import { carsApi } from '../api/carsApi';

const currencyFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export default function UserDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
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
    <ClientLayout active="inicio">
      <div className="header-saudacao">
        <h2 className="title-header">Olá, {user.nome}</h2>
        <p className="subtitle-header">Bem vindo ao sistema de locação de veículos</p>
      </div>

      <div className="cards-metricas-grid">
        <div className="card-metrica">
          <span className="icon-metrica icon-laranja">
            <img src="/assets/calendar.png" alt="calendario" width="30" height="30" />
          </span>
          <div className="info-metrica">
            <p className="metrica-titulo">Locações Ativas</p>
            <p className="metrica-valor">{locacoesAtivas}</p>
          </div>
        </div>

        <div className="card-metrica">
          <span className="icon-metrica2 icon-azul">
            <img src="/assets/car2.png" alt="carros" width="35" height="35" />
          </span>
          <div className="info-metrica">
            <p className="metrica-titulo">Carros Disponíveis</p>
            <p className="metrica-valor">{carrosDisponiveis}</p>
          </div>
        </div>

        <div className="card-metrica">
          <span className="icon-metrica3 icon-verde">
            <img src="/assets/dollar.png" alt="total gasto" width="30" height="30" />
          </span>
          <div className="info-metrica">
            <p className="metrica-titulo">Total Gasto</p>
            <p className="metrica-valor">{currencyFormatter.format(totalGasto)}</p>
          </div>
        </div>
      </div>

      <div className="cards-acao-grid">
        <button
          type="button"
          className="card-metrica"
          onClick={() => navigate('/tela_carros')}
          style={{ cursor: 'pointer', textAlign: 'left' }}
        >
          <span className="icon-metrica4 icon-azul-escuro">
            <img src="/assets/car3.png" alt="ver carros" width="35" height="35" />
          </span>
          <div className="info-metrica2">
            <p className="metrica-titulo2">Ver Carros</p>
            <p className="metrica-valor2">confira nossos veículos Disponíveis</p>
          </div>
        </button>

        <button
          type="button"
          className="card-metrica"
          onClick={() => navigate('/tela_calculadora')}
          style={{ cursor: 'pointer', textAlign: 'left' }}
        >
          <span className="icon-metrica5 icon-roxa">
            <img src="/assets/calculator2.png" alt="calculadora" width="30" height="30" />
          </span>
          <div className="info-metrica">
            <p className="metrica-titulo">Calculadora</p>
            <p className="metrica-valor">estime o valor da sua locação</p>
          </div>
        </button>

        <button
          type="button"
          className="card-metrica"
          onClick={() => navigate('/tela_duvidas')}
          style={{ cursor: 'pointer', textAlign: 'left' }}
        >
          <span className="icon-metrica6 icon-cinza">
            <img src="/assets/question.png" alt="duvidas" width="35" height="35" />
          </span>
          <div className="info-metrica">
            <p className="metrica-titulo">Dúvidas?</p>
            <p className="metrica-valor">consulte nossas perguntas frequentes</p>
          </div>
        </button>
      </div>
    </ClientLayout>
  );
}
