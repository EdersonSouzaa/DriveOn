import { useEffect, useMemo, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { carsApi } from '../../api/carsApi';
import '../../styles/tela_gerenciar_carros.css';

const STATUS_CLASS = {
  DISPONIVEL: 'status-available',
  ALUGADO: 'status-rented',
  MANUTENCAO: 'status-maintenance',
  INATIVO: 'status-inactive',
};

const STATUS_LABEL = {
  DISPONIVEL: 'Disponível',
  ALUGADO: 'Alugado',
  MANUTENCAO: 'Manutenção',
  INATIVO: 'Inativo',
};

const emptyNewCar = {
  nome: '',
  placa: '',
  categoria: '',
  combustivel: 'Gasolina',
  cambio: 'Automático',
  lugares: 5,
  precoDiaria: '',
  destaque: 'Popular',
  descricao: '',
  imagem: '/assets/cars/car_card1.jpg',
};

export default function AdminCars() {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState({ model: '', plate: '', category: '' });
  const [carToDelete, setCarToDelete] = useState(null);
  const [toastVisible, setToastVisible] = useState(false);
  const [newCarOpen, setNewCarOpen] = useState(false);
  const [newCar, setNewCar] = useState(emptyNewCar);

  useEffect(() => {
    loadCars();
  }, []);

  async function loadCars() {
    try {
      const data = await carsApi.list();
      setCars(data);
    } catch (error) {
      console.error('Erro ao carregar carros:', error);
    }
  }

  const filteredCars = useMemo(() => {
    const searchTerm = search.toLowerCase();
    return cars.filter((car) => {
      const matchesSearch =
        !searchTerm ||
        car.nome.toLowerCase().includes(searchTerm) ||
        car.placa.toLowerCase().includes(searchTerm) ||
        car.categoria.toLowerCase().includes(searchTerm);

      const matchesModel = !filters.model || car.nome.toLowerCase().includes(filters.model.toLowerCase());
      const matchesPlate = !filters.plate || car.placa.toUpperCase() === filters.plate.toUpperCase();
      const matchesCategory =
        !filters.category || car.categoria.toLowerCase().includes(filters.category.toLowerCase());

      return matchesSearch && matchesModel && matchesPlate && matchesCategory;
    });
  }, [cars, search, filters]);

  function clearFilters() {
    setFilters({ model: '', plate: '', category: '' });
    setFilterOpen(false);
  }

  async function confirmDelete() {
    try {
      await carsApi.remove(carToDelete.id);
      setCarToDelete(null);
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 3000);
      loadCars();
    } catch (error) {
      console.error('Erro ao excluir carro:', error);
      alert('Erro ao excluir carro');
    }
  }

  async function handleCreateCar(e) {
    e.preventDefault();

    try {
      await carsApi.create({ ...newCar, lugares: Number(newCar.lugares), precoDiaria: Number(newCar.precoDiaria) });
      setNewCarOpen(false);
      setNewCar(emptyNewCar);
      loadCars();
    } catch (error) {
      console.error('Erro ao cadastrar carro:', error);
      alert(error.message || 'Erro ao cadastrar carro');
    }
  }

  return (
    <AdminLayout active="carros">
      <div className={`toast-success${toastVisible ? ' show' : ''}`}>🚗 Carro excluído com sucesso</div>

      <div
        className={`filter-overlay${filterOpen ? ' open' : ''}`}
        onClick={() => setFilterOpen(false)}
      />

      <aside className={`filter-sidebar${filterOpen ? ' open' : ''}`}>
        <header className="filter-header">
          <h2>Filtrar carros</h2>
          <button className="filter-close" onClick={() => setFilterOpen(false)}>
            ✕
          </button>
        </header>

        <div className="filter-content">
          <div className="filter-group">
            <label htmlFor="filterModel">Modelo</label>
            <input
              id="filterModel"
              type="text"
              placeholder="Ex: Jeep Compass"
              value={filters.model}
              onChange={(e) => setFilters((prev) => ({ ...prev, model: e.target.value }))}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="filterPlate">Placa</label>
            <input
              id="filterPlate"
              type="text"
              placeholder="ABC-1234"
              value={filters.plate}
              onChange={(e) => setFilters((prev) => ({ ...prev, plate: e.target.value }))}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="filterCategory">Categoria</label>
            <select
              id="filterCategory"
              value={filters.category}
              onChange={(e) => setFilters((prev) => ({ ...prev, category: e.target.value }))}
            >
              <option value="">Todas</option>
              <option value="SUV">SUV</option>
              <option value="Urbano">Urbano</option>
              <option value="Luxo">Luxo</option>
            </select>
          </div>
        </div>

        <footer className="filter-actions">
          <button className="btn-clear" onClick={clearFilters}>
            Limpar
          </button>
          <button className="botao_new_client" onClick={() => setFilterOpen(false)}>
            <img src="/assets/icone_filtro.png" className="icone_filtro" alt="" />
            Filtrar
          </button>
        </footer>
      </aside>

      <header className="text_title">
        <h1>Gerenciar Carros</h1>
        <p>Visualize, edite e gerencie os veículos da frota</p>
      </header>

      <div className="action_input_search">
        <input
          type="text"
          placeholder="Buscar carro (modelo, placa ou categoria)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="botao_new_client" type="button" onClick={() => setFilterOpen(true)}>
          <img src="/assets/icone_filtro.png" alt="filtro" className="icone_filtro" />
          Filtrar
        </button>
        <button className="botao_new_client2" type="button" onClick={() => setNewCarOpen(true)}>
          + Novo Carro
        </button>
      </div>

      <div className="cars-list">
        {filteredCars.map((car) => (
          <div className="car-row" key={car.id}>
            <div className="car-card">
              <img src={car.imagem} alt={car.nome} />
              <div className="car-info">
                <h4>{car.nome}</h4>
                <p className="car-plate">{car.placa}</p>
              </div>
              <div className="car-price">
                R$ {Number(car.precoDiaria).toFixed(0)}
                <span>/dia</span>
              </div>
              <span className={`car-status ${STATUS_CLASS[car.status] || ''}`}>
                {STATUS_LABEL[car.status] || car.status}
              </span>
              <div className="car-actions">
                <button className="btn-delete" onClick={() => setCarToDelete(car)}>
                  <img src="/assets/delete.png" alt="Excluir" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!filteredCars.length && (
        <div className="empty-state" style={{ display: 'flex' }}>
          <h2>Não há carros adicionados no momento</h2>
          <p>Comece adicionando um novo veículo à sua frota.</p>
          <button className="btn-empty-action" onClick={() => setNewCarOpen(true)}>
            ➕ Novo Carro
          </button>
        </div>
      )}

      {carToDelete && (
        <div className="modal-overlay" style={{ display: 'flex' }}>
          <div className="modal-box modal-danger">
            <div className="modal-car-image-wrapper">
              <img src={carToDelete.imagem} alt={carToDelete.nome} />
            </div>
            <div className="modal-car-details">
              <h2>{carToDelete.nome}</h2>
              <span>{carToDelete.placa}</span>
            </div>
            <p className="modal-text">
              Tem certeza que deseja excluir este carro?
              <br />
              <strong>Essa ação não poderá ser desfeita.</strong>
            </p>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setCarToDelete(null)}>
                Cancelar
              </button>
              <button className="btn-delete btn-danger-big" onClick={confirmDelete}>
                Excluir definitivamente
              </button>
            </div>
          </div>
        </div>
      )}

      {newCarOpen && (
        <div className="modal-overlay" style={{ display: 'flex' }}>
          <div className="modal-box modal-form">
            <h2>Novo Carro</h2>
            <form onSubmit={handleCreateCar}>
              <div className="modal-form-grid">
                <div className="filter-group">
                  <label htmlFor="newCarNome">Modelo</label>
                  <input
                    id="newCarNome"
                    type="text"
                    required
                    value={newCar.nome}
                    onChange={(e) => setNewCar((prev) => ({ ...prev, nome: e.target.value }))}
                  />
                </div>
                <div className="filter-group">
                  <label htmlFor="newCarPlaca">Placa</label>
                  <input
                    id="newCarPlaca"
                    type="text"
                    required
                    value={newCar.placa}
                    onChange={(e) => setNewCar((prev) => ({ ...prev, placa: e.target.value.toUpperCase() }))}
                  />
                </div>
                <div className="filter-group">
                  <label htmlFor="newCarCategoria">Categoria</label>
                  <input
                    id="newCarCategoria"
                    type="text"
                    required
                    placeholder="SUV, Urbano, Luxo..."
                    value={newCar.categoria}
                    onChange={(e) => setNewCar((prev) => ({ ...prev, categoria: e.target.value }))}
                  />
                </div>
                <div className="filter-group">
                  <label htmlFor="newCarPreco">Preço/dia (R$)</label>
                  <input
                    id="newCarPreco"
                    type="number"
                    min="1"
                    step="0.01"
                    required
                    value={newCar.precoDiaria}
                    onChange={(e) => setNewCar((prev) => ({ ...prev, precoDiaria: e.target.value }))}
                  />
                </div>
                <div className="filter-group">
                  <label htmlFor="newCarCombustivel">Combustível</label>
                  <select
                    id="newCarCombustivel"
                    value={newCar.combustivel}
                    onChange={(e) => setNewCar((prev) => ({ ...prev, combustivel: e.target.value }))}
                  >
                    <option value="Gasolina">Gasolina</option>
                    <option value="Híbrido">Híbrido</option>
                  </select>
                </div>
                <div className="filter-group">
                  <label htmlFor="newCarCambio">Câmbio</label>
                  <select
                    id="newCarCambio"
                    value={newCar.cambio}
                    onChange={(e) => setNewCar((prev) => ({ ...prev, cambio: e.target.value }))}
                  >
                    <option value="Automático">Automático</option>
                    <option value="CVT">CVT</option>
                  </select>
                </div>
                <div className="filter-group">
                  <label htmlFor="newCarLugares">Lugares</label>
                  <input
                    id="newCarLugares"
                    type="number"
                    min="1"
                    max="9"
                    value={newCar.lugares}
                    onChange={(e) => setNewCar((prev) => ({ ...prev, lugares: e.target.value }))}
                  />
                </div>
                <div className="filter-group">
                  <label htmlFor="newCarDestaque">Destaque</label>
                  <select
                    id="newCarDestaque"
                    value={newCar.destaque}
                    onChange={(e) => setNewCar((prev) => ({ ...prev, destaque: e.target.value }))}
                  >
                    <option value="Popular">Popular</option>
                    <option value="Offroad">Offroad</option>
                    <option value="Luxo">Luxo</option>
                    <option value="Exotico">Exótico</option>
                    <option value="Premium">Premium</option>
                  </select>
                </div>
              </div>

              <div className="filter-group">
                <label htmlFor="newCarDescricao">Descrição</label>
                <input
                  id="newCarDescricao"
                  type="text"
                  value={newCar.descricao}
                  onChange={(e) => setNewCar((prev) => ({ ...prev, descricao: e.target.value }))}
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setNewCarOpen(false)}>
                  Cancelar
                </button>
                <button type="submit" className="botao_new_client">
                  Salvar carro
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
