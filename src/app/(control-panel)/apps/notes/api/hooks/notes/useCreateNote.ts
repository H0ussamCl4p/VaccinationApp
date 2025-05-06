import { useMutation, useQueryClient } from '@tanstack/react-query';
import { notesApi } from '../../notesApi';
import { notesListQueryKey } from './useNotesList';
import { useParams } from 'react-router';

export function useCreateNote() {
	const queryClient = useQueryClient();
	const routeParams = useParams();

	return useMutation({
		mutationFn: notesApi.createNote,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: notesListQueryKey(routeParams) });
		}
	});
}
