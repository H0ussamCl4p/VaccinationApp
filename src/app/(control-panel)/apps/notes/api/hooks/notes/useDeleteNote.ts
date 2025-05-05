import { useMutation, useQueryClient } from '@tanstack/react-query';
import { notesApi } from '../../notesApi';
import { notesListQueryKey } from './useNotesList';
import { noteQueryKey } from './useNote';

export function useDeleteNote() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: notesApi.deleteNote,
		onSuccess: (_, noteId) => {
			queryClient.invalidateQueries({ queryKey: notesListQueryKey() });
			queryClient.removeQueries({ queryKey: noteQueryKey(noteId) });
		}
	});
}
