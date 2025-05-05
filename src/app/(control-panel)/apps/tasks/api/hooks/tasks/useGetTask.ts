import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { tasksApi } from '../../tasksApi';
import type { Task } from '../../types';

export const getTaskQueryKey = (taskId: string) => ['tasksApp', 'task', taskId];

export function useGetTask(taskId: string, options: Partial<UseQueryOptions<Task>>) {
	return useQuery({
		queryFn: () => tasksApi.getTask(taskId),
		queryKey: getTaskQueryKey(taskId),
		...options
	});
}
