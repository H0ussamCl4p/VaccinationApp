import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tasksApi } from '../../tasksApi';
import type { Task } from '../../types';
import { tasksQueryKey } from './useGetTasks';

export function useCreateTask() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (task: Omit<Task, 'id'>) => tasksApi.createTask(task),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: tasksQueryKey });
		}
	});
}
