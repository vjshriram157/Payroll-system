const express = require('express');
const router = express.Router();
const { db } = require('../firebase');

// Constants for Deductions based on basic salary
// Usually PF is 12% of Basic. ESI is 1.75% of Gross or Basic.
// We'll use values: PF = 12% of Basic, ESI = 1.75% of Basic for this example.
const PF_PERCENT = 0.12; 
const ESI_PERCENT = 0.0175;

// POST calculate salary for an employee / month
router.post('/calculate', async (req, res) => {
  try {
    const { date } = req.body; // e.g. "2026-04" 
    
    // Fetch all employees and transactions
    const empSnapshot = await db.collection('employees').get();
    const allEmployees = empSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    
    // STRICT FILTER: Only Active Employees
    const activeEmployees = allEmployees.filter(emp => emp.isActive !== false);

    const transSnapshot = await db.collection('transactions').get();
    const transactions = transSnapshot.docs.map(doc => doc.data());

    const salarySlips = activeEmployees.map(emp => {
      const basic = Number(emp.BASIC) || 0;
      const hra = Number(emp.HRA) || 0;
      const conveyance = Number(emp.Conveyance) || 0;
      const medical = Number(emp.Medical_Allowance) || 0;
      const special = Number(emp.Special_Allowance) || 0;
      
      const grossSal = basic + hra + conveyance + medical + special;

      // Extract LOP (Loss of Pay)
      const empTransactions = transactions.filter(t => t.EMP_CODE === (emp.EMP_ID || emp.id));
      const totalLeaves = empTransactions.reduce((sum, t) => sum + (Number(t.Leave) || 0), 0);
      const totalOvertime = empTransactions.reduce((sum, t) => sum + (Number(t.Overtime) || 0), 0);
      
      const ratePerDay = basic / 30;
      const lop = totalLeaves * ratePerDay;
      const deductions = Math.round(lop);

      // Calculations Post LOP
      const netBasic = basic - lop;
      const pf = netBasic > 0 ? (netBasic * PF_PERCENT) : 0;
      const esi = netBasic > 0 ? (netBasic * ESI_PERCENT) : 0;

      const netSal = grossSal - pf - esi - deductions;
      const roundedOff = Math.round(netSal);
      
      return {
        Date: date || new Date().toISOString().split('T')[0],
        Emp_code: emp.EMP_ID || emp.id,
        Emp_name: emp.EMP_NAME || 'Unknown',
        Date_of_Join: emp.Date_of_Join,
        Designation: emp.Designation,
        Department: emp.Department,
        Location: emp.Location,
        PF_No: emp.PF_No,
        PF_UAN: emp.PF_UAN,
        Basic: basic,
        Hra: hra,
        Conveyance: conveyance,
        Medical_Allowance: medical,
        Special_Allowance: special,
        Gross_Sal: grossSal,
        PF: pf,
        ESI: esi,
        Deductions: deductions,
        Net_Sal: netSal,
        Rounded_off: roundedOff,
        Take_home_sale: roundedOff
      };
    });

    res.status(200).json(salarySlips);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
