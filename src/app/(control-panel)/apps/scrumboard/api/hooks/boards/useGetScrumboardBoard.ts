import { useQuery } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';

export const getScrumboardBoardQueryKey = (boardId: string) => ['scrumboard', 'board', boardId];

export function useGetScrumboardBoard(boardId: string) {
	return useQuery({
		queryFn: () => scrumboardApi.getScrumboardBoard(boardId),
		queryKey: getScrumboardBoardQueryKey(boardId),
		enabled: !!boardId
	});
}
