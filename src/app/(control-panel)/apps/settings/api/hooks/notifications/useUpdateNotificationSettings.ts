import { useMutation, useQueryClient } from '@tanstack/react-query';
import { settingsApi } from '../../settingsApi';
import { notificationSettingsQueryKey } from './useNotificationSettings';

export function useUpdateNotificationSettings() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: settingsApi.updateNotificationSettings,
		onSuccess: (data) => {
			queryClient.setQueryData(notificationSettingsQueryKey, data);
		}
	});
}
