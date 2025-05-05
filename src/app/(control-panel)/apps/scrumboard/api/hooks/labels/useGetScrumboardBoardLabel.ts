import { useQuery } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';

export const getScrumboardBoardLabelQueryKey = (labelId: string) => ['scrumboard', 'board-label', labelId];

export function useGetScrumboardBoardLabel(labelId: string) {
	return useQuery({
		queryFn: () => scrumboardApi.getScrumboardBoardLabel(labelId),
		queryKey: getScrumboardBoardLabelQueryKey(labelId),
		enabled: !!labelId
	});
}
