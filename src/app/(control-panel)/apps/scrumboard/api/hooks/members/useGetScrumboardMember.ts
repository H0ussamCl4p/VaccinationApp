import { useQuery } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';

export const getScrumboardMemberQueryKey = (memberId: string) => ['scrumboard', 'member', memberId];

export function useGetScrumboardMember(memberId: string) {
	return useQuery({
		queryFn: () => scrumboardApi.getScrumboardMember(memberId),
		queryKey: getScrumboardMemberQueryKey(memberId),
		enabled: !!memberId
	});
}
