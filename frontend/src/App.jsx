import { useState } from 'react'
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom'
import { LayoutDashboard, Users, Clock, Banknote, User, LogOut } from 'lucide-react'
import './App.css'
import Dashboard from './pages/Dashboard'
import EmployeeMaster from './pages/EmployeeMaster'
import Transactions from './pages/Transactions'
import Salary from './pages/Salary'
import Login from './pages/Login'
import { AuthProvider, useAuth } from './context/AuthContext'

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="brand">
        <Banknote size={28} />
        PayFlow
      </div>
      <div className="nav-links">
        <NavLink to="/" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>
        <NavLink to="/employees" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <Users size={20} />
          Employee Master
        </NavLink>
        <NavLink to="/transactions" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <Clock size={20} />
          Transactions
        </NavLink>
        <NavLink to="/salary" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <Banknote size={20} />
          Salary Slips
        </NavLink>
      </div>
    </div>
  )
}

function MainLayout({ children }) {
  const { user, logout } = useAuth();
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <header className="top-header">
          <h2 className="text-xl" style={{fontFamily: 'Outfit', color: '#f8fafc'}}>Active Workspace</h2>
          <div className="header-user">
            <span>{user?.email || 'Admin'}</span>
            <div className="avatar"><User size={18} /></div>
            <button onClick={logout} style={{ marginLeft: '1rem', background: 'rgba(239, 68, 68, 0.1)', border: 'none', color: 'var(--danger)', display: 'flex', padding: '0.4rem', borderRadius: '8px', cursor: 'pointer' }}>
              <LogOut size={18} />
            </button>
          </div>
        </header>
        <div className="page-wrapper">
          {children}
        </div>
      </div>
    </div>
  )
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/*" element={
        <ProtectedRoute>
          <MainLayout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/employees" element={<EmployeeMaster />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/salary" element={<Salary />} />
            </Routes>
          </MainLayout>
        </ProtectedRoute>
      } />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
