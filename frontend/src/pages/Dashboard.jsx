import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Users, Clock, Banknote, TrendingUp } from 'lucide-react'
import axios from 'axios'

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    recentLeaves: 0,
    estPayroll: '₹0'
  });

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      // Fetch Employees
      const res = await axios.get('http://localhost:5000/api/employees');
      const employees = res.data;
      const activeEmployees = employees.filter(e => e.isActive !== false);

      // Fetch Transactions
      const tRes = await axios.get('http://localhost:5000/api/transactions');
      const transactions = tRes.data;

      // Calculate Sums
      const totalLeaves = transactions.reduce((sum, t) => sum + (Number(t.Leave) || 0), 0);
      
      const totalEstimatedGross = activeEmployees.reduce((sum, e) => {
        return sum + (Number(e.BASIC) || 0) + (Number(e.HRA) || 0);
      }, 0);

      const formatCurrency = (val) => {
        if (val >= 100000) return `₹${(val / 100000).toFixed(2)}L`;
        if (val >= 1000) return `₹${(val / 1000).toFixed(1)}K`;
        return `₹${val}`;
      };

      setStats({
        totalEmployees: activeEmployees.length,
        recentLeaves: totalLeaves,
        estPayroll: formatCurrency(totalEstimatedGross)
      });
    } catch (error) {
      console.error("Failed to load dashboard stats", error);
    }
  };

  return (
    <div className="page-container">
      <h1 className="card-title" style={{ fontSize: '2rem' }}>Welcome to PayFlow, Admin</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Manage employees, track leaves, and generate beautiful salary slips automatically.
      </p>

      <div className="grid-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.9rem' }}>Total Employees</p>
              <h2 style={{ fontSize: '2.5rem', color: 'var(--text-primary)', margin: '0.5rem 0' }}>{stats.totalEmployees}</h2>
            </div>
            <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '1rem', borderRadius: '50%', color: 'var(--accent-primary)' }}>
              <Users size={32} />
            </div>
          </div>
          <Link to="/employees" className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', marginTop: '1.5rem' }}>
            Manage Roster
          </Link>
        </div>

        <div className="glass-panel" style={{ padding: '2rem', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.9rem' }}>Recent Leaves</p>
              <h2 style={{ fontSize: '2.5rem', color: 'var(--text-primary)', margin: '0.5rem 0' }}>{stats.recentLeaves}</h2>
            </div>
            <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '1rem', borderRadius: '50%', color: 'var(--success)' }}>
              <Clock size={32} />
            </div>
          </div>
          <Link to="/transactions" className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', marginTop: '1.5rem' }}>
            View Transactions
          </Link>
        </div>

        <div className="glass-panel" style={{ padding: '2rem', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.9rem' }}>Est. Payroll (Monthly)</p>
              <h2 style={{ fontSize: '2.5rem', color: 'var(--text-primary)', margin: '0.5rem 0' }}>{stats.estPayroll}</h2>
            </div>
            <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '1rem', borderRadius: '50%', color: '#f59e0b' }}>
              <TrendingUp size={32} />
            </div>
          </div>
          <Link to="/salary" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1.5rem' }}>
            Process Salary
          </Link>
        </div>

      </div>
    </div>
  )
}
