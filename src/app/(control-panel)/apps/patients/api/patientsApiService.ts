import { api } from '@/utils/api';
import { apiPath } from '@/config/runtimeConfig';
import { NewPatient, Patient, VaccineAssignment } from '../types/Patient';

const toPayload = (p: NewPatient) => ({
  ...p,
  gender: p.gender?.toUpperCase?.() || p.gender,
  first_name_ar: p.firstNameAr,
  last_name_ar: p.lastNameAr,
  firstNameAr: undefined,
  lastNameAr: undefined,
});

export const patientsApiService = {
  async list(params?: { q?: string; page?: number; size?: number }): Promise<{ content: Patient[]; totalElements: number; page: number; size: number } | Patient[]> {
    // Support simple array response or paginated object.
    const searchParams = new URLSearchParams();
    if (params?.q) searchParams.set('q', params.q);
    if (typeof params?.page === 'number') searchParams.set('page', String(params.page));
    if (typeof params?.size === 'number') searchParams.set('size', String(params.size));
    const query = searchParams.toString();
    const url = query ? `${apiPath('patients')}?${query}` : apiPath('patients');
    return api.get(url).json();
  },
  async getById(id: string): Promise<Patient> {
    return api.get(apiPath(`patients/${id}`)).json();
  },
  async create(data: NewPatient): Promise<Patient> {
    return api.post(apiPath('patients'), { json: toPayload(data) }).json();
  },
  async update(id: string, patch: Partial<Patient>): Promise<Patient> {
    return api.put(apiPath(`patients/${id}`), { json: patch }).json();
  },
  async remove(id: string): Promise<void> {
    await api.delete(apiPath(`patients/${id}`));
  },
  async assignVaccine(id: string, assignment: Omit<VaccineAssignment,'id'>): Promise<Patient> {
    return api.post(apiPath(`patients/${id}/vaccines`), { json: assignment }).json();
  }
};
