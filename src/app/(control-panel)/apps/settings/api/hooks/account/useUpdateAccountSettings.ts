import { useMutation, useQueryClient } from '@tanstack/react-query';
import { settingsApi } from '../../settingsApi';
import { accountSettingsQueryKey } from './useAccountSettings';

export function useUpdateAccountSettings() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: settingsApi.updateAccountSettings,
		onSuccess: (data) => {
			queryClient.setQueryData(accountSettingsQueryKey, data);
		}
	});
}
