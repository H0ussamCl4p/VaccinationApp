import { useQuery } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';

export const getScrumboardBoardLabelsQueryKey = (boardId: string) => ['scrumboard', 'board-labels', boardId];

export function useGetScrumboardBoardLabels(boardId: string) {
	return useQuery({
		queryFn: () => scrumboardApi.getScrumboardBoardLabels(boardId),
		queryKey: getScrumboardBoardLabelsQueryKey(boardId),
		enabled: !!boardId
	});
}
