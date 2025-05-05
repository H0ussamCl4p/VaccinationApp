import { useMutation, useQueryClient } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';
import { scrumboardBoardsQueryKey } from './useGetScrumboardBoards';

export function useDeleteScrumboardBoard() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: scrumboardApi.deleteScrumboardBoard,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: scrumboardBoardsQueryKey });
		}
	});
}
