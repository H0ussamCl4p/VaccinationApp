import { useQuery } from '@tanstack/react-query';
import { settingsApi } from '../../settingsApi';

export const accountSettingsQueryKey = ['settings', 'account'] as const;

export function useAccountSettings() {
	return useQuery({
		queryFn: settingsApi.getAccountSettings,
		queryKey: accountSettingsQueryKey
	});
}
