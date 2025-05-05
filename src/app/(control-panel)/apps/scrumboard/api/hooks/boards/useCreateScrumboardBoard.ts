import { useMutation, useQueryClient } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';
import { scrumboardBoardsQueryKey } from './useGetScrumboardBoards';

export function useCreateScrumboardBoard() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: scrumboardApi.createScrumboardBoard,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: scrumboardBoardsQueryKey });
		}
	});
}
