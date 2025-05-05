import { useMutation, useQueryClient } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';
import { scrumboardMembersQueryKey } from './useGetScrumboardMembers';
import { getScrumboardMemberQueryKey } from './useGetScrumboardMember';

export function useUpdateScrumboardMember() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: scrumboardApi.updateScrumboardMember,
		onSuccess: (_, variables) => {
			// Invalidate specific member and the members list
			if (variables.id) {
				queryClient.invalidateQueries({ queryKey: getScrumboardMemberQueryKey(variables.id) });
			}

			queryClient.invalidateQueries({ queryKey: scrumboardMembersQueryKey });
		}
	});
}
