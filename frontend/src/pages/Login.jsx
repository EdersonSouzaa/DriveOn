import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Alert from '../components/ui/Alert';
import Field from '../components/ui/Field';
import { authApi } from '../api/authApi';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { state } = useLocation();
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
      navigate(usuario.tipoUsuario === 'ADMINISTRADOR' ? '/tela_admin' : state?.from || '/tela_usuario');
    } catch (err) {
      setError(err.message || 'Erro ao fazer login. Verifique sua conexão.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout photo={{ name: 'vehicles/electric/electric-bmw-i8-studio', widths: [800, 1400], ratio: 0.866 }}>
      <h1>Bem-vindo de volta</h1>
      <p className="auth__lead">Entre com suas credenciais para continuar</p>

      <form className="form" onSubmit={handleSubmit}>
        {state?.from && <Alert type="info">Entre para ver os carros da sua busca.</Alert>}
        {error && <Alert>{error}</Alert>}

        <Field label="E-mail">
          <input
            type="email"
            placeholder="Digite seu e-mail"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Field>

        <Field label="Senha">
          <input
            type="password"
            placeholder="Digite sua senha"
            autoComplete="current-password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </Field>

        <button type="submit" className="btn btn--primary btn--block" disabled={submitting}>
          {submitting ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      <p className="auth__foot">
        Ainda não tem conta?{' '}
        <Link to="/signup" className="link">
          Criar conta
        </Link>
      </p>
    </AuthLayout>
  );
}
