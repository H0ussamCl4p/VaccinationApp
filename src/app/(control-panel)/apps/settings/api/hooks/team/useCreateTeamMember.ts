import { useMutation, useQueryClient } from '@tanstack/react-query';
import { settingsApi } from '../../settingsApi';
import { teamMembersQueryKey } from './useTeamMembers';

export function useCreateTeamMember() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: settingsApi.createTeamMember,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: teamMembersQueryKey });
		}
	});
}
