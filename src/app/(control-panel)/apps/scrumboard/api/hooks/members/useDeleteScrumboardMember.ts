import { useMutation, useQueryClient } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';
import { scrumboardMembersQueryKey } from './useGetScrumboardMembers';

export function useDeleteScrumboardMember() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: scrumboardApi.deleteScrumboardMember,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: scrumboardMembersQueryKey });
		}
	});
}
