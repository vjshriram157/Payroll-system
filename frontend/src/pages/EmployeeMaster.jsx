import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Plus, Save, User, Search, Edit2, X } from 'lucide-react'

const COUNTRY_CODES = [
  { c: '+1', n: 'US/CA (+1)' }, { c: '+20', n: 'Egypt (+20)' }, { c: '+27', n: 'South Africa (+27)' }, 
  { c: '+30', n: 'Greece (+30)' }, { c: '+31', n: 'Netherlands (+31)' }, { c: '+32', n: 'Belgium (+32)' }, 
  { c: '+33', n: 'France (+33)' }, { c: '+34', n: 'Spain (+34)' }, { c: '+36', n: 'Hungary (+36)' }, 
  { c: '+39', n: 'Italy (+39)' }, { c: '+40', n: 'Romania (+40)' }, { c: '+41', n: 'Switzerland (+41)' }, 
  { c: '+43', n: 'Austria (+43)' }, { c: '+44', n: 'UK (+44)' }, { c: '+45', n: 'Denmark (+45)' }, 
  { c: '+46', n: 'Sweden (+46)' }, { c: '+47', n: 'Norway (+47)' }, { c: '+48', n: 'Poland (+48)' }, 
  { c: '+49', n: 'Germany (+49)' }, { c: '+51', n: 'Peru (+51)' }, { c: '+52', n: 'Mexico (+52)' }, 
  { c: '+53', n: 'Cuba (+53)' }, { c: '+54', n: 'Argentina (+54)' }, { c: '+55', n: 'Brazil (+55)' }, 
  { c: '+56', n: 'Chile (+56)' }, { c: '+57', n: 'Colombia (+57)' }, { c: '+58', n: 'Venezuela (+58)' }, 
  { c: '+60', n: 'Malaysia (+60)' }, { c: '+61', n: 'Australia (+61)' }, { c: '+62', n: 'Indonesia (+62)' }, 
  { c: '+63', n: 'Philippines (+63)' }, { c: '+64', n: 'New Zealand (+64)' }, { c: '+65', n: 'Singapore (+65)' }, 
  { c: '+66', n: 'Thailand (+66)' }, { c: '+81', n: 'Japan (+81)' }, { c: '+82', n: 'South Korea (+82)' }, 
  { c: '+84', n: 'Vietnam (+84)' }, { c: '+86', n: 'China (+86)' }, { c: '+90', n: 'Turkey (+90)' }, 
  { c: '+91', n: 'India (+91)' }, { c: '+92', n: 'Pakistan (+92)' }, { c: '+93', n: 'Afghanistan (+93)' }, 
  { c: '+94', n: 'Sri Lanka (+94)' }, { c: '+95', n: 'Myanmar (+95)' }, { c: '+98', n: 'Iran (+98)' },
  { c: '+212', n: 'Morocco (+212)' }, { c: '+213', n: 'Algeria (+213)' }, { c: '+234', n: 'Nigeria (+234)' },
  { c: '+254', n: 'Kenya (+254)' }, { c: '+255', n: 'Tanzania (+255)' }, { c: '+351', n: 'Portugal (+351)' }, 
  { c: '+353', n: 'Ireland (+353)' }, { c: '+358', n: 'Finland (+358)' }, { c: '+370', n: 'Lithuania (+370)' }, 
  { c: '+371', n: 'Latvia (+371)' }, { c: '+372', n: 'Estonia (+372)' }, { c: '+380', n: 'Ukraine (+380)' }, 
  { c: '+381', n: 'Serbia (+381)' }, { c: '+385', n: 'Croatia (+385)' }, { c: '+420', n: 'Czechia (+420)' }, 
  { c: '+421', n: 'Slovakia (+421)' }, { c: '+852', n: 'Hong Kong (+852)' }, { c: '+856', n: 'Laos (+856)' }, 
  { c: '+880', n: 'Bangladesh (+880)' }, { c: '+886', n: 'Taiwan (+886)' }, { c: '+960', n: 'Maldives (+960)' }, 
  { c: '+961', n: 'Lebanon (+961)' }, { c: '+962', n: 'Jordan (+962)' }, { c: '+964', n: 'Iraq (+964)' }, 
  { c: '+965', n: 'Kuwait (+965)' }, { c: '+966', n: 'Saudi Arabia (+966)' }, { c: '+968', n: 'Oman (+968)' }, 
  { c: '+971', n: 'UAE (+971)' }, { c: '+972', n: 'Israel (+972)' }, { c: '+973', n: 'Bahrain (+973)' }, 
  { c: '+974', n: 'Qatar (+974)' }, { c: '+977', n: 'Nepal (+977)' }
];

const API_URL = 'http://localhost:5000/api/employees';

