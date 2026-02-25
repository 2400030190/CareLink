// Mock users for role-based login (academic / demo only)
export const MOCK_USERS = {
  admin: { id: '1', name: 'Admin User', email: 'admin@carelink.demo', role: 'admin', avatar: null },
  doctor: { id: '2', name: 'Dr. Sarah Chen', email: 'doctor@carelink.demo', role: 'doctor', avatar: null, specialty: 'General Physician' },
  patient: { id: '3', name: 'John Doe', email: 'patient@carelink.demo', role: 'patient', avatar: null },
  pharmacist: { id: '4', name: 'Emily Watson', email: 'pharmacist@carelink.demo', role: 'pharmacist', avatar: null },
};
