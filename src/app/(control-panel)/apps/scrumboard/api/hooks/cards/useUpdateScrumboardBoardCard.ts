import { useMutation, useQueryClient } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';
import { getScrumboardBoardCardsQueryKey } from './useGetScrumboardBoardCards';

export function useUpdateScrumboardBoardCard() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: scrumboardApi.updateScrumboardBoardCard,
		onSuccess: (_, variables) => {
			if (variables.boardId) {
				queryClient.invalidateQueries({ queryKey: getScrumboardBoardCardsQueryKey(variables.boardId) });
			}
		}
	});
}
