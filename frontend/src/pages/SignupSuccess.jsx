import { Link, useSearchParams } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Icon from '../components/ui/Icon';

export default function SignupSuccess() {
  const [searchParams] = useSearchParams();
  const isAdmin = searchParams.get('tipo') === 'ADMINISTRADOR';

  return (
    <AuthLayout
      photo={{ name: 'vehicles/hero/hero-sedan-mountain', widths: [1000, 1800, 2800], ratio: 1.606 }}
      back={false}
    >
      <span className="auth__done">
        <Icon name="check" size={28} />
      </span>
      <h1>
        {isAdmin
          ? 'Cadastro de Administrador realizado com sucesso!'
          : 'Cadastro realizado com sucesso!'}
      </h1>
      <p className="auth__lead">
        {isAdmin
          ? 'Seu usuário administrador foi registrado no sistema.'
          : 'Seu usuário foi registrado no sistema.'}
      </p>
      <Link to="/login" className="btn btn--primary">
        Fazer login
      </Link>
    </AuthLayout>
  );
}
