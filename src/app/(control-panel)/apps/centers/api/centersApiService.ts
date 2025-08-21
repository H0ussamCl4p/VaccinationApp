import { api } from '@/utils/api';
import { apiPath } from '@/config/runtimeConfig';

export interface CenterItem {
  id: string;
  name: string;
  address?: string;
  city?: string;
  country?: string;
  region?: string;
  phone?: string;
  email?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type NewCenterItem = Omit<CenterItem,'id'|'createdAt'|'updatedAt'>;

export const centersApiService = {
  list(): Promise<CenterItem[]> { return api.get(apiPath('centers')).json(); },
  create(data: NewCenterItem): Promise<CenterItem> { return api.post(apiPath('centers'), { json: data }).json(); },
  update(id: string, patch: Partial<NewCenterItem>): Promise<CenterItem> { return api.put(apiPath(`centers/${id}`), { json: patch }).json(); },
  async remove(id: string): Promise<void> { await api.delete(apiPath(`centers/${id}`)); },
};
