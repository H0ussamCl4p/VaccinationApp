import { useMutation, useQueryClient } from '@tanstack/react-query';
import { notificationsApi } from '../notificationsApi';
import { notificationsQueryKey } from './useGetAllNotifications';
export const useCreateNotification = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: notificationsApi.create,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: notificationsQueryKey
			});
		}
	});
};
