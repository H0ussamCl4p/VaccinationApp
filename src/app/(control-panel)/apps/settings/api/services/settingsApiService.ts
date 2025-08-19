import { api } from '@/utils/api';
import type { SettingsAccount, SettingsSecurity } from '../types';

// Map API /me response to SettingsAccount structure
function mapProfileToAccount(me: any): SettingsAccount {
	if (!me || typeof me !== 'object') return {};
	return {
		id: me.id || me.username || me.email,
		name: me.firstName || '',
		username: me.lastName || '',
		title: '', // backend has no title field
		company: me.department || '',
		role: (me.role || '').replace(/^ROLE_/i, '').toLowerCase(),
		email: me.email || '',
		phone: me.phoneNumber || '',
		country: me.region || '',
		language: 'en' // default; adjust when backend supplies
	};
}

export const settingsApiService = {
	// Existing mock (kept for fallback / storybook usage)
	getAccountSettingsMock: () => api.get(`mock/app-account-settings/0`).json<SettingsAccount>(),

	// Real profile fetch
	getAccountSettings: async () => {
		try {
			const raw = await api.get('me').json<any>();
			return mapProfileToAccount(raw);
		} catch (e) {
			// Fallback to mock if real endpoint fails (e.g., dev without backend)
			try {
				return await settingsApiService.getAccountSettingsMock();
			} catch {
				return {} as SettingsAccount;
			}
		}
	},

	updateAccountSettings: (data: SettingsAccount) => api.put(`mock/app-account-settings/0`, { json: data }).json(),

	
	// Real security settings: currently only two-factor flag lives on /me
	getSecuritySettings: async (): Promise<SettingsSecurity> => {
		try {
			const me = await api.get('me').json<any>();
			return {
				id: me.id || me.username || me.email || 'me',
				twoStepVerification: Boolean(me.twoFactorEnabled)
			};
		} catch (e) {
			// Fallback to mock for dev without backend
			try {
				return await api.get('mock/app-security-settings/0').json<SettingsSecurity>();
			} catch {
				return { id: 'me', twoStepVerification: false } as SettingsSecurity;
			}
		}
	},

	// Deprecated generic update (left for compatibility if needed)
	updateSecuritySettings: (data: SettingsSecurity) => api.put(`mock/app-security-settings/0`, { json: data }).json(),

	// Real 2FA enable/disable endpoint (requires bearer token set globally) - backend expects PUT
	setTwoFactor: (enabled: boolean) =>
		api
			.put('auth/me/two-factor', { json: { enabled } })
			.json<{ enabled?: boolean; twoFactorEnabled?: boolean; message?: string; timestamp?: string }>(),

	changePassword: (payload: { currentPassword: string; newPassword: string }) =>
		api.put('auth/change-password', { json: payload }).json<{ message: string; timestamp?: string }>(),
	
};