export default function EmployeeMaster() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState(null);
  
  const initialForm = {
    EMP_NAME: '', BASIC: '', HRA: '', 
    Conveyance: '', Medical_Allowance: '', Special_Allowance: '',
    Designation: '', Department: '', Location: '', PF_No: '', PF_UAN: '',
    Annual_Leave: '', Blood_Group: '', Date_of_Birth: '', 
    Date_of_Join: '', Country_Code: '+91', Contact: '', Address1: '', Address2: '', PinCode: '',
    isActive: true
  };
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get(API_URL);
      setEmployees(res.data);
    } catch (error) {
      alert("Connectivity Error: Cannot reach Firebase backend.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'Contact' && value && !/^\d*$/.test(value)) return;
    
    setForm(prev => {
      const updated = { ...prev, [name]: type === 'checkbox' ? checked : value };
      if (name === 'BASIC') {
        updated.HRA = value ? Math.round(Number(value) * 0.4).toString() : ''; // Smart HRA 40%
      }
      return updated;
    });
  };

  const handleEditClick = (emp) => {
    setEditingId(emp.id);
    setForm({
      EMP_NAME: emp.EMP_NAME || '',
      BASIC: emp.BASIC || '',
      HRA: emp.HRA || '',
      Conveyance: emp.Conveyance || '',
      Medical_Allowance: emp.Medical_Allowance || '',
      Special_Allowance: emp.Special_Allowance || '',
      Designation: emp.Designation || '',
      Department: emp.Department || '',
      Location: emp.Location || '',
      PF_No: emp.PF_No || '',
      PF_UAN: emp.PF_UAN || '',
      Annual_Leave: emp.Annual_Leave || '',
      Blood_Group: emp.Blood_Group || '',
      Date_of_Birth: emp.Date_of_Birth || '',
      Date_of_Join: emp.Date_of_Join || '',
      Country_Code: emp.Country_Code || '+91',
      Contact: emp.Contact || '',
      Address1: emp.Address1 || '',
      Address2: emp.Address2 || '',
      PinCode: emp.PinCode || '',
      isActive: emp.isActive !== false // defaults to true
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(initialForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.Date_of_Join && new Date(form.Date_of_Join) > new Date()) {
      alert("Validation Error: Date of Join cannot be in the future!");
      return;
    }
    
    if (editingId) {
      // Modify existing
      const payload = {
        ...form,
        BASIC: Number(form.BASIC),
        HRA: Number(form.HRA),
        Conveyance: Number(form.Conveyance || 0),
        Medical_Allowance: Number(form.Medical_Allowance || 0),
        Special_Allowance: Number(form.Special_Allowance || 0)
      };
      
      try {
        const res = await axios.put(`${API_URL}/${editingId}`, payload);
        const updated = employees.map(emp => emp.id === editingId ? { ...emp, ...res.data } : emp);
        setEmployees(updated);
      } catch(err) {
        alert("Failed to update on cloud.");
      }
    } else {
      // Create new
      const generatedCode = `EMP${Math.floor(Math.random()*10000)}`;
      const payload = {
        ...form, 
        EMP_ID: generatedCode,
        BASIC: Number(form.BASIC),
        HRA: Number(form.HRA),
        Conveyance: Number(form.Conveyance || 0),
        Medical_Allowance: Number(form.Medical_Allowance || 0),
        Special_Allowance: Number(form.Special_Allowance || 0)
      };
      
      try {
        const res = await axios.post(API_URL, payload);
        setEmployees([...employees, res.data]);
      } catch(err) {
        alert("Failed to save to cloud.");
      }
    }
    
    setEditingId(null);
    setForm(initialForm);
  };

  const filteredEmployees = employees.filter(emp => {
    const term = searchTerm.toLowerCase();
    const name = (emp.EMP_NAME || '').toLowerCase();
    const code = (emp.EMP_ID || '').toLowerCase();
    return name.includes(term) || code.includes(term);
  });

  return (
    <div className="page-container">
      <h1 className="card-title"><User size={24} /> Employee Master Dashboard</h1>
      
      <div className="grid-2">
        {/* ADD / EDIT EMPLOYEE FORM */}
        <div className="glass-panel" style={{ padding: '2rem', height: 'fit-content' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.2rem', color: 'var(--accent-primary)' }}>
              {editingId ? 'Modify Employee Record' : 'New Employee Record'}
            </h2>
            {editingId && (
              <button 
                type="button" 
                onClick={cancelEdit} 
                style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            )}
          </div>
          
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
            <div style={{ gridColumn: '1 / -1' }} className="form-group">
              <label>Employee Name</label>
              <input required type="text" name="EMP_NAME" value={form.EMP_NAME} onChange={handleChange} className="form-control" placeholder="e.g. John Doe" />
            </div>
            
            <div className="form-group">
              <label>Basic Salary</label>
              <input required type="number" name="BASIC" value={form.BASIC} onChange={handleChange} className="form-control" placeholder="10000" />
            </div>

            <div className="form-group">
              <label>HRA Allowance</label>
              <input type="number" name="HRA" value={form.HRA} onChange={handleChange} className="form-control" placeholder="5000" />
            </div>

            <div className="form-group">
              <label>Conveyance</label>
              <input type="number" name="Conveyance" value={form.Conveyance} onChange={handleChange} className="form-control" placeholder="1000" />
            </div>

            <div className="form-group">
              <label>Medical Allowance</label>
              <input type="number" name="Medical_Allowance" value={form.Medical_Allowance} onChange={handleChange} className="form-control" placeholder="1250" />
            </div>

            <div className="form-group">
              <label>Special Allowance</label>
              <input type="number" name="Special_Allowance" value={form.Special_Allowance} onChange={handleChange} className="form-control" placeholder="2000" />
            </div>

            <div className="form-group">
              <label>Designation</label>
              <input type="text" name="Designation" value={form.Designation} onChange={handleChange} className="form-control" placeholder="e.g. Software Engineer" />
            </div>

            <div className="form-group">
              <label>Department</label>
              <input type="text" name="Department" value={form.Department} onChange={handleChange} className="form-control" placeholder="e.g. Engineering" />
            </div>

            <div className="form-group">
              <label>Location</label>
              <input type="text" name="Location" value={form.Location} onChange={handleChange} className="form-control" placeholder="e.g. Chennai" />
            </div>

            <div className="form-group">
              <label>PF Number</label>
              <input type="text" name="PF_No" value={form.PF_No} onChange={handleChange} className="form-control" />
            </div>

            <div className="form-group">
              <label>PF UAN</label>
              <input type="text" name="PF_UAN" value={form.PF_UAN} onChange={handleChange} className="form-control" />
            </div>

            <div className="form-group">
              <label>Blood Group</label>
              <select name="Blood_Group" value={form.Blood_Group} onChange={handleChange} className="form-control">
                <option value="">Select Group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>

            <div className="form-group">
              <label>Contact #</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <select
                  name="Country_Code" 
                  value={form.Country_Code} 
                  onChange={handleChange} 
                  className="form-control" 
                  style={{ width: '130px' }}
                >
                  {COUNTRY_CODES.map(country => (
                    <option key={country.c} value={country.c}>{country.n}</option>
                  ))}
                </select>
                <input 
                  type="text" 
                  name="Contact" 
                  value={form.Contact} 
                  onChange={handleChange} 
                  className="form-control" 
                  style={{ flex: 1 }}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Date of Birth</label>
              <input type="date" name="Date_of_Birth" value={form.Date_of_Birth} onChange={handleChange} className="form-control" />
            </div>

            <div className="form-group">
              <label>Date of Join</label>
              <input type="date" name="Date_of_Join" value={form.Date_of_Join} onChange={handleChange} className="form-control" />
            </div>

            <div className="form-group" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '1rem', marginTop: '1.2rem' }}>
              <input type="checkbox" id="isActive" name="isActive" checked={form.isActive} onChange={handleChange} style={{ width: '20px', height: '20px' }} />
              <label htmlFor="isActive" style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-primary)', textTransform: 'none' }}>Active Employee</label>
            </div>

            <div style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <Save size={18} /> {editingId ? 'Update Record' : 'Save Employee'}
              </button>
            </div>
          </form>
        </div>

        {/* EMPLOYEE LIST TABLE */}
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Directory</h2>
            
            <div style={{ position: 'relative', width: '60%' }}>
              <Search size={16} style={{ position: 'absolute', left: '10px', top: '10px', color: 'var(--text-secondary)' }} />
              <input 
                type="text" 
                placeholder="Search name or ID..." 
                className="form-control"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ width: '100%', paddingLeft: '35px', paddingRight: '10px', paddingTop: '8px', paddingBottom: '8px' }}
              />
            </div>
          </div>
          
          <div className="data-table-container" style={{ flex: 1, maxHeight: '600px', overflowY: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Name</th>
                  <th>Basic</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? <tr><td colSpan="5">Loading...</td></tr> : 
                  filteredEmployees.length === 0 ? <tr><td colSpan="5" style={{textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)'}}>No records found.</td></tr> :
                  filteredEmployees.map(emp => (
                    <tr key={emp.id} style={{ opacity: emp.isActive === false ? 0.6 : 1 }}>
                      <td style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>{emp.EMP_ID}</td>
                      <td>{emp.EMP_NAME}</td>
                      <td>₹ {emp.BASIC}</td>
                      <td>
                        <span style={{ padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', background: emp.isActive !== false ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', color: emp.isActive !== false ? 'var(--success)' : 'var(--danger)' }}>
                           {emp.isActive !== false ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td>
                        <button 
                          onClick={() => handleEditClick(emp)} 
                          className="btn btn-secondary" 
                          style={{ padding: '0.4rem 0.6rem', fontSize: '0.8rem' }}
                        >
                          <Edit2 size={14} /> Edit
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
    </div>
  )
}
