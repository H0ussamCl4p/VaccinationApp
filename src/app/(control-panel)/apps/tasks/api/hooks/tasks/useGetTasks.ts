import { useQuery } from '@tanstack/react-query';
import { tasksApi } from '../../tasksApi';

export const tasksQueryKey = ['tasksApp', 'tasks'];

export function useGetTasks() {
	return useQuery({
		queryFn: tasksApi.getTasks,
		queryKey: tasksQueryKey
	});
}
