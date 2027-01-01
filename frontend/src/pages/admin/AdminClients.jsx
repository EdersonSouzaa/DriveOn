import { useEffect, useMemo, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import PageHead from '../../components/PageHead';
import Alert from '../../components/ui/Alert';
import Icon from '../../components/ui/Icon';
import Modal from '../../components/ui/Modal';
import { usersApi } from '../../api/usersApi';

function formatarTelefone(telefone) {
  if (!telefone) return 'Não informado';
  const t = telefone.replace(/\D/g, '');
  if (t.length === 11) return `(${t.slice(0, 2)}) ${t.slice(2, 7)}-${t.slice(7)}`;
  if (t.length === 10) return `(${t.slice(0, 2)}) ${t.slice(2, 6)}-${t.slice(6)}`;
  return telefone;
}

export default function AdminClients() {
  const [clientes, setClientes] = useState([]);
  const [busca, setBusca] = useState('');
  const [clienteParaExcluir, setClienteParaExcluir] = useState(null);
  const [erroExclusao, setErroExclusao] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    carregarClientes();
  }, []);

  async function carregarClientes() {
    try {
      const data = await usersApi.listClients();
      setClientes(data);
      setLoadError('');
    } catch (error) {
      console.error('Erro ao carregar clientes:', error);
      setLoadError(error.message);
    } finally {
      setLoading(false);
    }
  }

  const clientesFiltrados = useMemo(() => {
    const termo = busca.toLowerCase().trim();
    if (!termo) return clientes;

    return clientes.filter(
      (cliente) =>
        cliente.nome?.toLowerCase().includes(termo) ||
        cliente.email?.toLowerCase().includes(termo) ||
        cliente.telefone?.includes(termo),
    );
  }, [clientes, busca]);

  function abrirExclusao(cliente) {
    setErroExclusao('');
    setClienteParaExcluir(cliente);
  }

  async function confirmarExclusao() {
    try {
      await usersApi.deleteClient(clienteParaExcluir.id);
      setClienteParaExcluir(null);
      carregarClientes();
    } catch (error) {
      console.error('Erro ao excluir cliente:', error);
      setErroExclusao('Erro ao excluir cliente');
    }
  }

  return (
    <AdminLayout>
      <PageHead
        title="Gerenciar Clientes"
        subtitle="Visualize, edite e gerencie os usuários cadastrados"
      />

      <form className="toolbar" role="search" onSubmit={(e) => e.preventDefault()}>
        <div className="control-wrap">
          <Icon name="search" />
          <input
            type="search"
            className="control"
            aria-label="Buscar cliente"
            placeholder="Buscar cliente..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
        <button className="btn btn--line" type="submit">
          Buscar
        </button>
      </form>

      {loadError && <Alert>{loadError}</Alert>}

      <table className="table" aria-busy={loading}>
        <thead>
          <tr>
            <th scope="col">Nome</th>
            <th scope="col">Email</th>
            <th scope="col">Telefone</th>
            <th scope="col">Status</th>
            <th scope="col">Ações</th>
          </tr>
        </thead>
        <tbody>
          {!loading && !loadError && clientesFiltrados.length === 0 && (
            <tr>
              <td colSpan={5} className="table__empty">
                Nenhum cliente encontrado
              </td>
            </tr>
          )}

          {clientesFiltrados.map((cliente, index) => (
            <tr key={cliente.id} data-reveal="up" style={{ '--i': index % 4 }}>
              <td data-label="Nome">
                <strong>{cliente.nome}</strong>
              </td>
              <td data-label="Email">{cliente.email}</td>
              <td data-label="Telefone">{formatarTelefone(cliente.telefone)}</td>
              <td data-label="Status">
                <span className="status status--on">
                  <span className="status__key" aria-hidden="true" />
                  Ativo
                </span>
              </td>
              <td data-label="Ações">
                <button
                  type="button"
                  className="icon-btn icon-btn--danger"
                  aria-label="Excluir"
                  data-tip="Excluir"
                  onClick={() => abrirExclusao(cliente)}
                >
                  <Icon name="trash" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {clienteParaExcluir && (
        <Modal title="Excluir cliente" onClose={() => setClienteParaExcluir(null)}>
          <p>
            Tem certeza que deseja excluir este cliente?
            <br />
            <strong>Essa ação não poderá ser desfeita.</strong>
          </p>
          {erroExclusao && <Alert>{erroExclusao}</Alert>}
          <div className="form-actions">
            <button type="button" className="btn btn--line" onClick={() => setClienteParaExcluir(null)}>
              Cancelar
            </button>
            <button type="button" className="btn btn--danger" onClick={confirmarExclusao}>
              Excluir
            </button>
          </div>
        </Modal>
      )}
    </AdminLayout>
  );
}
