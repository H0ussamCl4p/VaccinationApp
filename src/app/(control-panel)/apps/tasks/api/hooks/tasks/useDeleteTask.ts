import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tasksApi } from '../../tasksApi';
import { tasksQueryKey } from './useGetTasks';

export function useDeleteTask() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (taskId: string) => tasksApi.deleteTask(taskId),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: tasksQueryKey });
		}
	});
}
