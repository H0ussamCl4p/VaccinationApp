import { api, getGlobalHeaders } from '@/utils/api';
import ky from 'ky';
import { apiPath } from '@/config/runtimeConfig';
import { AppUser, NewAppUser, BackendUser } from '../types/User';

const toPayload = (u: NewAppUser) => ({ ...u });

export const usersApiService = {
  async list(): Promise<AppUser[]> {
    return api.get(apiPath('users')).json();
  },
  async listRoot(): Promise<{ totalUsers: number; users: BackendUser[] }> {
    return api.get('root/users').json(); // prefixUrl already includes /api
  },
  async listAdmin(): Promise<{ totalUsers: number; users: BackendUser[] } | BackendUser[] | AppUser[]> {
    return api.get('admin/users').json();
  },
  async create(data: NewAppUser): Promise<AppUser> {
  return api.post(apiPath('users'), { json: toPayload(data) }).json();
  },
  async createRoot(payload: {
    username: string;
    email: string;
    password: string;
    phoneNumber?: string;
    firstName: string;
    lastName: string;
    region?: string;
    department?: string;
    dateOfBirth?: string; // dd-MM-yyyy
    role: string; // ROLE_*
  }): Promise<any> {
    const body = { ...payload, role: payload.role.startsWith('ROLE_') ? payload.role : `ROLE_${payload.role.toUpperCase()}` };
    return api.post(`root/users`, { json: body }).json().catch(async (e) => {
      // Support empty body 201
      if (e instanceof SyntaxError) return body;
      throw e;
    });
  },
  async createAdmin(payload: {
    username: string;
    email: string;
    password: string;
    phoneNumber?: string;
    firstName: string;
    lastName: string;
    region?: string;
    department?: string;
    dateOfBirth?: string; // dd-MM-yyyy
    role: string; // ROLE_*
  }): Promise<any> {
    // Force absolute endpoint as requested (bypassing configured api base)
    const body = { ...payload, role: payload.role.startsWith('ROLE_') ? payload.role : `ROLE_${payload.role.toUpperCase()}` };
    return ky
      .post('http://localhost:8080/api/admin/users', {
        json: body,
        headers: {
          ...getGlobalHeaders()
        }
      })
      .json()
      .catch(async (e) => {
        if (e instanceof SyntaxError) return body; // tolerate empty body
        throw e;
      });
  },
  async update(id: string, patch: Partial<AppUser>): Promise<AppUser> {
  return api.put(apiPath(`users/${id}`), { json: patch }).json();
  },
  async remove(id: string): Promise<{ id: string }> {
  return api.delete(apiPath(`users/${id}`)).json();
  },
  // Root specific helpers
  async removeByEmail(email: string): Promise<void> {
    // Root endpoint: DELETE /api/root/users/{email}
    await api.delete(`root/users/${encodeURIComponent(email)}`);
  },
  async removeByEmailAdmin(email: string): Promise<void> {
    await api.delete(`admin/users/${encodeURIComponent(email)}`);
  },
  async updateRole(email: string, role: string): Promise<{ email: string; role: string }> {
    // Root role update may reside under /root/users/{email}/role; fallback kept previously but aligning with root pattern
    const backendRole = role.startsWith('ROLE_') ? role : `ROLE_${role.toUpperCase()}`;
    // Some backends return 200/204 with no body -> calling .json() would throw SyntaxError.
    // We manually process the Response to tolerate empty bodies.
    const response = await api.put(`root/users/${encodeURIComponent(email)}/role`, { json: { role: backendRole } });
    if (response.status === 204) {
      return { email, role: backendRole };
    }
    try {
      const data = await response.json();
      // Ensure shape
      if (!data || typeof data !== 'object') return { email, role: backendRole };
      return {
        email: (data as any).email || email,
        role: (data as any).role || backendRole
      };
    } catch (e) {
      // Fallback when body isn't JSON/empty
      return { email, role: backendRole };
    }
  }
};
