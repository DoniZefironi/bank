import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, Link } from 'react-router-dom';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import CommissionReport from './components/CommissionReport';
import ClientDashboard from './components/ClientDashboard';
import 'bootstrap/dist/css/bootstrap.min.css';

function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('role');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/" replace />; 
  }

  return children;
}

function AppContent() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [userRole, setUserRole] = useState(localStorage.getItem('role'));

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
      setUserRole(localStorage.getItem('role'));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setIsLoggedIn(false);
    setUserRole(null);
    navigate('/login');
  };

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">Банкоматы</Link>
          <div className="navbar-nav ms-auto">
            {isLoggedIn ? (
              <>
                <button className="nav-link btn btn-link text-light" onClick={handleLogout}>Выйти</button>
                {userRole === 'director' && <Link className="nav-link" to="/report">Отчет</Link>}
                {userRole === 'client' && <Link className="nav-link" to="/client-dashboard">Личный кабинет</Link>}
              </>
            ) : (
              <>
                <Link className="nav-link" to="/login">Войти</Link>
                <Link className="nav-link" to="/register">Регистрация</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <main className="container mt-4">
        <Routes>
          <Route path="/" element={<div className="jumbotron"><h2 className="display-4">Добро пожаловать в систему банкоматов</h2></div>} />
          <Route path="/login" element={!isLoggedIn ? <LoginForm setIsLoggedIn={setIsLoggedIn} setUserRole={setUserRole} /> : <Navigate to="/" replace />} />
          <Route path="/register" element={!isLoggedIn ? <RegisterForm /> : <Navigate to="/" replace />} />
          <Route
            path="/report"
            element={
              <ProtectedRoute allowedRoles={['director']}>
                <CommissionReport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/client-dashboard"
            element={
              <ProtectedRoute allowedRoles={['client']}>
                <ClientDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;