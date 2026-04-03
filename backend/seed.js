const { db } = require('./firebase.js');

const employees = [
  { EMP_ID: "E001", EMP_NAME: "Alex Rivera", BASIC: "35000", HRA: "14000", Conveyance: "1500", Medical_Allowance: "1250", Special_Allowance: "2000", Designation: "Frontend Engineer", Department: "Engineering", Location: "New York", PF_No: "PF-NY-1234", PF_UAN: "100123456789", Blood_Group: "O+", Contact: "8392817291", Country_Code: "+1", Date_of_Birth: "1992-05-14", Date_of_Join: "2021-03-10", isActive: true },
  { EMP_ID: "E002", EMP_NAME: "Sofia Martinez", BASIC: "45000", HRA: "18000", Conveyance: "2000", Medical_Allowance: "1250", Special_Allowance: "2500", Designation: "Product Manager", Department: "Product", Location: "London", PF_No: "PF-LD-8899", PF_UAN: "100987654321", Blood_Group: "B+", Contact: "9123847562", Country_Code: "+44", Date_of_Birth: "1988-11-22", Date_of_Join: "2019-07-01", isActive: true },
  { EMP_ID: "E003", EMP_NAME: "James Chen", BASIC: "55000", HRA: "22000", Conveyance: "2500", Medical_Allowance: "1500", Special_Allowance: "3000", Designation: "Senior Backend Eng", Department: "Engineering", Location: "Singapore", PF_No: "PF-SG-4567", PF_UAN: "100456123789", Blood_Group: "A-", Contact: "7829103847", Country_Code: "+65", Date_of_Birth: "1995-02-18", Date_of_Join: "2023-01-15", isActive: true },
  { EMP_ID: "E004", EMP_NAME: "Priya Sharma", BASIC: "65000", HRA: "26000", Conveyance: "3000", Medical_Allowance: "2000", Special_Allowance: "4000", Designation: "Lead Data Scientist", Department: "Data Analytics", Location: "Mumbai", PF_No: "PF-MB-9988", PF_UAN: "100998877665", Blood_Group: "AB+", Contact: "9876543210", Country_Code: "+91", Date_of_Birth: "1990-08-30", Date_of_Join: "2020-11-05", isActive: true },
  { EMP_ID: "E005", EMP_NAME: "Arthur Pendelton", BASIC: "40000", HRA: "16000", Conveyance: "1500", Medical_Allowance: "1250", Special_Allowance: "1800", Designation: "HR Specialist", Department: "Human Resources", Location: "Toronto", PF_No: "PF-TO-1122", PF_UAN: "100223344556", Blood_Group: "O-", Contact: "6543210987", Country_Code: "+1", Date_of_Birth: "1985-04-12", Date_of_Join: "2018-02-20", isActive: true },
  { EMP_ID: "E006", EMP_NAME: "Liam O'Connor", BASIC: "38000", HRA: "15200", Conveyance: "1800", Medical_Allowance: "1250", Special_Allowance: "2000", Designation: "DevOps Engineer", Department: "Operations", Location: "Dublin", PF_No: "PF-DB-3344", PF_UAN: "100445566778", Blood_Group: "B-", Contact: "7123456789", Country_Code: "+353", Date_of_Birth: "1993-09-25", Date_of_Join: "2022-06-14", isActive: true },
  { EMP_ID: "E007", EMP_NAME: "Zara Ali", BASIC: "72000", HRA: "28800", Conveyance: "3500", Medical_Allowance: "2500", Special_Allowance: "5000", Designation: "Sales Director", Department: "Sales", Location: "Dubai", PF_No: "PF-DX-5566", PF_UAN: "100667788990", Blood_Group: "A+", Contact: "8899776655", Country_Code: "+971", Date_of_Birth: "1991-12-05", Date_of_Join: "2021-08-08", isActive: true },
  { EMP_ID: "E008", EMP_NAME: "Wei Zhang", BASIC: "48000", HRA: "19200", Conveyance: "1200", Medical_Allowance: "1500", Special_Allowance: "2100", Designation: "QA Lead", Department: "Quality Control", Location: "Beijing", PF_No: "PF-BJ-7788", PF_UAN: "100889900112", Blood_Group: "O+", Contact: "9988776655", Country_Code: "+86", Date_of_Birth: "1989-03-22", Date_of_Join: "2017-05-19", isActive: true },
  { EMP_ID: "E009", EMP_NAME: "Emma Watson", BASIC: "32000", HRA: "12800", Conveyance: "1000", Medical_Allowance: "1000", Special_Allowance: "1500", Designation: "Support Exec", Department: "Customer Support", Location: "London", PF_No: "PF-LD-9900", PF_UAN: "100001122334", Blood_Group: "AB-", Contact: "7766554433", Country_Code: "+44", Date_of_Birth: "1996-07-11", Date_of_Join: "2024-01-02", isActive: true },
  { EMP_ID: "E010", EMP_NAME: "Rafael Silva", BASIC: "50000", HRA: "20000", Conveyance: "2000", Medical_Allowance: "1500", Special_Allowance: "3000", Designation: "UX Designer", Department: "Design", Location: "Sao Paulo", PF_No: "PF-SP-2233", PF_UAN: "100224466880", Blood_Group: "B+", Contact: "5544332211", Country_Code: "+55", Date_of_Birth: "1987-10-19", Date_of_Join: "2022-11-30", isActive: true },
];

const seedData = async () => {
    try {
        console.log("Emptying previous records...");
        const snapshot = await db.collection('employees').get();
        const batch = db.batch();
        snapshot.docs.forEach((doc) => {
            batch.delete(doc.ref);
        });
        await batch.commit();

        console.log("Planting exactly 10 robust employees...");
        for (const emp of employees) {
            await db.collection('employees').add(emp);
        }
        
        console.log("Seeding Database Successful!");
        process.exit(0);
    } catch(err) {
        console.error("Failed to seed:", err);
        process.exit(1);
    }
}

seedData();
