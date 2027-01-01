import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ClientLayout from '../components/ClientLayout';
import PageHead from '../components/PageHead';
import Alert from '../components/ui/Alert';
import CarPhoto from '../components/ui/CarPhoto';
import CarSpecs from '../components/ui/CarSpecs';
import Field from '../components/ui/Field';
import Icon from '../components/ui/Icon';
import Modal from '../components/ui/Modal';
import { useAuth } from '../context/AuthContext';
import { carsApi } from '../api/carsApi';
import { rentalsApi } from '../api/rentalsApi';

const currencyFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const formatCurrency = (value) => currencyFormatter.format(Number(value) || 0);

export default function Cars() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [cars, setCars] = useState([]);
  // A busca da página inicial chega pela URL: ?busca=&categoria=&ate=
  const [filters, setFilters] = useState(() => ({
    search: searchParams.get('busca') || '',
    categoria: searchParams.get('categoria') || '',
    combustivel: '',
    cambio: '',
    maxPrice: searchParams.get('ate') || '',
  }));

  const [detailsCar, setDetailsCar] = useState(null);
  const [reserveCar, setReserveCar] = useState(null);
  const [reserveStart, setReserveStart] = useState('');
  const [reserveEnd, setReserveEnd] = useState('');
  const [reserveError, setReserveError] = useState('');
  const [reserving, setReserving] = useState(false);
  const [popup, setPopup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    loadCars();
  }, []);

  async function loadCars() {
    try {
      const data = await carsApi.list();
      setCars(data.filter((car) => car.status === 'DISPONIVEL'));
      setLoadError('');
    } catch (error) {
      console.error('Erro ao buscar carros:', error);
      setLoadError(error.message);
    } finally {
      setLoading(false);
    }
  }

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const search = filters.search.toLowerCase();
      const matchesSearch =
        !search ||
        car.nome.toLowerCase().includes(search) ||
        car.categoria.toLowerCase().includes(search);

      const matchesCategoria = !filters.categoria || car.categoria === filters.categoria;
      const matchesCombustivel = !filters.combustivel || car.combustivel === filters.combustivel;
      const matchesCambio = !filters.cambio || car.cambio === filters.cambio;
      const matchesPrice = !filters.maxPrice || Number(car.precoDiaria) <= Number(filters.maxPrice);

      return matchesSearch && matchesCategoria && matchesCombustivel && matchesCambio && matchesPrice;
    });
  }, [cars, filters]);

  function updateFilter(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  function clearFilters() {
    setFilters({ search: '', categoria: '', combustivel: '', cambio: '', maxPrice: '' });
  }

  function openReserveModal(car) {
    setReserveCar(car);
    setReserveStart('');
    setReserveEnd('');
    setReserveError('');
  }

  async function handleReserveSubmit(e) {
    e.preventDefault();

    if (!reserveStart || !reserveEnd) {
      setReserveError('Selecione as datas.');
      return;
    }

    setReserving(true);
    try {
      await rentalsApi.create({
        userId: user.id,
        carId: reserveCar.id,
        retirada: reserveStart,
        devolucao: reserveEnd,
      });

      setReserveCar(null);
      setPopup({
        type: 'success',
        title: 'Reserva confirmada',
        text: 'Seu veículo foi reservado com sucesso. Desejamos uma ótima experiência!',
      });
      loadCars();

      setTimeout(() => navigate('/tela_historico'), 1200);
    } catch (error) {
      setReserveCar(null);
      setPopup({
        type: 'already-rented',
        title: 'Carro indisponível',
        text: error.message || 'Este veículo não está mais disponível para locação.',
      });
    } finally {
      setReserving(false);
    }
  }

  return (
    <ClientLayout>
      <PageHead
        title="Carros disponíveis para locação"
        subtitle="Escolha o veículo ideal e inicie sua próxima viagem com segurança, conforto e suporte 24h."
      >
        <p className="tally" aria-live="polite">
          Disponíveis agora <strong>{filteredCars.length}</strong> veículos
        </p>
      </PageHead>

      <div className="catalog">
        <section className="filters" aria-label="Filtros de busca">
          <Field
            label="Buscar modelo ou categoria"
            icon={<Icon name="search" />}
          >
            <input
              type="text"
              placeholder="Ex: SUV, Mini Cooper, luxo..."
              autoComplete="off"
              value={filters.search}
              onChange={(e) => updateFilter('search', e.target.value)}
            />
          </Field>

          <Field label="Categoria">
            <select value={filters.categoria} onChange={(e) => updateFilter('categoria', e.target.value)}>
              <option value="">Todas</option>
              <option value="SUV">SUV</option>
              <option value="Urbano">Urbano</option>
              <option value="Luxo">Luxo</option>
            </select>
          </Field>

          <Field label="Combustível">
            <select value={filters.combustivel} onChange={(e) => updateFilter('combustivel', e.target.value)}>
              <option value="">Todos</option>
              <option value="Gasolina">Gasolina</option>
              <option value="Híbrido">Híbrido</option>
            </select>
          </Field>

          <Field label="Câmbio">
            <select value={filters.cambio} onChange={(e) => updateFilter('cambio', e.target.value)}>
              <option value="">Todos</option>
              <option value="Automático">Automático</option>
              <option value="CVT">CVT</option>
            </select>
          </Field>

          <Field label="Valor até" suffix="/ dia">
            <input
              type="number"
              placeholder="Qualquer"
              min="50"
              step="10"
              value={filters.maxPrice}
              onChange={(e) => updateFilter('maxPrice', e.target.value)}
            />
          </Field>

          <button className="btn btn--line" type="button" onClick={clearFilters}>
            <Icon name="reset" />
            Limpar filtros
          </button>
        </section>

        <div className="catalog__list">
          {loadError && <Alert>{loadError}</Alert>}

          <section className="car-grid" aria-label="Catálogo DriveOn" aria-busy={loading}>
            {loading && [1, 2, 3].map((n) => <div className="skeleton car-grid__skeleton" key={n} />)}

            {filteredCars.map((car, index) => (
              <article className="car-card" key={car.id} data-reveal="up" style={{ '--i': index % 3 }}>
                <div className="car-card__photo">
                  <CarPhoto car={car} sizes="(min-width: 75rem) 34rem, (min-width: 48rem) 46vw, 92vw" />
                  {car.destaque && <span className="tag">{car.destaque}</span>}
                </div>

                <div className="car-card__body">
                  <h2>{car.nome}</h2>
                  <p className="price">
                    <strong>{formatCurrency(car.precoDiaria)}</strong> / dia
                  </p>
                  <CarSpecs car={car} />

                  <div className="car-card__actions">
                    <button className="btn btn--primary" type="button" onClick={() => openReserveModal(car)}>
                      Reservar
                    </button>
                    <button className="btn btn--line" type="button" onClick={() => setDetailsCar(car)}>
                      Ver detalhes
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>

          {!loading && !loadError && !filteredCars.length && (
            <div className="empty">
              <h2>Nenhum carro encontrado</h2>
              <p>
                Ajuste os filtros ou veja todos os veículos disponíveis para encontrar o modelo perfeito
                para você.
              </p>
              <button type="button" className="btn btn--primary" onClick={clearFilters}>
                Ver todos os carros
              </button>
            </div>
          )}
        </div>
      </div>

      {detailsCar && (
        <Modal
          kicker="Detalhes do veículo"
          title={detailsCar.nome}
          variant="photo"
          media={<CarPhoto car={detailsCar} alt="" sizes="(min-width: 60rem) 56rem, 100vw" />}
          onClose={() => setDetailsCar(null)}
        >
          <p>{detailsCar.descricao}</p>
          <dl className="details">
            <div>
              <dt>Categoria</dt>
              <dd>{detailsCar.categoria}</dd>
            </div>
            <div>
              <dt>Combustível</dt>
              <dd>{detailsCar.combustivel}</dd>
            </div>
            <div>
              <dt>Câmbio</dt>
              <dd>{detailsCar.cambio}</dd>
            </div>
            <div>
              <dt>Lugares</dt>
              <dd>{detailsCar.lugares}</dd>
            </div>
          </dl>
          <div className="modal__buy">
            <p className="price">
              <strong>{formatCurrency(detailsCar.precoDiaria)}</strong> / dia
            </p>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                setDetailsCar(null);
                openReserveModal(detailsCar);
              }}
            >
              Reservar
            </button>
          </div>
        </Modal>
      )}

      {reserveCar && (
        <Modal
          kicker="Reservar veículo"
          title={reserveCar.nome}
          media={<CarPhoto car={reserveCar} alt="" sizes="(min-width: 40rem) 34rem, 100vw" />}
          onClose={() => setReserveCar(null)}
        >
          <form className="form" onSubmit={handleReserveSubmit}>
            {reserveError && <Alert>{reserveError}</Alert>}

            <div className="form-grid form-grid--2">
              <Field label="Nome completo" className="form-grid__full">
                <input type="text" required placeholder="Digite seu nome" defaultValue={user.nome} />
              </Field>
              <Field label="Retirada">
                <input
                  type="date"
                  required
                  value={reserveStart}
                  onChange={(e) => setReserveStart(e.target.value)}
                />
              </Field>
              <Field label="Devolução">
                <input
                  type="date"
                  required
                  value={reserveEnd}
                  onChange={(e) => setReserveEnd(e.target.value)}
                />
              </Field>
            </div>

            <button type="submit" className="btn btn--primary btn--block" disabled={reserving}>
              <Icon name="car" />
              Confirmar reserva
            </button>
          </form>
        </Modal>
      )}

      {popup && (
        <Modal title={popup.title} onClose={() => setPopup(null)}>
          <Alert type={popup.type === 'success' ? 'success' : 'error'}>{popup.text}</Alert>
          <button type="button" className="btn btn--line btn--block" onClick={() => setPopup(null)}>
            OK
          </button>
        </Modal>
      )}
    </ClientLayout>
  );
}
