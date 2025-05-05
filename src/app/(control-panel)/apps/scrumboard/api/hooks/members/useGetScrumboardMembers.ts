import { useQuery } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';
import { ScrumboardMember } from '../../types';

export const scrumboardMembersQueryKey = ['scrumboard', 'members'] as const;

export function useGetScrumboardMembers() {
	return useQuery<ScrumboardMember[]>({
		queryFn: () => scrumboardApi.getScrumboardMembers(),
		queryKey: scrumboardMembersQueryKey
	});
}
