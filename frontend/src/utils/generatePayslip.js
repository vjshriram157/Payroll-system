import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { numberToWords } from './numberToWords';

export function generateIndividualPayslip(empData) {
  const doc = new jsPDF();

  const monthName = new Date(empData.Date).toLocaleString('default', { month: 'long', year: 'numeric' });

  // 1. Header Section
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text("Payflow Technologies Pvt Ltd", 105, 20, { align: "center" });

  doc.setFontSize(11);
  doc.text(`Payslip for the month of ${monthName}`, 105, 28, { align: "center" });

  // 2. Employee Details Grid Box
  doc.setLineWidth(0.5);
  doc.rect(14, 34, 182, 40); 
  
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  
  // Left Column
  doc.text(`Name:`, 16, 40);         doc.text(`${empData.Emp_name || '-'}`, 50, 40);
  doc.text(`Joining Date:`, 16, 46); doc.text(`${empData.Date_of_Join || '-'}`, 50, 46);
  doc.text(`Designation:`, 16, 52);  doc.text(`${empData.Designation || '-'}`, 50, 52);
  doc.text(`Department:`, 16, 58);   doc.text(`${empData.Department || '-'}`, 50, 58);
  doc.text(`Location:`, 16, 64);     doc.text(`${empData.Location || '-'}`, 50, 64);
  doc.text(`DAYS IN MONTH:`, 16, 70); doc.text(`30`, 50, 70);
  
  doc.line(105, 34, 105, 74); // Center dividing line

  // Right Column
  doc.text(`Employee No:`, 108, 40);   doc.text(`${empData.Emp_code || '-'}`, 145, 40);
  doc.text(`Bank Name:`, 108, 46);     doc.text(`-`, 145, 46);
  doc.text(`Bank Account No:`, 108, 52);doc.text(`-`, 145, 52);
  doc.text(`PAN Number:`, 108, 58);    doc.text(`-`, 145, 58);
  doc.text(`PF No:`, 108, 64);         doc.text(`${empData.PF_No || '-'}`, 145, 64);
  doc.text(`PF UAN:`, 108, 70);        doc.text(`${empData.PF_UAN || '-'}`, 145, 70);

  // 3. Earnings & Deductions Table
  const formatCurrency = (val) => Number(val || 0).toFixed(2);
  const totalDeductions = Number(empData.PF) + Number(empData.ESI);

  autoTable(doc, {
    startY: 78,
    theme: 'grid',
    headStyles: { fillColor: [245, 245, 245], textColor: [0, 0, 0], fontStyle: 'bold', halign: 'center' },
    bodyStyles: { fontSize: 9 },
    columnStyles: {
      0: { halign: 'left' },
      1: { halign: 'right' },
      2: { halign: 'right' },
      3: { halign: 'left' },
      4: { halign: 'right' }
    },
    head: [[
      { content: 'Earnings', colSpan: 1 }, 
      { content: 'Master', colSpan: 1 }, 
      { content: 'Actual', colSpan: 1 }, 
      { content: 'Deductions', colSpan: 1 }, 
      { content: 'Actual', colSpan: 1 }
    ]],
    body: [
      ['BASIC', formatCurrency(empData.Basic), formatCurrency(empData.Basic), 'PF', formatCurrency(empData.PF)],
      ['HRA', formatCurrency(empData.Hra), formatCurrency(empData.Hra), 'ESI', formatCurrency(empData.ESI)],
      ['CONVEYANCE', formatCurrency(empData.Conveyance), formatCurrency(empData.Conveyance), 'PROF TAX', '0.00'],
      ['MEDICAL ALLOWANCE', formatCurrency(empData.Medical_Allowance), formatCurrency(empData.Medical_Allowance), '', ''],
      ['SPECIAL ALLOWANCE', formatCurrency(empData.Special_Allowance), formatCurrency(empData.Special_Allowance), '', ''],
      ['', '', '', '', ''],
      ['', '', '', '', '']
    ],
    foot: [[
      { content: 'Total Earnings: INR.', styles: { fontStyle: 'bold', halign: 'left' } }, 
      { content: formatCurrency(empData.Gross_Sal), styles: { halign: 'right' } }, 
      { content: formatCurrency(empData.Gross_Sal), styles: { fontStyle: 'bold', halign: 'right' } },
      { content: 'Total Deductions: INR.', styles: { fontStyle: 'bold', halign: 'left' } },
      { content: formatCurrency(totalDeductions), styles: { fontStyle: 'bold', halign: 'right' } }
    ]]
  });

  const finalY = doc.lastAutoTable.finalY || 150;
  
  // 4. Footer
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text(`Net Pay for the month:\t\t ${formatCurrency(empData.Take_home_sale)}`, 14, finalY + 10);
  
  doc.setFont('helvetica', 'italic');
  doc.text(`(Rupees ${numberToWords(Math.round(empData.Take_home_sale))})`, 14, finalY + 18);

  doc.setLineWidth(0.2);
  doc.line(14, finalY + 25, 196, finalY + 25); // separation line
  
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(150);
  doc.text("This is a system generated payslip and does not require a signature", 105, finalY + 30, { align: "center" });

  // Download
  doc.save(`Payslip_${empData.Emp_code}_${empData.Date}.pdf`);
}
