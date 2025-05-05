import { API_BASE_URL } from '@/utils/api';

export const getApiUrl = (endpoint: string) => `${API_BASE_URL}/api${endpoint}`;
