import { useMutation, useQueryClient } from '@tanstack/react-query';
import { notesApi } from '../../notesApi';
import { notesListQueryKey } from './useNotesList';

export function useCreateNote() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: notesApi.createNote,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: notesListQueryKey() });
		}
	});
}
