import { useQuery } from '@tanstack/react-query';
import { notificationsApi } from '../notificationsApi';

export const notificationQueryKey = (id: string) => ['notifications', 'detail', id] as const;

export const useGetNotification = (id: string) => {
	return useQuery({
		queryFn: () => notificationsApi.getById(id),
		queryKey: notificationQueryKey(id),
		enabled: !!id
	});
};
