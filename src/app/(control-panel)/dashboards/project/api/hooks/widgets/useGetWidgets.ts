import { useQuery } from '@tanstack/react-query';
import { projectApi } from '../../projectApi';

export const widgetsQueryKey = ['projectDashboardApp', 'widgets'];

export const useGetWidgets = () => {
	return useQuery({
		queryFn: projectApi.getWidgets,
		queryKey: widgetsQueryKey
	});
};
