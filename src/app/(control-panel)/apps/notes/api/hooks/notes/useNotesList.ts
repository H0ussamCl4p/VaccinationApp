import { useQuery } from '@tanstack/react-query';
import { notesApi } from '../../notesApi';
import type { RouteParams } from '../../types';

export const notesListQueryKey = (params?: RouteParams) => ['notes', 'list', params?.filter, params?.id] as const;

export const useNotesList = (params?: RouteParams) => {
	return useQuery({
		queryFn: () => notesApi.getNotesList(params),
		queryKey: notesListQueryKey(params)
	});
};
