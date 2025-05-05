import { useQuery } from '@tanstack/react-query';
import { scrumboardApi } from '../../scrumboardApi';

export const scrumboardBoardsQueryKey = ['scrumboard', 'boards'];

export function useGetScrumboardBoards() {
	return useQuery({
		queryFn: scrumboardApi.getScrumboardBoards,
		queryKey: scrumboardBoardsQueryKey
	});
}
