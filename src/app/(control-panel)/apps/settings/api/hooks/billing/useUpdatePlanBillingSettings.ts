import { useMutation, useQueryClient } from '@tanstack/react-query';
import { settingsApi } from '../../settingsApi';
import { planBillingSettingsQueryKey } from './usePlanBillingSettings';

export function useUpdatePlanBillingSettings() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: settingsApi.updatePlanBillingSettings,
		onSuccess: (data) => {
			queryClient.setQueryData(planBillingSettingsQueryKey, data);
		}
	});
}
