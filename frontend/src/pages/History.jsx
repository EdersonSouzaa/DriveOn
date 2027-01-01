import { useEffect, useState } from 'react';
import ClientLayout from '../components/ClientLayout';
import PageHead from '../components/PageHead';
import Alert from '../components/ui/Alert';
import CarPhoto from '../components/ui/CarPhoto';
import CarSpecs from '../components/ui/CarSpecs';
import Modal from '../components/ui/Modal';
import { useAuth } from '../context/AuthContext';
import { rentalsApi } from '../api/rentalsApi';

// As datas chegam como meia-noite UTC; sem o fuso fixo, o Brasil exibiria o dia anterior.
function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('pt-BR', { timeZone: 'UTC' });
}

export default function History() {
  const { user } = useAuth();
  const [rentals, setRentals] = useState([]);
  const [rentalToCancel, setRentalToCancel] = useState(null);
  const [cancelError, setCancelError] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    loadRentals();
  }, []);

  async function loadRentals() {
    try {
      const data = await rentalsApi.listMine(user.id);
      setRentals(data.filter((rental) => rental.status === 'ATIVA'));
      setLoadError('');
    } catch (error) {
      console.error('Erro ao buscar histórico:', error);
      setLoadError(error.message);
    } finally {
      setLoading(false);
    }
  }

  function openCancel(rental) {
    setCancelError('');
    setRentalToCancel(rental);
  }

  async function confirmCancel() {
    try {
      await rentalsApi.cancel(rentalToCancel.id);
      setRentalToCancel(null);
      loadRentals();
    } catch (error) {
      console.error('Erro ao cancelar locação:', error);
      setCancelError(error.message);
    }
  }

  return (
    <ClientLayout>
      <PageHead
        title="Histórico de carros alugados"
        subtitle="Gerencie o seu histórico de veiculos alugados de forma fácil e rápida."
      />

      {loadError && <Alert>{loadError}</Alert>}

      <section className="rentals" aria-busy={loading}>
        {loading && <div className="skeleton rentals__skeleton" />}

        {rentals.map((rental, index) => (
          <article className="rental" key={rental.id} data-reveal="up" style={{ '--i': index % 3 }}>
            <CarPhoto car={rental.car} sizes="(min-width: 60rem) 26rem, 100vw" />

            <div className="rental__body">
              <h2>{rental.car.nome}</h2>
              <CarSpecs car={rental.car} />

              <dl className="trip">
                <div>
                  <dt>Retirada:</dt>
                  <dd>{formatDate(rental.retirada)}</dd>
                </div>
                <div>
                  <dt>Devolução:</dt>
                  <dd>{formatDate(rental.devolucao)}</dd>
                </div>
              </dl>
            </div>

            <button className="btn btn--line" type="button" onClick={() => openCancel(rental)}>
              Cancelar
            </button>
          </article>
        ))}
      </section>

      {!loading && !loadError && !rentals.length && (
        <div className="empty">
          <h2>Seu histórico está vazio</h2>
          <p>Realize algumas locações para que seus carros apareçam aqui.</p>
        </div>
      )}

      {rentalToCancel && (
        <Modal title="Cancelar reserva" onClose={() => setRentalToCancel(null)}>
          {cancelError && <Alert>{cancelError}</Alert>}
          <p>
            Tem certeza que deseja cancelar a reserva do carro <strong>{rentalToCancel.car.nome}</strong>?
          </p>
          <div className="form-actions">
            <button type="button" className="btn btn--line" onClick={() => setRentalToCancel(null)}>
              Não
            </button>
            <button type="button" className="btn btn--danger" onClick={confirmCancel}>
              Sim, cancelar
            </button>
          </div>
        </Modal>
      )}
    </ClientLayout>
  );
}
