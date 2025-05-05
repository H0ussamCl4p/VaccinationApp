import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '../../analyticsApi';

export const widgetsQueryKey = ['analyticsDashboardApp', 'widgets'];

export const useGetWidgets = () => {
	return useQuery({
		queryFn: analyticsApi.getWidgets,
		queryKey: widgetsQueryKey
	});
};
