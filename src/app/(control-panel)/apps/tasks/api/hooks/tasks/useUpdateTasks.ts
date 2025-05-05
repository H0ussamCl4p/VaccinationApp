import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tasksApi } from '../../tasksApi';
import { tasksQueryKey } from './useGetTasks';

export function useUpdateTasks() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: tasksApi.updateTasks,
		onSettled: () => {
			queryClient.invalidateQueries({ queryKey: tasksQueryKey });
		}
	});
}
