export interface VaccineAssignment {
  id: string;
  vaccineName: string;
  scheduledDate: string; // ISO
  status: 'pending' | 'completed' | 'missed';
  notes?: string;
  centerId?: string;
  centerName?: string;
}

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  firstNameAr?: string; // Arabic given name
  lastNameAr?: string;  // Arabic family name
  dateOfBirth: string; // ISO date
  gender: 'male' | 'female' | 'other';
  nationality?: string;
  countryCode?: string; // ISO code
  country?: string;
  city?: string;
  phone?: string;
  email?: string;
  address?: string;
  cin?: string; // National ID (CIN)
  passport?: string;
  vaccineAssignments?: VaccineAssignment[];
  createdAt: string;
  updatedAt: string;
}

export type NewPatient = Omit<Patient, 'id' | 'createdAt' | 'updatedAt' | 'vaccineAssignments'> & { vaccineAssignments?: VaccineAssignment[] };
