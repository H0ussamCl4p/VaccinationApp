import { useMutation, useQueryClient } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';
import { scrumboardBoardsQueryKey } from './useGetScrumboardBoards';
import { getScrumboardBoardQueryKey } from './useGetScrumboardBoard';

export function useUpdateScrumboardBoard() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: scrumboardApi.updateScrumboardBoard,
		onSuccess: (_, variables) => {
			// Invalidate specific board and the boards list
			if (variables.id) {
				queryClient.invalidateQueries({ queryKey: getScrumboardBoardQueryKey(variables.id) });
			}

			queryClient.invalidateQueries({ queryKey: scrumboardBoardsQueryKey });
		}
	});
}
