import { useEffect, useState } from 'react';
import ClientLayout from '../components/ClientLayout';
import PageHead from '../components/PageHead';
import Alert from '../components/ui/Alert';
import Field from '../components/ui/Field';
import Icon from '../components/ui/Icon';
import { useAuth } from '../context/AuthContext';
import { usersApi } from '../api/usersApi';

function maskTelefone(value) {
  const digits = value.replace(/\D/g, '');
  if (digits.length <= 10) {
    return digits.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
  }
  return digits.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
}

function maskCPF(value) {
  return value
    .replace(/\D/g, '')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

const emptyForm = { nome: '', email: '', telefone: '', cpf: '', cnh: '' };

export default function Profile() {
  const { user } = useAuth();
  const [original, setOriginal] = useState(emptyForm);
  const [form, setForm] = useState(emptyForm);
  const [dataCadastro, setDataCadastro] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [erro, setErro] = useState('');

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    try {
      const dados = await usersApi.getProfile(user.email);
      const loaded = {
        nome: dados.nome || '',
        email: dados.email || '',
        telefone: dados.telefone || '',
        cpf: dados.cpf || '',
        cnh: dados.cnh || '',
      };
      setForm(loaded);
      setOriginal(loaded);
      if (dados.createdAt) {
        setDataCadastro(new Date(dados.createdAt).toLocaleDateString('pt-BR'));
      }
    } catch (error) {
      console.error('Erro ao carregar perfil:', error);
      setErro('Erro ao carregar dados do perfil. Tente novamente.');
    }
  }

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');

    try {
      await usersApi.updateProfile({
        email: user.email,
        nome: form.nome,
        telefone: form.telefone,
        cpf: form.cpf.replace(/\D/g, ''),
        cnh: form.cnh,
      });

      setOriginal(form);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error('Erro ao salvar perfil:', error);
      setErro('Erro ao salvar perfil: ' + error.message);
    }
  }

  function cancelarEdicao() {
    setForm(original);
  }

  return (
    <ClientLayout>
      <PageHead title="Meu Perfil" subtitle="Gerencie suas informações pessoais e dados de conta" />

      <div className="split">
        <section className="sheet">
          <h2 className="sheet__title">Informações Pessoais</h2>
          <p className="sheet__subtitle">Atualize seus dados quando necessário</p>

          <form className="form" onSubmit={handleSubmit}>
            <div className="form-grid form-grid--2">
              <Field label="Nome Completo">
                <input
                  type="text"
                  placeholder="Seu nome completo"
                  autoComplete="name"
                  value={form.nome}
                  onChange={(e) => updateField('nome', e.target.value)}
                  required
                />
              </Field>

              <Field label="E-mail">
                <input type="email" value={form.email} readOnly />
              </Field>

              <Field label="Telefone">
                <input
                  type="tel"
                  placeholder="(00) 00000-0000"
                  autoComplete="tel"
                  value={form.telefone}
                  onChange={(e) => updateField('telefone', maskTelefone(e.target.value))}
                />
              </Field>

              <Field label="CPF">
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="000.000.000-00"
                  maxLength={14}
                  value={form.cpf}
                  onChange={(e) => updateField('cpf', maskCPF(e.target.value))}
                />
              </Field>

              <Field label="CNH">
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="00000000000"
                  maxLength={11}
                  value={form.cnh}
                  onChange={(e) => updateField('cnh', e.target.value)}
                />
              </Field>

              <Field label="Data de Cadastro">
                <input type="text" value={dataCadastro} readOnly />
              </Field>
            </div>

            {erro && <Alert>{erro}</Alert>}
            {showSuccess && <Alert type="success">Perfil atualizado com sucesso!</Alert>}

            <div className="form-actions">
              <button type="button" className="btn btn--line" onClick={cancelarEdicao}>
                Cancelar
              </button>
              <button type="submit" className="btn btn--primary">
                Salvar Alterações
              </button>
            </div>
          </form>
        </section>

        <aside className="notes">
          <h2>
            <Icon name="lock" /> Segurança
          </h2>
          <ul>
            <li>Seus dados estão protegidos e criptografados</li>
            <li>O e-mail não pode ser alterado por questões de segurança</li>
            <li>Mantenha seus dados atualizados para facilitar as locações</li>
            <li>Em caso de dúvidas, entre em contato com o suporte</li>
          </ul>
        </aside>
      </div>
    </ClientLayout>
  );
}
