import { useMutation, useQueryClient } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';
import { getScrumboardBoardLabelsQueryKey } from './useGetScrumboardBoardLabels';

export function useDeleteScrumboardBoardLabel(boardId?: string) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: scrumboardApi.deleteScrumboardBoardLabel,
		onSuccess: () => {
			if (boardId) {
				queryClient.invalidateQueries({ queryKey: getScrumboardBoardLabelsQueryKey(boardId) });
			}
		}
	});
}
