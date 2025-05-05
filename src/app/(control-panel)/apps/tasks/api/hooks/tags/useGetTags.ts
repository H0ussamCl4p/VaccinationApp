import { useQuery } from '@tanstack/react-query';
import { tasksApi } from '../../tasksApi';

export const tagsQueryKey = ['tasksApp', 'tags'];

export function useGetTags() {
	return useQuery({
		queryFn: tasksApi.getTags,
		queryKey: tagsQueryKey
	});
}
