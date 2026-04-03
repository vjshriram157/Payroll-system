import React, { useState } from 'react'
import axios from 'axios'
import { Banknote, RefreshCw, FileText, Download } from 'lucide-react'
import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'
import Papa from 'papaparse'
import { generateIndividualPayslip } from '../utils/generatePayslip'

const API_URL = 'http://localhost:5000/api/salary/calculate';

export default function Salary() {
  const [salaries, setSalaries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));

  const generateSalary = async () => {
    setLoading(true);
    try {
      const res = await axios.post(API_URL, { date: month });
      setSalaries(res.data);
    } catch (error) {
      alert("Error: Backend disconnected. Could not generate payroll from Cloud Database.");
    } finally {
      setLoading(false);
    }
  };

  const exportPDF = () => {
    try {
      const doc = new jsPDF();
      doc.text(`Salary Slips Run - ${month}`, 14, 15);

      // AutoTable generating directly from our active salaries object
      const tableColumn = ["Date", "Emp Code", "Name", "Basic", "HRA", "Gross", "PF", "ESI", "Net", "Take Home"];
      const tableRows = salaries.map(s => [
        s.Date, s.Emp_code, s.Emp_name, `Rs. ${s.Basic}`, `Rs. ${s.Hra}`, `Rs. ${s.Gross_Sal}`,
        s.PF, Number(s.ESI || 0).toFixed(2), Number(s.Net_Sal || 0).toFixed(2), `Rs. ${s.Take_home_sale}`
      ]);

      autoTable(doc, {
        head: [tableColumn],
        body: tableRows,
        startY: 20,
        styles: { fontSize: 8 }
      });
      doc.save(`Payroll_${month}_Slips.pdf`);
    } catch (err) {
      console.error(err);
      alert("Error generating PDF: " + err.message);
    }
  };

  const exportCSV = () => {
    const csv = Papa.unparse(salaries);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute("download", `Payroll_Dump_${month}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 className="card-title" style={{ margin: 0 }}><Banknote size={24} /> Salary Processing Center</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '0.5rem', marginRight: '0.5rem' }}>
            <button onClick={exportCSV} disabled={salaries.length === 0} className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', opacity: salaries.length === 0 ? 0.5 : 1, cursor: salaries.length === 0 ? 'not-allowed' : 'pointer' }}>
              <Download size={14} /> Extract CSV
            </button>
             <button onClick={exportPDF} disabled={salaries.length === 0} className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', background: salaries.length === 0 ? '#4b5563' : '#dc2626', opacity: salaries.length === 0 ? 0.5 : 1, cursor: salaries.length === 0 ? 'not-allowed' : 'pointer' }}>
               <FileText size={14} /> Generate Batch Slips
             </button>
          </div>
          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="form-control"
            style={{ padding: '0.4rem 1rem' }}
          />
          <button onClick={generateSalary} className="btn btn-primary" disabled={loading}>
            <RefreshCw size={18} className={loading ? 'animate-spin' : ''} /> {loading ? 'Processing...' : 'Generate Payroll'}
          </button>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <div className="data-table-container" style={{ overflowX: 'auto', paddingBottom: '1rem' }}>
          <table className="data-table" style={{ fontSize: '0.9rem', width: 'max-content', minWidth: '100%' }}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Emp Code</th>
                <th>Emp Name</th>
                <th>Basic</th>
                <th>Hra</th>
                <th style={{ color: 'var(--success)' }}>Gross Sal</th>
                <th style={{ color: 'var(--danger)' }}>PF (12%)</th>
                <th style={{ color: 'var(--danger)' }}>ESI (1.75%)</th>
                <th style={{ color: 'var(--danger)' }}>Ded.</th>
                <th>Net Sal</th>
                <th>Rounded</th>
                <th style={{ color: 'var(--accent-primary)', fontSize: '1rem' }}>Take Home</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {salaries.length === 0 ? <tr><td colSpan="13" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>Click Generate Payroll to process salary slips.</td></tr> :
                salaries.map((s, idx) => (
                  <tr key={idx}>
                    <td>{s.Date}</td>
                    <td style={{ fontWeight: 600 }}>{s.Emp_code}</td>
                    <td>{s.Emp_name}</td>
                    <td>{s.Basic}</td>
                    <td>{s.Hra}</td>
                    <td style={{ fontWeight: 600, color: 'var(--success)' }}>{s.Gross_Sal}</td>
                    <td style={{ color: 'var(--danger)' }}>{s.PF}</td>
                    <td style={{ color: 'var(--danger)' }}>{Number(s.ESI).toFixed(2)}</td>
                    <td style={{ color: 'var(--danger)' }}>{s.Deductions}</td>
                    <td>{s.Net_Sal.toFixed(2)}</td>
                    <td>{s.Rounded_off}</td>
                    <td style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--accent-primary)' }}>₹ {s.Take_home_sale}</td>
                    <td>
                      <button 
                        onClick={() => generateIndividualPayslip(s)} 
                        style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', borderRadius: '4px', background: 'var(--accent-primary)', color: 'white', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                      >
                        <FileText size={12} /> Slip
                      </button>
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
