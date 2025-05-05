import { useMutation, useQueryClient } from '@tanstack/react-query';
import { settingsApi } from '../../settingsApi';
import { securitySettingsQueryKey } from './useSecuritySettings';

export function useUpdateSecuritySettings() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: settingsApi.updateSecuritySettings,
		onSuccess: (data) => {
			queryClient.setQueryData(securitySettingsQueryKey, data);
		}
	});
}
