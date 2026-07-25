import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../api/authApi';
import { useAuth } from '../context/AuthContext';
import '../styles/login.css';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const usuario = await authApi.login(email.trim(), senha.trim());
      login(usuario);
      navigate(usuario.tipoUsuario === 'ADMINISTRADOR' ? '/tela_admin' : '/tela_usuario');
    } catch (err) {
      setError(err.message || 'Erro ao fazer login. Verifique sua conexão.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Link to="/home" className="voltar">
        ◂ Voltar para o início
      </Link>

      <div className="container">
        <div className="card">
          <h2>Bem-vindo de volta</h2>
          <p className="sub">Entre com suas credenciais para continuar</p>

          <form onSubmit={handleSubmit}>
            {error && (
              <p style={{ color: '#d81c2c', fontWeight: 600, marginBottom: '0.75rem' }}>{error}</p>
            )}

            <div className="field">
              <label>E-mail</label>
              <input
                type="email"
                placeholder="Digite seu e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label>Senha</label>
              <input
                type="password"
                placeholder="Digite sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn" disabled={submitting}>
              {submitting ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          <p className="login-text">
            Ainda não tem conta? <Link to="/signup">Criar conta</Link>
          </p>
        </div>
      </div>
    </>
  );
}
