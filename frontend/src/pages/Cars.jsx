import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ClientLayout from '../components/ClientLayout';
import { useAuth } from '../context/AuthContext';
import { carsApi } from '../api/carsApi';
import { rentalsApi } from '../api/rentalsApi';
import '../styles/tela_carros.css';

const badgeMap = {
  Popular: 'badge-popular',
  Luxo: 'badge-oferta',
  Offroad: 'badge-offroad',
  Urbano: 'badge-urbano',
  Exotico: 'badge-exotico',
  Premium: 'badge-premium',
};

const currencyFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const formatCurrency = (value) => currencyFormatter.format(Number(value) || 0);

export default function Cars() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [cars, setCars] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    categoria: '',
    combustivel: '',
    cambio: '',
    maxPrice: '',
  });

  const [detailsCar, setDetailsCar] = useState(null);
  const [reserveCar, setReserveCar] = useState(null);
  const [reserveStart, setReserveStart] = useState('');
  const [reserveEnd, setReserveEnd] = useState('');
  const [popup, setPopup] = useState(null);

  useEffect(() => {
    loadCars();
  }, []);

  async function loadCars() {
    try {
      const data = await carsApi.list();
      setCars(data.filter((car) => car.status === 'DISPONIVEL'));
    } catch (error) {
      console.error('Erro ao buscar carros:', error);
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
  }

  async function handleReserveSubmit(e) {
    e.preventDefault();

    if (!reserveStart || !reserveEnd) {
      alert('Selecione as datas.');
      return;
    }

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
    }
  }

  return (
    <ClientLayout active="carros">
      <header className="page-header">
        <div className="page-header__texts">
          <p className="eyebrow">Catálogo DriveOn</p>
          <h1>Carros disponíveis para locação</h1>
          <p className="subtitle">
            Escolha o veículo ideal e inicie sua próxima viagem com segurança, conforto e suporte 24h.
          </p>
        </div>

        <div className="status-chip" aria-live="polite">
          <p className="status-chip__label">Disponíveis agora</p>
          <p className="status-chip__value">
            <span>{filteredCars.length}</span> veículos
          </p>
        </div>
      </header>

      <section className="filters-panel" aria-label="Filtros de busca">
        <div className="input-group input-group--search">
          <label htmlFor="filter-search">Buscar modelo ou categoria</label>
          <div className="input-wrapper">
            <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
            <input
              type="text"
              id="filter-search"
              placeholder="Ex: SUV, Mini Cooper, luxo..."
              autoComplete="off"
              value={filters.search}
              onChange={(e) => updateFilter('search', e.target.value)}
            />
          </div>
        </div>

        <div className="input-group">
          <label htmlFor="filter-category">Categoria</label>
          <select
            id="filter-category"
            value={filters.categoria}
            onChange={(e) => updateFilter('categoria', e.target.value)}
          >
            <option value="">Todas</option>
            <option value="SUV">SUV</option>
            <option value="Urbano">Urbano</option>
            <option value="Luxo">Luxo</option>
          </select>
        </div>

        <div className="input-group">
          <label htmlFor="filter-fuel">Combustível</label>
          <select
            id="filter-fuel"
            value={filters.combustivel}
            onChange={(e) => updateFilter('combustivel', e.target.value)}
          >
            <option value="">Todos</option>
            <option value="Gasolina">Gasolina</option>
            <option value="Híbrido">Híbrido</option>
          </select>
        </div>

        <div className="input-group">
          <label htmlFor="filter-transmission">Câmbio</label>
          <select
            id="filter-transmission"
            value={filters.cambio}
            onChange={(e) => updateFilter('cambio', e.target.value)}
          >
            <option value="">Todos</option>
            <option value="Automático">Automático</option>
            <option value="CVT">CVT</option>
          </select>
        </div>

        <div className="input-group">
          <label htmlFor="filter-price">Valor até</label>
          <div className="input-wrapper input-wrapper--suffix">
            <input
              type="number"
              id="filter-price"
              placeholder="Qualquer"
              min="50"
              step="10"
              value={filters.maxPrice}
              onChange={(e) => updateFilter('maxPrice', e.target.value)}
            />
            <span className="input-suffix">/ dia</span>
          </div>
        </div>

        <button className="btn-reset" type="button" onClick={clearFilters}>
          <i className="fa-solid fa-rotate-left" aria-hidden="true"></i>
          Limpar filtros
        </button>
      </section>

      <section className="cards-grid" aria-live="polite">
        {filteredCars.map((car) => (
          <article className="car-card" key={car.id}>
            <div className="car-card__image">
              <img src={car.imagem} alt={car.nome} />
              <span className={`badge ${badgeMap[car.destaque] || ''}`}>{car.destaque}</span>
            </div>

            <div className="car-card__content">
              <h3 className="car-card__title">{car.nome}</h3>

              <ul className="car-card__info">
                <li>
                  <i className="fa-solid fa-user"></i> {car.lugares}
                </li>
                <li>
                  <i className="fa-solid fa-gas-pump"></i> {car.combustivel}
                </li>
                <li>
                  <i className="fa-solid fa-car"></i> {car.categoria}
                </li>
              </ul>

              <div className="car-card__price">
                <strong>{formatCurrency(car.precoDiaria)}</strong>
                <span>/ dia</span>
              </div>

              <div className="car-card__actions">
                <button className="btn-link" type="button" onClick={() => setDetailsCar(car)}>
                  Ver detalhes
                </button>
                <button className="btn-primary" type="button" onClick={() => openReserveModal(car)}>
                  Reservar
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {!filteredCars.length && (
        <div className="empty-state">
          <img src="/assets/question.png" alt="" />
          <h3>Nenhum carro encontrado</h3>
          <p>
            Ajuste os filtros ou veja todos os veículos disponíveis para encontrar o modelo perfeito
            para você.
          </p>
          <button type="button" className="btn-primary" onClick={clearFilters}>
            Ver todos os carros
          </button>
        </div>
      )}

      {detailsCar && (
        <section className="modal modal--open" role="dialog" aria-modal="true">
          <div className="modal__dialog">
            <button className="modal__close" onClick={() => setDetailsCar(null)}>
              &times;
            </button>
            <div className="modal__body">
              <p className="eyebrow">Detalhes do veículo</p>
              <h2>{detailsCar.nome}</h2>
              <p className="modal__description">{detailsCar.descricao}</p>
              <ul className="details-list">
                <li>
                  <span>Categoria</span>
                  <strong>{detailsCar.categoria}</strong>
                </li>
                <li>
                  <span>Combustível</span>
                  <strong>{detailsCar.combustivel}</strong>
                </li>
                <li>
                  <span>Câmbio</span>
                  <strong>{detailsCar.cambio}</strong>
                </li>
                <li>
                  <span>Lugares</span>
                  <strong>{detailsCar.lugares}</strong>
                </li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {reserveCar && (
        <section className="modal modal--open" role="dialog" aria-modal="true">
          <div className="modal__dialog">
            <button className="modal__close" onClick={() => setReserveCar(null)}>
              &times;
            </button>
            <div className="modal__body">
              <p className="eyebrow">Reservar veículo</p>
              <h2>{reserveCar.nome}</h2>
              <form className="modal-form" onSubmit={handleReserveSubmit}>
                <label className="modal-form__field">
                  Nome completo
                  <input type="text" required placeholder="Digite seu nome" defaultValue={user.nome} />
                </label>
                <div className="modal-form__grid">
                  <label className="modal-form__field">
                    Retirada
                    <input
                      type="date"
                      required
                      value={reserveStart}
                      onChange={(e) => setReserveStart(e.target.value)}
                    />
                  </label>
                  <label className="modal-form__field">
                    Devolução
                    <input
                      type="date"
                      required
                      value={reserveEnd}
                      onChange={(e) => setReserveEnd(e.target.value)}
                    />
                  </label>
                </div>
                <button type="submit">
                  <i className="fa-solid fa-car-side" aria-hidden="true"></i>
                  Confirmar reserva
                </button>
              </form>
            </div>
          </div>
        </section>
      )}

      {popup && (
        <div className="rent-popup active">
          <div className="rent-popup__card">
            <div className="rent-popup__icon">🚗</div>
            <h3>{popup.title}</h3>
            <p>{popup.text}</p>
            <button onClick={() => setPopup(null)}>OK</button>
          </div>
        </div>
      )}
    </ClientLayout>
  );
}
