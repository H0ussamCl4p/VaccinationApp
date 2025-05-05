import { useMutation, useQueryClient } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';
import { getScrumboardBoardCardsQueryKey } from './useGetScrumboardBoardCards';
import { getScrumboardBoardQueryKey } from '../boards/useGetScrumboardBoard';

export function useCreateScrumboardBoardCard() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: scrumboardApi.createScrumboardBoardCard,
		onSuccess: (_, variables) => {
			// Invalidate cards list and the board to reflect new card
			queryClient.invalidateQueries({ queryKey: getScrumboardBoardCardsQueryKey(variables.boardId) });
			queryClient.invalidateQueries({ queryKey: getScrumboardBoardQueryKey(variables.boardId) });
		}
	});
}
