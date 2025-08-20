import { api } from '@/utils/api';
import { apiPath } from '@/config/runtimeConfig';

export interface VaccineCatalogItem {
  id: string;
  name: string;
  code?: string;
  manufacturer?: string;
}

export interface CenterCatalogItem {
  id: string;
  name: string;
  address?: string;
  city?: string;
  region?: string;
}

export const catalogApiService = {
  async listVaccines(): Promise<VaccineCatalogItem[]> {
    return api.get(apiPath('vaccines')).json();
  },
  async listCenters(): Promise<CenterCatalogItem[]> {
    return api.get(apiPath('centers')).json();
  },
};
