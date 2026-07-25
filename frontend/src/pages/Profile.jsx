import { useEffect, useState } from 'react';
import ClientLayout from '../components/ClientLayout';
import { useAuth } from '../context/AuthContext';
import { usersApi } from '../api/usersApi';
import '../styles/tela_perfil_cliente.css';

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
      alert('Erro ao carregar dados do perfil. Tente novamente.');
    }
  }

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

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
      alert('Erro ao salvar perfil: ' + error.message);
    }
  }

  function cancelarEdicao() {
    setForm(original);
  }

  return (
    <ClientLayout active="perfil">
      <div className="header-saudacao">
        <h2 className="title-header">Meu Perfil</h2>
        <p className="subtitle-header">Gerencie suas informações pessoais e dados de conta</p>
      </div>

      <div className="perfil-container">
        <div className="perfil-card">
          <div className="perfil-header">
            <div className="icon-box-perfil">
              <img src="/assets/icone_profile.png" alt="perfil" width="30" height="30" />
            </div>
            <div className="perfil-title-group">
              <h3>Informações Pessoais</h3>
              <p>Atualize seus dados quando necessário</p>
            </div>
          </div>

          <form className="perfil-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="nome">Nome Completo</label>
                <input
                  type="text"
                  id="nome"
                  placeholder="Seu nome completo"
                  value={form.nome}
                  onChange={(e) => updateField('nome', e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">E-mail</label>
                <input type="email" id="email" value={form.email} readOnly />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="telefone">Telefone</label>
                <input
                  type="tel"
                  id="telefone"
                  placeholder="(00) 00000-0000"
                  value={form.telefone}
                  onChange={(e) => updateField('telefone', maskTelefone(e.target.value))}
                />
              </div>

              <div className="form-group">
                <label htmlFor="cpf">CPF</label>
                <input
                  type="text"
                  id="cpf"
                  placeholder="000.000.000-00"
                  maxLength={14}
                  value={form.cpf}
                  onChange={(e) => updateField('cpf', maskCPF(e.target.value))}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="cnh">CNH</label>
                <input
                  type="text"
                  id="cnh"
                  placeholder="00000000000"
                  maxLength={11}
                  value={form.cnh}
                  onChange={(e) => updateField('cnh', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="data-cadastro">Data de Cadastro</label>
                <input type="text" id="data-cadastro" value={dataCadastro} readOnly />
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="btn-cancelar" onClick={cancelarEdicao}>
                Cancelar
              </button>
              <button type="submit" className="btn-salvar">
                Salvar Alterações
              </button>
            </div>
          </form>

          {showSuccess && (
            <div className="mensagem-sucesso">
              <p>✓ Perfil atualizado com sucesso!</p>
            </div>
          )}
        </div>

        <div className="info-card-perfil">
          <h4>🔒 Segurança</h4>
          <ul>
            <li>Seus dados estão protegidos e criptografados</li>
            <li>O e-mail não pode ser alterado por questões de segurança</li>
            <li>Mantenha seus dados atualizados para facilitar as locações</li>
            <li>Em caso de dúvidas, entre em contato com o suporte</li>
          </ul>
        </div>
      </div>
    </ClientLayout>
  );
}
