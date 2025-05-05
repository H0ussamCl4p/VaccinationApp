import { useQuery } from '@tanstack/react-query';
import { financeApi } from '../../financeApi';

export const widgetsQueryKey = ['financeDashboardApp', 'widgets'];

export const useGetWidgets = () => {
	return useQuery({
		queryFn: financeApi.getWidgets,
		queryKey: widgetsQueryKey
	});
};
