export const SEED_USERS = [
  { id: 1, role: "admin",      name: "Sarah Chen",       email: "admin@mediconnect.com", password: "Admin@123",   phone: "555-0001", joined: "Jan 15, 2024" },
  { id: 2, role: "doctor",     name: "Dr. James Wright", email: "drwright@gmail.com",     password: "Doctor@123",  phone: "555-0002", specialty: "Cardiology", licenseNo: "ML-001234", joined: "Dec 10, 2023" },
  { id: 3, role: "patient",    name: "Alex Rivera",      email: "alex.rivera@gmail.com",  password: "Patient@123", phone: "555-0003", dob: "1990-05-15", joined: "Feb 3, 2024" },
  { id: 4, role: "pharmacist", name: "Maria Santos",     email: "pharma@mediconnect.com", password: "Pharma@123",  phone: "555-0004", pharmacy: "MediPharm", licenseNo: "PH-005678", joined: "Nov 5, 2023" },
];

export const APPTS = [
  { id:1, patient:"Alex Rivera",   doctor:"Dr. James Wright", date:"2025-03-10", time:"10:00 AM", status:"confirmed", type:"Cardiology Checkup" },
  { id:2, patient:"Emma Johnson",  doctor:"Dr. James Wright", date:"2025-03-11", time:"2:00 PM",  status:"pending",   type:"Follow-up" },
  { id:3, patient:"Carlos Mendez", doctor:"Dr. Sarah Park",   date:"2025-03-12", time:"11:00 AM", status:"completed", type:"General Consultation" },
  { id:4, patient:"Alex Rivera",   doctor:"Dr. Sarah Park",   date:"2025-03-14", time:"3:00 PM",  status:"pending",   type:"Lab Review" },
];

export const RX_DATA = [
  { id:1, patient:"Alex Rivera",   doctor:"Dr. James Wright", date:"2025-03-05", status:"active",    medications:["Lisinopril 10mg","Aspirin 81mg"],       diagnosis:"Hypertension" },
  { id:2, patient:"Emma Johnson",  doctor:"Dr. Sarah Park",   date:"2025-03-01", status:"dispensed", medications:["Amoxicillin 500mg"],                    diagnosis:"Bacterial Infection" },
  { id:3, patient:"Carlos Mendez", doctor:"Dr. James Wright", date:"2025-02-28", status:"pending",   medications:["Metformin 500mg","Vitamin D3"],          diagnosis:"Type 2 Diabetes" },
];

export const LABS = [
  { id:1, test:"Complete Blood Count", date:"2025-03-01", result:"Normal" },
  { id:2, test:"Lipid Panel",          date:"2025-03-01", result:"High LDL" },
  { id:3, test:"HbA1c",               date:"2025-02-20", result:"5.4% — Normal" },
];
