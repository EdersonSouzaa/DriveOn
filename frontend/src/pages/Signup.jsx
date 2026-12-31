import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Field from '../components/ui/Field';
import Modal from '../components/ui/Modal';
import { authApi } from '../api/authApi';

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
  const [submitting, setSubmitting] = useState(false);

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

    setSubmitting(true);
    try {
      await authApi.signup(payload);
      navigate(`/signup/sucesso?tipo=${form.tipoUsuario}`);
    } catch (err) {
      setModal({ type: 'duplicate', message: err.message || 'Erro no cadastro' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout photo={{ name: 'banners/coast-road-suv', widths: [800, 1400], ratio: 0.786 }} wide>
      <h1>Criar nova conta</h1>
      <p className="auth__lead">Preencha seus dados para começar a usar nosso sistema</p>

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-grid form-grid--2">
          <Field label="Nome completo" className="form-grid__full">
            <input
              type="text"
              placeholder="Nome"
              autoComplete="name"
              value={form.nome}
              onChange={(e) => updateField('nome', e.target.value)}
              required
            />
          </Field>

          <Field label="E-mail">
            <input
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              required
            />
          </Field>

          <Field label="Senha">
            <input
              type="password"
              autoComplete="new-password"
              value={form.senha}
              onChange={(e) => updateField('senha', e.target.value)}
              required
            />
          </Field>

          <Field label="Tipo de usuário">
            <select
              value={form.tipoUsuario}
              onChange={(e) => updateField('tipoUsuario', e.target.value)}
              required
            >
              <option value="CLIENTE">Cliente</option>
              <option value="ADMINISTRADOR">Administrador</option>
            </select>
          </Field>

          {isAdmin ? (
            <>
              <Field label="Cargo">
                <select value={form.cargo} onChange={(e) => updateField('cargo', e.target.value)}>
                  <option value="">Selecione o cargo</option>
                  <option value="Gerente">Gerente</option>
                </select>
              </Field>

              <Field label="Código de Verificação" className="form-grid__full">
                <input
                  type="text"
                  value={form.codigoVerificacao}
                  onChange={(e) => updateField('codigoVerificacao', e.target.value)}
                />
              </Field>
            </>
          ) : (
            <>
              <Field label="CPF">
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="000.000.000-00"
                  value={form.cpf}
                  onChange={(e) => updateField('cpf', formatCPF(e.target.value))}
                />
              </Field>

              <Field label="CNH">
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="00000000000"
                  value={form.cnh}
                  onChange={(e) => updateField('cnh', formatDigits(e.target.value, 11))}
                />
              </Field>

              <Field label="Telefone">
                <input
                  type="tel"
                  autoComplete="tel"
                  placeholder="(00) 00000-0000"
                  value={form.telefone}
                  onChange={(e) => updateField('telefone', formatTelefone(e.target.value))}
                />
              </Field>
            </>
          )}
        </div>

        <button type="submit" className="btn btn--primary btn--block" disabled={submitting}>
          Criar conta gratuitamente
        </button>
      </form>

      <p className="auth__foot">
        Já tem uma conta?{' '}
        <Link to="/login" className="link">
          Faça login
        </Link>
      </p>

      {modal && (
        <Modal
          title={modal.type === 'incomplete' ? 'Dados Incompletos' : 'Erro de Cadastro'}
          onClose={() => setModal(null)}
        >
          <p>
            {modal.type === 'incomplete'
              ? 'Por favor, preencha todos os campos obrigatórios.'
              : modal.message}
          </p>
          <div className="form-actions">
            <button type="button" className="btn btn--line" onClick={() => setModal(null)}>
              Fechar
            </button>
          </div>
        </Modal>
      )}
    </AuthLayout>
  );
}
