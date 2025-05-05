import { useMutation, useQueryClient } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';
import { getScrumboardBoardQueryKey } from '../boards/useGetScrumboardBoard';

export function useDeleteScrumboardBoardList(boardId?: string) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: scrumboardApi.deleteScrumboardBoardList,
		onSuccess: () => {
			// Invalidate the board to reflect list deletion
			if (boardId) {
				queryClient.invalidateQueries({ queryKey: getScrumboardBoardQueryKey(boardId) });
			}
		}
	});
}
