import { useQuery } from '@tanstack/react-query';
import { notesApi } from '../../notesApi';
import type { RouteParams } from '../../types';
import { useParams } from 'react-router';

export const notesListQueryKey = (params?: RouteParams) =>
	['notes', 'list', ...(params?.filter ? [params.filter] : []), ...(params?.id ? [params.id] : [])] as const;

export const useNotesList = () => {
	const routeParams = useParams();
	return useQuery({
		queryFn: () => notesApi.getNotesList(routeParams),
		queryKey: notesListQueryKey(routeParams),
		staleTime: 0
	});
};
