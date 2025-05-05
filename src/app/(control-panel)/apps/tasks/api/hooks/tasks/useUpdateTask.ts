import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tasksApi } from '../../tasksApi';
import { tasksQueryKey } from './useGetTasks';
import { getTaskQueryKey } from './useGetTask';

export function useUpdateTask() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: tasksApi.updateTask,
		onSettled: ({ id }) => {
			queryClient.invalidateQueries({ queryKey: tasksQueryKey });
			queryClient.invalidateQueries({ queryKey: getTaskQueryKey(id) });
		}
	});
}
