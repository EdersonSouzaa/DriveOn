import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import SignupSuccess from './pages/SignupSuccess';

const UserDashboard = lazy(() => import('./pages/UserDashboard'));
const Cars = lazy(() => import('./pages/Cars'));
const History = lazy(() => import('./pages/History'));
const Calculator = lazy(() => import('./pages/Calculator'));
const Profile = lazy(() => import('./pages/Profile'));
const Faq = lazy(() => import('./pages/Faq'));

const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminCars = lazy(() => import('./pages/admin/AdminCars'));
const AdminClients = lazy(() => import('./pages/admin/AdminClients'));
const AdminReports = lazy(() => import('./pages/admin/AdminReports'));

export default function App() {
  return (
    <Suspense fallback={<div className="loader" role="status" aria-label="Carregando" />}>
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
    </Suspense>
  );
}
