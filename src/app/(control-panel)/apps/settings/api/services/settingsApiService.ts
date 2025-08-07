import { api } from '@/utils/api';
import type {
	SettingsAccount,
	SettingsSecurity
} from '../types';

export const settingsApiService = {
	getAccountSettings: () => api.get(`mock/app-account-settings/0`).json<SettingsAccount>(),

	updateAccountSettings: (data: SettingsAccount) => api.put(`mock/app-account-settings/0`, { json: data }).json(),

	
	getSecuritySettings: () => api.get(`mock/app-security-settings/0`).json<SettingsSecurity>(),

	updateSecuritySettings: (data: SettingsSecurity) => api.put(`mock/app-security-settings/0`, { json: data }).json(),
	
};
