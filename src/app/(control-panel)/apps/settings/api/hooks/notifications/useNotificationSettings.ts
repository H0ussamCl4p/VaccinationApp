import { useQuery } from '@tanstack/react-query';
import { settingsApi } from '../../settingsApi';

export const notificationSettingsQueryKey = ['settings', 'notifications'] as const;

export function useNotificationSettings() {
	return useQuery({
		queryKey: notificationSettingsQueryKey,
		queryFn: settingsApi.getNotificationSettings
	});
}
