import { useQuery } from '@tanstack/react-query';
import { settingsApi } from '../../settingsApi';

export const planBillingSettingsQueryKey = ['settings', 'plan-billing'] as const;

export function usePlanBillingSettings() {
	return useQuery({
		queryKey: planBillingSettingsQueryKey,
		queryFn: settingsApi.getPlanBillingSettings
	});
}
