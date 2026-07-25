import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import SignupSuccess from './pages/SignupSuccess';

import UserDashboard from './pages/UserDashboard';
import Cars from './pages/Cars';
import History from './pages/History';
import Calculator from './pages/Calculator';
import Profile from './pages/Profile';
import Faq from './pages/Faq';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminCars from './pages/admin/AdminCars';
import AdminClients from './pages/admin/AdminClients';
import AdminReports from './pages/admin/AdminReports';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/signup/sucesso" element={<SignupSuccess />} />

      <Route
        path="/tela_usuario"
        element={
          <ProtectedRoute role="CLIENTE">
            <UserDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/tela_carros"
        element={
          <ProtectedRoute role="CLIENTE">
            <Cars />
          </ProtectedRoute>
        }
      />
      <Route
        path="/tela_historico"
        element={
          <ProtectedRoute role="CLIENTE">
            <History />
          </ProtectedRoute>
        }
      />
      <Route
        path="/tela_calculadora"
        element={
          <ProtectedRoute role="CLIENTE">
            <Calculator />
          </ProtectedRoute>
        }
      />
      <Route
        path="/tela_perfil_cliente"
        element={
          <ProtectedRoute role="CLIENTE">
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/tela_duvidas"
        element={
          <ProtectedRoute role="CLIENTE">
            <Faq />
          </ProtectedRoute>
        }
      />

      <Route
        path="/tela_admin"
        element={
          <ProtectedRoute role="ADMINISTRADOR">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/tela_gerenciar_carros"
        element={
          <ProtectedRoute role="ADMINISTRADOR">
            <AdminCars />
          </ProtectedRoute>
        }
      />
      <Route
        path="/tela_gerencia_clientes"
        element={
          <ProtectedRoute role="ADMINISTRADOR">
            <AdminClients />
          </ProtectedRoute>
        }
      />
      <Route
        path="/tela_gerar_relatorios"
        element={
          <ProtectedRoute role="ADMINISTRADOR">
            <AdminReports />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
