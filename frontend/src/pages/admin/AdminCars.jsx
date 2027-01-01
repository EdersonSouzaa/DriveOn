import { useEffect, useMemo, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import PageHead from '../../components/PageHead';
import Alert from '../../components/ui/Alert';
import CarPhoto from '../../components/ui/CarPhoto';
import Field from '../../components/ui/Field';
import Icon from '../../components/ui/Icon';
import Modal from '../../components/ui/Modal';
import Status from '../../components/ui/Status';
import { carsApi } from '../../api/carsApi';
import { DEFAULT_CAR_PHOTO } from '../../lib/carPhoto';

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
  imagem: DEFAULT_CAR_PHOTO,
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
  const [modalError, setModalError] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    loadCars();
  }, []);

  async function loadCars() {
    try {
      const data = await carsApi.list();
      setCars(data);
      setLoadError('');
    } catch (error) {
      console.error('Erro ao carregar carros:', error);
      setLoadError(error.message);
    } finally {
      setLoading(false);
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

  function updateNewCar(field, value) {
    setNewCar((prev) => ({ ...prev, [field]: value }));
  }

  function openNewCar() {
    setModalError('');
    setNewCarOpen(true);
  }

  function openDelete(car) {
    setModalError('');
    setCarToDelete(car);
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
      setModalError('Erro ao excluir carro');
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
      setModalError(error.message || 'Erro ao cadastrar carro');
    }
  }

  return (
    <AdminLayout>
      <PageHead title="Gerenciar Carros" subtitle="Visualize, edite e gerencie os veículos da frota">
        <button className="btn btn--primary" type="button" onClick={openNewCar}>
          <Icon name="plus" />
          Novo Carro
        </button>
      </PageHead>

      <div className="toolbar">
        <div className="control-wrap">
          <Icon name="search" />
          <input
            type="search"
            className="control"
            aria-label="Buscar carro (modelo, placa ou categoria)"
            placeholder="Buscar carro (modelo, placa ou categoria)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="btn btn--line" type="button" onClick={() => setFilterOpen(true)}>
          <Icon name="filter" />
          Filtrar
        </button>
      </div>

      {loadError && <Alert>{loadError}</Alert>}

      <ul className="fleet" aria-busy={loading}>
        {loading && [1, 2, 3].map((n) => <li className="skeleton fleet__skeleton" key={n} />)}

        {filteredCars.map((car, index) => (
          <li className="fleet__row" key={car.id} data-reveal="up" style={{ '--i': index % 4 }}>
            <CarPhoto car={car} sizes="(min-width: 48rem) 13rem, 40vw" />
            <h2>{car.nome}</h2>
            <p className="plate">{car.placa}</p>
            <p className="fleet__price">
              <strong>R$ {Number(car.precoDiaria).toFixed(0)}</strong>/dia
            </p>
            <Status value={car.status} />
            <button
              type="button"
              className="icon-btn icon-btn--danger"
              aria-label="Excluir"
              data-tip="Excluir"
              onClick={() => openDelete(car)}
            >
              <Icon name="trash" />
            </button>
          </li>
        ))}
      </ul>

      {!loading && !loadError && !filteredCars.length && (
        <div className="empty">
          <h2>Não há carros adicionados no momento</h2>
          <p>Comece adicionando um novo veículo à sua frota.</p>
          <button type="button" className="btn btn--primary" onClick={openNewCar}>
            <Icon name="plus" />
            Novo Carro
          </button>
        </div>
      )}

      {toastVisible && (
        <div className="toast" role="status">
          <Icon name="car" /> Carro excluído com sucesso
        </div>
      )}

      {filterOpen && (
        <Modal title="Filtrar carros" variant="sheet" onClose={() => setFilterOpen(false)}>
          <div className="form-grid filter-fields">
            <Field label="Modelo">
              <input
                type="text"
                placeholder="Ex: Jeep Compass"
                value={filters.model}
                onChange={(e) => setFilters((prev) => ({ ...prev, model: e.target.value }))}
              />
            </Field>
            <Field label="Placa">
              <input
                type="text"
                placeholder="ABC-1234"
                value={filters.plate}
                onChange={(e) => setFilters((prev) => ({ ...prev, plate: e.target.value }))}
              />
            </Field>
            <Field label="Categoria">
              <select
                value={filters.category}
                onChange={(e) => setFilters((prev) => ({ ...prev, category: e.target.value }))}
              >
                <option value="">Todas</option>
                <option value="SUV">SUV</option>
                <option value="Urbano">Urbano</option>
                <option value="Luxo">Luxo</option>
              </select>
            </Field>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn--line" onClick={clearFilters}>
              Limpar
            </button>
            <button type="button" className="btn btn--primary" onClick={() => setFilterOpen(false)}>
              <Icon name="filter" />
              Filtrar
            </button>
          </div>
        </Modal>
      )}

      {carToDelete && (
        <Modal
          title={carToDelete.nome}
          media={<CarPhoto car={carToDelete} sizes="(min-width: 40rem) 34rem, 100vw" />}
          onClose={() => setCarToDelete(null)}
        >
          <div>
            <p className="plate">{carToDelete.placa}</p>
          </div>
          <p>
            Tem certeza que deseja excluir este carro?
            <br />
            <strong>Essa ação não poderá ser desfeita.</strong>
          </p>
          {modalError && <Alert>{modalError}</Alert>}
          <div className="form-actions">
            <button type="button" className="btn btn--line" onClick={() => setCarToDelete(null)}>
              Cancelar
            </button>
            <button type="button" className="btn btn--danger" onClick={confirmDelete}>
              Excluir definitivamente
            </button>
          </div>
        </Modal>
      )}

      {newCarOpen && (
        <Modal title="Novo Carro" variant="wide" onClose={() => setNewCarOpen(false)}>
          <form className="form" onSubmit={handleCreateCar}>
            <div className="form-grid form-grid--2">
              <Field label="Modelo">
                <input
                  type="text"
                  required
                  value={newCar.nome}
                  onChange={(e) => updateNewCar('nome', e.target.value)}
                />
              </Field>
              <Field label="Placa">
                <input
                  type="text"
                  required
                  value={newCar.placa}
                  onChange={(e) => updateNewCar('placa', e.target.value.toUpperCase())}
                />
              </Field>
              <Field label="Categoria">
                <input
                  type="text"
                  required
                  placeholder="SUV, Urbano, Luxo..."
                  value={newCar.categoria}
                  onChange={(e) => updateNewCar('categoria', e.target.value)}
                />
              </Field>
              <Field label="Preço/dia (R$)">
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  required
                  value={newCar.precoDiaria}
                  onChange={(e) => updateNewCar('precoDiaria', e.target.value)}
                />
              </Field>
              <Field label="Combustível">
                <select
                  value={newCar.combustivel}
                  onChange={(e) => updateNewCar('combustivel', e.target.value)}
                >
                  <option value="Gasolina">Gasolina</option>
                  <option value="Híbrido">Híbrido</option>
                </select>
              </Field>
              <Field label="Câmbio">
                <select value={newCar.cambio} onChange={(e) => updateNewCar('cambio', e.target.value)}>
                  <option value="Automático">Automático</option>
                  <option value="CVT">CVT</option>
                </select>
              </Field>
              <Field label="Lugares">
                <input
                  type="number"
                  min="1"
                  max="9"
                  value={newCar.lugares}
                  onChange={(e) => updateNewCar('lugares', e.target.value)}
                />
              </Field>
              <Field label="Destaque">
                <select value={newCar.destaque} onChange={(e) => updateNewCar('destaque', e.target.value)}>
                  <option value="Popular">Popular</option>
                  <option value="Offroad">Offroad</option>
                  <option value="Luxo">Luxo</option>
                  <option value="Exotico">Exótico</option>
                  <option value="Premium">Premium</option>
                </select>
              </Field>
              <Field label="Descrição" className="form-grid__full">
                <input
                  type="text"
                  value={newCar.descricao}
                  onChange={(e) => updateNewCar('descricao', e.target.value)}
                />
              </Field>
            </div>

            {modalError && <Alert>{modalError}</Alert>}

            <div className="form-actions">
              <button type="button" className="btn btn--line" onClick={() => setNewCarOpen(false)}>
                Cancelar
              </button>
              <button type="submit" className="btn btn--primary">
                Salvar carro
              </button>
            </div>
          </form>
        </Modal>
      )}
    </AdminLayout>
  );
}
