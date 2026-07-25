import { Link, useSearchParams } from 'react-router-dom';
import '../styles/cadastro.css';

export default function SignupSuccess() {
  const [searchParams] = useSearchParams();
  const isAdmin = searchParams.get('tipo') === 'ADMINISTRADOR';

  return (
    <div className="container">
      <div className="card">
        {isAdmin && (
          <div className="success-icon" style={{ fontSize: '3rem', marginBottom: '1rem' }}>
            ✅
          </div>
        )}

        <h2>
          {isAdmin
            ? 'Cadastro de Administrador realizado com sucesso!'
            : 'Cadastro realizado com sucesso!'}
        </h2>
        <p>
          {isAdmin
            ? 'Seu usuário administrador foi registrado no sistema.'
            : 'Seu usuário foi registrado no sistema.'}
        </p>
        <Link to="/login" className="btn">
          Fazer login
        </Link>
      </div>
    </div>
  );
}
