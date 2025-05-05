import { useQuery } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';

export const getScrumboardBoardListsQueryKey = (boardId: string) => ['scrumboard', 'board-lists', boardId];

export function useGetScrumboardBoardLists(boardId: string) {
	return useQuery({
		queryFn: () => scrumboardApi.getScrumboardBoardLists(boardId),
		queryKey: getScrumboardBoardListsQueryKey(boardId),
		enabled: !!boardId
	});
}
