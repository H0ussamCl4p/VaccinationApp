import { useQuery } from '@tanstack/react-query';
import { settingsApi } from '../../settingsApi';

export const teamMembersQueryKey = ['settings', 'team-members'] as const;

export function useTeamMembers() {
	return useQuery({
		queryKey: teamMembersQueryKey,
		queryFn: settingsApi.getTeamMembers
	});
}
