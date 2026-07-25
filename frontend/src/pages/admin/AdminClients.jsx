import { useEffect, useMemo, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { usersApi } from '../../api/usersApi';
import '../../styles/tela_gerencia_clientes.css';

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

  useEffect(() => {
    carregarClientes();
  }, []);

  async function carregarClientes() {
    try {
      const data = await usersApi.listClients();
      setClientes(data);
    } catch (error) {
      console.error('Erro ao carregar clientes:', error);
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

  async function confirmarExclusao() {
    try {
      await usersApi.deleteClient(clienteParaExcluir.id);
      setClienteParaExcluir(null);
      carregarClientes();
    } catch (error) {
      console.error('Erro ao excluir cliente:', error);
      alert('Erro ao excluir cliente');
    }
  }

  return (
    <AdminLayout active="clientes">
      <header className="text_title">
        <h1>Gerenciar Clientes</h1>
        <p>Visualize, edite e gerencie os usuários cadastrados</p>
      </header>

      <div className="action_input_search">
        <input
          type="text"
          placeholder="Buscar cliente..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
        <button className="botao_new_client" type="button">
          Buscar
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Telefone</th>
            <th>Status</th>
            <th className="title_action">
              <span className="title_action_text">Ações</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {clientesFiltrados.length === 0 && (
            <tr>
              <td colSpan={5} style={{ textAlign: 'center' }}>
                Nenhum cliente encontrado
              </td>
            </tr>
          )}

          {clientesFiltrados.map((cliente) => (
            <tr key={cliente.id}>
              <td>{cliente.nome}</td>
              <td>{cliente.email}</td>
              <td>{formatarTelefone(cliente.telefone)}</td>
              <td>
                <span className="status ativo">Ativo</span>
              </td>
              <td className="btns">
                <button type="button" onClick={() => setClienteParaExcluir(cliente)}>
                  <img src="/assets/delete.png" className="delete" alt="Excluir" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {clienteParaExcluir && (
        <div className="modal-overlay" style={{ display: 'flex' }}>
          <div className="modal-box">
            <h2>Excluir cliente</h2>
            <p>
              Tem certeza que deseja excluir este cliente?
              <br />
              <span className="modal-warning">Essa ação não poderá ser desfeita.</span>
            </p>

            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setClienteParaExcluir(null)}>
                Cancelar
              </button>
              <button className="btn-delete" onClick={confirmarExclusao}>
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
