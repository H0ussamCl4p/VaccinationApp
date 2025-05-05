import { useMutation, useQueryClient } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';
import { scrumboardMembersQueryKey } from './useGetScrumboardMembers';

export function useCreateScrumboardMember() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: scrumboardApi.createScrumboardMember,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: scrumboardMembersQueryKey });
		}
	});
}
