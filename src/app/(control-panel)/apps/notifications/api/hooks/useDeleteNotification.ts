import { useMutation, useQueryClient } from '@tanstack/react-query';
import { notificationsApi } from '../notificationsApi';
import { notificationsQueryKey } from './useGetAllNotifications';
export const useDeleteNotification = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: notificationsApi.delete,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: notificationsQueryKey
			});
		}
	});
};
