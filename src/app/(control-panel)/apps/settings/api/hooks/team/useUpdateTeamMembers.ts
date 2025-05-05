import { useMutation, useQueryClient } from '@tanstack/react-query';
import { settingsApi } from '../../settingsApi';
import { teamMembersQueryKey } from './useTeamMembers';

export function useUpdateTeamMembers() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: settingsApi.updateTeamMembers,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: teamMembersQueryKey });
		}
	});
}
