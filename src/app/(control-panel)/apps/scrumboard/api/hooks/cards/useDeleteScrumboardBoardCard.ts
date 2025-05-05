import { useMutation, useQueryClient } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';
import { getScrumboardBoardCardsQueryKey } from './useGetScrumboardBoardCards';

export function useDeleteScrumboardBoardCard(boardId?: string) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: scrumboardApi.deleteScrumboardBoardCard,
		onSuccess: () => {
			if (boardId) {
				queryClient.invalidateQueries({ queryKey: getScrumboardBoardCardsQueryKey(boardId) });
			}
		}
	});
}
