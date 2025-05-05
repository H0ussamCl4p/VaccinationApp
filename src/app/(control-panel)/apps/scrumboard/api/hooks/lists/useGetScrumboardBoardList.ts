import { useQuery } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';

export const getScrumboardBoardListQueryKey = (listId: string) => ['scrumboard', 'board-list', listId];

export function useGetScrumboardBoardList(listId: string) {
	return useQuery({
		queryFn: () => scrumboardApi.getScrumboardBoardList(listId),
		queryKey: getScrumboardBoardListQueryKey(listId),
		enabled: !!listId
	});
}
