import { useQuery } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';

export const getScrumboardBoardCardsQueryKey = (boardId: string) => ['scrumboard', 'board-cards', boardId];

export function useGetScrumboardBoardCards(boardId: string) {
	return useQuery({
		queryFn: () => scrumboardApi.getScrumboardBoardCards(boardId),
		queryKey: getScrumboardBoardCardsQueryKey(boardId),
		enabled: !!boardId
	});
}
