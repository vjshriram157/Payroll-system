import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Clock, Plus } from 'lucide-react'

const API_URL = 'http://localhost:5000/api/transactions';
const EMP_API_URL = 'http://localhost:5000/api/employees';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [employees, setEmployees] = useState([]);
  
  const [form, setForm] = useState({
    Date: new Date().toISOString().split('T')[0],
    EMP_CODE: '',
    Leave: '',
    From_Date: '',
    To_Date: '',
    Overtime: ''
  });

  useEffect(() => {
    fetchTransactions();
    fetchEmployees();
  }, []);

  const fetchTransactions = async () => {
    try {
      const res = await axios.get(API_URL);
      setTransactions(res.data);
    } catch (error) {
      console.warn("Backend not reachable. Displaying dummy data.");
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await axios.get(EMP_API_URL);
      setEmployees(res.data);
    } catch (error) {
      alert("Failed to connect to backend server.");
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(API_URL, form);
      setTransactions([...transactions, res.data]);
    } catch(err) {
      alert("Failed to save transaction to Cloud Database.");
    }
  };

  return (
    <div className="page-container">
      <h1 className="card-title"><Clock size={24} /> Monthly Transactions</h1>
      
      <div className="grid-2">
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--accent-primary)' }}>Log Leaves / Overtime</h2>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
            
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label>Employee Code</label>
              <select 
                required 
                name="EMP_CODE" 
                value={form.EMP_CODE} 
                onChange={handleChange} 
                className="form-control" 
              >
                <option value="" disabled>Select Employee...</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.EMP_ID}>
                    {form.EMP_CODE === emp.EMP_ID ? emp.EMP_ID : `${emp.EMP_ID} - ${emp.EMP_NAME}`}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Leave Count (N)</label>
              <input type="number" name="Leave" value={form.Leave} onChange={handleChange} className="form-control" />
            </div>

            <div className="form-group">
              <label>Overtime Hours (N)</label>
              <input type="number" name="Overtime" value={form.Overtime} onChange={handleChange} className="form-control" />
            </div>

            <div className="form-group">
              <label>From Date (D)</label>
              <input type="date" name="From_Date" value={form.From_Date} onChange={handleChange} className="form-control" />
            </div>

            <div className="form-group">
              <label>To Date (D)</label>
              <input type="date" name="To_Date" value={form.To_Date} onChange={handleChange} className="form-control" />
            </div>

            <div style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <Plus size={18} /> Record Transaction
              </button>
            </div>
          </form>
        </div>

        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Recent Logs</h2>
          <div className="data-table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Emp Code</th>
                  <th>Leave Type</th>
                  <th>Duration (From/To)</th>
                  <th>Overtime (Hrs)</th>
                </tr>
              </thead>
              <tbody>
                {transactions.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                      No transactions recorded yet.
                    </td>
                  </tr>
                ) : (
                  transactions.map(t => (
                    <tr key={t.id}>
                      <td>{t.Date}</td>
                      <td style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>{t.EMP_CODE}</td>
                      <td style={{ color: 'var(--danger)' }}>{t.Leave || '-'}</td>
                      <td style={{ fontSize: '0.85rem' }}>
                        {t.From_Date && t.To_Date ? `${t.From_Date} to ${t.To_Date}` : '-'}
                      </td>
                      <td style={{ color: 'var(--success)', fontWeight: 600 }}>{t.Overtime ? `${t.Overtime} hrs` : '-'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
