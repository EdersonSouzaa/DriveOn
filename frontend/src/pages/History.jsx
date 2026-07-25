import { useEffect, useState } from 'react';
import ClientLayout from '../components/ClientLayout';
import { useAuth } from '../context/AuthContext';
import { rentalsApi } from '../api/rentalsApi';
import '../styles/tela_historico.css';

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('pt-BR');
}

export default function History() {
  const { user } = useAuth();
  const [rentals, setRentals] = useState([]);
  const [rentalToCancel, setRentalToCancel] = useState(null);

  useEffect(() => {
    loadRentals();
  }, []);

  async function loadRentals() {
    try {
      const data = await rentalsApi.listMine(user.id);
      setRentals(data.filter((rental) => rental.status === 'ATIVA'));
    } catch (error) {
      console.error('Erro ao buscar histórico:', error);
    }
  }

  async function confirmCancel() {
    try {
      await rentalsApi.cancel(rentalToCancel.id);
      setRentalToCancel(null);
      loadRentals();
    } catch (error) {
      console.error('Erro ao cancelar locação:', error);
    }
  }

  return (
    <ClientLayout active="historico">
      <header className="page-header">
        <div className="page-header__texts">
          <h1>Histórico de carros alugados</h1>
          <p className="subtitle">Gerencie o seu histórico de veiculos alugados de forma fácil e rápida.</p>
        </div>
      </header>

      <section className="container-cards">
        {rentals.map((rental) => (
          <article className="car-card" key={rental.id}>
            <div className="car-card__image">
              <img src={rental.car.imagem} alt={rental.car.nome} />
            </div>

            <div className="car-card__content">
              <h3 className="car-card__title">{rental.car.nome}</h3>

              <p className="car-card__dates">
                <strong>Retirada:</strong> {formatDate(rental.retirada)} <br />
                <strong>Devolução:</strong> {formatDate(rental.devolucao)}
              </p>

              <ul className="car-card__info">
                <li>
                  <i className="fa-solid fa-user"></i> {rental.car.lugares}
                </li>
                <li>
                  <i className="fa-solid fa-gas-pump"></i> {rental.car.combustivel}
                </li>
                <li>
                  <i className="fa-solid fa-car"></i> {rental.car.categoria}
                </li>
              </ul>

              <div className="car-card__footer">
                <button className="btn-primary1" type="button" onClick={() => setRentalToCancel(rental)}>
                  Cancelar
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {!rentals.length && (
        <div className="empty-state-history">
          <h3>Seu histórico está vazio</h3>
          <p>Realize algumas locações para que seus carros apareçam aqui.</p>
        </div>
      )}

      <div className={`modal-cancel${rentalToCancel ? ' active' : ''}`}>
        <div className="modal-cancel__content">
          <h2>Cancelar reserva</h2>
          <p>
            Tem certeza que deseja cancelar a reserva do carro{' '}
            <strong>{rentalToCancel?.car.nome}</strong>?
          </p>

          <div className="modal-cancel__actions">
            <button className="btn-secondary" onClick={() => setRentalToCancel(null)}>
              Não
            </button>
            <button className="btn-danger" onClick={confirmCancel}>
              Sim, cancelar
            </button>
          </div>
        </div>
      </div>
    </ClientLayout>
  );
}
