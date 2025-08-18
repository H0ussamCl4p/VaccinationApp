import { api } from '@/utils/api';
import { apiPath } from '@/config/runtimeConfig';
import { AppUser, NewAppUser } from '../types/User';

const toPayload = (u: NewAppUser) => ({ ...u });

export const usersApiService = {
  async list(): Promise<AppUser[]> {
  return api.get(apiPath('users')).json();
  },
  async create(data: NewAppUser): Promise<AppUser> {
  return api.post(apiPath('users'), { json: toPayload(data) }).json();
  },
  async update(id: string, patch: Partial<AppUser>): Promise<AppUser> {
  return api.put(apiPath(`users/${id}`), { json: patch }).json();
  },
  async remove(id: string): Promise<{ id: string }> {
  return api.delete(apiPath(`users/${id}`)).json();
  }
};
