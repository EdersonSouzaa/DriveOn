import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../api/authApi';
import '../styles/cadastro.css';

const initialForm = {
  nome: '',
  email: '',
  senha: '',
  tipoUsuario: 'CLIENTE',
  cpf: '',
  cnh: '',
  telefone: '',
  cargo: '',
  codigoVerificacao: '',
};

function formatCPF(value) {
  return value
    .replace(/\D/g, '')
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

function formatTelefone(value) {
  return value
    .replace(/\D/g, '')
    .slice(0, 11)
    .replace(/^(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2');
}

function formatDigits(value, maxLength) {
  return value.replace(/\D/g, '').slice(0, maxLength);
}

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [modal, setModal] = useState(null);

  const isAdmin = form.tipoUsuario === 'ADMINISTRADOR';

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (isAdmin) {
      if (!form.cargo || !form.codigoVerificacao) {
        setModal({ type: 'incomplete' });
        return;
      }
    } else if (!form.cpf || !form.cnh || !form.telefone) {
      setModal({ type: 'incomplete' });
      return;
    }

    const payload = {
      nome: form.nome.trim(),
      email: form.email.trim(),
      senha: form.senha.trim(),
      tipoUsuario: form.tipoUsuario,
      cpf: isAdmin ? null : form.cpf.replace(/\D/g, ''),
      cnh: isAdmin ? null : form.cnh.replace(/\D/g, ''),
      telefone: isAdmin ? null : form.telefone.replace(/\D/g, ''),
      cargo: isAdmin ? form.cargo : null,
      codigoVerificacao: isAdmin ? form.codigoVerificacao : null,
    };

    try {
      await authApi.signup(payload);
      navigate(`/signup/sucesso?tipo=${form.tipoUsuario}`);
    } catch (err) {
      setModal({ type: 'duplicate', message: err.message || 'Erro no cadastro' });
    }
  }

  return (
    <>
      <Link to="/home" className="voltar">
        ◂ Voltar para o início
      </Link>

      <div className="container d-flex justify-content-center">
        <div className="card">
          <h2>Criar nova conta</h2>
          <p className="sub">Preencha seus dados para começar a usar nosso sistema</p>

          <form className="form" onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-4 col-12 field">
                <label>Nome completo</label>
                <input
                  type="text"
                  className="Inome"
                  placeholder="Nome"
                  value={form.nome}
                  onChange={(e) => updateField('nome', e.target.value)}
                  required
                />
              </div>

              <div className="col-md-4 col-12 field">
                <label>E-mail</label>
                <input
                  type="email"
                  className="Iemail"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  required
                />
              </div>

              <div className="col-md-4 col-12 field">
                <label>Senha</label>
                <input
                  type="password"
                  className="Isenha"
                  value={form.senha}
                  onChange={(e) => updateField('senha', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="row g-3 mt-2">
              <div className="col-md-4 col-12 field">
                <label>Tipo de usuário</label>
                <select
                  value={form.tipoUsuario}
                  onChange={(e) => updateField('tipoUsuario', e.target.value)}
                  required
                >
                  <option value="CLIENTE">Cliente</option>
                  <option value="ADMINISTRADOR">Administrador</option>
                </select>
              </div>

              <div className="col-md-4 col-12 field">
                <label>{isAdmin ? 'Cargo' : 'CPF'}</label>

                {isAdmin ? (
                  <select
                    className="Icpf"
                    value={form.cargo}
                    onChange={(e) => updateField('cargo', e.target.value)}
                  >
                    <option value="">Selecione o cargo</option>
                    <option value="Gerente">Gerente</option>
                  </select>
                ) : (
                  <input
                    type="text"
                    className="Icpf"
                    placeholder="000.000.000-00"
                    value={form.cpf}
                    onChange={(e) => updateField('cpf', formatCPF(e.target.value))}
                  />
                )}
              </div>

              <div className="col-md-4 col-12 field">
                <label>{isAdmin ? 'Código de Verificação' : 'CNH'}</label>
                <input
                  type="text"
                  className="Icnh"
                  placeholder={isAdmin ? '' : '00000000000'}
                  value={isAdmin ? form.codigoVerificacao : form.cnh}
                  onChange={(e) =>
                    updateField(
                      isAdmin ? 'codigoVerificacao' : 'cnh',
                      isAdmin ? e.target.value : formatDigits(e.target.value, 11),
                    )
                  }
                />
              </div>
            </div>

            {!isAdmin && (
              <div className="row g-3 mt-2">
                <div className="col-12 field">
                  <label>Telefone</label>
                  <input
                    type="text"
                    className="Itelefone"
                    placeholder="(00) 00000-0000"
                    value={form.telefone}
                    onChange={(e) => updateField('telefone', formatTelefone(e.target.value))}
                  />
                </div>
              </div>
            )}

            <button type="submit" className="btn mt-3">
              Criar conta gratuitamente
            </button>
          </form>

          <p className="login-text">
            Já tem uma conta? <Link to="/login">Faça login</Link>
          </p>
        </div>
      </div>

      {modal?.type === 'incomplete' && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">⚠️ Dados Incompletos</h5>
                <button type="button" className="btn-close" onClick={() => setModal(null)}></button>
              </div>
              <div className="modal-body">
                <p>Por favor, preencha todos os campos obrigatórios.</p>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setModal(null)}>
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {modal?.type === 'duplicate' && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">❌ Erro de Cadastro</h5>
                <button type="button" className="btn-close" onClick={() => setModal(null)}></button>
              </div>
              <div className="modal-body">
                <p>{modal.message}</p>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-primary" onClick={() => setModal(null)}>
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
