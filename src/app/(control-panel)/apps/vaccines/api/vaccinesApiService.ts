import { api } from '@/utils/api';
import { apiPath } from '@/config/runtimeConfig';

export interface VaccineItem {
  id: string;
  name: string;
  code?: string;
  manufacturer?: string;
  requiredDoses?: number; // renamed from dosesRequired to match backend field name
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type NewVaccineItem = Omit<VaccineItem,'id'|'createdAt'|'updatedAt'>;

export const vaccinesApiService = {
  list(): Promise<VaccineItem[]> { return api.get(apiPath('vaccines')).json(); },
  create(data: NewVaccineItem): Promise<VaccineItem> { return api.post(apiPath('vaccines'), { json: data }).json(); },
  update(id: string, patch: Partial<NewVaccineItem>): Promise<VaccineItem> { return api.put(apiPath(`vaccines/${id}`), { json: patch }).json(); },
  async remove(id: string): Promise<void> { await api.delete(apiPath(`vaccines/${id}`)); },
};
