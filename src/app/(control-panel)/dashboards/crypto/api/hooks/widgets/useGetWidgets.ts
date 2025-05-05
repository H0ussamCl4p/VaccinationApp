import { useQuery } from '@tanstack/react-query';
import { cryptoApi } from '../../cryptoApi';

export const widgetsQueryKey = ['cryptoDashboardApp', 'widgets'];

export const useGetWidgets = () => {
	return useQuery({
		queryFn: cryptoApi.getWidgets,
		queryKey: widgetsQueryKey
	});
};
