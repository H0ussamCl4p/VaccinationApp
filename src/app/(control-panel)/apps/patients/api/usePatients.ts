import { useState, useCallback } from 'react';
import { NewPatient, Patient, VaccineAssignment } from '../types/Patient';
import { v4 as uuid } from 'uuid';

// TEMP in-memory store (replace with real API integration)
export function usePatients() {
  const [patients, setPatients] = useState<Patient[]>([]);

  const addPatient = useCallback((data: NewPatient) => {
    const now = new Date().toISOString();
    const newPatient: Patient = {
      id: uuid(),
      createdAt: now,
      updatedAt: now,
      nationality: data.nationality,
      countryCode: data.countryCode,
      country: data.country,
      city: data.city,
      ...data,
    };
    setPatients((prev) => [newPatient, ...prev]);
    return newPatient;
  }, []);

  const updatePatient = useCallback((id: string, patch: Partial<Patient>) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString() } : p));
  }, []);

  const assignVaccine = useCallback((id: string, assignment: Omit<VaccineAssignment,'id'|'status'> & { status?: VaccineAssignment['status'] }) => {
    setPatients(prev => prev.map(p => {
      if (p.id !== id) return p;
      const newAssignment: VaccineAssignment = {
        id: uuid(),
        status: assignment.status || 'pending',
        ...assignment,
      };
      return { ...p, vaccineAssignments: [newAssignment, ...(p.vaccineAssignments || [])], updatedAt: new Date().toISOString() };
    }));
  }, []);

  return { patients, addPatient, updatePatient, assignVaccine };
}
