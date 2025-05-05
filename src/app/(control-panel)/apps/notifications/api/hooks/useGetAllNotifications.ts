import { useQuery } from '@tanstack/react-query';
import { notificationsApi } from '../notificationsApi';

export const notificationsQueryKey = ['notifications', 'list'] as const;

export const useGetAllNotifications = () => {
	return useQuery({
		queryFn: notificationsApi.getAll,
		queryKey: notificationsQueryKey
	});
};
