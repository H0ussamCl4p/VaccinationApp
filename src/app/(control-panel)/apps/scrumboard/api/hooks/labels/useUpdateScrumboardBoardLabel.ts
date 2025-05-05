import { useMutation, useQueryClient } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';
import { getScrumboardBoardLabelQueryKey } from './useGetScrumboardBoardLabel';
import { getScrumboardBoardLabelsQueryKey } from './useGetScrumboardBoardLabels';

export function useUpdateScrumboardBoardLabel() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: scrumboardApi.updateScrumboardBoardLabel,
		onSuccess: (_, variables) => {
			queryClient.invalidateQueries({ queryKey: getScrumboardBoardLabelQueryKey(variables.id) });

			if (variables.boardId) {
				queryClient.invalidateQueries({ queryKey: getScrumboardBoardLabelsQueryKey(variables.boardId) });
			}
		}
	});
}
