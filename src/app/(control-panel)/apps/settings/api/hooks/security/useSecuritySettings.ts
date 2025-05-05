import { useQuery } from '@tanstack/react-query';
import { settingsApi } from '../../settingsApi';

export const securitySettingsQueryKey = ['settings', 'security'] as const;

export function useSecuritySettings() {
	return useQuery({
		queryFn: settingsApi.getSecuritySettings,
		queryKey: securitySettingsQueryKey
	});
}
