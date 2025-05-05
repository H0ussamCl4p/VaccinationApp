import { useMutation, useQueryClient } from '@tanstack/react-query';
import { notificationsApi } from '../notificationsApi';

import { notificationsQueryKey } from './useGetAllNotifications';
export const useDeleteNotifications = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: notificationsApi.deleteMany,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: notificationsQueryKey
			});
		}
	});
};
