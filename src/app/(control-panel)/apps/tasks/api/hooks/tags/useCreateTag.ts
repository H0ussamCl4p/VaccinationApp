import { useMutation, useQueryClient } from '@tanstack/react-query';
import { tasksApi } from '../../tasksApi';
import { tagsQueryKey } from './useGetTags';

export function useCreateTag() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: tasksApi.createTag,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: tagsQueryKey });
		}
	});
}
