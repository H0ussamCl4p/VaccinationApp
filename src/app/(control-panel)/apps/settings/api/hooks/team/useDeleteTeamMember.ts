import { useMutation, useQueryClient } from '@tanstack/react-query';
import { settingsApi } from '../../settingsApi';
import { teamMembersQueryKey } from './useTeamMembers';

export function useDeleteTeamMember() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: settingsApi.deleteTeamMember,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: teamMembersQueryKey });
		}
	});
}
