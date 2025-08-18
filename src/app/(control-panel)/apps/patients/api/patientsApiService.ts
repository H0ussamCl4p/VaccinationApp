import { api } from '@/utils/api';
import { apiPath } from '@/config/runtimeConfig';
import { NewPatient, Patient, VaccineAssignment } from '../types/Patient';

const toPayload = (p: NewPatient) => ({ ...p });

export const patientsApiService = {
  async list(): Promise<Patient[]> {
  return api.get(apiPath('patients')).json();
  },
  async create(data: NewPatient): Promise<Patient> {
  return api.post(apiPath('patients'), { json: toPayload(data) }).json();
  },
  async update(id: string, patch: Partial<Patient>): Promise<Patient> {
  return api.put(apiPath(`patients/${id}`), { json: patch }).json();
  },
  async assignVaccine(id: string, assignment: Omit<VaccineAssignment,'id'>): Promise<Patient> {
  return api.post(apiPath(`patients/${id}/vaccines`), { json: assignment }).json();
  }
};
