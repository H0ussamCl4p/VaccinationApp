import { useMutation, useQueryClient } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';
import { getScrumboardBoardLabelsQueryKey } from './useGetScrumboardBoardLabels';

export function useCreateScrumboardBoardLabel() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: scrumboardApi.createScrumboardBoardLabel,
		onSuccess: (_, variables) => {
			queryClient.invalidateQueries({ queryKey: getScrumboardBoardLabelsQueryKey(variables.boardId) });
		}
	});
}
